var typed = new Typed("#typed", {
    strings: ["Developer", "Designer", "Photographer", "Freelancer" ],
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 1000,
    startDelay: 500,
    loop: true
  });



  document.addEventListener('DOMContentLoaded', function() {
    function animateCounter(id, start, end, duration) {
      let obj = document.getElementById(id);
      let current = start;
      let range = end - start;
      let increment = end > start ? 1 : -1;
      let step = Math.abs(Math.floor(duration / range));
      let timer = setInterval(function() {
        current += increment;
        obj.textContent = current;
        if (current == end) {
          clearInterval(timer);
        }
      }, step);
    }
  
    animateCounter("counter1", 0, 232, 3000);
    animateCounter("counter2", 0, 521, 3000);
    animateCounter("counter3", 0, 1463, 3000);
    animateCounter("counter4", 0, 15, 3000);
  });




$(document).ready(function() {
    var $grid = $('.grid').masonry({
        itemSelector: '.grid-item',
        columnWidth: '.grid-item',
        percentPosition: true
    });
    $grid.imagesLoaded().progress(function() {
        $grid.masonry('layout');
    });
});


var swiper = new Swiper('.swiper', {
  loop: true,
  slidesPerView: 1,
  centeredSlides: true,
  pagination: {
      el: '.swiper-pagination',
      clickable: true,
  },
  autoplay: {
      delay: 3000,
      disableOnInteraction: false,
  }
});




window.onscroll = function(){
  scrollFunction();
};

function scrollFunction() {
  var mybutton = document.getElementById("ttpbtn");
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

function ScrollTop(){
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}