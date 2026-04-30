/**
 * app.js
 * 
 * Controlador da interface (UI).
 * Responsável apenas pela interação com o DOM.
 * Toda lógica de cálculo é delegada ao calculos.js.
 */

(function () {
  "use strict";

  // --- Estado da aplicação ---
  const state = {
    currentStep: 1,
    selectedAno: null,
    selectedCurso: null,
  };

  // --- Referências DOM (cacheadas uma única vez) ---
  const dom = {
    stepsContainer: document.getElementById("stepsContainer"),
    progressBar: document.getElementById("progressBar"),
    yearGrid: document.getElementById("yearGrid"),

    // Step 1
    btnToStep2: document.getElementById("btnToStep2"),

    // Step 2
    partTabs: document.getElementById("partTabs"),
    btnBackToStep1: document.getElementById("btnBackToStep1"),
    btnCalculate: document.getElementById("btnCalculate"),

    // Step 3
    btnBackToStep2: document.getElementById("btnBackToStep2"),
    btnReset: document.getElementById("btnReset"),

    // Results
    resultP1: document.getElementById("result-p1"),
    resultP2: document.getElementById("result-p2"),
    resultP3: document.getElementById("result-p3"),
    resultAF: document.getElementById("result-af"),
  };

  // ============================================
  //  Inicialização
  // ============================================
  function init() {
    renderYearGrid();
    bindEvents();
  }

  // ============================================
  //  Renderização dinâmica
  // ============================================
  function renderYearGrid() {
    const anos = getAnosDisponiveis();
    dom.yearGrid.innerHTML = anos
      .map(
        (ano) =>
          `<button class="year-card" data-ano="${ano}" id="year-${ano}">${ano}</button>`
      )
      .join("");
  }

  // ============================================
  //  Navegação entre Steps
  // ============================================
  function goToStep(stepNumber) {
    // Esconde step atual
    const currentStepEl = document.getElementById(`step-${state.currentStep}`);
    if (currentStepEl) currentStepEl.classList.remove("active");

    // Mostra novo step
    const nextStepEl = document.getElementById(`step-${stepNumber}`);
    if (nextStepEl) nextStepEl.classList.add("active");

    state.currentStep = stepNumber;
    updateProgressBar();
  }

  function updateProgressBar() {
    const steps = dom.progressBar.querySelectorAll(".progress-step");
    const lines = dom.progressBar.querySelectorAll(".progress-line");

    steps.forEach((step, i) => {
      const stepNum = i + 1;
      step.classList.remove("active", "completed");

      if (stepNum === state.currentStep) {
        step.classList.add("active");
      } else if (stepNum < state.currentStep) {
        step.classList.add("completed");
      }
    });

    lines.forEach((line, i) => {
      if (i + 1 < state.currentStep) {
        line.classList.add("filled");
      } else {
        line.classList.remove("filled");
      }
    });
  }

  // ============================================
  //  Validação do Step 1
  // ============================================
  function validateStep1() {
    dom.btnToStep2.disabled = !(state.selectedAno && state.selectedCurso);
  }

  // ============================================
  //  Leitura dos inputs do Step 2
  // ============================================
  function getInputValue(id) {
    const el = document.getElementById(id);
    return el ? parseFloat(el.value) || 0 : 0;
  }

  function collectInputs() {
    return {
      ano: state.selectedAno,
      curso: state.selectedCurso,
      p1: {
        acertos_a: getInputValue("acertos_a_p1"),
        erros_a: getInputValue("erros_a_p1"),
        acertos_c: getInputValue("acertos_c_p1"),
        erros_c: getInputValue("erros_c_p1"),
      },
      p2: {
        acertos_a: getInputValue("acertos_a_p2"),
        erros_a: getInputValue("erros_a_p2"),
        acertos_c: getInputValue("acertos_c_p2"),
        erros_c: getInputValue("erros_c_p2"),
        tipo_d: getInputValue("tipo_d_p2"),
      },
      p3: {
        acertos_a: getInputValue("acertos_a_p3"),
        erros_a: getInputValue("erros_a_p3"),
        acertos_b: getInputValue("acertos_b_p3"),
        acertos_c: getInputValue("acertos_c_p3"),
        erros_c: getInputValue("erros_c_p3"),
        tipo_d: getInputValue("tipo_d_p3"),
      },
      nota_redacao: getInputValue("nota_redacao"),
    };
  }

  // ============================================
  //  Exibição dos resultados
  // ============================================
  function displayResults(results) {
    dom.resultP1.textContent = results.total_p1.toFixed(3);
    dom.resultP2.textContent = results.total_p2.toFixed(3);
    dom.resultP3.textContent = results.total_p3.toFixed(3);
    dom.resultAF.textContent = results.argumento_final.toFixed(3);
  }

  // ============================================
  //  Reset
  // ============================================
  function resetAll() {
    state.selectedAno = null;
    state.selectedCurso = null;

    // Limpa seleções visuais
    document.querySelectorAll(".year-card").forEach((c) => c.classList.remove("selected"));
    document.querySelectorAll(".option-card").forEach((c) => c.classList.remove("selected"));

    // Limpa inputs
    document.querySelectorAll(".score-input").forEach((input) => {
      input.value = 0;
    });

    // Limpa resultados
    dom.resultP1.textContent = "—";
    dom.resultP2.textContent = "—";
    dom.resultP3.textContent = "—";
    dom.resultAF.textContent = "—";

    validateStep1();
    goToStep(1);

    // Reseta tab ativa para P1
    switchTab("p1");
  }

  // ============================================
  //  Tabs
  // ============================================
  function switchTab(tabId) {
    // Atualiza botões
    dom.partTabs.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.tab === tabId);
    });

    // Atualiza painéis
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${tabId}`);
    });
  }

  // ============================================
  //  Event Binding (Delegação de Eventos)
  // ============================================
  function bindEvents() {
    // --- Year selection (event delegation) ---
    dom.yearGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".year-card");
      if (!card) return;

      document.querySelectorAll(".year-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      state.selectedAno = parseInt(card.dataset.ano, 10);
      validateStep1();
    });

    // --- Course selection (event delegation) ---
    document.getElementById("courseSelector").addEventListener("click", (e) => {
      const card = e.target.closest(".option-card");
      if (!card) return;

      document.querySelectorAll(".option-card").forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
      state.selectedCurso = card.dataset.curso;
      validateStep1();
    });

    // --- Navigation ---
    dom.btnToStep2.addEventListener("click", () => goToStep(2));
    dom.btnBackToStep1.addEventListener("click", () => goToStep(1));
    dom.btnBackToStep2.addEventListener("click", () => goToStep(2));
    dom.btnReset.addEventListener("click", resetAll);

    // --- Tabs ---
    dom.partTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".tab");
      if (!tab) return;
      switchTab(tab.dataset.tab);
    });

    // --- Calculate ---
    dom.btnCalculate.addEventListener("click", () => {
      const inputs = collectInputs();
      try {
        const results = calcularResultados(inputs);
        displayResults(results);
        goToStep(3);
      } catch (err) {
        alert(err.message);
      }
    });
  }

  // --- Inicia a aplicação ---
  init();
})();
