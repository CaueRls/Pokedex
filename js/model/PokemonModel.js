

class PokemonModel {
     constructor() {
         this.pokemons = [];
     }

     getPokemons() {
         return this.pokemons;
     }

     setPokemons(newPokemons) {
         this.pokemons = newPokemons;
     }

     getTotalPokemons() {
         return this.pokemons.length;
     }

     /**
      * NOVO MÉTODO
      * Encontra um Pokémon na lista 'this.pokemons' pelo seu ID.
      * @param {string | number} id - O ID do Pokémon a ser encontrado.
      * @returns {object | undefined} O objeto do Pokémon, ou undefined se não for encontrado.
      */
     getPokemonById(id) {
         // Usamos '==' em vez de '===' porque o data-id do HTML virá como
         // string, enquanto o ID do Pokémon pode ser um número.
         return this.pokemons.find(pokemon => pokemon.id == id);
     }
}