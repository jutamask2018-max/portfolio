const $ = id => document.getElementById(id);
$('year').textContent = new Date().getFullYear();

$('menuBtn').addEventListener('click', () => $('navLinks').classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', event => {
 event.preventDefault();
 const target = document.querySelector(a.getAttribute('href'));
 if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
 $('navLinks').classList.remove('open');
}));
$('backTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

const navAnchors=[...document.querySelectorAll('.nav-links a')];
const pageSections=navAnchors.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
const revealTargets=document.querySelectorAll('section .section-head, section .panel, section .skill-card, section .project, section .timeline-item, section .contact-card');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target);}});
 },{threshold:.12});
 revealTargets.forEach(el=>revealObserver.observe(el));
 const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    navAnchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+entry.target.id));
   }
  });
 },{rootMargin:'-25% 0px -60% 0px'});
 pageSections.forEach(section=>sectionObserver.observe(section));
}
function updateScrollUI(){
 const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
 const progress=maxScroll>0?(window.scrollY/maxScroll)*100:0;
 $('scrollProgress').style.width=progress+'%';
 $('backTop').classList.toggle('show',window.scrollY>500);
}
window.addEventListener('scroll',updateScrollUI,{passive:true});
updateScrollUI();

const certificateCards = [...document.querySelectorAll('.certificate-card')];
const configuredCertificates = certificateCards.filter(card => card.dataset.pdf || card.dataset.image);
const pdfCertificates = configuredCertificates.filter(card => card.dataset.pdf);
const certificateCarousel = $('certificateCarousel');
const certificateTrack = $('certificateTrack');

configuredCertificates.forEach(card => {
 card.hidden = false;
 const openCertificate = () => {
  const title = card.querySelector('.certificate-caption').textContent.trim();
  const imagePath = card.dataset.image;
  viewCertificate(imagePath || card.dataset.pdf.trim(), title, Boolean(imagePath));
 };
 card.addEventListener('click', openCertificate);
 card.addEventListener('keydown', event => {
  if(event.key==='Enter' || event.key===' '){
   event.preventDefault();
   openCertificate();
  }
 });
});

certificateCarousel.hidden = configuredCertificates.length === 0;
$('certificateInstructions').hidden = configuredCertificates.length > 0;

if('IntersectionObserver' in window){
 const previewObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
   if(entry.isIntersecting){
    const preview = entry.target.querySelector('.certificate-thumbnail');
    if(!preview.src)preview.src = entry.target.dataset.pdf.trim() + '#page=1';
    previewObserver.unobserve(entry.target);
   }
  });
 },{root:certificateTrack,rootMargin:'0px 320px'});
 pdfCertificates.forEach(card => previewObserver.observe(card));
}else{
 pdfCertificates.forEach(card => {
  card.querySelector('.certificate-thumbnail').src = card.dataset.pdf.trim() + '#page=1';
 });
}

if(configuredCertificates.length > 0){
 $('certificatePrevious').addEventListener('click', () => {
  certificateTrack.scrollBy({left:-certificateTrack.clientWidth * .8,behavior:'smooth'});
 });
 $('certificateNext').addEventListener('click', () => {
  certificateTrack.scrollBy({left:certificateTrack.clientWidth * .8,behavior:'smooth'});
 });
}

function viewCertificate(filePath, title, isImage){
 $('documentTitle').textContent = title;
 const pdfPreview = $('cvPreview');
 const imagePreview = $('imagePreview');
 const openPdfLink = $('openPdfLink');
 const modalBox = document.querySelector('.certificate-modal-box');
 if(isImage){
  modalBox.classList.add('image-preview');
  pdfPreview.hidden = true;
  pdfPreview.src = 'about:blank';
  imagePreview.src = filePath;
  imagePreview.alt = title;
  imagePreview.hidden = false;
  openPdfLink.hidden = true;
 }else{
  modalBox.classList.remove('image-preview');
  imagePreview.hidden = true;
  imagePreview.removeAttribute('src');
  pdfPreview.hidden = false;
  pdfPreview.src = filePath;
  openPdfLink.href = filePath;
  openPdfLink.hidden = false;
 }
 $('documentModal').classList.add('show');
}
const projects={
 carrybuddy:{
  title:'SUTCarryBuddy — Campus Errand App',
  body:`<p><strong>Overview</strong><br>A university group project: a mobile application connecting people who need items delivered or errands completed with runners on campus.</p><p><strong>My contributions</strong></p><ul><li><strong>Order Detail &amp; Proof of Purchase:</strong> Built the order detail screen covering order status tracking, live GPS updates, proof of purchase image uploads, and order workflows.</li><li><strong>AI Delivery Check:</strong> Implemented location verification using the Haversine formula (checking within a 100-meter radius) combined with Gemini AI Vision to detect parcel delivery validity and damage severity.</li><li><strong>Discovery &amp; Maps:</strong> Developed runner/store search features and integrated maps (Leaflet &amp; OpenStreetMap) for pinning pickup and drop-off locations.</li><li><strong>Trust &amp; Ratings:</strong> Built features to view Trust Scores and implemented runner rating workflows.</li></ul><p><strong>Tech stack:</strong> React Native, Expo, TypeScript, Supabase (PostgreSQL, Realtime, Storage, RPC), Gemini AI Vision, Leaflet / OpenStreetMap.</p><p class="hint">This is an academic prototype and is not deployed on app stores. It runs locally and is tested on mobile devices via Expo Go.</p>`,
  links:[['GitHub','https://github.com/jutamask2018-max'],['Project Presentation Video','https://drive.google.com/file/d/1mgFubTB1qXoo-11yRLoI0cKI1cRTjlgE/view?usp=drive_link']],
  actionNote:'App demo starts at 4:50'
 },
 admin:{
  title:'SUTCarryBuddy — Admin Dashboard',
  body:`<p><strong>Overview</strong><br>An administrative web interface for managing, moderating, and monitoring key operations.</p><p><strong>My contributions</strong></p><ul><li>Built the complete admin dashboard covering overview analytics, member management, and drop-off locations &amp; store management.</li><li>Developed reported-post review workflows alongside transaction and dispute management screens (including escrow refunds and trust score adjustments).</li><li>Integrated real-time data synchronization and administrative control workflows across the entire admin panel.</li></ul><p><strong>Tech:</strong> React Native (Expo / Web), TypeScript, JavaScript, Supabase (PostgreSQL, Realtime, RPC)</p>`,
  links:[['Demo Video','https://drive.google.com/file/d/1A12BDhvSwcn2Oqp5l-hmutq4-z8UfbTW/view?usp=sharing']]
 },
 bookstore:{
  title:'Online Bookstore System',
  body:`<p><strong>Overview</strong><br>An academic group project for managing an online bookstore workflow—covering user authentication, book browsing and search, shopping cart, order placement, promotions, reviews, trial reading, and admin management.</p><p><strong>My contributions</strong> <span class="hint">(Core Developer — 1 of 3 developers in a 6-person team)</span></p><ul><li>Handled full-cycle development alongside 2 other developers (while the other 3 members focused on Figma UI design, book content/synopses, the project report, and presentation video editing).</li><li>Designed the <strong>Class Diagram</strong> and prepared the <strong>user manual</strong> for the system.</li><li>Co-developed core application modules applying OOP principles (inheritance, method overriding, and polymorphism for Customer/Admin roles and promotions).</li><li>Implemented data structures (Binary Search Tree / Hash Table) for book search and <strong>SQL database</strong> integration for storing users, books, orders, and payments.</li></ul><p><strong>Tech stack:</strong> Java, Object-Oriented Programming (OOP), Data Structures, SQL</p><p class="hint">This was an academic group prototype. Real payment gateway and live shipping tracking were out of scope.</p>`,
  links:[['Report','Report-C08.pdf'],['Video link','https://youtu.be/cRMcz5vpdes?si=pI-punWRuXZpzgE9']]
 },
};
document.querySelectorAll('.project[data-project]').forEach(card=>{
 card.addEventListener('click',()=>openProject(card.dataset.project));
 card.addEventListener('keydown',event=>{
  if(event.key==='Enter' || event.key===' '){
   event.preventDefault();
   openProject(card.dataset.project);
  }
 });
});
function openProject(key){
 const p=projects[key];$('modalTitle').textContent=p.title;$('modalContent').innerHTML=p.body;
 $('modalActions').innerHTML='';
 p.links.forEach(([label,url])=>{const a=document.createElement('a');a.className='btn';a.textContent=label+' ↗';a.href=url;if(url!=='#'){a.target='_blank';a.rel='noopener';}else{a.addEventListener('click',e=>{e.preventDefault();alert('Replace this placeholder link in the HTML with your actual project URL.');});} $('modalActions').appendChild(a);});
 $('modalActionNote').textContent=p.actionNote || '';
 $('modalActionNote').hidden=!p.actionNote;
 $('projectModal').classList.add('show');
}
function closeModal(id){
 $(id).classList.remove('show');
 if(id==='documentModal'){
  $('cvPreview').src='about:blank';
  $('cvPreview').hidden=true;
  $('imagePreview').removeAttribute('src');
  $('imagePreview').hidden=true;
  $('openPdfLink').hidden=true;
  document.querySelector('.certificate-modal-box').classList.remove('image-preview');
 }
}
document.querySelectorAll('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id);}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal.show').forEach(m=>closeModal(m.id));});
