class PokemonView {
    constructor() {
        // Elementos principais
        this.pokemonsContainer = document.getElementById('pokemon-container');
        this.loadingElement = document.getElementById('loading');
        this.errorElement = document.getElementById('error');

        // Elementos do Modal
        this.modalOverlay = document.getElementById('modal-overlay');
        this.modalBody = document.getElementById('modal-body');
        this.closeButton = document.getElementById('modal-close-btn');
    }

    // --- Métodos de Feedback (LÓGICA RESTAURADA) ---

    showLoading() {
        this.loadingElement.classList.remove('hidden');
    }

    hideLoading() {
        this.loadingElement.classList.add('hidden');
    }

    showError(message) {
        this.errorElement.textContent = message;
        this.errorElement.classList.remove('hidden');
    }

    hideError() {
        this.errorElement.textContent = ''; // Limpa a mensagem
        this.errorElement.classList.add('hidden');
    }

    // --- Métodos do Modal (Já estavam corretos) ---

    showModal() {
        this.modalOverlay.classList.remove('hidden');
    }

    hideModal() {
        this.modalOverlay.classList.add('hidden');
        this.modalBody.innerHTML = ''; // Limpa o conteúdo
    }

    /**
     * Preenche o corpo do modal com os detalhes do Pokémon.
     */
    renderPokemonDetails(pokemon) {
        const imageUrl = pokemon.sprites.other['official-artwork'].front_default;

        // Cria o HTML para os tipos
        const typesHtml = pokemon.types.map(typeInfo => 
            `<span class="pokemon-tipo">${typeInfo.type.name}</span>`
        ).join('');

        // Cria o HTML para os stats
        const statsHtml = pokemon.stats.map(statInfo => `
            <div class="stat-item">
                <span class="stat-name">${statInfo.stat.name}</span>
                <div class="stat-bar-container">
                    <div class="stat-bar" style="width: ${Math.min(statInfo.base_stat, 100)}%;">
                        ${statInfo.base_stat}
                    </div>
                </div>
            </div>
        `).join('');

        // Monta o HTML final do modal
        this.modalBody.innerHTML = `
            <div class="details-header">
                <h2 class="details-name">${pokemon.name}</h2>
                <p class="details-id">#${pokemon.id}</p>
                <img src="${imageUrl}" alt="${pokemon.name}" class="details-image">
                <div class="details-types">
                    ${typesHtml}
                </div>
            </div>
            
            <div class="details-stats">
                <h3>Base Stats</h3>
                ${statsHtml}
            </div>
        `;
    }

    // --- Métodos de Renderização (Já estavam corretos) ---

    /**
     * Renderiza a lista de Pokémon na tela
     */
    renderPokemons(pokemons) {
        this.pokemonsContainer.innerHTML = '';
        this.hideError(); // Esconde erros antigos

        if (pokemons.length === 0) {
            // Não mostra erro, apenas uma mensagem de "sem resultados"
            this.pokemonsContainer.innerHTML = '<p class="no-results" style="text-align: center; padding: 2rem;">Nenhum Pokémon para exibir.</p>';
            return;
        }

        pokemons.forEach(pokemon => {
            const pokemonCard = this.createPokemonCard(pokemon);
            this.pokemonsContainer.appendChild(pokemonCard);
        });
    }

    /**
     * Cria o elemento HTML para um único card de Pokémon
     */
    createPokemonCard(pokemon) {
        const card = document.createElement('div');
        card.classList.add('pokemon-card');
        
        // Adiciona o ID para o evento de clique
        card.dataset.pokemonId = pokemon.id;

        const imageUrl = pokemon.sprites.other['official-artwork'].front_default;
        const tipoPrincipal = pokemon.types[0].type.name;

        card.innerHTML = `
            <div class="card-imagem">
                <img src="${imageUrl}" alt="Imagem do ${pokemon.name}">
            </div>
            <div class="card-info">
                <h2 class="pokemon-name">${pokemon.name}</h2>
                <p class="pokemon-id">#${pokemon.id}</p>
                <p class="pokemon-tipo">${tipoPrincipal}</p>
            </div>
        `;
        return card;
    }
}