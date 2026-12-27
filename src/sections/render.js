import { profile, projects, experiences, capabilities, copy } from '../data/content.js';
import { skillTile, skillIcons } from '../data/skill-icons.js';
import { icons } from '../icons.js';
const arrow='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 19 19 5M7 5h12v12"/></svg>';
const down='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3v17M5 13l7 7 7-7"/></svg>';
const sun='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>';
const num=n=>String(n).padStart(2,'0');
const tags=items=>'<ul class="tags" dir="ltr">'+items.map(t=>'<li>'+t+'</li>').join('')+'</ul>';
const ids=['skills','projects','experience','contact'];
export function renderSite(lang) {
 const t=copy[lang], local=v=>v[lang], a=lang==='en'?'../':'./', other=lang==='en'?'../':'./en/';
 const sectionHead=(n,k,h,d='')=>`<div class="section-top reveal"><div class="eyebrow"><span class="index">${n} /</span><span>${k}</span></div><div class="section-title"><h2>${h}</h2>${d?`<p>${d}</p>`:''}</div></div>`;
 const nav=ids.map((id,i)=>`<a href="#${id}" data-nav>${t.nav[i]}</a>`).join('');
 const cards=projects.map((p,i)=>`<article class="project-card reveal ${i===0?'featured':''}" data-category="${p.type}">
  <a class="project-visual" href="${p.link}" target="_blank" rel="noopener noreferrer" aria-label="${t.visit}: ${local(p.name)}" style="--project-color:${p.color}">
    <canvas class="field-canvas project-field" data-field="project" aria-hidden="true"></canvas><div class="project-window"><div class="window-bar" aria-hidden="true"><i></i><i></i><i></i><span>${p.id}.web</span></div><img src="${a+p.image}" alt="${local(p.name)}" loading="lazy" decoding="async" width="1440" height="680"></div>
    <span class="project-launch" aria-hidden="true">${arrow}<small>${t.visit}</small></span><span class="project-number" aria-hidden="true">${num(i+1)} / 06</span>
  </a>
  <div class="project-content"><div><p class="project-category">${local(p.category)}</p><h3><a href="${p.link}" target="_blank" rel="noopener noreferrer">${local(p.name)} ${arrow}</a></h3></div>${tags(p.tags)}<p class="project-description">${local(p.desc)}</p></div>
 </article>`).join('');
 const groupMarks=['&lt;/&gt;','✳','◈','↗'];
 const groupLabels=lang==='fa'?['توسعه وب','طراحی دیجیتال','فروشگاه‌ساز','بهینه‌سازی']:['WEB ENGINEERING','DIGITAL DESIGN','E-COMMERCE','OPTIMIZATION'];
 const caps=capabilities.map((c,i)=>`<article class="capability skill-card reveal skill-card-${i+1}">
   ${i===0?'<canvas class="field-canvas skill-field" data-field="skill" aria-hidden="true"></canvas>':''}
   <div class="skill-card-head"><span class="skill-card-index mono" dir="ltr">${c.index} / 04</span><span class="skill-card-category">${groupLabels[i]}</span><span class="skill-card-mark" aria-hidden="true">${groupMarks[i]}</span></div>
   <h3>${local(c.title)}</h3><p class="skill-description">${local(c.desc)}</p>
   <ul class="skill-tiles" dir="ltr">${c.tags.map(skillTile).join('')}</ul>
 </article>`).join('');
 const socialLinks=`<a href="mailto:${profile.email}" class="profile-social" aria-label="${t.emailMe}" title="${profile.email}">${icons.mail}<span>${lang==='fa'?'ایمیل':'Email'}</span>${arrow}</a><a href="${profile.github}" class="profile-social" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icons.github}<span>GitHub</span>${arrow}</a><a href="${profile.linkedin}" class="profile-social" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icons.linkedin}<span>LinkedIn</span>${arrow}</a>`.replaceAll('<svg xmlns=','<svg aria-hidden="true" focusable="false" xmlns=');
 const coreSkills=`<a class="core-skills" href="#skills" aria-label="${t.skillsKicker}"><span class="core-title mono">${lang==='fa'?'مهارت‌های کلیدی':'CORE STACK'}</span><span class="core-icons" dir="ltr"><i title="React">${skillIcons.React.svg}</i><i title="JavaScript">${skillIcons.JavaScript.svg}</i><i title="WordPress">${skillIcons.WordPress.svg}</i><i title="Technical SEO">${skillIcons['Technical SEO'].svg}</i></span>${arrow}</a>`;
 const work=experiences.map((e,i)=>`<article class="experience-row reveal"><div class="timeline-date"><span class="timeline-dot"></span><span>${local(e.period)}</span></div><div><p class="company">${local(e.company)}</p><h3>${local(e.role)}</h3><p class="experience-desc">${local(e.desc)}</p>${tags(e.tags)}</div><span class="experience-index" dir="ltr">${num(i+1)}</span></article>`).join('');
 return `
 <a href="#main" class="skip">${t.skip}</a><div class="scroll-progress" aria-hidden="true"><div></div></div>
 <header class="header"><div class="shell header-inner">
 <a href="#hero" class="brand" aria-label="mhmrez.dev"><span class="brand-icon" aria-hidden="true">M<span>.</span></span><span class="brand-text" dir="ltr">mhmrez<span>.dev</span></span></a>
 <nav id="nav" class="nav-links" aria-label="${lang==='fa'?'ناوبری اصلی':'Main navigation'}">${nav}</nav>
 <div class="header-actions"><a class="lang-btn" href="${other}" lang="${lang==='fa'?'en':'fa'}" aria-label="${t.langLabel}">${t.language}</a><button type="button" class="theme-btn" id="theme" aria-label="${t.theme}">${sun}</button><button type="button" class="menu-btn" id="menu" aria-label="${t.menu}" aria-expanded="false" aria-controls="nav"><span></span><span></span></button></div>
 </div></header>
 <main id="main">
 <section id="hero" class="hero shell">
 <div class="hero-meta mono"><span><i class="status"></i> ${t.availability}</span><span class="hero-edition" dir="ltr">PORTFOLIO — 2026 / 04</span></div>
 <div class="hero-grid"><canvas class="field-canvas hero-field" data-field="hero" aria-hidden="true"></canvas>
 <div class="hero-copy"><p class="hero-role hero-enter"><span class="accent-mark">[</span> ${t.heroKicker} <span class="accent-mark">]</span></p><p class="hero-name hero-enter">${local(profile.name)}</p>
 <h1 class="hero-title">${t.hero.map((line,i)=>`<span class="line"><span class="line-inner ${i===1?'outline-text':''}">${line}</span></span>`).join('')}</h1>
 <p class="hero-sub hero-enter">${t.heroSub}</p><div class="hero-actions hero-enter"><a class="button primary magnetic" href="#projects">${t.workCta} ${down}</a><a class="button secondary magnetic" href="${a+profile.resume}" download>${t.cv} ${down}</a></div>
 <div class="hero-socials hero-enter" aria-label="${lang==='fa'?'راه‌های ارتباطی':'Contact and profiles'}">${socialLinks}</div>
 </div>
 <div class="portrait-wrap hero-enter"><div class="portrait-panel"><span class="portrait-border" aria-hidden="true"></span><span class="frame-corner tl"></span><span class="frame-corner br"></span><div class="portrait-inner"><img src="${a+profile.avatar}" alt="${t.portrait}" width="640" height="640" fetchpriority="high"><div class="portrait-overlay" aria-hidden="true"></div></div><div class="portrait-index mono" dir="ltr"><span>FIG. 01</span><span>WEB / 04</span></div><div class="portrait-label mono">${local(profile.location)}</div></div><div class="portrait-mark" aria-hidden="true"><span>✳</span></div><div class="portrait-chip" aria-hidden="true" dir="ltr"><i></i> UI / CODE / SEO</div></div>
 </div>
 <div class="hero-bottom"><a class="scroll-cta mono" href="#skills"><span class="scroll-icon">${down}</span>${t.scroll}</a><div class="stats"><div><strong dir="ltr">4+</strong><span>${t.years}</span></div><div><strong dir="ltr">15+</strong><span>${t.completed}</span></div></div>${coreSkills}</div>
 </section>
 <div class="ribbon" aria-hidden="true"><div class="ribbon-track" dir="ltr">${Array.from({length:3},()=>'<span>FRONT-END <b>✳</b> WORDPRESS <b>✳</b> E-COMMERCE <b>✳</b> SEO <b>✳</b> UI DESIGN <b>✳</b> </span>').join('')}</div></div>
 <section id="skills" class="section shell skills-showcase">${sectionHead('01',t.skillsKicker,t.skillsHeading,t.skillsIntro)}<div class="skills-grid">${caps}</div></section>
 <section id="projects" class="section shell">${sectionHead('02',t.projectKicker,t.projectHeading,t.projectIntro)}
 <div class="project-toolbar"><div class="filters" role="group" aria-label="${t.projectKicker}">${t.filters.map((f,i)=>`<button type="button" class="filter" data-filter="${['all','commerce','app','website'][i]}" aria-pressed="${i===0}">${f}</button>`).join('')}</div><span id="project-count" class="mono" aria-live="polite">06 ${t.projectCount}</span></div>
 <div class="project-grid">${cards}</div></section>
 <section id="about" class="about-section"><div class="shell about-inner"><div class="eyebrow reveal"><span class="index">03 /</span><span>${t.aboutKicker}</span></div><div><h2 class="about-statement reveal">${t.aboutHeading}</h2><p class="about-bio reveal">${local(profile.bio)}</p><p class="about-note reveal">${t.aboutNote}</p></div><span class="about-art" aria-hidden="true">✳</span></div></section>
 <div class="process-section" aria-label="${lang==='fa'?'فرآیند طراحی و توسعه':'Design and development process'}"><div class="shell process-inner"><div class="process-head mono"><span><span class="index">✳</span> ${lang==='fa'?'از ایده تا اجرا':'FROM IDEA TO EXECUTION'}</span><span class="process-scroll-hint">${lang==='fa'?'اسکرول کن ↓':'KEEP SCROLLING ↓'}</span><span dir="ltr">01 — 03</span></div><div class="process-viewport" tabindex="0"><div class="process-track">${[
 {n:'01',en:'DESIGN.',fa:'طراحی.',d:lang==='fa'?'شناخت نیاز، ساخت رابط کاربری و تعیین مسیر تجربه.':'Understand the brief, shape the interface and define the experience.',mark:'◎'},
 {n:'02',en:'BUILD.',fa:'توسعه.',d:lang==='fa'?'تبدیل طراحی به کد، تعامل‌های دقیق و صفحات واکنش‌گرا.':'Turn the design into clean code, precise interaction and responsive pages.',mark:'⌘'},
 {n:'03',en:'OPTIMIZE.',fa:'بهینه‌سازی.',d:lang==='fa'?'بهبود سرعت، ساختار، دسترس‌پذیری و سئو.':'Refine speed, structure, accessibility and search visibility.',mark:'↗'}
 ].map(v=>`<article class="process-card"><span class="mono" dir="ltr">STAGE / ${v.n}</span><span class="process-symbol" aria-hidden="true">${v.mark}</span><h3>${v[lang]}</h3><p>${v.d}</p></article>`).join('')}</div></div></div></div>
 <section id="experience" class="section shell experience-section">${sectionHead('04',t.experienceKicker,t.experienceHeading,t.experienceIntro)}<div class="experience-list"><canvas class="field-canvas experience-field" data-field="experience" aria-hidden="true"></canvas>${work}</div></section>
 <section id="contact" class="contact"><div class="shell contact-inner"><div class="eyebrow reveal"><span class="index">05 /</span><span>${t.contactKicker}</span></div><h2 class="contact-heading">${t.contactHeading.map(s=>`<span class="line reveal">${s}</span>`).join('')}</h2><p class="contact-text reveal">${t.contactText}</p><div class="contact-actions reveal"><a class="button primary magnetic" href="mailto:${profile.email}">${t.emailMe} ${arrow}</a><button type="button" class="button secondary" id="copy-email" data-copied="${t.copied}" data-copy-error="${t.copyError}">${t.copyEmail}</button></div><p id="copy-status" class="copy-status" aria-live="polite"></p><a class="contact-email" dir="ltr" href="mailto:${profile.email}">${profile.email}</a><div class="contact-socials">${socialLinks}</div></div><span class="contact-art" aria-hidden="true">✳</span></section>
 </main>
 <footer class="footer"><div class="shell footer-inner"><span>© ${new Date().getFullYear()} ${local(profile.name)}</span><span>${t.footer}</span><a href="#hero">${t.back} <span aria-hidden="true">↑</span></a></div></footer>`;
}
