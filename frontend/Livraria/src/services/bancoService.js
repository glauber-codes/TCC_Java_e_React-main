const API_URL = "http://localhost:8080/api/banco";

// Reads the backend error message out of a failed response, falling back to a generic one
async function lerErro(resposta, mensagemPadrao) {
    try {
        const corpo = await resposta.json();
        return corpo?.message || mensagemPadrao;
    } catch {
        return mensagemPadrao;
    }
}

export const bancoService = {
    // Deposita um valor na conta do usuário. Retorna o usuário com o saldo atualizado.
    depositar: async (usuarioId, valor) => {
        const resposta = await fetch(`${API_URL}/deposito`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuarioId, valor })
        });
        if (!resposta.ok) {
            throw new Error(await lerErro(resposta, 'Falha ao realizar o depósito.'));
        }
        return await resposta.json();
    },

    // Retira um valor da conta do usuário. Retorna o usuário com o saldo atualizado.
    sacar: async (usuarioId, valor) => {
        const resposta = await fetch(`${API_URL}/saque`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuarioId, valor })
        });
        if (!resposta.ok) {
            throw new Error(await lerErro(resposta, 'Falha ao realizar o saque.'));
        }
        return await resposta.json();
    },

    // Transfere um valor para outra conta, identificada por número da conta, e-mail OU CPF (informe um dos três).
    transferir: async (usuarioId, valor, { numeroConta, email, cpf } = {}) => {
        const resposta = await fetch(`${API_URL}/transferencia`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                usuarioId,
                valor,
                destinoNumeroConta: numeroConta || null,
                destinoEmail: email || null,
                destinoCpf: cpf || null
            })
        });
        if (!resposta.ok) {
            throw new Error(await lerErro(resposta, 'Falha ao realizar a transferência.'));
        }
        return await resposta.json();
    },

    // Busca o nome do destinatário antes de confirmar uma transferência, para
    // evitar enviar dinheiro para a conta errada por erro de digitação.
    buscarDestinatario: async ({ numeroConta, email, cpf } = {}) => {
        const resposta = await fetch(`${API_URL}/buscar-destinatario`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ numeroConta, email, cpf })
        });
        if (!resposta.ok) {
            throw new Error(await lerErro(resposta, 'Conta de destino não encontrada.'));
        }
        return await resposta.json();
    },

    // Busca o histórico de transações (extrato) de uma conta, mais recente primeiro.
    buscarExtrato: async (usuarioId) => {
        const resposta = await fetch(`${API_URL}/extrato/${usuarioId}`);
        if (!resposta.ok) {
            throw new Error('Falha ao buscar o extrato.');
        }
        return await resposta.json();
    }
};
