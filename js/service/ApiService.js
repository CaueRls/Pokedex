

class ApiService {
     constructor() {
    this.baseURL = `https://pokeapi.co/api/v2`; 
    }

     /**
      * Busca a lista inicial de Pokémon (com detalhes)
      * Retorna um ARRAY de objetos Pokémon
      */
     async getPokemons(limit = 20) {
         try {
         // 1. Busca a lista simples (nome e url)
         const response = await fetch(`${this.baseURL}/pokemon?limit=${limit}`);
         if (!response.ok) {
             throw new Error(`Erro ao buscar a lista de Pokémons`);
         }
         const data = await response.json(); // { results: [{name, url}, ...] }

         // 2. Busca os detalhes de CADA pokémon em paralelo
         const promises = data.results.map(pokemon => 
             fetch(pokemon.url).then(res => res.json())
         );

         // 3. Espera todas as buscas terminarem
         const pokemonsCompletos = await Promise.all(promises);
         return pokemonsCompletos;

         } catch (error) {
         console.error(`Erro em getPokemons:`, error);
         throw error; // Propaga o erro para o Controller
         }
     }

     /**
      * Busca um ÚNICO Pokémon pelo nome ou ID
      * Retorna um ÚNICO objeto Pokémon
      */
     async searchPokemon(nomeOuId) {
         try {
         const response = await fetch(`${this.baseURL}/pokemon/${nomeOuId.toLowerCase()}`);
         if (!response.ok) {
             throw new Error(`Pokémon não encontrado.`);
         }
         const data = await response.json();
         return data; 

         } catch (error) {
         console.error(`Erro em searchPokemon:`, error);
         throw error; // Propaga o erro para o Controller
         }
     }
}