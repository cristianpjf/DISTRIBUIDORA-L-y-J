var swiper1 = new Swiper(".mySwiper-1", {
    slidesPerView: 1, // Corregido: era "sliderPerView"
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    }
});

var swiper2 = new Swiper(".mySwiper-2", {
    slidesPerView: 3, // Corregido: era "sliderPerView"
    spaceBetween: 20,
    loop: true,
    loopFillGroupWithBlank: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        0: {
            slidesPerView: 1, // Corregido
        },
        520: {
            slidesPerView: 2, // Corregido
        },
        950: {
            slidesPerView: 3, // Corregido
        },
    }
});

let tabInputs = document.querySelectorAll(".tabInput");

tabInputs.forEach(function(input) {
    input.addEventListener('change', function() {
        let id = input.value; // Corregido: era "ariaValueMax"
        let thisSwiper = document.getElementById('swiper' + id);
        if (thisSwiper && thisSwiper.swiper) {
            thisSwiper.swiper.update();
        }
    });
});
 
//hbjhgjh
document.addEventListener('DOMContentLoaded', function() {
    // Función para activar pestaña por hash
    function activateTabFromHash() {
        const hash = window.location.hash;
        
        // Mapeo de hashes a IDs de pestañas
        const tabMap = {
            '#ropa': 'tab1',
            '#variedad': 'tab2',
            '#adorno': 'tab3',
            '#regalo': 'tab4'
        };
        
        // Verificar si el hash coincide con alguna pestaña
        if (tabMap[hash]) {
            const tabId = tabMap[hash];
            const tab = document.getElementById(tabId);
            
            if (tab) {
                // Activar la pestaña
                tab.checked = true;
                
                // Disparar evento change para que se actualice el contenido
                const event = new Event('change');
                tab.dispatchEvent(event);
                
                // Actualizar Swipers según la pestaña
                setTimeout(() => {
                    switch(hash) {
                        case '#ropa':
                            if (typeof mySwiper1 !== 'undefined') mySwiper1.update();
                            break;
                        case '#variedad':
                            if (typeof mySwiper2 !== 'undefined') mySwiper2.update();
                            break;
                        case '#adorno':
                            if (typeof mySwiper3 !== 'undefined') mySwiper3.update();
                            break;
                        case '#regalo':
                            if (typeof mySwiper4 !== 'undefined') mySwiper4.update();
                            break;
                    }
                }, 300);
                
                console.log(`Pestaña ${hash} activada`);
            }
        }
    }
    
    // Ejecutar cuando se carga la página
    activateTabFromHash();
    
    // También ejecutar cuando cambia el hash
    window.addEventListener('hashchange', activateTabFromHash);
});