/**
 * calculos.js
 * 
 * Motor de cálculo do Vest UnB.
 * Espelha exatamente a lógica do vestUnB.py.
 * Este módulo é PURO (sem manipulação de DOM), facilitando
 * testes e reuso futuro (ex: migrar para Node, API, etc).
 */

// --- Constantes e Configurações ---
const DADOS_POR_ANO = {
  2024: { m_p1: 14.525, dp_p1: 7.257, m_p2: 59.476, dp_p2: 21.100, m_p3: 38.539, dp_p3: 24.325, m_redacao: 7.217, dp_redacao: 2.016 },
  2023: { m_p1: 13.466, dp_p1: 7.233, m_p2: 58.479, dp_p2: 19.030, m_p3: 32.326, dp_p3: 21.697, m_redacao: 7.053, dp_redacao: 2.152 },
  2022: { m_p1: 19.218, dp_p1: 8.062, m_p2: 54.529, dp_p2: 21.018, m_p3: 32.704, dp_p3: 21.903, m_redacao: 7.236, dp_redacao: 2.123 },
  2019: { m_p1: 15.680, dp_p1: 6.260, m_p2: 59.640, dp_p2: 18.954, m_p3: 32.146, dp_p3: 24.914, m_redacao: 7.107, dp_redacao: 1.777 },
  2018: { m_p1: 10.849, dp_p1: 6.918, m_p2: 45.527, dp_p2: 18.171, m_p3: 30.658, dp_p3: 22.002, m_redacao: 7.269, dp_redacao: 1.712 },
  2017: { m_p1: 12.749, dp_p1: 7.220, m_p2: 53.539, dp_p2: 20.295, m_p3: 28.347, dp_p3: 22.736, m_redacao: 6.794, dp_redacao: 1.878 },
  2016: { m_p1: 15.480, dp_p1: 7.267, m_p2: 38.004, dp_p2: 16.785, m_p3: 32.458, dp_p3: 25.265, m_redacao: 6.413, dp_redacao: 1.948 },
};

const PESOS_CURSO = {
  humanas: { p1: 2, p2: 6, p3: 5, redacao: 1.5 },
  exatas:  { p1: 1, p2: 4, p3: 8, redacao: 1.5 },
};

// --- Funções de Cálculo ---

/**
 * Calcula a nota dos itens Tipo C com penalidade.
 * Mesma lógica do Python: acertos*2 - erros/0.667 (se erros > 0).
 */
function calcularTotalTipoC(acertos, erros) {
  if (erros > 0) {
    return (acertos * 2) - (erros / 0.667);
  }
  return acertos * 2;
}

/**
 * Calcula o escore padronizado: E = 10 * ((bruto - média) / dp)
 */
function calcularEscorePadronizado(bruto, media, dp) {
  return 10 * ((bruto - media) / dp);
}

/**
 * Calcula todos os resultados a partir dos inputs do usuário.
 * 
 * @param {Object} params - Todos os inputs do formulário.
 * @param {number} params.ano - Ano da prova selecionado.
 * @param {string} params.curso - "humanas" ou "exatas".
 * @param {Object} params.p1 - { acertos_a, erros_a, acertos_c, erros_c }
 * @param {Object} params.p2 - { acertos_a, erros_a, acertos_c, erros_c, tipo_d }
 * @param {Object} params.p3 - { acertos_a, erros_a, acertos_b, acertos_c, erros_c, tipo_d }
 * @param {number} params.nota_redacao - Nota da redação.
 * @returns {Object} Resultados calculados.
 */
function calcularResultados({ ano, curso, p1, p2, p3, nota_redacao }) {
  const config = DADOS_POR_ANO[ano];
  const pesos = PESOS_CURSO[curso];

  if (!config || !pesos) {
    throw new Error("Ano ou curso inválido.");
  }

  // --- P1 (Inglês) ---
  const total_a_p1 = p1.acertos_a - p1.erros_a;
  const total_c_p1 = calcularTotalTipoC(p1.acertos_c, p1.erros_c);
  const total_p1 = total_a_p1 + total_c_p1;
  const escore_p1 = calcularEscorePadronizado(total_p1, config.m_p1, config.dp_p1);

  // --- P2 (Humanas) ---
  const total_a_p2 = p2.acertos_a - p2.erros_a;
  const total_c_p2 = calcularTotalTipoC(p2.acertos_c, p2.erros_c);
  const total_p2 = total_a_p2 + total_c_p2 + p2.tipo_d;
  const escore_p2 = calcularEscorePadronizado(total_p2, config.m_p2, config.dp_p2);

  // --- P3 (Exatas) ---
  const total_a_p3 = p3.acertos_a - p3.erros_a;
  const total_b_p3 = p3.acertos_b * 2;
  const total_c_p3 = calcularTotalTipoC(p3.acertos_c, p3.erros_c);
  const total_p3 = total_a_p3 + total_b_p3 + total_c_p3 + p3.tipo_d;
  const escore_p3 = calcularEscorePadronizado(total_p3, config.m_p3, config.dp_p3);

  // --- Redação ---
  const escore_redacao = calcularEscorePadronizado(nota_redacao, config.m_redacao, config.dp_redacao);

  // --- Argumento Final ---
  const argumento_final = (
    pesos.p1 * escore_p1 +
    pesos.p2 * escore_p2 +
    pesos.p3 * escore_p3 +
    pesos.redacao * escore_redacao
  );

  return {
    total_p1,
    total_p2,
    total_p3,
    escore_p1,
    escore_p2,
    escore_p3,
    escore_redacao,
    argumento_final,
  };
}

/**
 * Retorna os anos disponíveis (ordenados em ordem decrescente).
 */
function getAnosDisponiveis() {
  return Object.keys(DADOS_POR_ANO).map(Number).sort((a, b) => b - a);
}
