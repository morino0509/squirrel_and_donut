'use strict';

{


$(".openbtn").click(function(){
    $(this).toggleClass('active');
    $(".drawer").toggleClass('active');
});

$(".drawer a").click(function(){
    $(".drawer").removeClass('active');
    $(".openbtn").removeClass('active');
});






$(function() {
  $('.main2').slick({
    fade: true,
    speed: 2500,
    autoplay: true,
    autoplaySpeed: 6000,
    arrows: false,
    dots: false,
    pauseOnHover: false
  });
});



document.addEventListener("DOMContentLoaded", function () {

  const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

      if (entry.isIntersecting) {
        entry.target.classList.add("is-show");
      }

    });

  });

  const elements = document.querySelectorAll(
    ".fade-up, .fade-left, .fade-right"
  );

  elements.forEach(function(el) {
    observer.observe(el);
  });

});

window.addEventListener("load", function(){

  const loading = document.getElementById("loading");

  setTimeout(function(){
    loading.classList.add("fade-out");
  }, 500);

});












const goodsImg = document.querySelectorAll('.goods-img');
const modal = document.querySelector('.modal');
const modalItem = document.querySelectorAll('.modal__item');
const closeBtn = document.querySelector('.close');
const modalBg = document.querySelector('.modal-bg');

goodsImg.forEach((img,index)=>{

  img.addEventListener('click',()=>{

    modal.classList.add('open');
    closeBtn.classList.add('open');
    modalItem[index].classList.add('open');

  });

});

function closeModal(){

  modal.classList.remove('open');
  closeBtn.classList.remove('open');

  modalItem.forEach(item=>{
    item.classList.remove('open');
  });

}

closeBtn.addEventListener('click',(e)=>{
  e.stopPropagation();
  closeModal();
});

modalBg.addEventListener('click',(e)=>{
  e.stopPropagation();
  closeModal();
});


}

