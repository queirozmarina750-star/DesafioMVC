const MusicaModel = require('../models/MusicaModel');


//ListarTodos
function listarTodos (req, res) {
    try {
        const musicas = MusicaModel.listarTodos();
        res.status(200).json(musicas);
    }catch (erro) {
        res.status(500).json({ erro: 'Erro ao listar as músicas' });
    }
}


//BuscarPorId
function buscarPorId(req, res) {
    try{
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ erro: 'ID inválido' });
        }
        const musicas = MusicaModel.buscarPorId(id);
        if (musicas) {
            res.status(200).json(musicas);
        } else {
            res.status(404).json({ erro: 'Música não encontrada' });
        }
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar a música' });
    }
}


//BuscarPorNome
function buscarPorNome(req, res) {
    try {
        const nome = req.params.nome;
        const musicas = MusicaModel.buscarPorNome(nome);
        if (musicas) {
            res.status(200).json(musicas);
        } else {
            res.status(404).json({ erro: 'Música não encontrada' });
        }
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar a música' });
    }
}


//Post
function criar(req, res) {
    try {
        const { autor, link } = req.body;
        if (!autor || !link) {
            return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
        }
        const novaMusica = MusicaModel.criar({ autor, link });
        res.status(201).json(novaMusica);
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao criar a música' });
    }
}


//Put
function atualizar(req,res) {
     try {
        const id = parseInt(req.params.id);
        const {autor, link} = req.body;
        if (isNaN(id)) {
            return res.status(400).json({ erro: 'ID inválido' });
        }
        if (!autor || !link) {
            return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
     }
     const musicaAtualizada = MusicaModel.atualizar(id, { autor, link });
     if (musicaAtualizada) {
        res.status(200).json(musicaAtualizada);
        } else {
            res.status(404).json({ erro: 'Música não encontrada' });
}
     } catch (erro) {
        res.status(500).json({ erro: 'Erro ao atualizar a música' });
     }
}


//Delete
function deleta(req, res) {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ erro: 'ID inválido' });
        }
        const deletado = MusicaModel.deleta(id);
        if (deletado) {
            res.status(200).json({ mensagem: 'Música deletada com sucesso' });
        } else {
            res.status(404).json({ erro: 'Música não encontrada' });
        }
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao deletar a música' });
    }
}

module.exports ={
    listarTodos,
    buscarPorId,
    buscarPorNome,
    criar,
    atualizar,
    deleta,
}