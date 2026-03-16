const livrosServices = require('../services/livros-services');

const listarLivros = async (req, res) => {
    try{
        const livros = await livrosServices.listarTodosLivros();
        res.status(200).json({total: livros.length, livros})
    } catch (error) {
        res.status(500).json({error: "Erro Interno ao Listar"});
    }
};

module.exports = {listarLivros};