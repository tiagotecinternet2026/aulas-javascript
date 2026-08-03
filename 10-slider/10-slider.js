'use strict';

// Criando/configurando objeto de opções para o slider
const opcoes = {
    type: 'loop',
    autoplay: true,
    interval: 5000,
    pagination: false,

    // Design responsivo
    perPage: 3,
    gap: "1rem",
    breakpoints: {
        800: { perPage: 2 },
        600: { perPage: 1 }
    }
};

// Criando e guardando o slider em memória
const slider = new Splide('.splide', opcoes);

// Ativando
slider.mount();