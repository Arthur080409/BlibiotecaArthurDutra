const acervo = [
    {
        id: 1,
        titulo:'Metamorfoze',
        autror:'Franz Kafka',
        disponivel: true, 
    },
    {
        id: 2,
        titulo:'Noites Brancas',
        autror:'Fiódor Dostoiévski',
        disponivel: true, 
    },
    {
        id: 2,
        titulo:'Hamlet',
        autror:'William Shakespeare',
        disponivel: true, 
    },
];

const listarTodosLivros = () =>{
    return acervo;
};

module.exports = {listarTodosLivros};