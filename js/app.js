/* ============================================================
   Vertex Career Institute (VCI) — App Logic (Part 1)
   localStorage mock data, offline-first, no backend
   ============================================================ */
const STUDENT_NAME = 'NIRMALA DEVI';
const KEYS = {
  lms: 'vci_lms',
  tests: 'vci_tests',
  exams: 'vci_exams',
  notifications: 'vci_notifications'
};
function read(k){try{return JSON.parse(localStorage.getItem(k)||'[]');}catch{return[];}}
function write(k,d){localStorage.setItem(k,JSON.stringify(d));}
function initStorage(){
  if(!localStorage.getItem(KEYS.lms)){
    write(KEYS.lms,[
      {id:1,time:'12:00 am',subject:'Physics',topic:'S.H.M. Lecture 76-03',desc:'DPP-12 Simple Harmonic Motion numerical practice',meta:'Chapter 14 • 45 min',type:'lecture',color:'yellow'},
      {id:2,time:'2:30 pm',subject:'Chemistry',topic:'Organic Chemistry - Alcohols',desc:'Revision of reaction mechanisms and named reactions',meta:'Chapter 11 • 50 min',type:'lecture',color:'green'},
      {id:3,time:'10:15 am',subject:'Biology',topic:'Cell Division - Mitosis',desc:'Detailed study of prophase, metaphase, anaphase, telophase',meta:'Chapter 8 • 40 min',type:'lecture',color:'yellow'},
      {id:4,time:'4:00 pm',subject:'Physics',topic:'Electrostatics',desc='Coulomb’s law and electric field problems',meta:'Chapter 1 • 55 min',type:'lecture',color:'green'}
    ]);
  }
  if(!localStorage.getItem(KEYS.tests)){
    write(KEYS.tests,[
      {id:1,name:'Sr. VCI_A_MTS_P-03',subject:'NEET',date:'25 Jul 2020',time:'10:00 AM',duration:'75 mins • 45 Ques',status:'upcoming'},
      {id:2,name:'VCI Batch Test - Physics',subject:'Physics',date:'28 Jul 2020',time:'09:00 AM',duration:'60 mins • 30 Ques',status:'upcoming'},
      {id:3,name:'Full Syllabus Mock - 1',subject:'NEET',date:'05 Aug 2020',time:'10:30 AM',duration:'180 mins • 180 Ques',status:'upcoming'},
      {id:4,name:'Chapterwise Test - Chemistry',subject:'Chemistry',date:'24 May 2020',time:'08:45 AM',duration:'180 mins • 180 Ques',status:'previous'},
      {id:5,name:'Previous Mock - NEET 2019',subject:'NEET',date:'10 Apr 2020',time:'11:00 AM',duration:'180 mins • 180 Ques',status:'previous'}
    ]);
  }
  if(!localStorage.getItem(KEYS.exams)){
    write(KEYS.exams,[
      {name:'VCI MTS P-01',date:'10 Jul 2020',total:450,per:41.17,rank:124,subject:'TOTAL'},
      {name:'VCI MTS P-02',date:'17 Jul 2020',total:480,per:44.50,rank:98,subject:'TOTAL'},
      {name:'Biology Mock - 1',date:'20 Jul 2020',total:360,per:72.00,rank:45,subject:'BIOLOGY'},
      {name:'Physics Weekly',date:'22 Jul 2020',total:210,per:38.10,rank:210,subject:'PHYSICS'},
      {name:'Chemistry Drill',date:'24 Jul 2020',total:240,per:56.25,rank:156,subject:'CHEMISTRY'},
      {name:'VCI MTS P-03',date:'26 Jul 2020',total:510,per:47.22,rank:76,subject:'TOTAL'},
      {name:'NEET Past Paper',date:'28 Jul 2020',total:540,per:50.00,rank:64,subject:'TOTAL'},
      {name:'Biology Revision Test',date:'30 Jul 2020',total:380,per:68.40,rank:52,subject:'BIOLOGY'}
    ]);
  }
  if(!localStorage.getItem(KEYS.notifications)){
    write(KEYS.notifications,[
      {id:1,title:'VCI Support',body:'Dear NIRMALA DEVI, your batch SR, TITAN BATCH-AE3 fee reminder is due. Please pay by 20th July.',type:'support',unread:true},
      {id:2,title:'Batch Update',body:'New lecture schedule for TITAN BATCH-AE3 has been published. Check LMS Report.',type:'batch',unread:false}
    ]);
  }
}
/* == Navigation == */
function showPage(id){
  if(String(id).includes('.html')){ location.href = id; return; }
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const el=document.getElementById(id);
  if(el) el.classList.add('active');
  setBottomNav(id);
  closeDrawer();
  window.scrollTo(0,0);
}
function setBottomNav(page){
  document.querySelectorAll('.nav-item').forEach(el=>el.classList.remove('active'));
  const map={'home-page':'nav-home','lms-page':'nav-dashboard','test-schedule-page':'nav-dashboard','exam-report-page':'nav-dashboard','notifications-page':'nav-inbox','contact-page':'nav-home'};
  const target=map[page];
  if(target){const el=document.getElementById(target);if(el)el.classList.add('active');}
}
/* Drawer */
const drawerOverlay=document.getElementById('drawer-overlay');
const drawer=document.getElementById('drawer');
function openDrawer(){drawerOverlay.classList.add('open');drawer.classList.add('open');}
function closeDrawer(){drawerOverlay.classList.remove('open');drawer.classList.remove('open');}
function toast(msg,type='info'){
  const el=document.getElementById('toast');
  el.textContent=msg;el.className='alert alert-'+type+' show';
  setTimeout(()=>el.classList.remove('show'),3000);
}
/* == PWA Install == */
let deferredPrompt=null;
const installBtn=document.getElementById('install-pwa');
window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault();deferredPrompt=e;if(installBtn)installBtn.style.display='inline-flex';});
function installPWA(){if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt.userChoice.then(()=>{deferredPrompt=null;if(installBtn)installBtn.style.display='none';});}
/* == Init == */
document.addEventListener('DOMContentLoaded',()=>{
  initStorage();
  document.getElementById('student-name').textContent=STUDENT_NAME;
  // drawer toggles
  document.querySelectorAll('[data-drawer="open"]').forEach(b=>b.addEventListener('click',openDrawer));
  document.querySelectorAll('[data-drawer="close"]').forEach(b=>b.addEventListener('click',closeDrawer));
  drawerOverlay.addEventListener('click',closeDrawer);
  // bottom nav
  document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',(e)=>{
    if(b.tagName==='A') return;
    const t=b.dataset.to;if(t)showPage(t);
  }));
  // install button
  if(installBtn)installBtn.addEventListener('click',installPWA);
  // back buttons
  document.querySelectorAll('[data-back="home"]').forEach(b=>b.addEventListener('click',()=>showPage('index.html')));
  // page-specific init
  const page=location.pathname.split('/').pop()||'index.html';
  if(page==='lms-report.html')initLMS();
  if(page==='test-schedule.html')initTestSchedule();
  if(page==='test-exams-report.html')initExamReport();
  if(page==='notifications.html')initNotifications();
  if(page==='contact-us.html')initContact();
});
/* == PART 2A: LMS REPORT == */
let lmsTab='lecture',lmsDate='15 Jul';
function initLMS(){
  renderLMSTab();
  document.getElementById('lms-date-left').addEventListener('click',()=>shiftDate(-1));
  document.getElementById('lms-date-right').addEventListener('click',()=>shiftDate(1));
  document.querySelectorAll('#lms-page .tab').forEach(t=>t.addEventListener('click',()=>{
    document.querySelectorAll('#lms-page .tab').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');lmsTab=t.dataset.tab;renderLMSTab();
  }));
}
function shiftDate(dir){
  const dates=['14 Jul','15 Jul, 2020','16 Jul'];
  const i=dates.indexOf(lmsDate);let ni=i+dir;if(ni<0)ni=0;if(ni>dates.length-1)ni=dates.length-1;
  lmsDate=dates[ni];document.getElementById('lms-date-text').textContent=lmsDate;renderLMSTab();
}
function renderLMSTab(){
  const list=document.getElementById('lms-list');const all=read(KEYS.lms);const filtered=all.filter(x=>x.type===lmsTab);
  list.innerHTML=filtered.map(x=>`
    <div class="tl-item ${x.color}">
      <div class="tl-header"><span class="tl-time">${x.time}</span><span class="tl-tick">✔✔</span></div>
      <div class="tl-subject">${x.subject}</div>
      <div class="tl-topic">${x.topic}</div>
      <div class="tl-desc">${x.desc}</div>
      <div class="tl-meta">${x.meta} • ${lmsDate}</div>
    </div>
  `).join('');
}
/* == PART 2A: TEST SCHEDULE == */
function initTestSchedule(){
  const cont=document.getElementById('upcoming-list');const tests=read(KEYS.tests);
  const upcoming=tests.filter(t=>t.status==='upcoming');const previous=tests.filter(t=>t.status==='previous');
  cont.innerHTML=upcoming.map(t=>`
    <div class="test-card"><div class="t">${t.subject}</div><h4>${t.name}</h4>
      <div class="meta">${t.date} • ${t.time}</div><div class="meta">${t.duration} • #${t.subject}</div>
      <button class="btn btn-outline btn-block" onclick="toast('Viewing test details (demo)')">View</button></div>
  `).join('');
  document.getElementById('previous-list').innerHTML=previous.map(t=>`
    <div class="prev-card"><div class="prev-left">
      <div class="prev-date">${t.date}, ${t.time}</div><h4>${t.name}</h4>
      <div class="prev-subjects">${t.subject} • ${t.subject}</div><div class="prev-meta">${t.duration} • #${t.subject}</div></div>
      <div class="prev-right">
        <button class="btn btn-outline" onclick="toast('Viewing result (demo)')">View</button>
        <button class="btn btn-primary" onclick="toast('Result downloaded (demo)')">Result</button></div></div>
  `).join('');
}
/* == PART 2B: EXAM REPORT == */
let examTab='TOTAL';
function initExamReport(){
  document.querySelectorAll('#exam-report-page .tab').forEach(t=>t.addEventListener('click',()=>{
    document.querySelectorAll('#exam-report-page .tab').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');examTab=t.dataset.tab;renderExamTable();
  }));
  renderExamTable();
}
function renderExamTable(){
  const exams=read(KEYS.exams);const filtered=examTab==='TOTAL'?exams:exams.filter(e=>e.subject===examTab);
  const avg=(filtered.reduce((s,e)=>s+e.per,0)/filtered.length||0).toFixed(2);
  const gt=filtered.reduce((s,e)=>s+e.total,0);
  document.getElementById('exam-avg').textContent=avg+'%';
  document.getElementById('exam-gt').textContent=gt+'/'+(filtered.length*1000);
  const tbody=document.getElementById('exam-tbody');
  tbody.innerHTML=filtered.map((e,i)=>`
    <tr><td><strong>${e.name}</strong><br><span style="font-size:0.75rem;color:var(--text-muted)">${e.date}</span></td>
    <td>${e.total}</td><td>${e.per}%</td><td><span class="badge-rank">#${e.rank}</span></td></tr>
  `).join('');
}
/* == PART 2B: NOTIFICATIONS == */
function initNotifications(){
  const list=document.getElementById('notif-list');const notifs=read(KEYS.notifications);
  list.innerHTML=notifs.map(n=>`
    <div class="navy-card ${n.unread?'':'white'}" onclick="toast('${n.title}: ${n.body.substring(0,40)}...')">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div><div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
          <strong style="font-size:0.9rem;color:var(--teal);">${n.title}</strong>${n.unread?'<span class="unread-badge">1</span>':''}</div>
          <p style="font-size:0.85rem;color:var(--text-muted);margin:0;">${n.body}</p></div>
        <span class="chevron">›</span></div></div>
  `).join('');
  document.getElementById('notif-empty').innerHTML=`
    <div class="navy-card white" style="text-align:center;"><p style="color:var(--text-muted);margin:0;">Notifications - No new messages</p>
    <div class="row" style="margin-top:8px;"><span class="chevron">›</span></div></div>`;
}
/* == PART 2B: CONTACT == */
function initContact(){
  document.querySelectorAll('.action-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const txt=btn.querySelector('.t').textContent.trim();
      if(txt.startsWith('TOLL FREE')||txt.startsWith('HELP LINE')){location.href='tel:+91-8000-123-456';toast('Dialing support number...');}
      else if(txt.startsWith('info@')){location.href='mailto:info@vertexcareer.in';toast('Opening email app...');}
      else if(txt.includes('YOUTUBE')){location.href='https://youtube.com/@vertexcareerinstitute';toast('Opening YouTube channel...');}
      else if(txt.includes('FACEBOOK')){location.href='https://facebook.com/vertexcareerinstitute';toast('Opening Facebook page...');}
      else if(txt.includes('TWITTER')){location.href='https://twitter.com/vertexcareerin';toast('Opening Twitter profile...');}
      else if(txt.includes('JUST DIAL')){toast('Opening Just Dial listing...');}
      else if(txt.includes('MAP')){location.href='https://maps.google.com/?q=Vertex+Career+Institute,+Main+Road,+City-332001';toast('Opening map...');}
      else if(txt.includes('HTTPS')){location.href='https://vertexcareer.in';toast('Opening official website...');}
      else{toast('Action triggered (demo)');}
    });
  });
}
/* == END PART 2B == */