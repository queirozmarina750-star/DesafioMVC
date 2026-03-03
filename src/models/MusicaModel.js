let musicas = [
    { id: 1, nome: ' Kevin Costner & Modern West', link: 'https://www.youtube.com/watch?v=6YEHu4ErEWc&list=PL3HHaEUegyKeQjAxmzunbMseV3WzZ3790&#39' },
    { id: 2, nome: 'Joshua Holiday', link: 'https://www.youtube.com/watch?v=t2xjbuoRsSE&list=PL3HHaEUegyKeQjAxmzunbMseV3WzZ3790&index=2&#39' },
    { id: 3, nome: 'ChrisStapleton', link: 'https://www.youtube.com/watch?v=l6_w3887Rwo&list=PL3HHaEUegyKeQjAxmzunbMseV3WzZ3790&index=5&#39' }
];

let proximoId = 4;

//Gets

function listarTodos() {
    return musicas;
}

function buscarPorId(id) {
    return musicas.find(m => m.id === id);
}

function buscarPorNome(nome) {
    return musicas.find((m) => m.nome.toLowerCase() === nome.toLowerCase());
}

//Post

function criar(dados) {
    const novaMusica = {
        id: proximoId++,
        autor: dados.autor,
        link: dados.link,
    };
    musicas.push(novaMusica);
    return novaMusica;
}

//Put

function atualizar(id, dados) {
    const indice = musicas.findIndex(m => m.id === id);
    if (indice === -1){
        return null;
    }

    musicas[indice] = {
        id,
        autor: dados.autor,
        link: dados.link,
    };
    return musicas[indice];
}
   
//Delete

function deleta(id) {
    const indice = musicas.findIndex(m => m.id === id);
    if (indice === -1) {
        return false;
    }

    musicas.splice(indice, 1);
    return true;
}

module.exports = {
    listarTodos,
    buscarPorId,
    buscarPorNome,
    criar,
    atualizar,
    deleta,
};