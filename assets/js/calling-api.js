const url = "https://pokeapi.co/api/v2/pokemon?offset=0&limit=6";
const pokemonOl = document.getElementById('pokemons');
const loadMoreButton = document.getElementById('loadMoreButton');
const limit = 5;
let offset = 0;

loadPokemonItens(offset, limit);

function loadPokemonItens(offset, limit) {

    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHTML = pokemons.map((pokemon) => `
            <li class="pokemon ${pokemon.predominantType}">
                <span class="number">#${pokemon.number}</span>
                <span class="name">${pokemon.name}</span>
        
                <div class="detail">
                    <ol class="types">
                        ${pokemon.types.map((type) => `<li class="types">${type}</li>`).join('')}
                    </ol>
        
                    <img 
                    src=${pokemon.image}
                    alt="${pokemon.name}"
                    />
                </div>
            </li>
        `).join('');
        pokemonOl.innerHTML += newHTML;
    });
    
}

loadMoreButton.addEventListener('click', () => {
    console.log("Offset Antes -> " + offset + " Limit Antes -> " + limit);
    offset += limit;
    console.log("Offset Depois -> " + offset + " Limit Depois -> " + limit)
    loadPokemonItens(offset, limit);
})