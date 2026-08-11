/* FlexReport — UI do protótipo */
(function () {
  const state = {
    view: "home",
    fileName: null,
    panelKey: "cardio",
    genes: [...FR.PANELS.cardio],
    activeChr: "17",
    selectedId: null,
    analyzed: false,
    filteredVariants: []
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  function fmtPos(n) {
    return n.toLocaleString("pt-BR");
  }

  function setView(name) {
    state.view = name;
    $$(".view").forEach((v) => v.classList.remove("is-visible"));
    const el = $(`#view-${name}`);
    if (el) el.classList.add("is-visible");

    $$(".nav-link").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.nav === name);
    });

    if (name === "results") {
      requestAnimationFrame(() => {
        renderResults();
      });
    }
  }

  function renderHeroPreview() {
    const host = $("#hero-chr-preview");
    if (!host) return;
    host.innerHTML = "";
    const sample = ["1", "2", "7", "11", "13", "17", "19", "22", "X"];
    const heights = [92, 88, 70, 62, 55, 48, 40, 36, 58];
    sample.forEach((chr, i) => {
      const col = document.createElement("div");
      col.className = "hero-chr";
      const bar = document.createElement("div");
      bar.className = "hero-chr-bar";
      bar.style.height = `${heights[i]}%`;
      bar.style.animationDelay = `${i * 0.05}s`;
      // demo ticks
      [28, 55, 72].forEach((pct, ti) => {
        if (i % 3 === ti % 2) {
          const tick = document.createElement("i");
          tick.className = "tick";
          tick.style.top = `${pct}%`;
          bar.appendChild(tick);
        }
      });
      const label = document.createElement("span");
      label.textContent = chr;
      col.appendChild(bar);
      col.appendChild(label);
      host.appendChild(col);
    });
  }

  function renderGeneChips() {
    const host = $("#gene-chips");
    host.innerHTML = "";
    state.genes.forEach((g) => {
      const chip = document.createElement("span");
      chip.className = "gene-chip";
      chip.innerHTML = `${g}<button type="button" aria-label="Remover ${g}">×</button>`;
      chip.querySelector("button").addEventListener("click", () => {
        state.genes = state.genes.filter((x) => x !== g);
        renderGeneChips();
      });
      host.appendChild(chip);
    });
  }

  function fillGeneSuggest() {
    const dl = $("#gene-suggest");
    dl.innerHTML = FR.GENE_CATALOG.map((g) => `<option value="${g}"></option>`).join("");
  }

  function variantsForPanel() {
    const set = new Set(state.genes.map((g) => g.toUpperCase()));
    return FR.VARIANTS.filter((v) => set.has(v.gene.toUpperCase()));
  }

  function applyFilters() {
    const cls = $("#filter-class").value;
    const geneQ = ($("#filter-gene").value || "").trim().toUpperCase();
    let list = variantsForPanel();
    if (cls !== "all") list = list.filter((v) => v.class === cls);
    if (geneQ) list = list.filter((v) => v.gene.toUpperCase().includes(geneQ));
    state.filteredVariants = list;
    return list;
  }

  function countByClass(list) {
    return list.reduce((acc, v) => {
      acc[v.class] = (acc[v.class] || 0) + 1;
      return acc;
    }, {});
  }

  function renderGenomeStrip(list) {
    const host = $("#genome-strip");
    host.innerHTML = "";
    const byChr = list.reduce((acc, v) => {
      (acc[v.chr] ||= []).push(v);
      return acc;
    }, {});

    FR.CHROM_ORDER.forEach((chr) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chr-thumb";
      btn.setAttribute("role", "listitem");
      if (chr === state.activeChr) btn.classList.add("is-active");
      const hits = byChr[chr] || [];
      if (hits.length) btn.classList.add("has-hits");

      const bar = document.createElement("div");
      bar.className = "chr-thumb-bar";
      const len = FR.CHROM_LENGTH[chr];
      hits.forEach((v) => {
        const tick = document.createElement("i");
        tick.className = "chr-tick";
        tick.style.top = `${(v.pos / len) * 100}%`;
        tick.style.background = FR.CLASS_COLOR[v.class];
        bar.appendChild(tick);
      });

      const lab = document.createElement("label");
      lab.textContent = chr;
      btn.appendChild(bar);
      btn.appendChild(lab);
      btn.addEventListener("click", () => {
        state.activeChr = chr;
        renderResults();
      });
      host.appendChild(btn);
    });
  }

  function renderVariantList(list) {
    const host = $("#variant-list");
    host.innerHTML = "";
    if (!list.length) {
      host.innerHTML = `<p class="empty-hint">Nenhuma variante no painel com os filtros atuais.</p>`;
      return;
    }

    list.forEach((v) => {
      const band = FR.bandAt(v.chr, v.pos);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "variant-card" + (state.selectedId === v.id ? " is-selected" : "");
      btn.innerHTML = `
        <div class="variant-card-top">
          <span class="variant-gene">${v.gene}</span>
          <span class="badge badge-${v.class}">${v.class}</span>
        </div>
        <p class="variant-meta">${v.hgvs_c} · ${v.hgvs_p}</p>
        <p class="variant-meta">chr${v.chr}:${fmtPos(v.pos)} · ${band.name} · ${v.zygosity}</p>
      `;
      btn.addEventListener("click", () => {
        state.selectedId = v.id;
        state.activeChr = v.chr;
        renderResults();
      });
      host.appendChild(btn);
    });
  }

  function renderDetail(v) {
    const host = $("#variant-detail");
    if (!v) {
      host.innerHTML = `<p class="empty-hint">Selecione uma variante para ver localização, doenças e fenótipos.</p>`;
      return;
    }
    const band = FR.bandAt(v.chr, v.pos);
    const len = FR.CHROM_LENGTH[v.chr];
    const pct = (v.pos / len) * 100;

    host.innerHTML = `
      <div class="detail-block">
        <h4>Variante</h4>
        <p class="detail-title">${v.gene}</p>
        <p class="detail-sub">${v.transcript}<br>${v.hgvs_c} · ${v.hgvs_p}</p>
        <dl class="kv">
          <dt>Classe</dt><dd><span class="badge badge-${v.class}">${FR.CLASS_LABEL[v.class]}</span></dd>
          <dt>Consequência</dt><dd>${v.consequence}</dd>
          <dt>Zigosidade</dt><dd>${v.zygosity}</dd>
          <dt>Herança</dt><dd>${v.inheritance}</dd>
          <dt>ACMG</dt><dd>${v.acmg.join(", ")}</dd>
          <dt>ClinVar</dt><dd>${v.clinvar}</dd>
          <dt>gnomAD</dt><dd>${v.gnomad}</dd>
          <dt>Cobertura</dt><dd>${v.depth}× · VAF ${(v.vaf * 100).toFixed(0)}%</dd>
        </dl>
      </div>
      <div class="detail-block">
        <h4>Localização HG38</h4>
        <dl class="kv">
          <dt>Locus</dt><dd>chr${v.chr}:${fmtPos(v.pos)} ${v.ref}&gt;${v.alt}</dd>
          <dt>Banda</dt><dd>${band.name}</dd>
          <dt>Stain</dt><dd>${band.stain}</dd>
        </dl>
        <div class="locus-map" title="Posição relativa no cromossomo">
          <i style="left:${pct}%;background:${FR.CLASS_COLOR[v.class]}"></i>
        </div>
      </div>
      <div class="detail-block">
        <h4>Doenças associadas</h4>
        <div class="tag-list">
          ${v.diseases
            .map(
              (d) =>
                `<span class="tag tag-disease">${d.name} <small>OMIM ${d.omim}</small></span>`
            )
            .join("")}
        </div>
      </div>
      <div class="detail-block">
        <h4>Fenótipos (HPO)</h4>
        <div class="tag-list">
          ${v.phenotypes
            .map((p) => `<span class="tag tag-hpo">${p.id} · ${p.label}</span>`)
            .join("")}
        </div>
      </div>
    `;
  }

  function renderPhenoCloud(list) {
    const host = $("#pheno-cloud");
    const counts = new Map();
    list.forEach((v) => {
      v.phenotypes.forEach((p) => {
        const key = `${p.id}|${p.label}`;
        counts.set(key, (counts.get(key) || 0) + 1);
      });
      v.diseases.forEach((d) => {
        const key = `OMIM:${d.omim}|${d.name}`;
        counts.set(key, (counts.get(key) || 0) + 1);
      });
    });
    const items = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 24);
    host.innerHTML = items
      .map(([key, n], i) => {
        const [, label] = key.split("|");
        const isOmim = key.startsWith("OMIM:");
        return `<span class="pheno-pill" style="animation-delay:${i * 0.03}s"><strong>×${n}</strong>${
          isOmim ? "OMIM · " : "HPO · "
        }${label}</span>`;
      })
      .join("");
  }

  function renderIdeogram(list) {
    const canvas = $("#ideogram");
    const chrVariants = list.filter((v) => v.chr === state.activeChr);
    $("#ideo-title").textContent = `Cromossomo ${state.activeChr}`;
    const bands = FR.normalizeBands(state.activeChr);
    $("#ideo-caption").textContent = `${bands.length} bandas · GRCh38 · ${chrVariants.length} variante(s) neste cromossomo`;
    FR.drawIdeogram(canvas, state.activeChr, chrVariants);
  }

  function renderResults() {
    const list = applyFilters();
    const counts = countByClass(variantsForPanel());
    const total = variantsForPanel().length;
    $("#results-summary").textContent =
      `${total} variante(s) no painel (${state.genes.length} genes) · ` +
      `P:${counts.P || 0} LP:${counts.LP || 0} VUS:${counts.VUS || 0} LB/B:${(counts.LB || 0) + (counts.B || 0)} · ` +
      `arquivo: ${state.fileName || "demo_sample.vcf"}`;

    renderGenomeStrip(variantsForPanel());
    renderVariantList(list);
    renderIdeogram(variantsForPanel());
    renderPhenoCloud(variantsForPanel());

    const selected =
      list.find((v) => v.id === state.selectedId) ||
      variantsForPanel().find((v) => v.id === state.selectedId) ||
      list[0] ||
      null;
    if (selected) {
      state.selectedId = selected.id;
      if (!list.find((v) => v.id === selected.id)) {
        // keep detail even if filtered out of list view
      }
    }
    renderDetail(selected);

    $("#nav-results").disabled = false;
  }

  function runAnalysis() {
    if (!state.genes.length) {
      alert("Adicione ao menos um gene ao painel.");
      return;
    }
    if (!state.fileName) {
      state.fileName = "demo_panel_HG38.vcf";
      $("#file-name").textContent = state.fileName;
    }
    state.analyzed = true;
    const list = variantsForPanel();
    const preferred = list.find((v) => v.class === "P") || list[0];
    if (preferred) {
      state.selectedId = preferred.id;
      state.activeChr = preferred.chr;
    }
    setView("results");
  }

  function bindIdeogramEvents() {
    const canvas = $("#ideogram");
    const tip = $("#band-tooltip");

    canvas.addEventListener("mousemove", (e) => {
      const hit = FR.ideogramHitTest(canvas, e.clientX, e.clientY);
      if (!hit) {
        tip.hidden = true;
        return;
      }
      const rect = canvas.getBoundingClientRect();
      tip.hidden = false;
      tip.style.left = `${e.clientX - rect.left}px`;
      tip.style.top = `${e.clientY - rect.top}px`;
      if (hit.type === "variant") {
        tip.textContent = `${hit.variant.gene} · ${hit.band.name} · ${FR.CLASS_LABEL[hit.variant.class]}`;
      } else {
        tip.textContent = `${hit.band.name} · pos ${fmtPos(hit.pos)}`;
      }
    });

    canvas.addEventListener("mouseleave", () => {
      tip.hidden = true;
    });

    canvas.addEventListener("click", (e) => {
      const hit = FR.ideogramHitTest(canvas, e.clientX, e.clientY);
      if (hit && hit.type === "variant") {
        state.selectedId = hit.variant.id;
        renderResults();
      }
    });
  }

  function bindUpload() {
    const zone = $("#dropzone");
    const input = $("#file-input");

    const setFile = (file) => {
      if (!file) return;
      state.fileName = file.name;
      $("#file-name").textContent = file.name;
    };

    zone.addEventListener("click", () => input.click());
    zone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") input.click();
    });
    input.addEventListener("change", () => setFile(input.files[0]));

    ["dragenter", "dragover"].forEach((ev) => {
      zone.addEventListener(ev, (e) => {
        e.preventDefault();
        zone.classList.add("is-drag");
      });
    });
    ["dragleave", "drop"].forEach((ev) => {
      zone.addEventListener(ev, (e) => {
        e.preventDefault();
        zone.classList.remove("is-drag");
      });
    });
    zone.addEventListener("drop", (e) => {
      const file = e.dataTransfer.files[0];
      setFile(file);
    });
  }

  function shiftChr(delta) {
    const idx = FR.CHROM_ORDER.indexOf(state.activeChr);
    const next = FR.CHROM_ORDER[(idx + delta + FR.CHROM_ORDER.length) % FR.CHROM_ORDER.length];
    state.activeChr = next;
    renderResults();
  }

  function init() {
    renderHeroPreview();
    fillGeneSuggest();
    renderGeneChips();
    bindUpload();
    bindIdeogramEvents();

    $$("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const target = el.dataset.nav;
        if (target === "results" && !state.analyzed) return;
        setView(target);
      });
    });

    $("#btn-demo").addEventListener("click", () => {
      state.fileName = "HG38_demo_sample.vcf";
      state.panelKey = "onco";
      state.genes = [...FR.PANELS.onco];
      $("#panel-preset").value = "onco";
      $("#file-name").textContent = state.fileName;
      renderGeneChips();
      runAnalysis();
    });

    $("#panel-preset").addEventListener("change", (e) => {
      state.panelKey = e.target.value;
      state.genes = [...(FR.PANELS[state.panelKey] || [])];
      renderGeneChips();
    });

    $("#btn-add-gene").addEventListener("click", () => {
      const raw = ($("#gene-add").value || "").trim().toUpperCase();
      if (!raw) return;
      if (!state.genes.includes(raw)) state.genes.push(raw);
      $("#gene-add").value = "";
      renderGeneChips();
    });

    $("#gene-add").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        $("#btn-add-gene").click();
      }
    });

    $("#btn-run").addEventListener("click", runAnalysis);
    $("#filter-class").addEventListener("change", renderResults);
    $("#filter-gene").addEventListener("input", renderResults);
    $("#btn-prev-chr").addEventListener("click", () => shiftChr(-1));
    $("#btn-next-chr").addEventListener("click", () => shiftChr(1));

    window.addEventListener("resize", () => {
      if (state.view === "results") renderIdeogram(variantsForPanel());
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
