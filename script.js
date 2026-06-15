// ── PARTICLES ──
(function(){
  const c = document.getElementById('particles');
  const ctx = c.getContext('2d');
  let W, H, pts = [];
  function resize(){ W = c.width = innerWidth; H = c.height = innerHeight; }
  addEventListener('resize', resize); resize();
  for(let i=0;i<120;i++) pts.push({ x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3, r:Math.random()*1.6+.4, a:Math.random()*.15+.04 });
  function tick(){
    ctx.clearRect(0,0,W,H);
    for(const p of pts){
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(124,111,255,${p.a})`; ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches) tick();
})();

// ── TYPING ──
(function(){
  const el = document.getElementById('typing');
  const phrases = ['AI Developer','Rural Tech Builder','Voice Interface Engineer','Full Stack Developer','Social Impact Builder'];
  let pi=0, ci=0, forward=true;
  function tick(){
    const ph = phrases[pi];
    if(forward){ el.textContent=ph.slice(0,++ci); if(ci===ph.length){forward=false;setTimeout(tick,1400);return} }
    else { el.textContent=ph.slice(0,--ci); if(ci===0){forward=true;pi=(pi+1)%phrases.length} }
    setTimeout(tick, forward?85:40);
  }
  tick();
})();

// ── NAV SCROLL ──
const nav = document.getElementById('nav');
addEventListener('scroll', ()=>{ nav.classList.toggle('scrolled', scrollY>40); }, {passive:true});

// ── SMOOTH SCROLL NAV ──
(function(){
  const links = document.querySelectorAll('.nav-link');
  links.forEach(a=>a.addEventListener('click', e=>{
    e.preventDefault();
    const id = a.getAttribute('href').slice(1);
    document.getElementById(id)?.scrollIntoView({behavior:'smooth', block:'start'});
    document.getElementById('mobile-menu').style.display='none';
  }));
  // Active on scroll
  const sections = [...links].map(l=>document.getElementById(l.getAttribute('href').slice(1))).filter(Boolean);
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        const id = en.target.id;
        links.forEach(l=>l.classList.toggle('active', l.getAttribute('href')==='#'+id));
      }
    });
  },{threshold:0.45});
  sections.forEach(s=>io.observe(s));
})();

// ── HAMBURGER ──
document.getElementById('hamburger').addEventListener('click', ()=>{
  const m = document.getElementById('mobile-menu');
  m.style.display = m.style.display==='block' ? 'none' : 'block';
});

// ── REVEAL ON SCROLL ──
(function(){
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('visible'); io.unobserve(en.target); }});
  },{threshold:0.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
})();

// ── SKILL BARS ──
(function(){
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){ en.target.style.width=en.target.dataset.fill+'%'; io.unobserve(en.target); }
    });
  },{threshold:0.3});
  document.querySelectorAll('.skill-fill').forEach(b=>io.observe(b));
})();

// ── TOAST ──
function showToast(msg){ const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2800); }

// ── COPY EMAIL ──
document.getElementById('copy-email-btn').addEventListener('click',()=>{ navigator.clipboard.writeText('swethathandra65@gmail.com').then(()=>showToast('Email copied!')); });

// ── CONTACT FORM ──
document.getElementById('send-btn').addEventListener('click', ()=>{
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg = document.getElementById('c-message').value.trim();
  const st = document.getElementById('form-status');
  if(!name||!email||!msg){ st.textContent='Please fill all fields.'; st.className='err'; return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ st.textContent='Enter a valid email address.'; st.className='err'; return; }
  st.textContent='Message sent — I\'ll get back to you soon! 🎉'; st.className='ok';
  document.getElementById('c-name').value='';
  document.getElementById('c-email').value='';
  document.getElementById('c-message').value='';
  setTimeout(()=>{ st.textContent=''; }, 5000);
});

// ── MODAL ──
(function(){
  const overlay = document.getElementById('modal-overlay');
  const title = document.getElementById('modal-title');
  const desc = document.getElementById('modal-desc');
  const tech = document.getElementById('modal-tech');
  document.querySelectorAll('.details-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      title.textContent = btn.dataset.title;
      desc.textContent = btn.dataset.desc;
      tech.textContent = '🛠 ' + btn.dataset.tech;
      overlay.classList.add('open');
      document.body.style.overflow='hidden';
    });
  });
  function close(){ overlay.classList.remove('open'); document.body.style.overflow=''; }
  document.getElementById('modal-close').addEventListener('click', close);
  overlay.addEventListener('click', e=>{ if(e.target===overlay)close(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape')close(); });
})();

// ── VIEW PROJECTS ──
document.getElementById('view-projects-btn').addEventListener('click', ()=>{ document.getElementById('projects').scrollIntoView({behavior:'smooth'}); });

// ── RESUME TOAST ──
document.getElementById('resume-btn').addEventListener('click', ()=>showToast('Resume downloading...'));

// ── EXTERNAL LINKS ──
document.querySelectorAll('a[href^="http"]').forEach(a=>{ a.setAttribute('target','_blank'); a.setAttribute('rel','noopener'); });
