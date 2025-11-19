

document.addEventListener('DOMContentLoaded', () => {

    // 1. Instancia todas as peças
    const appModel = new PokemonModel();
    const appView = new PokemonView();
    const appService = new ApiService();

    // 2. Injeta as dependências no Controller
    const appController = new PokemonController(appModel, appView, appService);

    // 3. Inicia a aplicação (agora de forma segura)
    appController.init();
    
});