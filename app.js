(() => {
  'use strict';
  const data = window.PORTFOLIO;
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => document.querySelectorAll(selector);
  const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const tags = (items) => `<div class="tags">${items.map(item => `<span class="tag">${escape(item)}</span>`).join('')}</div>`;
  function safeLink(value) {
    const url = new URL(value, window.location.href);
    if (!['http:', 'https:', 'file:', 'mailto:'].includes(url.protocol)) throw new Error('Unsupported link protocol');
    return escape(value);
  }
  function fill(selector, text) { all(selector).forEach(node => { node.textContent = text; }); }
  function link(selector, href) { all(selector).forEach(node => { node.setAttribute('href', safeLink(href).replace(/&amp;/g, '&')); }); }
  fill('[data-name]', data.name);
  fill('[data-role]', data.role);
  fill('[data-intro]', data.intro);
  fill('[data-location]', data.location);
  link('[data-cv]', data.cv);
  link('[data-github]', data.github);
  link('[data-linkedin]', data.linkedin);
  link('[data-email]', `mailto:${data.email}`);
  $('#email-label').textContent = data.email;
  $('#year').textContent = new Date().getFullYear();
  $('#about-prose').innerHTML = data.about.map(paragraph => `<p>${escape(paragraph)}</p>`).join('');
  ['school','degree','minor','graduation'].forEach(key => { $(`#${key}`).textContent = data.education[key]; });
  $('#skills').innerHTML = data.skills.map(skill => `<div class="skill-row"><h4>${escape(skill.label)}</h4><p>${skill.items.map(escape).join(' · ')}</p></div>`).join('');
  $('#experience-list').innerHTML = data.experience.map(item => `<article class="experience-item"><div class="company-mark ${item.company === 'Dragonfly' ? 'dragonfly' : ''}" aria-hidden="true">${escape(item.mark)}</div><div><h3>${escape(item.company)}</h3><p class="experience-role">${escape(item.role)}</p><p class="experience-period">${escape(item.period)}</p></div><div class="experience-detail"><p>${escape(item.summary)}</p><ul>${item.points.map(point => `<li>${escape(point)}</li>`).join('')}</ul></div></article>`).join('');

  // A deterministic generative illustration, not a chart of measured results.
  function landscape() {
    const project = (x,y,z=0) => [280 + x*39 + y*26, 323 + y*15 - x*12 - z*84];
    const height = (x,y) => 2.2*Math.exp(-((x+.45)**2/4+(y+.4)**2/5)) + .85*Math.exp(-((x-2.5)**2/2+(y-1.5)**2/2));
    let svg = '<title id="landscape-title">An abstract green wireframe landscape emerging from a field of data points</title><defs><radialGradient id="mesh-glow"><stop offset="0" stop-color="#e2e9d5"/><stop offset="1" stop-color="#f6f5ef" stop-opacity="0"/></radialGradient></defs><ellipse cx="280" cy="262" rx="250" ry="203" fill="url(#mesh-glow)"/>';
    for(let x=-5;x<=5;x+=.5) for(let y=-5;y<=5;y+=.5) { const [px,py]=project(x,y);svg+=`<circle cx="${px}" cy="${py}" r=".75" fill="#a1af8b" opacity=".45"/>`; }
    for(let axis=0;axis<2;axis++) for(let line=-4;line<=4.001;line+=.25) {
      let points=[];
      for(let p=-4;p<=4.001;p+=.10) { const x=axis ? line:p, y=axis?p:line;points.push(project(x,y,height(x,y)).map(n=>n.toFixed(2)).join(',')); }
      svg+=`<polyline points="${points.join(' ')}" fill="none" stroke="${axis?'#789363':'#436c4e'}" stroke-width="${axis?.65:.85}" opacity="${axis?.56:.78}"/>`;
    }
    const peak=project(-.45,-.4,height(-.45,-.4));
    svg+=`<circle cx="${peak[0]}" cy="${peak[1]}" r="4" fill="#284e39"/><circle cx="${peak[0]}" cy="${peak[1]}" r="9" fill="none" stroke="#628353" stroke-width=".8"/>`;
    $('#landscape').innerHTML=svg;
  }
  landscape();

  const sourceLink = (project,label,style) => project.repository ? `<a class="${style}" href="${safeLink(project.repository)}" target="_blank" rel="noopener">${label}</a>` : "";

  function artwork(type) {
    const start='<svg viewBox="0 0 400 260" aria-hidden="true" focusable="false">';
    if(type==='sentiment') return start+`<g fill="#bcdcd2" font-family="Arial" font-size="14"><text x="48" y="37" fill="#dbfff3" font-size="16">Counter-Strike 2</text><text x="348" y="37" text-anchor="end">Weekly ratings</text>
<path d="M48 86H348M48 141H348M48 196H348" stroke="#34505a" stroke-width="1"/>
<text x="15" y="90">90%</text><text x="15" y="200">65%</text><text x="48" y="222">Aug 24</text><text x="348" y="222" text-anchor="end">Dec 7</text></g>
<polygon points="48,196 48,135.50 68,130.00 88,185.00 108,135.50 128,130.00 148,157.50 168,152.00 188,130.00 208,102.50 228,124.50 248,119.00 268,146.50 288,130.00 308,141.00 328,163.00 348,130.00 348,196" fill="#204745"/><polyline points="48,135.50 68,130.00 88,185.00 108,135.50 128,130.00 148,157.50 168,152.00 188,130.00 208,102.50 228,124.50 248,119.00 268,146.50 288,130.00 308,141.00 328,163.00 348,130.00" fill="none" stroke-width="3" stroke-linejoin="round" stroke="#81e4c7"/></svg>`;
    if(type==='spotify') {
      let bars='';for(let i=0;i<45;i++){const height=12+Math.abs(Math.sin(i*.59)*Math.cos(i*.16))*87;bars+=`<rect x="${45+i*7}" y="${125-height/2}" width="3" height="${height}" rx="1.5" fill="${i>17&&i<29?'#606080':'#a4a2b7'}"/>`;}
      return `${start}<circle cx="200" cy="125" r="84" fill="none" stroke="#cfccd9"/><circle cx="200" cy="125" r="104" fill="none" stroke="#d7d4df"/>${bars}<path d="M49 194H351" stroke="#cecadb"/><text x="49" y="213" font-family="monospace" font-size="8" fill="#7b7890">taste → features → recommendations</text></svg>`;
    }
    if(type==='game') return `${start}<g transform="translate(43,50)"><path d="M0 152V17M0 152H311" stroke="#a7aa94" stroke-width=".8"/><g stroke="#d2d2be" stroke-width=".6"><path d="M0 113H311M0 74H311M0 35H311M62 17V152M124 17V152M186 17V152M248 17V152M310 17V152"/></g><path d="M0 143C27 151 34 105 62 112S96 65 124 76 154 84 186 47 230 56 248 31 281 42 310 10" fill="none" stroke="#557255" stroke-width="2"/><path d="M0 147C30 139 40 131 62 134S99 110 124 109 163 97 186 90 224 91 248 70 286 74 310 59" fill="none" stroke="#8b947b" stroke-width="1.5" stroke-dasharray="3 4"/><circle cx="248" cy="31" r="4" fill="#557255"/><text x="0" y="171" font-family="monospace" font-size="8" fill="#858a72">OBSERVE</text><text x="266" y="171" font-family="monospace" font-size="8" fill="#858a72">EXPLAIN</text></g></svg>`;
    return `${start}<g stroke="#91a184" stroke-width="1" fill="none"><path d="M77 80L166 122M77 173L166 138M226 130L317 79M226 130L317 177M77 80V173M317 79V177"/><circle cx="77" cy="80" r="23"/><circle cx="77" cy="173" r="23"/><circle cx="317" cy="79" r="23"/><circle cx="317" cy="177" r="23"/><circle cx="196" cy="130" r="51" stroke="#bdc8b2" stroke-dasharray="2 4"/></g><rect x="164" y="98" width="64" height="64" rx="14" fill="#355b45"/><g fill="#c7dab2"><rect x="181" y="116" width="8" height="8" rx="1"/><rect x="201" y="116" width="8" height="8" rx="1"/><rect x="181" y="136" width="8" height="8" rx="1"/><rect x="201" y="136" width="8" height="8" rx="1"/></g><g font-family="monospace" font-size="8" fill="#5a7250" text-anchor="middle"><text x="77" y="83">DATA</text><text x="77" y="176">PLAN</text><text x="317" y="82">MODEL</text><text x="317" y="180">WHY?</text></g><g fill="#355b45"><circle cx="124" cy="102" r="3"/><circle cx="268" cy="106" r="3"/></g></svg>`;
  }
  $('#featured-projects').innerHTML=data.projects.filter(project=>project.featured).map((project,index)=>`<article class="project-card"><div class="project-image ${escape(project.visual)}">${artwork(project.visual)}</div><div class="card-meta"><span>${escape(project.category)}</span><span><span class="tiny-dot"></span>${escape(project.status)}</span></div><h3 class="card-title"><button data-project="${escape(project.id)}">${escape(project.title)}</button></h3><p class="card-description">${escape(project.description)}</p>${tags(project.tags)}<div class="card-links">${project.demo?`<a class="case-link featured-link" href="${safeLink(project.demo)}">Open dashboard</a>${sourceLink(project,"GitHub","case-link")}`:""}<button class="case-link" data-project="${escape(project.id)}">Project notes<span class="sr-only"> for ${escape(project.title)}</span></button></div></article>`).join('');

  const categories=['All projects',...new Set(data.projects.map(project=>project.category))];
  $('#project-total').textContent=String(data.projects.length).padStart(2,'0');
  $('#filters').innerHTML=categories.map((category,index)=>`<button type="button" data-filter="${escape(category)}" aria-pressed="${index===0}">${escape(category==='All projects'?'All':category)}</button>`).join('');
  function renderIndex(filter='All projects') {
    const projects=data.projects.filter(project=>filter==='All projects'||project.category===filter);
    $('#project-list').innerHTML=projects.map(project=>`<article class="project-row"><button class="row-title" data-project="${escape(project.id)}">${escape(project.title)}</button><p class="row-description">${escape(project.label)}</p><span class="row-access">${escape(project.access)}</span><button class="row-arrow" data-project="${escape(project.id)}" aria-label="Read about ${escape(project.title)}">+</button></article>`).join('');
    $('#filter-status').textContent=`Showing ${projects.length} ${filter==='All projects'?'projects':filter+' projects'}.`;
  }
  renderIndex();
  $('#filters').addEventListener('click',event=>{
    const button=event.target.closest('[data-filter]');if(!button)return;
    all('[data-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    renderIndex(button.dataset.filter);
  });

  const dialog=$('#project-dialog');let trigger=null;
  function openProject(id,button) {
    const project=data.projects.find(item=>item.id===id);if(!project)return;
    trigger=button || null;
    $('#dialog-body').innerHTML=`<p class="dialog-category">${escape(project.category)} · ${escape(project.status)}</p><h2 id="dialog-title">${escape(project.title)}</h2><p class="dialog-label">${escape(project.label)}</p>${tags(project.tags)}<section class="dialog-section"><h3>The question</h3><p>${escape(project.question)}</p></section><section class="dialog-section"><h3>The approach</h3><p>${escape(project.approach)}</p></section><section class="dialog-section"><h3>Highlights</h3><ul>${project.highlights.map(point=>`<li>${escape(point)}</li>`).join('')}</ul></section>${project.image?`<figure class="result-figure"><img src="${safeLink(project.image)}" alt="${escape(project.imageAlt)}" loading="lazy"><figcaption>Project output · synthetic benchmark</figcaption></figure>`:''}<p class="dialog-note">${escape(project.note)}</p><div class="dialog-actions">${project.demo?`<a class="button primary" href="${safeLink(project.demo)}">Open dashboard</a>${sourceLink(project,"View on GitHub","text-link")}<a class="text-link" href="${safeLink(project.guide)}">Read the methods guide (PDF)</a>`:project.repository?`<a class="button primary" href="${safeLink(project.repository)}" target="_blank" rel="noopener">View on GitHub</a>`:`<span class="dialog-source-label">${escape(project.access)} · Code isn’t publicly available.</span>`}<a class="text-link" href="mailto:${escape(data.email)}?subject=${encodeURIComponent('About '+project.title)}">Ask me about this project</a></div>`;
    document.body.classList.add('dialog-open');dialog.showModal();dialog.scrollTop=0;
    $('#close-dialog').focus();
  }
  document.addEventListener('click',event=>{const button=event.target.closest('[data-project]');if(button)openProject(button.dataset.project,button);});
  $('#close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();});
  dialog.addEventListener('close',()=>{document.body.classList.remove('dialog-open');if(trigger?.isConnected)trigger.focus();});
  $('#copy-email').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText(data.email);$('#copy-status').textContent='Email copied.';}
    catch{$('#copy-status').textContent=`Copy this address: ${data.email}`;}
  });
})();
