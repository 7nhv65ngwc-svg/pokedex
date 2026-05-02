async function buscarPokrmon(nome) {
    const pokemon = await fetch('https://pokeapi.co/api/v2/pokemon/${nome}')
    .then(res => res.json())
    .catch(err => {
        console.error(err);
        return null;
    })
    return pokemon;
}