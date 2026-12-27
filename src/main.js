import '@fontsource-variable/manrope';
import '@fontsource-variable/estedad';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile, copy } from './data/content.js';
import { initIntegratedMotion } from './integrated-motion.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ignoreMobileResize:true});
const html = document.documentElement;
const lang = html.lang === 'en' ? 'en' : 'fa';
const t = copy[lang];
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const theme = $('#theme'), menu = $('#menu'), nav = $('#nav');
const preferences = window.matchMedia('(prefers-reduced-motion: reduce)');
const safeStore = (key, value) => { try { localStorage.setItem(key,value); } catch {} };
const setTheme = next => {
  html.dataset.theme=next;
  theme.setAttribute('aria-pressed',String(next==='light'));
  safeStore('resume-theme', next);
  $('meta[name="theme-color"]').content = next==='light'?'#f2f4fa':'#10131c';
};
setTheme(html.dataset.theme==='light'?'light':'dark');
theme.addEventListener('click',()=>setTheme(html.dataset.theme==='dark'?'light':'dark'));
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))setMenu(false)});
window.matchMedia('(min-width: 761px)').addEventListener('change',()=>setMenu(false));
// Keep the current section when switching to the fully rendered other language.
const languageLink=$('.lang-btn');
languageLink.addEventListener('click',()=>{
  const active=$('.nav-links .active');
  if(active)languageLink.hash=active.hash;
});
const navLinks=$$('[data-nav]');
const sections=navLinks.map(a=>$(a.hash)).filter(Boolean);
let frame=0;
function updateScroll(){
  frame=0;
  const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  $('.scroll-progress>div').style.transform=`scaleX(${Math.min(1,window.scrollY/max)})`;
  let current='';
  for(const section of sections){if(section.getBoundingClientRect().top<=Math.min(window.innerHeight*.47,330))current=section.id}
  for(const anchor of navLinks){
    const active=anchor.hash==='#'+current;
    anchor.classList.toggle('active',active);
    if(active)anchor.setAttribute('aria-current','location');else anchor.removeAttribute('aria-current');
  }
}
function queueScroll(){if(!frame)frame=requestAnimationFrame(updateScroll)}
window.addEventListener('scroll',queueScroll,{passive:true});window.addEventListener('resize',queueScroll,{passive:true});updateScroll();

const filterButtons=$$('[data-filter]'), cards=$$('.project-card');
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  const target=button.dataset.filter;
  filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  gsap.killTweensOf(cards);
  let count=0;
  for(const card of cards){
    const show=target==='all'||card.dataset.category===target;
    card.hidden=!show;
    card.classList.toggle('featured',show&&count===0&&target==='all');
    if(show){count++;gsap.set(card,{clearProps:'transform,opacity,visibility'})}
  }
  $('#project-count').textContent=String(count).padStart(2,'0')+' '+t.projectCount;
  if(!preferences.matches){
    gsap.fromTo(cards.filter(c=>!c.hidden),{y:15,opacity:.45},{y:0,opacity:1,duration:.4,stagger:.045,clearProps:'transform,opacity'});
  }
  requestAnimationFrame(()=>{ScrollTrigger.refresh();queueScroll()});
}));

// Motion is progressive enhancement: content remains fully visible without JS.
const media=gsap.matchMedia();
media.add('(prefers-reduced-motion: no-preference)',()=>{
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.from('.hero-enter',{y:20,opacity:0,duration:.68,stagger:.055},0)
    .from('.hero-title .line-inner',{yPercent:103,duration:.95,stagger:.10},.13)
    .from('.hero-bottom',{opacity:0,y:14,duration:.6},.48);
  const reveals=$$('.reveal');
  for(const el of reveals){
    if(el.getBoundingClientRect().top < window.innerHeight*.96)continue;
    gsap.from(el,{y:26,opacity:.65,duration:.75,ease:'power3.out',clearProps:'transform,opacity',
      scrollTrigger:{trigger:el,start:'top 94%',once:true}});
  }
  gsap.to('.portrait-mark',{rotation:65,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:.7}});
  gsap.to('.portrait-panel',{y:15,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:.8}});
  gsap.fromTo('.about-art',{rotation:-13,y:-25},{rotation:30,y:28,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:1}});
  gsap.fromTo('.contact-art',{rotation:-20},{rotation:25,ease:'none',scrollTrigger:{trigger:'#contact',start:'top bottom',end:'bottom bottom',scrub:1}});
});
// The process story is driven by normal vertical scroll on both touch and desktop.
// If reduced motion is requested, the cards remain in a static, readable layout.
media.add({desktop:'(min-width: 900px)',mobile:'(max-width: 899px)',motion:'(prefers-reduced-motion: no-preference)'}, context=>{
  if(!context.conditions.motion)return;
  const process=$('.process-section'), viewport=$('.process-viewport'), track=$('.process-track');
  if(!process||!viewport||!track)return;
  const mobile=context.conditions.mobile;
  viewport.classList.add('is-pinned');
  const distance=()=>Math.max(0,track.scrollWidth-viewport.clientWidth);
  const direction=html.dir==='rtl'?1:-1;
  gsap.to(track,{x:()=>direction*distance(),ease:'none',scrollTrigger:{
    trigger:process,
    start:()=> 'top top+=' + Math.round($('.header').getBoundingClientRect().height),
    end:()=>'+='+Math.max(260,distance()*(mobile?1.12:1)),
    pin:true,scrub:mobile?.45:.65,invalidateOnRefresh:true,anticipatePin:1
  }});
  return()=>viewport.classList.remove('is-pinned');
});
media.add('(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)',()=>{
  const clean=[];
  $$('.magnetic').forEach(el=>{
    const x=gsap.quickTo(el,'x',{duration:.4,ease:'power3.out'}),y=gsap.quickTo(el,'y',{duration:.4,ease:'power3.out'});
    const move=e=>{const b=el.getBoundingClientRect();x((e.clientX-b.left-b.width/2)*.13);y((e.clientY-b.top-b.height/2)*.19)};
    const leave=()=>{x(0);y(0)};
    el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);el.addEventListener('blur',leave);
    clean.push(()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);el.removeEventListener('blur',leave);gsap.set(el,{clearProps:'transform'})});
  });
  // Cursor-driven depth and spotlight: CSS handles the easing and the static fallback.
  $$('.project-visual,.capability,.experience-row,.portrait-panel,.button').forEach(el=>{
    const move=e=>{
      const r=el.getBoundingClientRect();
      if(!r.width||!r.height)return;
      const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
      const y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
      el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');
      el.style.setProperty('--rx',(0.5-y)*8+'deg');el.style.setProperty('--ry',(x-0.5)*11+'deg');
    };
    const reset=()=>{
      el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');
    };
    el.addEventListener('pointermove',move,{passive:true});el.addEventListener('pointerleave',reset);
    clean.push(()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);for(const k of ['--mx','--my','--rx','--ry'])el.style.removeProperty(k)});
  });
  return()=>clean.forEach(f=>f());
});

$('#copy-email').addEventListener('click',async()=>{
  const status=$('#copy-status');try{
    if(navigator.clipboard&&window.isSecureContext) await navigator.clipboard.writeText(profile.email);
    else {const input=document.createElement('textarea');input.value=profile.email;input.style.position='fixed';input.style.inset='-999px';document.body.append(input);input.select();const copied=document.execCommand('copy');input.remove();if(!copied)throw Error('copy')}
    status.textContent=t.copied;
  }catch{status.textContent=t.copyError}
});
initIntegratedMotion(preferences);
