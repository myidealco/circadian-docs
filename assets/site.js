(function(){
  var btn=document.querySelector('.menu-btn'),side=document.querySelector('.side');
  if(btn&&side)btn.addEventListener('click',function(){var o=side.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
  var f=document.getElementById('sidefilter');
  if(f)f.addEventListener('input',function(){var q=f.value.trim().toLowerCase(),n=0;
    document.querySelectorAll('.side li').forEach(function(li){var a=li.querySelector(':scope>a');if(!a)return;var m=!q||a.textContent.toLowerCase().indexOf(q)>-1;
      if(li.querySelector('ul')&&!m){m=[].some.call(li.querySelectorAll('li a'),function(x){return x.textContent.toLowerCase().indexOf(q)>-1})}
      li.style.display=m?'':'none';if(m)n++});
    document.querySelector('.nomatch').style.display=n?'none':'block'});
  var s=document.getElementById('q'),r=document.getElementById('results');
  if(s&&r&&window.SEARCH_INDEX){
    var base=document.documentElement.dataset.base||'';
    s.addEventListener('input',function(){var q=s.value.trim().toLowerCase();if(q.length<2){r.classList.remove('open');r.innerHTML='';return}
      var words=q.split(/\s+/),hits=[];
      window.SEARCH_INDEX.forEach(function(p){var t=p.t.toLowerCase(),b=p.b.toLowerCase(),sc=0;
        words.forEach(function(w){if(t.indexOf(w)>-1)sc+=5;if(b.indexOf(w)>-1)sc+=1;else if(t.indexOf(w)<0)sc-=100});
        if(sc>0)hits.push([sc,p])});
      hits.sort(function(a,b){return b[0]-a[0]});
      r.innerHTML=hits.slice(0,8).map(function(h){var p=h[1],i=p.b.toLowerCase().indexOf(words[0]),ex=i>-1?p.b.slice(Math.max(0,i-40),i+90):p.b.slice(0,110);
        return '<a href="'+base+p.u+'">'+p.t+'<small>'+ex.replace(/</g,'&lt;')+'…</small></a>'}).join('')||'<a href="#" tabindex="-1">No results</a>';
      r.classList.add('open')});
    document.addEventListener('click',function(e){if(!e.target.closest('.search'))r.classList.remove('open')});
    s.addEventListener('keydown',function(e){if(e.key==='Escape'){r.classList.remove('open');s.blur()}});
  }
  document.querySelectorAll('[data-hint]').forEach(function(i){i.setAttribute('placeholder',i.dataset.hint)});
  var form=document.getElementById('supportform');
  if(form){
    var cat=document.getElementById('f-cat'),subj=document.getElementById('f-subject'),store=document.getElementById('f-store');
    var touched=false;subj.addEventListener('input',function(){touched=true});
    cat.addEventListener('change',function(){if(!touched&&cat.value)subj.value='Circadian support: '+cat.value});
    form.addEventListener('submit',function(){if(store&&store.value&&!/^https?:\/\//i.test(store.value))store.value='https://'+store.value.replace(/^\/+/,'')});
    if(/[?&]sent=1/.test(location.search)){var st=document.getElementById('formstatus');st.className='notice notice--sla form-status show';st.textContent='Thank you. We received your request and sent a confirmation to your email. We reply within 2 business days (Monday to Friday, Athens time).';st.scrollIntoView()}
  }
})();
