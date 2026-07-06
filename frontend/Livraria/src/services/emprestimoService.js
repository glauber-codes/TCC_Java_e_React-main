const API_URL = "http://localhost:8080/api/emprestimo";

async function lerErro(resposta, mensagemPadrao) {
    try {
        const corpo = await resposta.json();
        return corpo?.message || mensagemPadrao;
    } catch {
        return mensagemPadrao;
    }
}

export const emprestimoService = {
    // Simula um empréstimo pelos métodos de juros simples e compostos.
    // valor: valor solicitado (R$)
    // taxaJurosMensal: taxa em porcentagem (ex: 2.5 para 2.5% ao mês)
    // parcelas: número de parcelas mensais
    simular: async (valor, taxaJurosMensal, parcelas) => {
        const resposta = await fetch(`${API_URL}/simular`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ valor, taxaJurosMensal, parcelas })
        });
        if (!resposta.ok) {
            throw new Error(await lerErro(resposta, 'Falha ao simular o empréstimo.'));
        }
        return await resposta.json();
    }
};
