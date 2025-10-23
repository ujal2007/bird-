document.addEventListener('DOMContentLoaded', async () => {
  // Load content JSON
  async function safeFetch(path){ try{ const r=await fetch(path); if(!r.ok) return null; const ct=r.headers.get('content-type')||''; return ct.includes('application/json')?r.json():r.text(); }catch(e){console.error('fetch',path,e);return null;} }
  const content = await safeFetch('data/content.json');
  if(content){
    document.getElementById('aboutText')?.insertAdjacentHTML('beforeend', content.aboutHTML || content.about || '');
    document.getElementById('aboutTextFull')?.insertAdjacentHTML('beforeend', content.aboutHTML || content.about || '');
    document.getElementById('conservationText')?.insertAdjacentHTML('beforeend', content.conservationHTML || content.conservation || '');
    document.getElementById('resourcesContent')?.insertAdjacentHTML('beforeend', content.resourcesHTML || content.resources || '');
    if(content.itineraries){
      const el = document.getElementById('itineraries');
      if(el) el.innerHTML = content.itineraries.map(it=>`<div class="card"><h4>${it.title}</h4><p class="small">${it.summary}</p><details><summary>Day-by-day</summary><div class="itinerary">${it.details}</div></details></div>`).join('');
    }
  }
  // Mobile menu
  const menuToggle=document.getElementById('menuToggle'), nav=document.querySelector('.main-nav');
  menuToggle?.addEventListener('click', ()=>{ if(nav.style.display==='flex'){nav.style.display='none'}else{nav.style.display='flex';nav.style.flexDirection='column';nav.style.padding='0.75rem';} });
  // enable audio after gesture (no audio provided)
  function enableAudio(){ const a=document.getElementById('bgAudio'); if(a){ a.play().catch(()=>{}); } window.removeEventListener('click', enableAudio); window.removeEventListener('keydown', enableAudio); }
  window.addEventListener('click', enableAudio); window.addEventListener('keydown', enableAudio);
});
