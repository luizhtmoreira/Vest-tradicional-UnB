import sys

# --- Constantes e Configurações ---
DADOS_POR_ANO = {
    2024: {"m_p1": 14.525, "dp_p1": 7.257, "m_p2": 59.476, "dp_p2": 21.100, "m_p3": 38.539, "dp_p3": 24.325, "m_redacao": 7.217, "dp_redacao": 2.016},
    2023: {"m_p1": 13.466, "dp_p1": 7.233, "m_p2": 58.479, "dp_p2": 19.030, "m_p3": 32.326, "dp_p3": 21.697, "m_redacao": 7.053, "dp_redacao": 2.152},
    2022: {"m_p1": 19.218, "dp_p1": 8.062, "m_p2": 54.529, "dp_p2": 21.018, "m_p3": 32.704, "dp_p3": 21.903, "m_redacao": 7.236, "dp_redacao": 2.123},
    2019: {"m_p1": 15.680, "dp_p1": 6.260, "m_p2": 59.640, "dp_p2": 18.954, "m_p3": 32.146, "dp_p3": 24.914, "m_redacao": 7.107, "dp_redacao": 1.777},
    2018: {"m_p1": 10.849, "dp_p1": 6.918, "m_p2": 45.527, "dp_p2": 18.171, "m_p3": 30.658, "dp_p3": 22.002, "m_redacao": 7.269, "dp_redacao": 1.712},
    2017: {"m_p1": 12.749, "dp_p1": 7.220, "m_p2": 53.539, "dp_p2": 20.295, "m_p3": 28.347, "dp_p3": 22.736, "m_redacao": 6.794, "dp_redacao": 1.878},
    2016: {"m_p1": 15.480, "dp_p1": 7.267, "m_p2": 38.004, "dp_p2": 16.785, "m_p3": 32.458, "dp_p3": 25.265, "m_redacao": 6.413, "dp_redacao": 1.948},
}

PESOS_CURSO = {
    "humanas": {"p1": 2, "p2": 6, "p3": 5, "redacao": 1.5},
    "exatas":  {"p1": 1, "p2": 4, "p3": 8, "redacao": 1.5}
}

# --- Funções Auxiliares ---
def calcular_total_tipo_c(acertos, erros):
    """Calcula a nota de itens do tipo C com a penalidade."""
    if erros > 0:
        return (acertos * 2) - (erros / 0.667)
    return acertos * 2

def calcular_escore_padronizado(bruto, media, dp):
    """Calcula o escore padronizado (E) multiplicando por 10 a fórmula padrão."""
    return 10 * ((bruto - media) / dp)

def ler_inteiro(mensagem):
    """Lê um inteiro do usuário, facilitando o uso do input."""
    return int(input(mensagem))

def ler_float(mensagem):
    """Lê um float do usuário."""
    return float(input(mensagem))

# --- Fluxo Principal ---
def main():
    ano = ler_inteiro("Qual ano? ")
    curso = input("Seu curso tem peso de humanas ou exatas? ").strip().lower()

    config_ano = DADOS_POR_ANO.get(ano)
    pesos = PESOS_CURSO.get(curso)

    if not config_ano:
        sys.exit(f"Erro: Insira um ano válido ({min(DADOS_POR_ANO.keys())} a {max(DADOS_POR_ANO.keys())})")
    
    if not pesos:
        sys.exit("Erro: Curso inválido. Digite 'humanas' ou 'exatas'.")

    print("\n")

    # --- P1 (Inglês) ---
    print("Parte 1 (Inglês)")
    acertos_a_p1 = ler_inteiro("Quantas tipo A certas: ")
    erros_a_p1 = ler_inteiro("Quantas tipo A erradas: ")
    acertos_c_p1 = ler_inteiro("Quantas tipo C certas: ")
    erros_c_p1 = ler_inteiro("Quantas tipo C erradas: ")
    print("\n")

    total_a_p1 = acertos_a_p1 - erros_a_p1
    total_c_p1 = calcular_total_tipo_c(acertos_c_p1, erros_c_p1)
    
    total_p1 = total_a_p1 + total_c_p1
    escore_p1 = calcular_escore_padronizado(total_p1, config_ano["m_p1"], config_ano["dp_p1"])

    # --- P2 (Humanas) ---
    print("Parte 2 (Humanas)")
    acertos_a_p2 = ler_inteiro("Quantas tipo A certas: ")
    erros_a_p2 = ler_inteiro("Quantas tipo A erradas: ")
    acertos_c_p2 = ler_inteiro("Quantas tipo C certas: ")
    erros_c_p2 = ler_inteiro("Quantas tipo C erradas: ")
    tipo_d_p2 = ler_float("Tipo D: Quanto você acha?: ")
    print("\n")

    total_a_p2 = acertos_a_p2 - erros_a_p2
    total_c_p2 = calcular_total_tipo_c(acertos_c_p2, erros_c_p2)
    
    total_p2 = total_a_p2 + total_c_p2 + tipo_d_p2
    escore_p2 = calcular_escore_padronizado(total_p2, config_ano["m_p2"], config_ano["dp_p2"])

    # --- P3 (Exatas) ---
    print("Parte 3 (Exatas)")
    acertos_a_p3 = ler_inteiro("Quantas tipo A certas: ")
    erros_a_p3 = ler_inteiro("Quantas tipo A erradas: ")
    acertos_b_p3 = ler_inteiro("Quantas tipo B certas: ")
    acertos_c_p3 = ler_inteiro("Quantas tipo C certas: ")
    erros_c_p3 = ler_inteiro("Quantas tipo C erradas: ")
    tipo_d_p3 = ler_float("Tipo D: Quanto você acha?: ")
    print("\n")

    total_a_p3 = acertos_a_p3 - erros_a_p3
    total_b_p3 = acertos_b_p3 * 2
    total_c_p3 = calcular_total_tipo_c(acertos_c_p3, erros_c_p3)
    
    total_p3 = total_a_p3 + total_b_p3 + total_c_p3 + tipo_d_p3
    escore_p3 = calcular_escore_padronizado(total_p3, config_ano["m_p3"], config_ano["dp_p3"])

    # --- Redação ---
    print("Nota da Redação")
    nota_redacao = ler_float("Nota da redação: ")
    escore_redacao = calcular_escore_padronizado(nota_redacao, config_ano["m_redacao"], config_ano["dp_redacao"])
    print("\n")

    # --- Argumento Final ---
    argumento_final = (
        pesos["p1"] * escore_p1 +
        pesos["p2"] * escore_p2 +
        pesos["p3"] * escore_p3 +
        pesos["redacao"] * escore_redacao
    )

    # --- Resultados ---
    print(f"Escore bruto parte 1: {total_p1:.3f}")
    print(f"Escore bruto parte 2: {total_p2:.3f}")
    print(f"Escore bruto parte 3: {total_p3:.3f}")
    print(f"Argumento final: {argumento_final:.3f}")

if __name__ == "__main__":
    main()