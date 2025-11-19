class PokemonController {
    constructor(model, view, service) {
        this.model = model;
        this.view = view;
        this.service = service;

        this.formPesquisa = document.getElementById('form-pesquisa');
        this.inputPesquisa = document.getElementById('input-pesquisa');
    }

    async init() {
        this.bindEvents();
        await this.loadInitialPokemon();
    }

    /**
     * Liga os ouvintes de eventos
     */
    bindEvents() {
        // Evento do formulário
        this.formPesquisa.addEventListener('submit', this.handleSearch.bind(this));

        // Eventos do Modal
        this.view.pokemonsContainer.addEventListener('click', this.handleCardClick.bind(this));
        this.view.closeButton.addEventListener('click', this.handleCloseModal.bind(this));
        this.view.modalOverlay.addEventListener('click', this.handleOverlayClick.bind(this));
    }

    /**
     * Carrega a lista inicial de Pokémon
     */
    async loadInitialPokemon() {
        // LÓGICA RESTAURADA AQUI
        try {
            this.view.showLoading();
            this.view.hideError();

            // 1. Pega dados do Service
            const pokemons = await this.service.getPokemons();
            
            // 2. Atualiza o Model
            this.model.setPokemons(pokemons);
            
            // 3. Pega dados do Model e manda a View renderizar
            this.view.renderPokemons(this.model.getPokemons());

            console.log(`Pokémons iniciais carregados: ${this.model.getTotalPokemons()}`);

        } catch (error) {
            this.view.showError('Erro ao carregar lista de Pokémon.');
            console.error(error);
        } finally {
            this.view.hideLoading();
        }
    }

    /**
     * Lida com o evento de submit do formulário de pesquisa
     */
    async handleSearch(event) {
        // LÓGICA RESTAURADA AQUI
        event.preventDefault(); // Impede o recarregamento da página

        const nomePokemon = this.inputPesquisa.value.trim();
        if (!nomePokemon) return; // Não faz nada se o input estiver vazio

        this.view.showLoading();
        this.inputPesquisa.value = ''; // Limpa o input

        try {
            // 1. Pega o Pokémon (objeto único) do Service
            const pokemon = await this.service.searchPokemon(nomePokemon);
            
            // 2. Atualiza o Model (colocando o objeto único em um array)
            this.model.setPokemons([pokemon]);
            
            // 3. Manda a View renderizar (agora com apenas 1 item)
            this.view.renderPokemons(this.model.getPokemons());

        } catch (error) {
            this.view.showError(error.message);
            // Limpa o container se der erro
            this.model.setPokemons([]); // Esvazia o modelo
            this.view.renderPokemons(this.model.getPokemons()); // Renderiza o vazio
        } finally {
            this.view.hideLoading();
        }
    }

    // --- MÉTODOS PARA O MODAL (Estes já estavam corretos) ---

    /**
     * Lida com o clique no container de cards (Event Delegation)
     */
    handleCardClick(event) {
        const card = event.target.closest('.pokemon-card');
        if (!card) return;

        const pokemonId = card.dataset.pokemonId;
        const pokemon = this.model.getPokemonById(pokemonId);

        if (pokemon) {
            this.view.renderPokemonDetails(pokemon);
            this.view.showModal();
        }
    }

    /**
     * Lida com o clique no botão de fechar (X)
     */
    handleCloseModal() {
        this.view.hideModal();
    }

    /**
     * Lida com o clique no fundo (overlay)
     */
    handleOverlayClick(event) {
        if (event.target === this.view.modalOverlay) {
            this.view.hideModal();
        }
    }
}