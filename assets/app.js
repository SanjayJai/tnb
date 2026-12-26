'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const serviceData = [
 {name:'Full Title Search',label:'A COMPLETE PICTURE',title:'Follow the history.<br>Find the details.',copy:'Research ownership and relevant recorded instruments within your agreed search period, jurisdiction, and product requirements.',points:['Ownership and vesting documents','Deeds, mortgages, and releases','Relevant liens and judgments']},
 {name:'Two-Owner Search',label:'TWO OWNERS. ONE CLEAR PICTURE.',title:'Connect the past.<br>Understand the present.',copy:'Research focused on the current owner and required prior-owner period, following your product instructions and jurisdiction requirements.',points:['Current and prior-owner conveyances','Relevant mortgage and release history','Client-specified liens and judgments']},
 {name:'Current Owner Search',label:'FOCUSED ON TODAY',title:'The current owner.<br>The relevant records.',copy:'A focused review of current vesting and the record items required for your assignment, within the agreed search scope.',points:['Current vesting and deed references','Mortgages, assignments, and releases','Requested tax, lien, and judgment records']},
 {name:'Quality Control',label:'A CAREFUL SECOND LOOK',title:'Small details.<br>A considered review.',copy:'Review completed reports for completeness and consistency with your instructions, product checklist, and reporting standards.',points:['Names, dates, and recording references','Document relationships and report fields','Exceptions and completeness checks']},
 {name:'Property Record Research',label:'THE DOCUMENTS BEHIND THE DETAILS',title:'Find the records.<br>Organize the findings.',copy:'Targeted public-record research for requested document types, subject to jurisdiction, authorized access, and source availability.',points:['Deeds, mortgages, and assignments','Tax records, liens, and judgments','Requested probate or foreclosure records']},
 {name:'Dedicated Team Support',label:'MORE CAPACITY. SHARED PRIORITIES.',title:'Your workflow.<br>An extended team.',copy:'Explore flexible support for recurring or overflow research work, with team allocation and communication agreed around your workload.',points:['Agreed volumes and product instructions','Reporting and escalation coordination','Flexible project or recurring support']},
 {name:'Tax Calling & Tax Search',label:'ACCURATE TAX VERIFICATION',title:'Direct county calling.<br>Reliable tax search.',copy:'Search county tax portals and contact county tax offices directly to verify property tax status, delinquent balances, due dates, and payment schedules.',points:['Property tax search & verification','Delinquent tax & due date checks','Structured tax information reporting']},
 {name:'Deed Search',label:'CONVEYANCE & VESTING',title:'Trace the deeds.<br>Confirm the vesting.',copy:'Locate and verify recorded deeds, ownership transfers, and vesting details within your requested search period and jurisdiction.',points:['Current and prior vesting deeds','Recording dates and instrument numbers','Grantor, grantee, and legal descriptions']},
 {name:'Judgment & Liens',label:'ENCUMBRANCE RESEARCH',title:'Identify open liens.<br>Clarify every filing.',copy:'Targeted searches for open judgments, federal and state tax liens, municipal liens, and recorded encumbrances affecting the property or named parties.',points:['Federal, state, and local tax liens','Civil judgments and court dockets','Releases, satisfactions, and open balances']}
];
const stepData=[
 ['Understand. Confirm. Begin.','We start by understanding your order requirements, search scope, property details, and client-specific instructions.',['Review order details and property information','Confirm search type and applicable scope','Understand client-specific requirements','Establish expected turnaround timelines']],
 ['Search. Verify. Document.','Our research team reviews relevant property records and public information using available county and other authorized research platforms.',['Current Owner Search (COS) & Two-Owner Search (2OS)','Full Title Search, deeds, mortgages, and assignments','Liens, judgments, tax, probate, and foreclosure records']],
 ['Organize. Structure. Present.','Research findings are organized into a clear, consistent report following the applicable client requirements and reporting format.',['Organize relevant document information','Prepare ownership, vesting, mortgage, and lien findings','Include supporting document references in your format']],
 ['Check. Validate. Refine.','Every completed assignment receives a quality review before submission to help identify inconsistencies, missing information, and reporting issues.',['Verify property, ownership, and chain of title details','Cross-check mortgage, lien, and document references','Confirm report completeness and client instructions']],
 ['Deliver. Listen. Improve.','We submit completed assignments through the approved client delivery channel, communicate exceptions, and address feedback under agreed revision and escalation terms.',['Approved delivery channel & clear exception notes','Timely communication, feedback, and follow-up','Continuous process improvement']]
];
const menu=$('.menu-toggle');menu?.addEventListener('click',()=>{const open=$('#navigation').classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.textContent=open?'×':'☰';});
$$('#navigation a').forEach(a=>a.addEventListener('click',()=>{$('#navigation').classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰';}));
function selectService(index,focus=false){const s=serviceData[index];const explorerPhoto=$('.service-explorer-image');if(explorerPhoto){explorerPhoto.src=`assets/images/${explorerPhotos[index]}.jpg`;explorerPhoto.alt=s.name+' — illustrative stock photography';}$$('[data-service]').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;});$('#service-panel').setAttribute('aria-labelledby',`service-${index}`);$('#service-label').textContent=s.label;$('#service-title').innerHTML=s.title;$('#service-copy').textContent=s.copy;$('#service-points').replaceChildren(...s.points.map(t=>{const li=document.createElement('li');li.textContent=t;return li;}));$('#service-quote').innerHTML=`Discuss ${s.name} <span>↗</span>`;$('#service-quote').dataset.selected=s.name;if(focus)$(`[data-service="${index}"]`).focus();}
$$('[data-service]').forEach((b,i)=>{b.addEventListener('click',()=>selectService(i));b.addEventListener('keydown',e=>{let n=i;const total=serviceData.length;if(['ArrowDown','ArrowRight'].includes(e.key))n=(i+1)%total;else if(['ArrowUp','ArrowLeft'].includes(e.key))n=(i+total-1)%total;else if(e.key==='Home')n=0;else if(e.key==='End')n=total-1;else return;e.preventDefault();selectService(n,true);});});
function selectStep(index,focus=false){const s=stepData[index];$$('[data-step]').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;});$('#process-panel').setAttribute('aria-labelledby',`step-${index}`);$('#step-number').textContent=`0${index+1}`;$('#step-title').textContent=s[0];$('#step-copy').textContent=s[1];$('#step-checklist').replaceChildren(...s[2].map(t=>{const el=document.createElement('span');el.textContent='✓ '+t;return el;}));if(focus)$(`[data-step="${index}"]`).focus();}
$$('[data-step]').forEach((b,i)=>{b.addEventListener('click',()=>selectStep(i));b.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%5;else if(e.key==='ArrowLeft')n=(i+4)%5;else if(e.key==='Home')n=0;else if(e.key==='End')n=4;else return;e.preventDefault();selectStep(n,true);});});
const slides=[
 ['Every record matters.<br>Every detail.<br><em>Every time.</em>','Title research with a human focus. Thoughtful support for US title professionals, from the first record to the final review.','assets/videos/property.mp4','assets/images/residential.jpg'],
 ['A careful review.<br>A clearer report.<br><em>A shared standard.</em>','From recording references to report completeness, our review follows the details that matter to your team.','assets/videos/review.mp4','assets/images/document-review.jpg'],
 ['Your next chapter.<br>Our shared focus.<br><em>Let’s move forward.</em>','An extended research team for your recurring and overflow work, aligned with your instructions and priorities.','assets/videos/partnership.mp4','assets/images/architecture.jpg']
];
let currentSlide=0,paused=reduced,timer;const video=$('#hero-video');
function schedule(){clearInterval(timer);if(!paused&&!document.hidden)timer=setInterval(()=>showSlide((currentSlide+1)%3),8500);}
function showSlide(i){currentSlide=(i+3)%3;$('#hero-title').innerHTML=slides[currentSlide][0];$('#hero-description').textContent=slides[currentSlide][1];$$('[data-slide]').forEach((b,n)=>{b.classList.toggle('active',n===currentSlide);if(n===currentSlide)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});video.poster=slides[currentSlide][3];video.src=slides[currentSlide][2];if(!paused)video.play().catch(()=>{});schedule();}
if(video){if(!reduced)video.play().catch(()=>{});$$('[data-slide]').forEach(b=>b.addEventListener('click',()=>showSlide(Number(b.dataset.slide))));$('#next-slide').addEventListener('click',()=>showSlide(currentSlide+1));$('#previous-slide').addEventListener('click',()=>showSlide(currentSlide-1));$('#video-toggle').addEventListener('click',()=>{paused=!paused;$('#video-toggle').textContent=paused?'▶':'Ⅱ';$('#video-toggle').setAttribute('aria-label',paused?'Play video and slideshow':'Pause video and slideshow');if(paused)video.pause();else video.play().catch(()=>{});schedule();});if(reduced){$('#video-toggle').textContent='▶';$('#video-toggle').setAttribute('aria-label','Play video and slideshow');}document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();else if(!paused)video.play().catch(()=>{});schedule();});schedule();}
const usStates=['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'];
const form=$('#quote-form');
if(form){
 const stateSel=form.querySelector('#field-state');
 if(stateSel&&stateSel.options.length<=1){
  usStates.forEach(st=>{const o=document.createElement('option');o.value=st;o.textContent=st;stateSel.appendChild(o);});
 }
 const formTabs=$$('[data-form-tab]',form);
 const formPanes=$$('[data-form-pane]',form);
 const showFormTab=idx=>{
  formTabs.forEach((t,i)=>{const active=i===idx;t.classList.toggle('active',active);t.setAttribute('aria-selected',String(active));});
  formPanes.forEach((p,i)=>{p.classList.toggle('active',i===idx);});
 };
 formTabs.forEach((t,i)=>t.addEventListener('click',()=>showFormTab(i)));
 $$('[data-form-next]',form).forEach(b=>b.addEventListener('click',()=>showFormTab(Number(b.dataset.formNext))));
 $$('[data-form-prev]',form).forEach(b=>b.addEventListener('click',()=>showFormTab(Number(b.dataset.formPrev))));
 const defSvc=form.dataset.defaultService;
 if(defSvc&&form.elements.service)form.elements.service.value=defSvc;
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const invalid=[...form.elements].find(el=>el.willValidate&&!el.checkValidity());
  if(invalid){
   const pane=invalid.closest('[data-form-pane]');
   if(pane)showFormTab(Number(pane.dataset.formPane));
   form.reportValidity();
   return;
  }
  const data=new FormData(form);
  if(data.get('website'))return;
  const fields=[
   ['DATE ORDERED','dateOrdered'],['NEEDED BY DATE','neededByDate'],
   ['COMPANY NAME','company'],['PHONE NUMBER','phone'],['EMAIL','email'],['FAX','fax'],
   ['TYPE OF SEARCH','searchType'],['OWNER NAME','owner'],['BUYER NAME','buyer'],
   ['PROPERTY ADDRESS','address'],['CITY','city'],['STATE','state'],['COUNTY','county'],['YOUR NOTES','message']
  ];
  const content='TNB TITLE SEARCH SERVICES\nOrder inquiry draft — prepared locally, not submitted\n\n'+fields.map(([label,k])=>label+': '+(data.get(k)||'Not specified')).join('\n\n');
  const blob=new Blob([content],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download='TNB-order-inquiry.txt';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  $('#form-status').textContent='Your order draft has been downloaded. Share it with TNB at orders@tnbtss.com.';
 });
}
$$('.common-contact-form').forEach(cf=>{
 const defSvc=cf.dataset.defaultService;
 if(defSvc&&cf.elements.service)cf.elements.service.value=defSvc;
 cf.addEventListener('submit',e=>{
  e.preventDefault();
  if(!cf.reportValidity())return;
  const data=new FormData(cf);
  if(data.get('website'))return;
  const fields=[['YOUR NAME','name'],['BUSINESS / COMPANY','company'],['EMAIL','email'],['PHONE NUMBER','phone'],['SERVICE','service'],['MESSAGE','message']];
  const content='TNB TITLE SEARCH SERVICES\nContact inquiry draft — prepared locally, not submitted\n\n'+fields.map(([label,k])=>label+': '+(data.get(k)||'Not specified')).join('\n\n');
  const blob=new Blob([content],{type:'text/plain;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download='TNB-contact-inquiry.txt';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  const st=$('.form-status',cf);
  if(st)st.textContent='Your inquiry draft has been downloaded. Share it with TNB at orders@tnbtss.com.';
 });
});
$('#service-quote')?.addEventListener('click',e=>{const selected=e.currentTarget.dataset.selected||'Full Title Search';try{sessionStorage.setItem('tnb-service',selected);}catch{}if(form&&form.elements.service)form.elements.service.value=selected;});
if(form){let selected;try{selected=sessionStorage.getItem('tnb-service');}catch{}if(selected&&form.elements.service){form.elements.service.value=selected;try{sessionStorage.removeItem('tnb-service');}catch{}}}
const policies={privacy:['Privacy notice','This website is a static demonstration for TNB Title Search Services. The inquiry form prepares a text file in your browser. It does not transmit submissions to TNB or store them on a server.','No analytics, advertising cookies, or embedded third-party tracking tools have been added. Fonts are served locally. A temporary sessionStorage value remembers a service selection between pages.','Before a public business launch, TNB should replace this draft notice with approved details covering the business contact, actual inquiry handling, retention, visitor rights, and any hosting logs. Avoid including confidential property records in general inquiries.'],terms:['Terms of use','This website introduces TNB’s proposed title research and operational support services. Assignments, coverage, pricing, and delivery times are agreed individually.','Website information is not legal advice, a legal opinion, title insurance, or a guarantee of a property’s title. Research is limited to the agreed scope and available authorized records.','Stock media illustrates the design and does not depict TNB premises. Testimonial samples are illustrative layout content, not client endorsements. Final business terms must be approved before public launch.']};
$$('[data-dialog]').forEach(b=>b.addEventListener('click',()=>{const data=policies[b.dataset.dialog];$('#policy-title').textContent=data[0];$('#policy-body').replaceChildren(...data.slice(1).map(t=>{const el=document.createElement('p');el.textContent=t;return el;}));$('#policy-dialog').showModal();}));$('.dialog-close')?.addEventListener('click',()=>$('#policy-dialog').close());$('#policy-dialog')?.addEventListener('click',e=>{if(e.target===$('#policy-dialog'))$('#policy-dialog').close();});
// Year kept static in footer (2027)
if(!reduced&&'IntersectionObserver'in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.06});$$('.intro-grid,.section-top,.service-layout,.process-panel,.quality-head,.quality-items,.testimonial-grid,.coverage>div,.faq>div,.contact-copy,.values-grid,.service-cards').forEach(el=>{el.classList.add('reveal');obs.observe(el);});}
// Disclosure-based mega menus: click/touch, outside click, and Escape support.
const disclosures=$$('.nav-disclosure');
function closeDisclosures(except=null){disclosures.forEach(d=>{if(d!==except)d.open=false;});}
disclosures.forEach(d=>{d.addEventListener('toggle',()=>{if(d.open)closeDisclosures(d);});d.addEventListener('keydown',e=>{if(e.key==='Escape'){d.open=false;d.querySelector('summary').focus();}});});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))closeDisclosures();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDisclosures();$('#navigation')?.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰';}});
const route=location.pathname.split('/').pop()||'index.html';
$$('#navigation a').forEach(a=>{if(a.getAttribute('href')===route){a.setAttribute('aria-current','page');const group=a.closest('.nav-disclosure');if(group)group.dataset.active='true';}});
const explorerPhotos=['residential','property-keys','city-skyline','document-review','landscape','collaboration','document-review','architecture','office'];
