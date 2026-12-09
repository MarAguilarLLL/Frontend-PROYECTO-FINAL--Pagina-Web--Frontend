$(document).ready(function() {

    new WOW().init();
    Fancybox.bind("[data-fancybox]", {});

    $("#btn-menu").click(function() {
        $("#nav-menu").slideToggle();
    });

    $(".accordion-title").click(function () {
        var t = $(this);
        var tp = t.next();

        if (t.hasClass("active")) {
            t.removeClass("active");
            tp.slideUp();
        } else {
            $(".accordion-title").removeClass("active");
            $(".accordion-content").slideUp();

            t.addClass("active");
            tp.slideDown();
        }
    });

    $("#slider-marcas").responsiveSlides({
        auto: true,
        pager: false,
        nav: false,
        speed: 600,
        timeout: 2500
    });

    $("#btn-modal").click(function(e) {
        e.preventDefault();
        $("#modal-promocion").addClass("mostrar");
    });

    $("#cerrar-modal").click(function() {
        $("#modal-promocion").removeClass("mostrar");
    });

    $(window).click(function(event) {
        if (event.target == document.getElementById("modal-promocion")) {
            $("#modal-promocion").removeClass("mostrar");
        }
    });

    $(document).keydown(function(event) {
        if (event.key === "Escape") {
            $("#modal-promocion").removeClass("mostrar");
        }
    });

    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $("#btn-subir").fadeIn();
        } else {
            $("#btn-subir").fadeOut();
        }
    });

    $("#btn-subir").click(function(e) {
        e.preventDefault();
        $("html, body").animate({ scrollTop: 0 }, "slow");
    });

    $("#form-booking").submit(function(e) {
        e.preventDefault();
        var nombre = $("#bk-nombre").val().trim();
        var telefono = $("#bk-telefono").val().trim();
        var servicio = $("#bk-servicio").val();

        if (nombre === "" || telefono === "" || servicio === "") {
            alert("Por favor, complete todos los campos.");
        } else {
            alert("¡Reserva exitosa! Nos pondremos en contacto pronto.");
            $("#form-booking")[0].reset();
        }
    });

    $("#slider-testimonios").responsiveSlides({
        auto: true,
        pager: true,
        nav: false,
        speed: 500,
        timeout: 4000,
        namespace: "callbacks"
    });

    $("#form-contacto").submit(function(e) {
        e.preventDefault();

        var nombre = $("#c-nombre").val().trim();
        var email = $("#c-email").val().trim();
        var mensaje = $("#c-mensaje").val().trim();

        if (nombre === "" || email === "" || mensaje === "") {
            alert("Por favor, complete todos los campos obligatorios (Nombre, Email y Mensaje).");
        } else if (email.indexOf("@") === -1) {
            alert("Por favor, ingrese un correo electrónico válido.");
        } else {
            alert("¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.");
            $("#form-contacto")[0].reset();
        }
    });

    initCarousel("carousel-servicios");
    initCarousel("carousel-testimonios");
    initCarousel("carousel-galeria");
});

function initCarousel(carouselId) {
    const carouselEl = document.getElementById(carouselId);
    if (!carouselEl) return;

    const slideContainerEl = carouselEl.querySelector(".slide-container");
    const slideEl = carouselEl.querySelector(".slide");
    if (!slideContainerEl || !slideEl) return;

    let slideWidth = slideEl.offsetWidth;
    let gap = 20;
    let autoplayInterval;

    window.addEventListener("resize", () => {
        slideWidth = slideEl.offsetWidth;
    });

    const slideObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const slideIndex = entry.target.dataset.slideindex;
                    if (slideIndex !== undefined) {
                        const indicators = carouselEl.querySelectorAll(".slide-indicator");
                        if(indicators.length > 0) {
                            carouselEl.querySelector(".slide-indicator.active").classList.remove("active");
                            if(indicators[slideIndex]) {
                                indicators[slideIndex].classList.add("active");
                            }
                        }
                    }
                }
            });
        },
        { root: slideContainerEl, threshold: 0.5 }
    );

    const slides = carouselEl.querySelectorAll(".slide");
    slides.forEach((slide, index) => {
        slide.dataset.slideindex = index;
        slideObserver.observe(slide);
    });

    const indicators = carouselEl.querySelectorAll(".slide-indicator");
    if(indicators.length > 0) {
        indicators.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                slideContainerEl.scrollLeft = index * (slideWidth + gap);
            });
        });
    }

    function startAutoplay() {
        autoplayInterval = setInterval(() => {
            const maxScrollLeft = slideContainerEl.scrollWidth - slideContainerEl.clientWidth;

            if (slideContainerEl.scrollLeft >= maxScrollLeft - 10) {
                slideContainerEl.scrollLeft = 0;
            } else {
                slideContainerEl.scrollLeft += slideWidth + gap;
            }
        }, 3000);
    }

    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }

    carouselEl.addEventListener('mouseenter', stopAutoplay);
    carouselEl.addEventListener('mouseleave', startAutoplay);

    startAutoplay();
}