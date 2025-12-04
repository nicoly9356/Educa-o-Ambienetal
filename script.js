/**
 * Script para adicionar interatividade e dinamismo com curiosidades ambientais.
 */

// --- 1. LISTA DE CURIOSIDADES AMBIENTAIS PARA O DESTAQUE DINÂMICO ---
const curiosidades = [
    {
        tema: "Reciclagem",
        fato: "Reciclar uma única lata de alumínio economiza energia suficiente para manter uma televisão ligada por três horas!",
    },
    {
        tema: "Água",
        fato: "Para produzir apenas uma camiseta de algodão, são necessários cerca de 2.700 litros de água.",
    },
    {
        tema: "Desperdício",
        fato: "Apenas 1 litro de óleo de cozinha usado descartado incorretamente pode contaminar cerca de 25 mil litros de água.",
    },
    {
        tema: "Biodiversidade",
        fato: "As abelhas são responsáveis pela polinização de cerca de 75% das culturas alimentares que consumimos no mundo.",
    },
    {
        tema: "Decomposição",
        fato: "Uma garrafa plástica pode levar cerca de 450 anos para se decompor, enquanto o vidro pode levar até 4.000 anos.",
    },
    {
        tema: "Florestas",
        fato: "A Floresta Amazônica é responsável por liberar mais de 20 bilhões de litros de água na atmosfera por dia, influenciando o clima de toda a América do Sul.",
    },
];

// --- 2. FUNÇÃO PARA MOSTRAR DETALHES DOS ARTIGOS (ALERTA) ---
function mostrarDetalhes(tema) {
    let mensagem;
    
    switch (tema) {
        case 'reciclagem':
            mensagem = "Você sabia que um vazamento de 1 mm em uma torneira pode desperdiçar mais de 2.000 litros de água por mês? Verifique suas instalações e pratique o uso consciente!";
            break;
        case 'agua':
            mensagem = "Uma única latinha de alumínio economiza energia suficiente para manter uma TV ligada por 3 horas. Comece a separar seu lixo hoje!";
            break;
        default:
            mensagem = "Esta seção seria expandida para mostrar o conteúdo completo do artigo.";
    }
    
    alert(`💡 Dica Rápida: ${mensagem}`);
}


// --- 3. FUNÇÃO PARA GERAR E EXIBIR CURIOSIDADES ALEATÓRIAS ---
function gerarNovaCuriosidade() {
    const elementoCuriosidade = document.getElementById('curiosidade-destaque');
    
    if (elementoCuriosidade) {
        // Escolhe um índice aleatório
        const indiceAleatorio = Math.floor(Math.random() * curiosidades.length);
        const fatoEscolhido = curiosidades[indiceAleatorio];
        
        // Preenche o HTML do bloco de destaque
        elementoCuriosidade.innerHTML = `
            <p><strong>Fato sobre ${fatoEscolhido.tema}:</strong> ${fatoEscolhido.fato}</p>
        `;
    }
}


// --- 4. FUNÇÃO PARA ATUALIZAR RODAPÉ (DATA ATUAL) ---
function atualizarRodapeData() {
    const elementoData = document.getElementById('dataAtual');
    const hoje = new Date();
    const formatoData = { year: 'numeric', month: 'long', day: 'numeric' };
    const dataFormatada = hoje.toLocaleDateString('pt-BR', formatoData);
    
    if (elementoData) {
        elementoData.textContent = `| Acessado em: ${dataFormatada}.`;
    }
}


// --- 5. EXECUÇÃO AO CARREGAR A PÁGINA ---
document.addEventListener('DOMContentLoaded', () => {
    atualizarRodapeData();
    // Exibe a primeira curiosidade logo que a página carrega
    gerarNovaCuriosidade(); 
    console.log("O JavaScript do site de Educação Ambiental está rodando!");
});

