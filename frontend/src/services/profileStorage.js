// Persistência do perfil no navegador (LocalStorage).
// O projeto também tem um backend Node.js + MySQL na pasta /backend,
// para rodar localmente; nesta versão publicada, os dados ficam
// salvos no próprio navegador de quem visita.

const STORAGE_KEY = 'perfil-usuario-sync360';

const perfilExemplo = {
    nome_completo: 'Maria Silva',
    data_nascimento: '1995-03-15',
    cep: '50721-260',
    rua: 'Rua Exemplo',
    bairro: 'Torrões',
    cidade: 'Recife',
    estado: 'PE',
    biografia: 'Perfil de demonstração. Edite os campos e clique em Salvar Alterações: os dados ficam guardados neste navegador.',
    foto_perfil: null,
};

export function carregarPerfil() {
    try {
        const salvo = localStorage.getItem(STORAGE_KEY);
        if (salvo) return JSON.parse(salvo);
    } catch (e) {
        console.warn('Não foi possível ler o perfil salvo:', e);
    }
    return { ...perfilExemplo };
}

export function salvarPerfil(perfil) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(perfil));
}
