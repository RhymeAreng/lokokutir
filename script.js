var GROUPS = {
  "Popular": [
    ["আজকের অফার কী?", "Placeholder answer: today's offers, with a link to the Offer Zone."],
    ["কম্বো প্যাকেজ আছে?", "Placeholder answer: list of combo deals."]
  ],
  "Delivery": [
    ["ডেলিভারি কতদিনে হয়?", "Placeholder answer: delivery time by area."],
    ["ক্যাশ অন ডেলিভারি আছে?", "Placeholder answer: payment methods."]
  ],
  "Quality": [
    ["আপনাদের ঘি কি খাঁটি?", "Placeholder answer: sourcing and purity details."],
    ["খেজুর কোথা থেকে আসে?", "Placeholder answer: dates sourcing."]
  ],
  "Health": [
    ["বাচ্চাদের জন্য কোন মধু ভালো?", "Placeholder answer: AI-written, from store knowledge."]
  ]
};
var tabsEl = document.getElementById('tabs'), chipsEl = document.getElementById('chips');
var answer = document.getElementById('answer'), input = document.getElementById('input');

function show(q, a){
  document.getElementById('aq').textContent = q;
  document.getElementById('aa').textContent = a;
  answer.hidden = false;
}
function renderChips(group){
  chipsEl.innerHTML = '';
  GROUPS[group].forEach(function(p){
    var b = document.createElement('button');
    b.textContent = p[0];
    b.onclick = function(){ show(p[0], p[1]); };
    chipsEl.appendChild(b);
  });
}
Object.keys(GROUPS).forEach(function(g, i){
  var b = document.createElement('button');
  b.setAttribute('role','tab'); b.textContent = g;
  b.setAttribute('aria-selected', i === 0);
  b.onclick = function(){
    tabsEl.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-selected', x === b); });
    renderChips(g);
  };
  tabsEl.appendChild(b);
});
renderChips('Popular');

function send(){
  var v = input.value.trim();
  if(!v) return;
  show(v, 'Placeholder: this would be the AI-generated answer, grounded in the store knowledge base.');
  input.value = '';
}
document.getElementById('send').onclick = send;
input.addEventListener('keydown', function(e){ if(e.key === 'Enter') send(); });
document.getElementById('close').onclick = function(){ answer.hidden = true; };

var g = document.getElementById('grid');
for(var i = 0; i < 8; i++){
  g.insertAdjacentHTML('beforeend','<div class="card"><div class="ph img">Image</div><p class="t">Product name</p><p class="p">৳ 000</p><button class="add">Add to cart</button></div>');
}

(function initBannerCarousel(){
  var carousel = document.getElementById('banner-carousel');
  var track = document.getElementById('banner-track');
  var prevBtn = document.getElementById('banner-prev');
  var nextBtn = document.getElementById('banner-next');
  var dots = Array.prototype.slice.call(document.querySelectorAll('#banner-dots .banner-dot'));
  if(!carousel || !track || !dots.length) return;

  var slides = Array.prototype.slice.call(track.querySelectorAll('.banner-slide'));
  var total = slides.length;
  var currentIndex = 0;
  var timerId = null;
  var isHovered = false;
  var isFocused = false;
  var isTouching = false;
  var touchStartX = 0;
  var touchStartY = 0;
  var touchDeltaX = 0;
  var touchDeltaY = 0;
  var AUTOPLAY_MS = 5000;

  function render(){
    track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
    slides.forEach(function(slide, idx){
      var active = idx === currentIndex;
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      var cta = slide.querySelector('.banner-cta');
      if(cta) cta.setAttribute('tabindex', active ? '0' : '-1');
    });
    dots.forEach(function(dot, idx){
      var active = idx === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  function stopAutoplay(){
    if(timerId !== null){
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startAutoplay(){
    stopAutoplay();
    if(isHovered || isFocused || isTouching || document.hidden) return;
    timerId = setInterval(function(){
      goTo(currentIndex + 1, false);
    }, AUTOPLAY_MS);
  }

  function goTo(index, resetTimer){
    currentIndex = (index % total + total) % total;
    render();
    if(resetTimer !== false) startAutoplay();
  }

  if(prevBtn) prevBtn.addEventListener('click', function(){ goTo(currentIndex - 1); });
  if(nextBtn) nextBtn.addEventListener('click', function(){ goTo(currentIndex + 1); });

  dots.forEach(function(dot, idx){
    dot.addEventListener('click', function(){
      var target = parseInt(dot.getAttribute('data-slide'), 10);
      goTo(isNaN(target) ? idx : target);
    });
  });

  carousel.addEventListener('keydown', function(e){
    if(e.key === 'ArrowLeft'){
      e.preventDefault();
      goTo(currentIndex - 1);
    } else if(e.key === 'ArrowRight'){
      e.preventDefault();
      goTo(currentIndex + 1);
    }
  });

  carousel.addEventListener('mouseenter', function(){
    isHovered = true;
    stopAutoplay();
  });
  carousel.addEventListener('mouseleave', function(){
    isHovered = false;
    startAutoplay();
  });

  carousel.addEventListener('focusin', function(){
    isFocused = true;
    stopAutoplay();
  });
  carousel.addEventListener('focusout', function(e){
    if(!carousel.contains(e.relatedTarget)){
      isFocused = false;
      startAutoplay();
    }
  });

  carousel.addEventListener('touchstart', function(e){
    if(!e.touches || !e.touches.length) return;
    isTouching = true;
    stopAutoplay();
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchDeltaX = 0;
    touchDeltaY = 0;
  }, { passive: true });

  carousel.addEventListener('touchmove', function(e){
    if(!isTouching || !e.touches || !e.touches.length) return;
    touchDeltaX = e.touches[0].clientX - touchStartX;
    touchDeltaY = e.touches[0].clientY - touchStartY;
  }, { passive: true });

  function endTouch(e){
    if(!isTouching) return;
    isTouching = false;
    if(e && e.changedTouches && e.changedTouches.length){
      touchDeltaX = e.changedTouches[0].clientX - touchStartX;
      touchDeltaY = e.changedTouches[0].clientY - touchStartY;
    }
    if(Math.abs(touchDeltaX) >= 40 && Math.abs(touchDeltaX) > Math.abs(touchDeltaY)){
      goTo(touchDeltaX < 0 ? currentIndex + 1 : currentIndex - 1);
    } else {
      startAutoplay();
    }
    touchDeltaX = 0;
    touchDeltaY = 0;
  }

  carousel.addEventListener('touchend', endTouch, { passive: true });
  carousel.addEventListener('touchcancel', endTouch, { passive: true });

  document.addEventListener('visibilitychange', function(){
    if(document.hidden) stopAutoplay();
    else startAutoplay();
  });

  render();
  startAutoplay();
})();
