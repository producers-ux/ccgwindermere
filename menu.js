(function(){
  var h=document.querySelector('header'); if(!h) return;
  var hdr=h.querySelector('.hdr'); if(!hdr) return;
  var items=[["Find space","/listings.html"],["Expertise","/#sectors"],["Startups","/startups.html"],["Brand to space","/brand-to-space.html"],["Capabilities","/concepts.html"],["Toolkit","/#toolkit"],["Good Bones","/journal.html"],["Capital","/#capital"],["Kate Pawlicki Bourne","/#kate"],["Speaking and press","/speaking.html"],["Contact","/#contact"]];
  var tools=[["Compare properties","/compare.html"],["My shortlist","/shortlist.html"]];
  var btn=document.createElement('button'); btn.className='menu-btn'; btn.type='button';
  btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-controls','mnav');
  btn.innerHTML='<span>Menu</span><i aria-hidden="true"><b></b><b></b><b></b></i>';
  var nav=document.createElement('nav'); nav.className='mnav'; nav.id='mnav'; nav.setAttribute('aria-label','Site menu');
  var html=items.map(function(x){return '<a href="'+x[1]+'">'+x[0]+'</a>'}).join('');
  html+='<span class="mnav-label">Buyer and tenant tools</span>'+tools.map(function(x){return '<a class="mtool" href="'+x[1]+'">'+x[0]+'</a>'}).join('');
  html+='<a class="mnav-call" href="tel:+18442248326">Call 1-844-CCG-TEAM</a>';
  html+='<a class="mnav-w" href="https://windermeresoutherncalifornia.com/commercial" target="_blank" rel="noopener"><img src="/windermere-commercial-white.png" alt="Windermere Commercial"></a>';
  nav.innerHTML=html;
  var w=hdr.querySelector('a:has(> .hdr-logo)')||null;
  if(w) hdr.insertBefore(btn,w); else hdr.appendChild(btn);
  document.body.appendChild(nav);
  function set(open){
    document.body.classList.toggle('menu-open',open);
    btn.setAttribute('aria-expanded',open?'true':'false'); btn.firstChild.textContent=open?'Close':'Menu';
    if(open){var r=h.getBoundingClientRect(); document.documentElement.style.setProperty('--mnav-top',Math.round(r.bottom)+'px');}
  }
  btn.addEventListener('click',function(){set(!document.body.classList.contains('menu-open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a')) set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') set(false)});
  window.addEventListener('resize',function(){if(innerWidth>1080) set(false)});
})();
