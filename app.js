(function () {
  const state = {
    taskId: "all",
    pricing: "all",
    search: ""
  };

  const els = {
    taskPills: document.getElementById("task-pills"),
    activeContext: document.getElementById("active-context"),
    solutionsGrid: document.getElementById("solutions-grid"),
    resultsCount: document.getElementById("results-count"),
    benchmarkTbody: document.getElementById("benchmark-tbody"),
    hubGrid: document.getElementById("hub-grid"),
    faqList: document.getElementById("faq-list"),
    searchInput: document.getElementById("tool-search"),
    pricingChips: document.querySelectorAll(".chip[data-pricing]"),
    resetHome: document.getElementById("reset-home")
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getFilteredTools() {
    const q = state.search.trim().toLowerCase();

    return TESTED_TOOLS.filter((tool) => {
      const matchesTask = state.taskId === "all" || tool.taskId === state.taskId;
      const matchesPricing =
        state.pricing === "all" ||
        (state.pricing === "free-tier" && tool.hasFreeTier) ||
        (state.pricing === "agent" && tool.isAgent);

      const haystack = [
        tool.name,
        tool.taskLabel,
        tool.verdictBadge,
        tool.freeLimit,
        tool.passNote,
        tool.failNote,
        tool.alternativeName,
        ...(tool.keywords || [])
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = !q || haystack.includes(q);
      return matchesTask && matchesPricing && matchesSearch;
    });
  }

  function updateDynamicSeo(filteredTools) {
    const currentTask = TASKS.find((t) => t.id === state.taskId) || TASKS[0];
    const title = currentTask.title || SITE_CONFIG.defaultTitle;
    const desc = currentTask.description || SITE_CONFIG.defaultDescription;
    const url =
      state.taskId === "all"
        ? `${SITE_CONFIG.baseUrl}/`
        : `${SITE_CONFIG.baseUrl}/?task=${encodeURIComponent(state.taskId)}`;

    document.title = title;

    const metaDesc = document.getElementById("seo-desc");
    const canonical = document.getElementById("seo-canonical");
    const ogTitle = document.getElementById("og-title");
    const ogDesc = document.getElementById("og-desc");
    const ogUrl = document.getElementById("og-url");

    if (metaDesc) metaDesc.setAttribute("content", desc);
    if (canonical) canonical.setAttribute("href", url);
    if (ogTitle) ogTitle.setAttribute("content", title);
    if (ogDesc) ogDesc.setAttribute("content", desc);
    if (ogUrl) ogUrl.setAttribute("content", url);

    const itemListEl = document.getElementById("schema-itemlist");
    if (itemListEl) {
      const schemaData = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `${currentTask.label} — Tested AI Tools`,
        itemListElement: filteredTools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          description: `${tool.verdictBadge}. ${tool.passNote}`
        }))
      };
      itemListEl.textContent = JSON.stringify(schemaData);
    }
  }

  function renderTaskPills() {
    els.taskPills.innerHTML = TASKS.map((task) => {
      const activeClass = task.id === state.taskId ? "active" : "";
      return `<button type="button" class="task-pill ${activeClass}" data-task="${escapeHtml(
        task.id
      )}">${escapeHtml(task.label)}</button>`;
    }).join("");

    els.taskPills.querySelectorAll(".task-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.taskId = btn.dataset.task;
        syncUrlParam();
        renderAll();
      });
    });
  }

  function syncUrlParam() {
    const nextUrl =
      state.taskId === "all"
        ? window.location.pathname
        : `${window.location.pathname}?task=${encodeURIComponent(state.taskId)}`;
    window.history.replaceState({}, "", nextUrl);
  }

  function renderContextBanner(count) {
    const currentTask = TASKS.find((t) => t.id === state.taskId) || TASKS[0];
    els.activeContext.innerHTML = `
      <strong>${escapeHtml(currentTask.label)}:</strong> ${escapeHtml(currentTask.summary)}
      <span class="muted"> (${count} matching ${count === 1 ? "pick" : "picks"})</span>
    `;
  }

  function renderSolutions(filteredTools) {
    els.resultsCount.textContent = `${filteredTools.length} tested ${
      filteredTools.length === 1 ? "solution" : "solutions"
    } shown`;

    if (!filteredTools.length) {
      els.solutionsGrid.innerHTML = `
        <div class="empty-state">
          No matching tested AI tools found for this filter. Try clearing the search or selecting "All Tasks".
        </div>
      `;
      return;
    }

    els.solutionsGrid.innerHTML = filteredTools
      .map((tool) => {
        const badgeClass = tool.badgeType === "warn" ? "badge warn" : "badge pass";
        return `
          <article class="card" id="tool-${escapeHtml(tool.id)}">
            <div>
              <div class="card-top">
                <span class="${badgeClass}">${escapeHtml(tool.verdictBadge)}</span>
                <span class="muted">Tested: ${escapeHtml(tool.lastTested)}</span>
              </div>
              <h3>${escapeHtml(tool.name)}</h3>
              <div class="card-meta">Task: <strong>${escapeHtml(tool.taskLabel)}</strong></div>
              <div class="verdict-box">
                <p><strong>Free Limit:</strong> ${escapeHtml(tool.freeLimit)}</p>
                <p><strong>Pass:</strong> ${escapeHtml(tool.passNote)}</p>
                <p><strong>Watch Out:</strong> ${escapeHtml(tool.failNote)}</p>
              </div>
            </div>
            <div class="card-footer">
              <span>
                Backup: <button type="button" class="link-btn" data-jump-tool="${escapeHtml(
                  tool.alternativeId
                )}">${escapeHtml(tool.alternativeName)}</button>
              </span>
              <span class="muted">${tool.isAgent ? "Agent/Workflow" : "Tool"}</span>
            </div>
          </article>
        `;
      })
      .join("");

    els.solutionsGrid.querySelectorAll("[data-jump-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = `tool-${btn.dataset.jumpTool}`;
        const targetEl = document.getElementById(targetId);
        if (!targetEl) {
          state.taskId = "all";
          state.pricing = "all";
          state.search = "";
          els.searchInput.value = "";
          syncPricingChips();
          syncUrlParam();
          renderAll();
        }
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      });
    });
  }

  function renderBenchmarks() {
    els.benchmarkTbody.innerHTML = TESTED_TOOLS.map(
      (tool) => `
      <tr>
        <td><strong>${escapeHtml(tool.name)}</strong></td>
        <td>${escapeHtml(tool.taskLabel)}</td>
        <td>${escapeHtml(tool.freeLimit)}</td>
        <td>${escapeHtml(tool.passNote)}</td>
        <td>${escapeHtml(tool.failNote)}</td>
        <td>${escapeHtml(tool.lastTested)}</td>
      </tr>
    `
    ).join("");
  }

  function renderHubs() {
    els.hubGrid.innerHTML = KEYWORD_HUBS.map(
      (hub) => `
      <article class="hub-card">
        <h3>${escapeHtml(hub.title)}</h3>
        <p class="muted">${escapeHtml(hub.desc)}</p>
        <button
          type="button"
          class="link-btn"
          data-hub-task="${escapeHtml(hub.taskId)}"
          data-hub-query="${escapeHtml(hub.query)}"
        >Filter tested picks &rarr;</button>
      </article>
    `
    ).join("");

    els.hubGrid.querySelectorAll("[data-hub-query]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.taskId = btn.dataset.hubTask || "all";
        state.search = btn.dataset.hubQuery || "";
        els.searchInput.value = state.search;
        syncUrlParam();
        renderAll();
        document.getElementById("task-finder").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderFaqs() {
    els.faqList.innerHTML = FAQS.map(
      (item) => `
      <details class="faq-item">
        <summary>${escapeHtml(item.q)}</summary>
        <p>${escapeHtml(item.a)}</p>
      </details>
    `
    ).join("");
  }

  function syncPricingChips() {
    els.pricingChips.forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.pricing === state.pricing);
    });
  }

  function renderAll() {
    renderTaskPills();
    const filtered = getFilteredTools();
    renderContextBanner(filtered.length);
    renderSolutions(filtered);
    updateDynamicSeo(filtered);
  }

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderAll();
  });

  els.pricingChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.pricing = chip.dataset.pricing;
      syncPricingChips();
      renderAll();
    });
  });

  els.resetHome.addEventListener("click", () => {
    state.taskId = "all";
    state.pricing = "all";
    state.search = "";
    els.searchInput.value = "";
    syncPricingChips();
    syncUrlParam();
    renderAll();
  });

  const params = new URLSearchParams(window.location.search);
  const initialTask = params.get("task");
  if (initialTask && TASKS.some((t) => t.id === initialTask)) {
    state.taskId = initialTask;
  }

  renderBenchmarks();
  renderHubs();
  renderFaqs();
  renderAll();
})();