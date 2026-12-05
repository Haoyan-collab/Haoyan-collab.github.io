var e={mono:{background:[`#ffffff`,`#0a0a0a`],foreground:[`#171717`,`#ededed`],primary:[`#4f46e5`,`#818cf8`],"primary-foreground":[`#ffffff`,`#0a0a0a`],accent:[`#4f46e5`,`#a5b4fc`],"accent-foreground":[`#ffffff`,`#0a0a0a`],muted:[`#f4f4f5`,`#18181b`],"muted-foreground":[`#71717a`,`#a1a1aa`],border:[`#e4e4e7`,`#27272a`],ring:[`#a1a1aa`,`#52525b`],destructive:[`#dc2626`,`#f87171`]},slate:{background:[`#f8fafc`,`#0b1120`],foreground:[`#0f172a`,`#e2e8f0`],primary:[`#0284c7`,`#38bdf8`],"primary-foreground":[`#ffffff`,`#082f49`],accent:[`#0369a1`,`#7dd3fc`],"accent-foreground":[`#ffffff`,`#0b1120`],muted:[`#f1f5f9`,`#1e293b`],"muted-foreground":[`#64748b`,`#94a3b8`],border:[`#e2e8f0`,`#1e293b`],ring:[`#94a3b8`,`#475569`],destructive:[`#dc2626`,`#f87171`]},ink:{background:[`#ffffff`,`#09090b`],foreground:[`#18181b`,`#fafafa`],primary:[`#2563eb`,`#3b82f6`],"primary-foreground":[`#ffffff`,`#ffffff`],accent:[`#1d4ed8`,`#93c5fd`],"accent-foreground":[`#ffffff`,`#09090b`],muted:[`#f4f4f5`,`#18181b`],"muted-foreground":[`#71717a`,`#a1a1aa`],border:[`#e4e4e7`,`#27272a`],ring:[`#a1a1aa`,`#52525b`],destructive:[`#dc2626`,`#f87171`]},arctic:{background:[`#f4f6f9`,`#1b1f27`],foreground:[`#2b3242`,`#dfe4ec`],primary:[`#3b6ea8`,`#7fb2d9`],"primary-foreground":[`#ffffff`,`#0f1d2b`],accent:[`#6a5fb0`,`#a99fe0`],"accent-foreground":[`#ffffff`,`#1b1f27`],muted:[`#e8ecf2`,`#252a34`],"muted-foreground":[`#667085`,`#98a2b3`],border:[`#dce2ea`,`#30363f`],ring:[`#98a2b3`,`#4b5563`],destructive:[`#dc2626`,`#f87171`]},lavender:{background:[`#f5f5fa`,`#16161f`],foreground:[`#34334d`,`#dcdcf0`],primary:[`#6556b0`,`#a99cf2`],"primary-foreground":[`#ffffff`,`#16161f`],accent:[`#7c6fd6`,`#a99cf2`],"accent-foreground":[`#ffffff`,`#16161f`],muted:[`#ebebf3`,`#22222e`],"muted-foreground":[`#6e6d85`,`#9a99b0`],border:[`#e0e0ea`,`#2c2c3a`],ring:[`#a3a2b8`,`#55546b`],destructive:[`#dc2626`,`#f87171`]}},t={"aurora-flow":`Two soft color fields drift in opposite directions. Dark: ink navy and violet. Light: cool porcelain with periwinkle and ice blue.`,"tidal-glow":`Blue and violet light slowly trade places in intensity. Dark: charcoal navy. Light: misty blue-gray.`,"silk-sweep":`A soft diagonal band of light crosses the page and fades at the edges. Dark: deep indigo. Light: pearl with a cool lavender tint.`,"midnight-halo":`Deep blue-black with cool violet details and slowly drifting blue-violet light at the edges.`,"obsidian-violet":`Blue-black with crisp cool-violet accents, neutral white headings and subtle edge lighting.`,"abyss-blue":`Deep navy with steel-blue accents, neutral white headings and subtle edge lighting.`,"carbon-blue":`Charcoal black with precise electric-blue accents, clean borders and subtle edge lighting.`,"dusk-blue":`A blue-gray canvas with desaturated sky accents and a subtle profile wash. Light mode uses cool mist instead of pure white.`,"quiet-violet":`Closest to Mono: black canvas, white name, lavender tagline and header icons. A fine violet divider adds color on touchscreens without relying on hover.`,"violet-editorial":`A clearer violet identity: lavender name and section headings, with neutral body text and a black canvas. No background glow.`,"violet-halo":`A soft violet wash behind the profile. The page stays nearly black, with restrained lavender headings.`},n={...e.mono,primary:[`#6d28d9`,`#a78bfa`],accent:[`#6d28d9`,`#c4b5fd`],ring:[`#7c3aed`,`#a78bfa`]};e[`quiet-violet`]={...n,"study-name":[`#171717`,`#ededed`],"study-heading":[`#171717`,`#ededed`],"study-tagline":[`#6d28d9`,`#b9a5df`],"study-icon":[`#716083`,`#ae9cce`],"study-line":[`#e6dff1`,`#30263e`],"study-wash":[`transparent`,`transparent`],"study-avatar-border":[`transparent`,`transparent`]},e[`violet-editorial`]={...n,"study-name":[`#5b21b6`,`#d4c4f2`],"study-heading":[`#5b21b6`,`#c8b6e8`],"study-tagline":[`#6d28d9`,`#b9a5df`],"study-icon":[`#715a8a`,`#b9a5df`],"study-line":[`#ddd0ee`,`#3c2c50`],"study-wash":[`transparent`,`transparent`],"study-avatar-border":[`transparent`,`transparent`]},e[`violet-halo`]={...n,background:[`#fdfcfe`,`#0c0a0f`],muted:[`#f3eff8`,`#1b1623`],border:[`#e5ddee`,`#302639`],"study-name":[`#4c1d95`,`#e0d4f4`],"study-heading":[`#5b21b6`,`#c8b6e8`],"study-tagline":[`#6d28d9`,`#c3ace3`],"study-icon":[`#715a8a`,`#baa5d6`],"study-line":[`#e1d5ef`,`#382943`],"study-wash":[`#ede5f780`,`#58357933`],"study-avatar-border":[`#c4a9e0`,`#755592`]},e[`dusk-blue`]={background:[`#f3f6f8`,`#1b2530`],foreground:[`#283440`,`#e1e8ee`],primary:[`#466b89`,`#9fbcd1`],"primary-foreground":[`#ffffff`,`#1b2530`],accent:[`#466b89`,`#b3cbdc`],"accent-foreground":[`#ffffff`,`#1b2530`],muted:[`#e6edf2`,`#263442`],"muted-foreground":[`#5f7180`,`#a4b4c2`],border:[`#d2dee6`,`#3b4d5d`],ring:[`#466b89`,`#9fbcd1`],destructive:[`#b93846`,`#ed99a2`],"study-name":[`#304e65`,`#d1e0eb`],"study-heading":[`#466b89`,`#b3cbdc`],"study-tagline":[`#466b89`,`#9fbcd1`],"study-icon":[`#5f7180`,`#9fbcd1`],"study-line":[`#d2dee6`,`#3b4d5d`],"study-wash":[`#9fbcd126`,`#9fbcd10d`],"study-avatar-border":[`#9fb6c7`,`#607c92`]},e[`obsidian-violet`]={background:[`#f5f5fa`,`#13121e`],foreground:[`#242332`,`#e7e8f0`],primary:[`#5845b5`,`#a294f0`],"primary-foreground":[`#ffffff`,`#13121e`],accent:[`#5845b5`,`#a294f0`],"accent-foreground":[`#ffffff`,`#13121e`],muted:[`#ececf5`,`#1f1d30`],"muted-foreground":[`#65657b`,`#a5a5bc`],border:[`#d9d9e9`,`#353149`],ring:[`#5845b5`,`#a294f0`],destructive:[`#b93846`,`#ed99a2`],"study-name":[`#242332`,`#e7e8f0`],"study-heading":[`#242332`,`#e7e8f0`],"study-tagline":[`#5845b5`,`#a294f0`],"study-icon":[`#5845b5`,`#a294f0`],"study-line":[`#d9d9e9`,`#353149`],"study-wash":[`transparent`,`transparent`],"study-avatar-border":[`#d9d9e9`,`#353149`]},e[`abyss-blue`]={background:[`#f3f6fa`,`#101b2b`],foreground:[`#233247`,`#e4ebf4`],primary:[`#315f99`,`#80a8df`],"primary-foreground":[`#ffffff`,`#101b2b`],accent:[`#315f99`,`#80a8df`],"accent-foreground":[`#ffffff`,`#101b2b`],muted:[`#e6edf6`,`#19283d`],"muted-foreground":[`#5d6e85`,`#9eafc6`],border:[`#d2ddeb`,`#2d405a`],ring:[`#315f99`,`#80a8df`],destructive:[`#b93846`,`#ed99a2`],"study-name":[`#233247`,`#e4ebf4`],"study-heading":[`#233247`,`#e4ebf4`],"study-tagline":[`#315f99`,`#80a8df`],"study-icon":[`#315f99`,`#80a8df`],"study-line":[`#d2ddeb`,`#2d405a`],"study-wash":[`transparent`,`transparent`],"study-avatar-border":[`#d2ddeb`,`#2d405a`]},e[`carbon-blue`]={background:[`#f5f6f8`,`#17191f`],foreground:[`#252b36`,`#e9ecf2`],primary:[`#275bc7`,`#82a7ff`],"primary-foreground":[`#ffffff`,`#17191f`],accent:[`#275bc7`,`#82a7ff`],"accent-foreground":[`#ffffff`,`#17191f`],muted:[`#e9edf4`,`#222630`],"muted-foreground":[`#626d80`,`#a6afc0`],border:[`#d6dce7`,`#343e50`],ring:[`#275bc7`,`#82a7ff`],destructive:[`#b93846`,`#ed99a2`],"study-name":[`#252b36`,`#e9ecf2`],"study-heading":[`#252b36`,`#e9ecf2`],"study-tagline":[`#275bc7`,`#82a7ff`],"study-icon":[`#275bc7`,`#82a7ff`],"study-line":[`#d6dce7`,`#343e50`],"study-wash":[`transparent`,`transparent`],"study-avatar-border":[`#d6dce7`,`#343e50`]},e[`midnight-halo`]={...e[`obsidian-violet`],background:[`#f5f6fa`,`#0b0e18`],foreground:[`#262b3b`,`#e6e9f0`],primary:[`#3e63aa`,`#7595d4`],"primary-foreground":[`#ffffff`,`#0b0e18`],accent:[`#6252b5`,`#9c8de1`],"accent-foreground":[`#ffffff`,`#0b0e18`],muted:[`#e9ecf4`,`#151a29`],"muted-foreground":[`#636d80`,`#a4aec2`],border:[`#d7ddeb`,`#293147`],ring:[`#6252b5`,`#9c8de1`],"study-name":[`#262b3b`,`#e6e9f0`],"study-heading":[`#262b3b`,`#e6e9f0`],"study-tagline":[`#6252b5`,`#9c8de1`],"study-icon":[`#6252b5`,`#9c8de1`],"study-line":[`#d7ddeb`,`#293147`],"study-avatar-border":[`transparent`,`transparent`]},e[`aurora-flow`]={...e[`midnight-halo`],background:[`#f5f7fc`,`#0a0e19`],foreground:[`#253047`,`#e6ebf5`],primary:[`#34569b`,`#80a9ef`],"primary-foreground":[`#ffffff`,`#0a0e19`],accent:[`#5742a7`,`#b2a0ef`],"accent-foreground":[`#ffffff`,`#0a0e19`],muted:[`#e8edf8`,`#141d31`],"muted-foreground":[`#505c73`,`#a7b2c9`],border:[`#d4ddef`,`#293751`],ring:[`#5742a7`,`#b2a0ef`],"study-name":[`#253047`,`#e6ebf5`],"study-heading":[`#253047`,`#e6ebf5`],"study-tagline":[`#5742a7`,`#b2a0ef`],"study-icon":[`#5742a7`,`#b2a0ef`],"study-line":[`#d4ddef`,`#293751`]},e[`tidal-glow`]={...e[`aurora-flow`],background:[`#edf3fa`,`#0b121e`],foreground:[`#263347`,`#e3ebf6`],muted:[`#e0e9f5`,`#151f30`],"study-name":[`#263347`,`#e3ebf6`],"study-heading":[`#263347`,`#e3ebf6`]},e[`silk-sweep`]={...e[`aurora-flow`],background:[`#f7f5fc`,`#0e1020`],foreground:[`#2b2b46`,`#e9e8f5`],muted:[`#eeebf8`,`#1b1d32`],"study-name":[`#2b2b46`,`#e9e8f5`],"study-heading":[`#2b2b46`,`#e9e8f5`]};var r=`color-tuner`,i=document.documentElement;function a(){try{return JSON.parse(localStorage.getItem(r)??`{}`)}catch{return{}}}function o(e){localStorage.setItem(r,JSON.stringify(e))}function s(e,t){let n=document.createElement(`div`);n.style.setProperty(`color-scheme`,t),n.style.setProperty(`color`,`var(--${e})`),document.body.append(n);let r=getComputedStyle(n).color;return n.remove(),c(r)}function c(e){let t=document.createElement(`canvas`).getContext(`2d`);t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i,a]=t.getImageData(0,0,1,1).data;return{hex:`#${[n,r,i].map(e=>e.toString(16).padStart(2,`0`)).join(``)}`,alpha:a/255}}var l=new Map;function u(e,t){let n=`${e}:${t}`;if(!l.has(n)){let r=i.style.getPropertyValue(`--${e}`);i.style.removeProperty(`--${e}`),l.set(n,s(e,t)),r&&i.style.setProperty(`--${e}`,r)}return l.get(n)}function d(e,t){if(t>=1)return e;let[n,r,i]=[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16));return`rgb(${n} ${r} ${i} / ${Math.round(t*100)}%)`}function f(e,t){let n=n=>{let r=u(e,n),i=t[e];return d(i?.[n]??r.hex,i?.alpha?.[n]??r.alpha)};return`light-dark(${n(`light`)}, ${n(`dark`)})`}function p(n){let r=e[n];if(!r)return{};let i=n in t?r:{...r,"study-name":r.foreground,"study-heading":r.foreground,"study-tagline":r.foreground,"study-icon":r[`muted-foreground`],"study-line":[`transparent`,`transparent`],"study-wash":[`transparent`,`transparent`],"study-avatar-border":[`transparent`,`transparent`]};return Object.fromEntries(Object.entries(i).map(([e,[t,n]])=>{let r=c(t),i=c(n);return[e,{light:r.hex,dark:i.hex,alpha:{light:r.alpha,dark:i.alpha}}]}))}function m(e){for(let t of Object.keys(e))i.style.setProperty(`--${t}`,f(t,e))}function h(){let e=localStorage.getItem(`${r}-preset`)??`default`;Object.hasOwn(t,e)?i.setAttribute(`data-color-study`,e):i.removeAttribute(`data-color-study`)}var g=localStorage.getItem(`${r}-preset`);if(g&&g!=="default"&&!e[g]){let e=g===`mist-plum`?`obsidian-violet`:`default`;localStorage.setItem(`${r}-preset`,e),o(p(e))}var _=new URLSearchParams(location.search).get(`palette`);if(_&&(_==="default"||e[_])){localStorage.setItem(`${r}-preset`,_),o(p(_));let e=new URL(location.href);e.searchParams.delete(`palette`),history.replaceState(history.state,``,e)}function v(){let e=document.querySelector(`[data-color-tuner]`);if(!e||e.dataset.ready===`true`)return;e.dataset.ready=`true`;let n=e.querySelector(`[data-tuner-status]`),s=e.querySelectorAll(`input[data-token]`),c=e.querySelector(`[data-tuner-preset]`),l=e.querySelector(`[data-tuner-description]`),d=a();function g(){l.textContent=t[c.value]??`Adjust colors below; changes stay in this browser. Reset returns to color.css.`,h()}function _(){for(let e of s){let t=e.dataset.token,n=e.dataset.scheme;e.value=d[t]?.[n]??u(t,n).hex}}function v(){for(let e of Object.keys(d))i.style.removeProperty(`--${e}`);d={}}c.value=localStorage.getItem(`${r}-preset`)??`default`,c.addEventListener(`change`,()=>{v(),d=p(c.value),m(d),o(d),localStorage.setItem(`${r}-preset`,c.value),_(),g(),n.textContent=`Preset: ${c.selectedOptions[0].text}`}),_(),g();for(let e of s){let t=e.dataset.token,n=e.dataset.scheme;e.addEventListener(`input`,()=>{d[t]={...d[t],[n]:e.value},i.style.setProperty(`--${t}`,f(t,d)),o(d)})}e.querySelector(`[data-tuner-copy]`).addEventListener(`click`,async()=>{let e=Object.keys(d);if(e.length===0){n.textContent=`Nothing changed yet.`;return}let r=`:root {\n${e.map(e=>`  --${e}: ${f(e,d)};`).join(`
`)}\n}`+(c.value in t?`\n\n${`/* Activated only by the development color tuner. */
:root[data-color-study] {
  --study-edge-violet: light-dark(
    color-mix(in srgb, var(--accent) 1%, transparent),
    color-mix(in srgb, var(--accent) 9%, transparent)
  );
  --study-edge-blue: light-dark(
    color-mix(in srgb, var(--primary) 1%, transparent),
    color-mix(in srgb, var(--primary) 7%, transparent)
  );
}

/* Full viewport paint stays behind the content and never captures input. */
:root[data-color-study] body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image:
    radial-gradient(
      ellipse 45rem 34rem at calc(50% - 30rem) 5rem,
      var(--study-edge-violet),
      transparent 75%
    ),
    radial-gradient(
      ellipse 48rem 38rem at calc(50% + 32rem) 28rem,
      var(--study-edge-blue),
      transparent 75%
    );
  background-color: var(--background);
}

:root[data-color-study] #profile {
  background: radial-gradient(
    ellipse at 50% 0%,
    var(--study-wash),
    transparent 72%
  );
}

:root[data-color-study] .profile-heading h1 {
  color: var(--study-name);
}

:root[data-color-study] .profile-tagline {
  color: var(--study-tagline);
}

:root[data-color-study] .profile-avatar {
  outline: none;
}

:root[data-color-study] .profile-header {
  padding-block-end: var(--space-s);
  border-block-end: 1px solid var(--study-line);
}

:root[data-color-study] .site-brand .profile-link-icon {
  color: var(--study-icon);
}

:root[data-color-study] .site-brand .profile-link-icon:hover {
  color: var(--accent);
}

:root[data-color-study] .section-block section-heading h2 {
  color: var(--study-heading);
}

@media (width < 40rem) {
  :root[data-color-study] body::before {
    background-image:
      radial-gradient(
        ellipse 24rem 28rem at 0% 0%,
        var(--study-edge-violet),
        transparent 72%
      ),
      radial-gradient(
        ellipse 24rem 32rem at 100% 70%,
        var(--study-edge-blue),
        transparent 75%
      );
  }
}

@media (prefers-reduced-motion: no-preference) {
  :root[data-color-study] body::before {
    background-repeat: no-repeat;
    background-size: calc(100% + 2rem) calc(100% + 2rem);
    animation: study-edge-drift 32s ease-in-out infinite alternate;
  }
}

@keyframes study-edge-drift {
  from {
    background-position:
      left top,
      right bottom;
  }

  to {
    background-position:
      right bottom,
      left top;
  }
}

/* Each preset uses its own light and dark ink strength over the page base. */
:root[data-color-study="aurora-flow"],
:root[data-color-study="tidal-glow"] {
  --motion-violet: light-dark(
    color-mix(in srgb, var(--accent) 9%, transparent),
    color-mix(in srgb, var(--accent) 16%, transparent)
  );
  --motion-blue: light-dark(
    color-mix(in srgb, var(--primary) 8%, transparent),
    color-mix(in srgb, var(--primary) 15%, transparent)
  );
  --motion-radius: clamp(17rem, 55vw, 46rem);
}

:root[data-color-study="aurora-flow"] body::before {
  background-image:
    radial-gradient(
      ellipse var(--motion-radius) 22rem at 13% 25%,
      var(--motion-violet),
      transparent 85%
    ),
    radial-gradient(
      ellipse var(--motion-radius) 26rem at 83% 65%,
      var(--motion-blue),
      transparent 85%
    );
  background-size: 100% 100%;
}

:root[data-color-study="tidal-glow"] body::before {
  background-image: radial-gradient(
    ellipse var(--motion-radius) 30rem at 12% 46%,
    var(--motion-blue),
    transparent 88%
  );
}

:root[data-color-study="tidal-glow"] body::after {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image: radial-gradient(
    ellipse var(--motion-radius) 32rem at 88% 60%,
    var(--motion-violet),
    transparent 88%
  );
}

@media (prefers-reduced-motion: no-preference) {
  :root[data-color-study="aurora-flow"] body::before {
    background-size: 128% 120%;
    animation: study-aurora 14s ease-in-out infinite alternate;
  }

  :root[data-color-study="tidal-glow"] body::before,
  :root[data-color-study="tidal-glow"] body::after {
    animation: study-tide 8s ease-in-out infinite alternate;
  }

  :root[data-color-study="tidal-glow"] body::after {
    animation-direction: alternate-reverse;
  }
}

@keyframes study-aurora {
  from {
    background-position:
      left top,
      right bottom;
  }

  to {
    background-position:
      right bottom,
      left top;
  }
}

@keyframes study-tide {
  from {
    opacity: 0.25;
  }

  to {
    opacity: 1;
  }
}
`.replaceAll(`:root[data-color-study="${c.value}"]`,`:root`).replaceAll(`:root[data-color-study]`,`:root`)}`:``)+(c.value===`silk-sweep`?`

html:root:is(:not([data-color-study]), [data-color-study="silk-sweep"])
  body::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  --motion-blue: light-dark(
    color-mix(in srgb, var(--primary) 13%, transparent),
    color-mix(in srgb, var(--primary) 15%, transparent)
  );
  --motion-violet: light-dark(
    color-mix(in srgb, var(--accent) 15%, transparent),
    color-mix(in srgb, var(--accent) 16%, transparent)
  );
  background-image: linear-gradient(
    127deg,
    transparent 33%,
    var(--motion-blue) 46%,
    var(--motion-violet) 52%,
    transparent 65%
  );
  background-color: var(--background);
  background-repeat: no-repeat;
  background-size: 155% 100%;
  background-position: center;
}

@media (prefers-reduced-motion: no-preference) {
  html:root:is(:not([data-color-study]), [data-color-study="silk-sweep"])
    body::before {
    animation: study-sweep 16s ease-in-out infinite alternate;
  }
}

@keyframes study-sweep {
  from {
    background-position: left center;
  }

  to {
    background-position: right center;
  }
}
`:``);try{await navigator.clipboard.writeText(r)}catch{n.textContent=`Clipboard unavailable. Use localhost on this computer to copy CSS.`;return}n.textContent=`Copied ${e.length} token(s).`}),e.querySelector(`[data-tuner-reset]`).addEventListener(`click`,()=>{v(),o(d),c.value=`default`,localStorage.setItem(`${r}-preset`,`default`),_(),g(),n.textContent=`Reset to color.css.`})}m(a()),h(),v(),document.addEventListener(`astro:after-swap`,()=>{m(a()),h()}),document.addEventListener(`astro:page-load`,v);