'use strict';

const find = s => document.querySelector(s);
const nav = find('#nav'), toggle = find('#toggle');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  toggle.querySelector('use').setAttribute('href', open ? '#close' : '#menu');
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('header').addEventListener('focusout', e => {
  if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenu(false);
});
matchMedia('(max-width:1020px)').addEventListener('change', () => setMenu(false));

const anchors = Array.from(nav.querySelectorAll('a'));
const sections = [...anchors.map(a => find(a.hash)), find('#contact')];
let currentSection, ticking = false;
function syncLocation() {
  ticking = false;
  const threshold = find('header').offsetHeight + Math.min(innerHeight * .24,180);
  let active = 0;
  sections.forEach((section, idx) => { if (section.getBoundingClientRect().top <= threshold) active = idx; });
  if (active === currentSection) return;
  currentSection = active;
  anchors.forEach((a,idx) => {
    if (idx === active) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
function queueHighlight() {
  if (!ticking) requestAnimationFrame(syncLocation);
  ticking = true;
}
addEventListener('scroll',queueHighlight,{passive:true});
addEventListener('resize',queueHighlight);
syncLocation();

const dialog = find('#details'), body = find('#detail-body');
document.querySelectorAll('.study').forEach(button => button.onclick = () => {
  const template = document.getElementById(button.dataset.study);
  body.replaceChildren(template.content.cloneNode(true));
  dialog.showModal();
  dialog.scrollTop = 0;
});
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
});

const common = 'Chakraborty, Jayanta and Kumar, Jitendra and Tripathi, Anurag and Sen, Maitraye and Ketterhagen, William';
const references = {
  Mahto2025: ['2025','457','120903', 'Mahto, Lokeshwar and '+common],
  Mahto2024: ['2024','436','119466', 'Mahto, Lokeshwar and De, Tarun and '+common]
};
document.querySelectorAll('.cite').forEach(button => {
  let timer;
  const label = button.querySelector('span');
  label.setAttribute('aria-live','polite');
  button.addEventListener('click', async () => {
    const key = button.dataset.key;
    const [year, volume, number, author] = references[key];
    const title = button.closest('.paper').querySelector('h3').textContent;
    const entry = ['@article{'+key+',','  author = {'+author+'},','  title = {{'+title+'}},','  journal = {Powder Technology},','  year = {'+year+'},','  volume = {'+volume+'},','  pages = {'+number+'},','  doi = {10.1016/j.powtec.'+year+'.'+number+'}','}'].join('\n');
    try {
      await navigator.clipboard.writeText(entry);
      label.textContent = 'BibTeX copied';
      clearTimeout(timer);
      timer = setTimeout(() => { label.textContent = 'Copy BibTeX'; },2200);
    } catch {
      const heading = document.createElement('h2');
      heading.id = 'detail-title';
      heading.textContent = 'BibTeX citation';
      const field = document.createElement('textarea');
      field.readOnly = true; field.value = entry;
      field.setAttribute('aria-label','Select and copy the citation');
      body.replaceChildren(heading,field);
      dialog.showModal();
      field.focus(); field.select();
    }
  });
});

// The visual uses an orthographic 3D cutaway with a small animated stream.
// Particle motion is illustrative. There is no calibrated simulation in the browser.
function animateHopper() {
  const canvas = find('#flow'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const control = find('#motion'), reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let seed = 13456;
  function random() {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const colors = [
    ['#ffe6a5','#ff9704','#c64202','#6f2408'],['#ffd888','#ff7902','#c73102','#701506'],
    ['#ffb474','#fa5000','#b62a00','#741702'],['#b8e3ff','#3689ff','#0048be','#031b53'],
    ['#ffffff','#c3e2ff','#6e91bf','#25487b'], ['#ffcb74','#e95d00','#9b2400','#471103']
  ];
  const sprites = colors.map(stops => {
    const tile = document.createElement('canvas');tile.width=tile.height=48;
    const g=tile.getContext('2d');
    const grad=g.createRadialGradient(15,12,1,24,24,24);
    [0,.38,.82,1].forEach((s,i)=>grad.addColorStop(s,stops[i]));
    g.fillStyle=grad;g.beginPath();g.arc(24,24,23,0,Math.PI*2);g.fill();
    g.fillStyle='#ffffffa6';g.beginPath();g.arc(16,12,2.75,0,Math.PI*2);g.fill();
    return tile;
  });
  const grains=[];
  for(let row=0;row<3;row++) for(let lane=-3;lane<=3;lane++) {
    const phase=random();
    for(let n=0;n<16;n++) {
      const u=random();
      grains.push({
        lane:(lane+.5*(row%2)-.17)*10.8+(random()-.5)*4,
        depth:row*4+random()*5,
        offset:(n+phase+.14*random())/16, radius:3.3+3.35*random(),
        sprite:row===0?5:u<.075?3:u<.18?4:Math.floor(random()*3),
        vx:(random()-.5)*13,range:random()**2*112,hop:random()**2*25
      });
    }
  }
  ctx.scale(canvas.width/680,canvas.width/680);
  let t=0, last=0, frame=0, playing=!reduced.matches, visible=true;
  const draw=()=>{
    ctx.clearRect(0,0,680,625);
    for (const g of grains) {
      const life=(t+g.offset)%1;
      const fall=Math.min(1,life/.61);
      let x=g.lane*(1-.15*fall)+g.vx*fall;
      const y0=380+g.depth;
      let y=y0+(477+g.depth+Math.abs(x)*.37-y0)*(.65*fall+.35*fall*fall);
      const bounce=Math.max(0,(life-.61)/.39);
      if(bounce>0) {
        x+=Math.sign(x)*g.range*bounce;
        y+=bounce*g.range*.46-4*bounce*(1-bounce)*g.hop;
      }
      ctx.globalAlpha=Math.min(1,life*40,(1-life)*16);
      const r=g.radius;
      ctx.drawImage(sprites[g.sprite],340+x-r,y-r,2*r,2*r);
    }
    ctx.globalAlpha=1;
  };
  function loop(now) {
    if(now-last>1000/45) {
      if(last) t=(t+Math.min(now-last,66)/1140)%1;
      draw();last=now;
    }
    frame=requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last=0;
    if (playing && visible && !document.hidden) frame=requestAnimationFrame(loop);
    const name=(playing?'Pause':'Play')+' hopper animation';
    control.setAttribute('aria-label',name);control.title=name;
    control.querySelector('use').setAttribute('href',playing?'#pause':'#play');
  }
  control.hidden=false;
  control.onclick=()=>{playing=!playing;sync()};
  reduced.addEventListener('change',e=>{playing=!e.matches;sync()});
  document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
  draw();sync();
}
//animateHopper();
