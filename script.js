const projetos = [
    {
        nome: "Site Institucional",
        descricao: "Desenvolvimento de um site utilizando HTML e CSS.",
        link: "#"
    },
    {
        nome: "Calculadora em JavaScript",
        descricao: "Projeto simples utilizando lógica de programação.",
        link: "#"
    },
    {
        nome: "Formulário de Cadastro",
        descricao: "Criação de formulário com HTML, CSS e validação básica.",
        link: "#"
    }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
        <h3>${projeto.nome}</h3>
        <p>${projeto.descricao}</p>
        <a href="${projeto.link}">Ver projeto</a>
    `;

    lista.appendChild(div);
});