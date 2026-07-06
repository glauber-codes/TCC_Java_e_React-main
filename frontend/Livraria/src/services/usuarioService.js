const API_URL = "http://localhost:8080/api/usuarios";

// Reads the backend's { "message": "..." } error body, falling back to a generic message
async function lerErro(resposta, mensagemPadrao) {
    const textoCru = await resposta.text();
    try {
        const corpo = JSON.parse(textoCru);
        return corpo?.message || mensagemPadrao;
    } catch {
        return mensagemPadrao;
    }
}

export const usuarioService = {
    // 1. Fetch all accounts (good for testing if our DB is working)
    buscarTodos: async () => {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error("Falha ao buscar usuários no servidor.");
        }
        return await response.json();
    },
    // 2. Register a new user account
    criarUsuario: async (dadosUsuario) => {
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosUsuario)
        });
        if (!resposta.ok) {
            throw new Error(await lerErro(resposta, `Falha ao registrar usuário (status ${resposta.status}).`));
        }
        return await resposta.json();
    },

    // 2b. Log in by checking email + password against the server
    login: async (email, senha) => {
        const resposta = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha })
        });
        if (!resposta.ok) {
            throw new Error(await lerErro(resposta, 'Email ou senha incorretos.'));
        }
        return await resposta.json();
    },

    // 3. Update profile settings (name, email, password) - requires current password
    atualizarPerfil: async (id, { nomeCompleto, email, senhaAtual, novaSenha }) => {
        const resposta = await fetch(`${API_URL}/${id}/perfil`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nomeCompleto, email, senhaAtual, novaSenha })
        });
        if (!resposta.ok) {
            throw new Error(await lerErro(resposta, 'Falha ao atualizar o perfil.'));
        }
        return await resposta.json();
    },

    // 4. Delete account
    deletarUsuario: async (id) => {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
    }
};