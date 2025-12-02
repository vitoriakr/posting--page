// 2. Seletores Essenciais
// 2.1 e 2.2: Seletores para entrada de dados e evento
const formPost = document.querySelector('#form-post'); // Seletor para o evento de submit
const inputTitulo = document.querySelector('#input-titulo');
const inputConteudo = document.querySelector('#input-conteudo');

// 2.3: Seletores para saída de dados (renderização)
const renderizadorTitulo = document.querySelector('#renderizador-titulo');
const renderizadorConteudo = document.querySelector('#renderizador-conteudo');

/**
 * Função assíncrona para lidar com a submissão do formulário.
 * @param {Event} event - O objeto de evento padrão do formulário.
 */
async function handleSubmit(event) {
    // 2.3: Previne o comportamento padrão do formulário (recarregar a página)
    event.preventDefault();

    // Captura os valores atuais dos inputs
    const tituloValue = inputTitulo.value;
    const conteudoValue = inputConteudo.value;
    
    // Reset da área de renderização enquanto espera a resposta
    renderizadorTitulo.innerHTML = 'Enviando...';
    renderizadorConteudo.innerHTML = 'Aguarde, estamos comunicando com a API...';


    // 2.4: Montagem do objeto de dados conforme especificado
    const data = {
        title: tituloValue,
        body: conteudoValue, 
        userId: 1
    };

    // Configurações para o fetch/POST
    const URL_API = 'https://jsonplaceholder.typicode.com/posts';
    
    try {
        // Realiza a requisição POST
        const response = await fetch(URL_API, {
            method: "POST",
            // body: 2.4.1: Converte o objeto JavaScript para uma string JSON
            body: JSON.stringify(data), 
            headers: {
                // Informa à API que o corpo da requisição é um JSON
                "Content-type": "application/json; charset=UTF-8"
            }
        });

        // Verifica se a resposta foi bem-sucedida (status code 200-299)
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }

        // Primeiro then implícito (chamada await response.json()): 
        // Converte a string JSON de resposta em um objeto JavaScript.
        const postCriado = await response.json();

        // Segundo then (simulação de mágica): 
        // 2.3 & 2.4: Renderiza o retorno da API no DOM
        // A API de teste retorna o objeto enviado, adicionando o 'id' (postCriado.id)
        
        renderizadorTitulo.innerHTML = postCriado.title;
        renderizadorConteudo.innerHTML = `Conteúdo: ${postCriado.body} <br><br> (ID Gerado pela API: ${postCriado.id}, User ID: ${postCriado.userId})`;

        // Opcional: Limpar o formulário após o sucesso
        formPost.reset(); 

    } catch (error) {
        // Lidar com erros de rede ou de requisição
        console.error('Ocorreu um erro no fetch:', error);
        renderizadorTitulo.innerHTML = 'Erro ao Postar';
        renderizadorConteudo.innerHTML = `Não foi possível criar o post. Detalhes: ${error.message}`;
    }
}

// 2.2: Adiciona o evento de "addEventListener" para submeter o conteúdo
formPost.addEventListener('submit', handleSubmit);