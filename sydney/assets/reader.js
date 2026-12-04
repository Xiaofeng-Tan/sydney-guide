
(function(){
  const body=document.body, bar=document.getElementById('read-all'), chapters=[...document.querySelectorAll('.guide-chapter')];
  body.classList.add('reader','full-guide');
  document.querySelectorAll('.guide-chapter table').forEach(t=>{const box=document.createElement('div');box.className='table-pan';t.before(box);box.append(t);});

  const search=document.getElementById('ref-query'),out=document.getElementById('ref-count'),groups=[...document.querySelectorAll('.ref-group')];
  function filterRefs(){const q=search.value.trim().toLowerCase();let count=0;
    for(const g of groups){let matched=0;for(const li of g.querySelectorAll('li')){
      const ok=!q||(/^\[?\d+\]?$/.test(q)?li.id==='r'+q.replace(/\D/g,''):li.textContent.toLowerCase().includes(q));
      li.hidden=!ok;if(ok)matched++;
    }g.hidden=matched===0;g.open=matched>0&&(!!q||body.classList.contains('full-guide'));count+=matched;}
    out.textContent=q?'找到 '+count+' 条来源':'';
  }
  if(search)search.addEventListener('input',filterRefs);
  let compact=false;
  function density(value){
    compact=value;document.querySelectorAll('details').forEach(t=>{t.open=!compact||(t.matches('.topic')&&t===t.parentElement.querySelector(':scope > .topic'));});
    if(bar){bar.textContent=compact?'展开本章全文':'收起本章详情';bar.setAttribute('aria-expanded',String(!compact));}
  }
  if(bar)bar.onclick=()=>density(!compact);
  if(new URL(location.href).searchParams.get('view')==='compact')density(true);
  function reveal(){const el=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(!el)return;
    if(search&&search.value&&el.closest('.ref-group')){search.value='';filterRefs();}
    for(let n=el;n;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true;el.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',reveal);window.addEventListener('load',reveal);
  // Maps initialized inside hidden chapters get their true size and original bounds on reveal.
  if(window.L&&window.ResizeObserver)L.Map.addInitHook(function(){
    const map=this,box=map.getContainer(),fit=map.fitBounds;let pending;
    map.fitBounds=function(...args){if(!box.clientWidth||!box.clientHeight){pending=args;return this;}return fit.apply(this,args);};
    new ResizeObserver(()=>{if(!box.clientWidth||!box.clientHeight)return;map.invalidateSize({pan:false});if(pending){const args=pending;pending=null;fit.apply(map,args);}}).observe(box);
  });
  let printState=null;window.addEventListener('beforeprint',()=>{if(printState)return;printState={query:search?search.value:"",open:new Set(document.querySelectorAll('details[open]'))};if(search&&search.value){search.value='';filterRefs();}document.querySelectorAll('details').forEach(d=>d.open=true);});
  window.addEventListener('afterprint',()=>{if(!printState)return;if(search)search.value=printState.query;if(search&&search.value)filterRefs();document.querySelectorAll('details').forEach(d=>d.open=printState.open.has(d));printState=null;});
})();
