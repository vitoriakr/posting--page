# ✍️ Posting Page - Simulação de Criação de Post (Fetch API)

[![Badge: Status do Projeto](https://img.shields.io/badge/Status-Concluído-brightgreen)](https://github.com/nomedeusuario/posting--page)
[![Badge: Tecnologias](https://img.shields.io/badge/Tecnologias-HTML%20%7C%20CSS%20%7C%20JavaScript-orange)](https://developer.mozilla.org/pt-BR/docs/Web)

## 📌 Descrição do Projeto

Este projeto é um desafio prático de Front-end para simular a criação de um post em uma rede social (similar a Facebook ou LinkedIn). A aplicação consiste em uma página web estática que utiliza **JavaScript puro** para realizar uma comunicação `POST` com uma API externa.

O principal objetivo é demonstrar a proficiência na "família completa do front-end" (HTML, CSS e JavaScript), focando na manipulação do DOM e no consumo de serviços REST com a função `fetch()`.

## 🚀 Tecnologias Utilizadas

| Tecnologia | Descrição |
| :--- | :--- |
| **HTML5** | Estruturação semântica da página e do formulário. |
| **CSS3** | Estilização básica e responsiva para melhor usabilidade. |
| **JavaScript (ES6+)** | Lógica de negócio, manipulação do DOM, e chamada à API. |
| **JSON Placeholder** | API de testes utilizada para simular o endpoint de `POST`. |

## 🛠️ Requisitos e Funcionalidades

Todos os requisitos mínimos do desafio foram atendidos:

### Entrada de Dados (HTML)
* Formulário (`<form>`) contendo:
    * Um `input` para o **Título do Post**.
    * Um `textarea` para o **Conteúdo** (`body`).
    * Um `button` do tipo `submit` para enviar a requisição.

### Saída de Dados / Renderização (HTML)
* Elementos dedicados (ex: `<h2>`, `<p>`) com `id`s específicos (`#renderizador-titulo`, `#renderizador-conteudo`) para exibir o retorno da API.

### Lógica (JavaScript)
* **Seletores**: Captura de todos os elementos necessários do DOM.
* **Evento `submit`**: Adicionado ao formulário para controle da submissão.
* **`event.preventDefault()`**: Uso obrigatório para prevenir o comportamento padrão do formulário.
* **Montagem do Objeto**: Criação do `payload` de dados com a estrutura:
    ```javascript
    const data = {
        title: titulo.value,
        body: conteudo.value, 
        userId: 1
    }
    ```
* **Requisição `fetch`**: Uso de `fetch()` com o método `POST` para a URL `https://jsonplaceholder.typicode.com/posts`.
    * Configuração do `body` com `JSON.stringify(data)`.
    * Configuração do `headers` com `"Content-type": "application/json; charset=UTF-8"`.
* **Renderização Final**: Exibição dos dados retornados pela API na área de saída (`then`/`await` para renderização).

## 📥 Como Abrir e Rodar o Projeto

Você pode executar o projeto de forma rápida e simples:

1.  **Clone o Repositório:**
    ```bash
    git clone [https://github.com/nomedeusuario/posting--page.git](https://github.com/nomedeusuario/posting--page.git)
    ```
2.  **Acesse a Pasta:**
    ```bash
    cd posting--page
    ```
3.  **Abra no Navegador:**
    * Clique com o botão direito no arquivo `index.html` e selecione **"Abrir com"** > Seu navegador preferido.
    * **Ou**, se você usa o VS Code, utilize a extensão **Live Server** para abrir o arquivo.

## 🔗 Link para o Desafio (Opcional)

Este projeto foi desenvolvido como parte do desafio da plataforma [Nome da Plataforma/Curso, ex: DIO].

---
*Este `README.md` foi gerado por Gemini, um modelo de IA, para o desafio `posting--page`.*
