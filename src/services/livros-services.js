const acervo = [
    {
        id: 1,
        titulo:'Metamorfoze',
        autor:'Franz Kafka',
        disponivel: true, 
    },
    {
        id: 2,
        titulo:'Noites Brancas',
        autor:'Fiódor Dostoiévski',
        disponivel: true, 
    },
    {
        id: 2,
        titulo:'Hamlet',
        autor:'William Shakespeare',
        disponivel: true, 
    },
];

const listarTodosLivros = () =>{
    return acervo;
};

//Lisntando todos Livro por Id
const listarTodosLivros = async () => {
    return acervo;
};

//Buscando Livros por id
const buscarLivrosPorid = async (id) => {
    const livro = acervo.find((l) = )
}



module.exports = {listarTodosLivros};