/* Baines Intercare v3.1 — Main JS */
(function(){
'use strict';

/* ===== NAVBAR ===== */
const navbar=document.getElementById('navbar');
const navToggle=document.getElementById('navToggle');
const navMenu=document.getElementById('navMenu');
if(navToggle){navToggle.addEventListener('click',()=>{navMenu.classList.toggle('show');navToggle.classList.toggle('active')})}
window.addEventListener('scroll',()=>{if(navbar)navbar.classList.toggle('scrolled',window.scrollY>50);const btn=document.getElementById('backToTop');if(btn)btn.classList.toggle('show',window.scrollY>400)});
document.querySelectorAll('.has-dropdown > a').forEach(a=>{a.addEventListener('click',function(e){if(window.innerWidth<=768){e.preventDefault();this.parentElement.classList.toggle('open')}})});

/* ===== BACK TO TOP ===== */
const backToTop=document.getElementById('backToTop');
if(backToTop)backToTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

/* ===== REVEAL ON SCROLL ===== */
const revealElements=document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
const revealObserver=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}})},{threshold:0.1,rootMargin:'0px 0px -40px 0px'});
revealElements.forEach(el=>revealObserver.observe(el));

/* ===== HERO SLIDER ===== */
const heroSlides=document.querySelectorAll('.hero-slide');
const heroDots=document.querySelectorAll('.slider-dot');
let currentSlide=0,slideInterval;
function goToSlide(n){heroSlides.forEach(s=>s.classList.remove('active'));heroDots.forEach(d=>d.classList.remove('active'));currentSlide=(n+heroSlides.length)%heroSlides.length;if(heroSlides[currentSlide])heroSlides[currentSlide].classList.add('active');if(heroDots[currentSlide])heroDots[currentSlide].classList.add('active')}
function startSlider(){slideInterval=setInterval(()=>goToSlide(currentSlide+1),6000)}
if(heroSlides.length>0){startSlider();heroDots.forEach((d,i)=>d.addEventListener('click',()=>{clearInterval(slideInterval);goToSlide(i);startSlider()}));const prevBtn=document.querySelector('.slider-arrow.prev');const nextBtn=document.querySelector('.slider-arrow.next');if(prevBtn)prevBtn.addEventListener('click',()=>{clearInterval(slideInterval);goToSlide(currentSlide-1);startSlider()});if(nextBtn)nextBtn.addEventListener('click',()=>{clearInterval(slideInterval);goToSlide(currentSlide+1);startSlider()})}

/* ===== STAT COUNTER ===== */
document.querySelectorAll('.stat-number').forEach(el=>{const target=el.getAttribute('data-target');if(!target)return;const isNum=/^\d+/.test(target);if(!isNum){el.textContent=target;return}
const num=parseInt(target);const suffix=target.replace(/[\d,]/g,'');let start=0;const step=Math.ceil(num/60);const timer=setInterval(()=>{start+=step;if(start>=num){start=num;clearInterval(timer)}el.textContent=start.toLocaleString()+suffix},30)});

/* ===== TESTIMONIALS — BPO ZIMBABWE STYLE: Slide groups of 3 ===== */
const testTrack=document.getElementById('testTrack');
const testDotsWrap=document.getElementById('testDots');
if(testTrack&&testDotsWrap){
  const allSlides=testTrack.querySelectorAll('.bpo-test-slide');
  const totalSlides=allSlides.length;
  let testPage=0;
  function getPerView(){return window.innerWidth>=1024?3:window.innerWidth>=640?2:1}
  function getTotalPages(){return Math.ceil(totalSlides/getPerView())}
  function buildDots(){testDotsWrap.innerHTML='';const pages=getTotalPages();for(let i=0;i<pages;i++){const dot=document.createElement('button');dot.className='bpo-test-dot'+(i===testPage?' active':'');dot.addEventListener('click',()=>goTestPage(i));testDotsWrap.appendChild(dot)}}
  function goTestPage(p){const pages=getTotalPages();testPage=((p%pages)+pages)%pages;const pv=getPerView();const offset=testPage*pv;const pct=offset*(100/totalSlides);testTrack.style.transform='translateX(-'+pct+'%)';testDotsWrap.querySelectorAll('.bpo-test-dot').forEach((d,i)=>d.classList.toggle('active',i===testPage))}
  buildDots();goTestPage(0);
  let testAuto=setInterval(()=>goTestPage(testPage+1),4200);
  testTrack.closest('.bpo-test-carousel').addEventListener('mouseenter',()=>clearInterval(testAuto));
  testTrack.closest('.bpo-test-carousel').addEventListener('mouseleave',()=>{testAuto=setInterval(()=>goTestPage(testPage+1),4200)});
  window.addEventListener('resize',()=>{buildDots();goTestPage(Math.min(testPage,getTotalPages()-1))});
}

/* ===== TEAM SLIDER — BPO Style ===== */
const teamTrack=document.getElementById('teamTrack');
const teamPrevBtn=document.getElementById('teamPrevBtn');
const teamNextBtn=document.getElementById('teamNextBtn');
if(teamTrack){
let teamIdx=0;
function getTeamPerView(){return window.innerWidth>=1024?3:window.innerWidth>=768?2:1}
function getTeamMax(){return Math.max(0,teamTrack.children.length-getTeamPerView())}
function moveTeam(idx){teamIdx=Math.max(0,Math.min(idx,getTeamMax()));const pct=teamIdx*(100/getTeamPerView());teamTrack.style.transform='translateX(-'+pct+'%)'}
if(teamPrevBtn)teamPrevBtn.addEventListener('click',()=>moveTeam(teamIdx-1));
if(teamNextBtn)teamNextBtn.addEventListener('click',()=>moveTeam(teamIdx+1));
let teamAuto=setInterval(()=>{if(teamIdx>=getTeamMax())teamIdx=-1;moveTeam(teamIdx+1)},4500);
teamTrack.addEventListener('mouseenter',()=>clearInterval(teamAuto));
teamTrack.addEventListener('mouseleave',()=>{teamAuto=setInterval(()=>{if(teamIdx>=getTeamMax())teamIdx=-1;moveTeam(teamIdx+1)},4500)});
window.addEventListener('resize',()=>moveTeam(teamIdx));
}

/* ============================================================
   LIVE CHAT — FULLY TRAINED BAINES INTERCARE AI ASSISTANT
   ============================================================ */
const chatToggle=document.getElementById('chatToggle');
const chatWindow=document.getElementById('chatWindow');
const chatClose=document.getElementById('chatClose');
const chatIcon=document.getElementById('chatIcon');
const chatBody=document.getElementById('chatBody');
const chatSend=document.getElementById('chatSend');
const chatMsg=document.getElementById('chatMsg');

if(chatToggle){
chatToggle.addEventListener('click',()=>{chatWindow.classList.toggle('show');if(chatIcon)chatIcon.className=chatWindow.classList.contains('show')?'fas fa-times':'fas fa-comments'});
if(chatClose)chatClose.addEventListener('click',()=>{chatWindow.classList.remove('show');if(chatIcon)chatIcon.className='fas fa-comments'});
if(chatSend&&chatMsg){
function sendChat(){const msg=chatMsg.value.trim();if(!msg)return;appendMsg(msg,'user');chatMsg.value='';
const typing=document.createElement('div');typing.className='chat-msg bot';typing.innerHTML='<div class="chat-typing"><span></span><span></span><span></span></div>';chatBody.appendChild(typing);chatBody.scrollTop=chatBody.scrollHeight;
const delay=600+Math.random()*800;
setTimeout(()=>{if(chatBody.contains(typing))chatBody.removeChild(typing);const reply=getSmartReply(msg);appendMsg(reply,'bot')},delay)}
chatSend.addEventListener('click',sendChat);
chatMsg.addEventListener('keypress',e=>{if(e.key==='Enter')sendChat()});
}}

function appendMsg(text,type){
if(!chatBody)return;
const div=document.createElement('div');div.className='chat-msg '+type;
const time=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
div.innerHTML='<div class="chat-bubble">'+text+'</div><small>'+(type==='user'?'You':'Baines AI')+' · '+time+'</small>';
div.style.animation='chatMsgIn .35s ease';
chatBody.appendChild(div);chatBody.scrollTop=chatBody.scrollHeight;
}

/* Comprehensive AI knowledge base */
function getSmartReply(msg){
const m=msg.toLowerCase().trim();

/* ---- Greetings ---- */
if(/^(hi|hello|hey|howzit|good\s*(morning|afternoon|evening)|greetings|yo|sup)/i.test(m))
return "Hello! 👋 Welcome to Baines Intercare Medical Centre. I'm your virtual assistant and I'm here to help with anything — bookings, doctor info, department details, directions, and more. How can I assist you today?";

if(/^(how are you|how do you do|how's it going)/i.test(m))
return "I'm doing great, thank you for asking! 😊 I'm here 24/7 to help you with anything related to Baines Intercare. What can I help you with?";

/* ---- About / What is Baines ---- */
if(m.includes('what is baines')||m.includes('about baines')||m.includes('tell me about')||m.includes('who are you')||m.includes('what do you do'))
return "Baines Intercare Medical Centre is a state-of-the-art, one-stop medical facility located at <strong>15 Baines Avenue, Harare, Zimbabwe</strong>. We're Zimbabwe's flagship healthcare provider and the <strong>first and only member of the International Hospital Federation (IHF)</strong> in Zimbabwe. We offer innovative paper-light technology with a deliberate orientation towards lifestyle and wellness. <a href='/about' style='color:var(--red);font-weight:700'>Learn more about us →</a>";

/* ---- Booking / Appointment ---- */
if(m.includes('book')||m.includes('appointment')||m.includes('schedule')||m.includes('reserve'))
return "Great! You can book an appointment right now through our online system. Simply fill in your details and preferred time — we'll confirm within 24 hours.<br><br>📅 <a href='/book' style='color:var(--red);font-weight:700'>Book an Appointment Now →</a><br><br>You can also call us at <strong>+263 242 796331</strong> or WhatsApp <strong>+263 785 831 760</strong> to book.";

/* ---- Emergency ---- */
if(m.includes('emergency')||m.includes('urgent')||m.includes('accident')||m.includes('ambulance'))
return "🚨 <strong>For emergencies, please call immediately:</strong><br><br>📞 <strong>+263 242 796331</strong><br>📞 <strong>+263 242 798361</strong><br><br>Our Accidents & Emergency department operates <strong>24/7</strong> with rapid response teams and fully equipped trauma facilities. If possible, come directly to <strong>15 Baines Avenue, Harare</strong>.";

/* ---- Doctors ---- */
if(m.includes('doctor')||m.includes('specialist')||m.includes('physician')||m.includes('surgeon')||m.includes('gp '))
return "We have a highly qualified team of 50+ medical professionals across all specialties including:<br><br>• <strong>Emergency Medicine</strong> — Dr. T. Musoni<br>• <strong>General Practice</strong> — Dr. Fadzai Mushambi<br>• <strong>Dental Surgery</strong> — Dr. S. Chidhakwa<br>• <strong>Gynaecology & Obstetrics</strong> — Dr. M. Nyakanda<br>• <strong>Radiology</strong> — Dr. K. Moyo<br>• <strong>ENT Specialist</strong> — Dr. A. Mataruse<br><br>👨‍⚕️ <a href='/doctors' style='color:var(--red);font-weight:700'>View All Doctors →</a>";

/* ---- Departments ---- */
if(m.includes('department')||m.includes('service')||m.includes('what do you offer')||m.includes('specialit')||m.includes('specialt'))
return "We have <strong>15+ specialist departments</strong> including:<br><br>🏥 Accidents & Emergency (24/7)<br>🔬 Medical Imaging Centre (MRI, CT Scan)<br>💊 Medicine Shoppe Pharmacy<br>🔬 Pathology Laboratories<br>🦷 Dental Care Centre<br>👶 Gynaecology & Obstetrics<br>👁️ Eye Care / Ophthalmology<br>👂 ENT (Ear, Nose & Throat)<br>💉 General Practice<br>🫀 Cardiology<br>🧠 Neurology<br>🦴 Orthopaedics<br><br><a href='/departments' style='color:var(--red);font-weight:700'>Browse All Departments →</a>";

/* ---- Specific departments ---- */
if(m.includes('radiology')||m.includes('mri')||m.includes('ct scan')||m.includes('x-ray')||m.includes('imaging')||m.includes('scan'))
return "Our <strong>Medical Imaging Centre (MIC)</strong> offers cutting-edge diagnostic imaging including:<br><br>• MRI Scanning<br>• CT Scanning<br>• X-Ray<br>• Ultrasound<br>• Interventional Radiology<br><br>We deliver the highest quality radiology services with advanced technology. <a href='/departments/radiology' style='color:var(--red);font-weight:700'>Learn more →</a>";

if(m.includes('dental')||m.includes('teeth')||m.includes('tooth'))
return "Our <strong>Dental Care Centre</strong> provides comprehensive dental services including general dentistry, oral surgery, cosmetic dentistry, orthodontics, and periodontics. Dr. S. Chidhakwa leads our experienced dental team. <a href='/departments/dental' style='color:var(--red);font-weight:700'>Learn more →</a>";

if(m.includes('pharmacy')||m.includes('medicine')||m.includes('medication')||m.includes('prescription'))
return "Our <strong>Medicine Shoppe Pharmacy</strong> provides comprehensive pharmaceutical services including prescription filling, medical aid claims processing, medication counseling, and over-the-counter medicines. Open during business hours. <a href='/departments/pharmacy' style='color:var(--red);font-weight:700'>Learn more →</a>";

if(m.includes('lab')||m.includes('pathology')||m.includes('blood test')||m.includes('test result'))
return "Our <strong>Pathology Laboratories (Pathlabs)</strong> offer a full range of diagnostic testing including blood work, urinalysis, microbiology, histology, and specialized testing. Results are typically available within 24-48 hours. <a href='/departments/pathology' style='color:var(--red);font-weight:700'>Learn more →</a>";

if(m.includes('pregnan')||m.includes('maternity')||m.includes('obstetric')||m.includes('gynae')||m.includes('baby'))
return "Our <strong>Gynaecology & Obstetrics</strong> department specializes in women's health including prenatal care, delivery, postnatal care, fertility treatment, and gynaecological surgery. Dr. M. Nyakanda leads our team. <a href='/departments/gynaecology' style='color:var(--red);font-weight:700'>Learn more →</a>";

if(m.includes('eye')||m.includes('vision')||m.includes('ophthal'))
return "Our <strong>Ophthalmology / Eye Care</strong> department offers comprehensive eye examinations, cataract surgery, glaucoma treatment, laser procedures, and corrective lens prescriptions. <a href='/departments/ophthalmology' style='color:var(--red);font-weight:700'>Learn more →</a>";

/* ---- Location / Directions ---- */
if(m.includes('where')||m.includes('direction')||m.includes('location')||m.includes('address')||m.includes('map')||m.includes('find you'))
return "📍 We're located at:<br><br><strong>15 Baines Avenue, Harare, Zimbabwe</strong><br>P.O. Box GT1299, Graniteside, Harare<br><br>We're in the heart of Harare, easily accessible from all major roads.<br><br>🗺️ <a href='https://maps.google.com/?q=Baines+Intercare+Medical+Centre+Harare' target='_blank' style='color:var(--red);font-weight:700'>Open in Google Maps →</a>";

/* ---- Hours / Working times ---- */
if(m.includes('hour')||m.includes('open')||m.includes('close')||m.includes('when ')||m.includes('time')||m.includes('working'))
return "⏰ <strong>Our Operating Hours:</strong><br><br>🚨 <strong>Emergency (A&E):</strong> 24/7 — Always open<br>🏥 <strong>Outpatient:</strong> Mon-Fri: 8:00 AM - 5:00 PM<br>🏥 <strong>Saturday:</strong> 8:00 AM - 1:00 PM<br>💊 <strong>Pharmacy:</strong> Mon-Fri: 8:00 AM - 6:00 PM<br>🔬 <strong>Laboratory:</strong> Mon-Fri: 7:00 AM - 5:00 PM<br><br>For emergencies, come anytime — we're always here.";

/* ---- Contact ---- */
if(m.includes('contact')||m.includes('phone')||m.includes('call')||m.includes('reach')||m.includes('number'))
return "📞 <strong>Contact Us:</strong><br><br>☎️ <strong>+263 242 796331</strong><br>☎️ <strong>+263 242 798361</strong><br>📱 WhatsApp: <strong>+263 785 831 760</strong><br>📧 Email: <strong>info@bainesintercare.co.zw</strong><br><br>Or visit our <a href='/contact' style='color:var(--red);font-weight:700'>Contact Page →</a>";

/* ---- Medical Aid / Insurance ---- */
if(m.includes('medical aid')||m.includes('insurance')||m.includes('cover')||m.includes('cimas')||m.includes('psmas')||m.includes('first mutual'))
return "We accept all major medical aid schemes in Zimbabwe including:<br><br>• CIMAS<br>• PSMAS<br>• First Mutual Health<br>• Fidelity Life<br>• Alliance Health<br>• Old Mutual<br>• And many more<br><br>Please bring your medical aid card to your appointment. Our billing team can assist with pre-authorizations. Contact us at <strong>+263 242 796331</strong> for coverage queries.";

/* ---- Prices / Costs ---- */
if(m.includes('price')||m.includes('cost')||m.includes('fee')||m.includes('charge')||m.includes('how much')||m.includes('afford'))
return "Consultation fees and procedure costs vary by department and treatment. We accept both medical aid and cash payments.<br><br>For a specific quote, please contact our billing department at <strong>+263 242 796331</strong> or email <strong>info@bainesintercare.co.zw</strong>. We'll provide a detailed breakdown based on your needs.";

/* ---- Careers / Jobs ---- */
if(m.includes('career')||m.includes('job')||m.includes('vacanc')||m.includes('hiring')||m.includes('work here')||m.includes('employ'))
return "We're always looking for talented healthcare professionals! Check our current openings on the <a href='/careers' style='color:var(--red);font-weight:700'>Careers Page →</a><br><br>You can also send your CV to <strong>info@bainesintercare.co.zw</strong> for future opportunities. We offer great benefits including medical aid coverage, professional development, and access to the IHF global network.";

/* ---- Events ---- */
if(m.includes('event')||m.includes('health screening')||m.includes('workshop')||m.includes('conference'))
return "We regularly host health screenings, workshops, and medical conferences. Check our <a href='/events' style='color:var(--red);font-weight:700'>Events Page →</a> for upcoming events.<br><br>Follow us on social media for the latest announcements!";

/* ---- IHF / Accreditation ---- */
if(m.includes('ihf')||m.includes('international hospital')||m.includes('accredit')||m.includes('quality')||m.includes('standard'))
return "Baines Intercare is the <strong>first and only member of the International Hospital Federation (IHF) in Zimbabwe</strong>. This gives us access to a global network of healthcare professionals and best practices from around the world. We maintain world-class standards in patient care, technology, and medical excellence.";

/* ---- COVID / Vaccinations ---- */
if(m.includes('covid')||m.includes('vaccin')||m.includes('flu shot'))
return "Please contact us at <strong>+263 242 796331</strong> for the latest information on vaccinations and testing services. Our team can advise on current availability and scheduling.";

/* ---- Visiting Hours / Patients ---- */
if(m.includes('visit')||m.includes('patient')||m.includes('admitted')||m.includes('ward')||m.includes('inpatient'))
return "For visiting hours and patient inquiries, please call us at <strong>+263 242 796331</strong>. General visiting hours are typically in the afternoon, but they can vary by ward. Our reception team will guide you when you arrive.";

/* ---- Thanks / Bye ---- */
if(m.includes('thank')||m.includes('thanks'))
return "You're welcome! 😊 Is there anything else I can help you with? I'm here 24/7 for any questions about Baines Intercare.";

if(m.includes('bye')||m.includes('goodbye')||m.includes('see you')||m.includes('later'))
return "Goodbye! Take care of yourself. Remember, we're always here if you need us — 24/7 at <strong>+263 242 796331</strong>. Wishing you good health! 🙏";

/* ---- Help / What can you do ---- */
if(m.includes('help')||m.includes('what can you')||m.includes('assist'))
return "I can help you with:<br><br>📅 <strong>Booking appointments</strong><br>👨‍⚕️ <strong>Doctor information</strong><br>🏥 <strong>Department details</strong><br>📍 <strong>Location & directions</strong><br>⏰ <strong>Operating hours</strong><br>📞 <strong>Contact information</strong><br>💳 <strong>Medical aid queries</strong><br>💼 <strong>Career opportunities</strong><br>🚨 <strong>Emergency information</strong><br>📰 <strong>Events & news</strong><br><br>Just type your question and I'll do my best to help!";

/* ---- Fallback — still helpful ---- */
return "Thank you for your message! While I try my best to answer everything, let me help you further:<br><br>📅 <a href='/book' style='color:var(--red);font-weight:700'>Book Appointment</a><br>👨‍⚕️ <a href='/doctors' style='color:var(--red);font-weight:700'>Our Doctors</a><br>🏥 <a href='/departments' style='color:var(--red);font-weight:700'>Departments</a><br>📞 Call: <strong>+263 242 796331</strong><br>📱 WhatsApp: <strong>+263 785 831 760</strong><br><br>How else can I assist you?";
}

/* ===== CAREERS ACCORDION ===== */
document.querySelectorAll('.t24-job-header').forEach(header=>{header.addEventListener('click',()=>{const card=header.closest('.t24-job-card');document.querySelectorAll('.t24-job-card').forEach(c=>{if(c!==card)c.classList.remove('expanded')});card.classList.toggle('expanded')})});

/* ===== SESSION TIMER ===== */
if(!sessionStorage.getItem('_baines_session_start')){sessionStorage.setItem('_baines_session_start',Date.now().toString())}

})();
