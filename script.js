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
