var swiper = new Swiper(".mySwiper", {
      pagination: {
        el: ".mySwiper .swiper-pagination",
      },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      loop:true,
      autoplay: true
});