const express=require('express'),path=require('path'),session=require('express-session'),bodyParser=require('body-parser'),compression=require('compression'),fs=require('fs'),multer=require('multer'),bcrypt=require('bcryptjs');
const app=express(),PORT=process.env.PORT||3000,DATA_FILE=path.join(__dirname,'data','content.json');
function getData(){return JSON.parse(fs.readFileSync(DATA_FILE,'utf8'))}
function saveData(d){fs.writeFileSync(DATA_FILE,JSON.stringify(d,null,2))}
(async()=>{const d=getData();for(let a of d.admins){if(!a.passwordHash)a.passwordHash=await bcrypt.hash('baines2026',10)}saveData(d)})();
const storage=multer.diskStorage({destination:(req,file,cb)=>{let dir=(req.path.includes('upload-hero')||req.path.includes('upload-image'))?path.join(__dirname,'public','images'):path.join(__dirname,'public','uploads');if(!fs.existsSync(dir))fs.mkdirSync(dir,{recursive:true});cb(null,dir)},filename:(req,file,cb)=>{cb(null,Date.now()+'-'+Math.round(Math.random()*1E6)+path.extname(file.originalname))}});
const upload=multer({storage,limits:{fileSize:10*1024*1024}});
app.use(compression());app.use(bodyParser.urlencoded({extended:true,limit:'10mb'}));app.use(bodyParser.json({limit:'10mb'}));
app.use((req,res,next)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','SAMEORIGIN');res.setHeader('X-XSS-Protection','1; mode=block');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');next()});
const rateLimits=new Map();
app.use((req,res,next)=>{if(req.method==='POST'&&(req.path==='/book'||req.path==='/api/chat'||req.path==='/api/contact')){const ip=req.ip||req.connection.remoteAddress;const now=Date.now();const attempts=rateLimits.get(ip)||[];const recent=attempts.filter(t=>now-t<60000);if(recent.length>=10){return res.status(429).json({error:'Too many requests. Please wait.'})}recent.push(now);rateLimits.set(ip,recent)}next()});
app.use((req,res,next)=>{if(req.method==='POST'&&req.body&&req.body._hp_trap){return res.status(403).json({error:'Bot detected'})}next()});
app.use(express.static(path.join(__dirname,'public'),{maxAge:'1d'}));
app.use(session({secret:process.env.SESSION_SECRET||'baines-intercare-2026-key',resave:false,saveUninitialized:false,cookie:{maxAge:24*60*60*1000}}));
app.set('view engine','ejs');app.set('views',path.join(__dirname,'views'));
function requireAuth(req,res,next){if(req.session&&req.session.adminId)return next();res.redirect('/admin/login')}
app.use((req,res,next)=>{res.locals.data=getData();res.locals.currentPath=req.path;
if(res.locals.data.site.maintenance&&!req.path.startsWith('/admin')&&!req.path.startsWith('/api')&&!req.path.includes('.')){return res.status(503).render('maintenance',{page:'maintenance'})}
if(!req.path.startsWith('/admin')&&!req.path.startsWith('/api')&&!req.path.includes('.')){try{const d=getData();if(!d.analytics)d.analytics={pageViews:[],topPages:[],sources:[],bookings:{total:0,thisMonth:0,today:0,pending:0,confirmed:0,completed:0}};const today=new Date().toISOString().split('T')[0];let te=d.analytics.pageViews.find(p=>p.date===today);if(!te){te={date:today,views:0};d.analytics.pageViews.push(te)}te.views++;const pe=d.analytics.topPages.find(p=>p.page===req.path);if(pe)pe.views++;else d.analytics.topPages.push({page:req.path,views:1,bounce:'30%'});saveData(d)}catch(e){}}next()});

// ===== PUBLIC ROUTES =====
app.get('/',(req,res)=>res.render('index',{page:'home'}));
app.get('/about',(req,res)=>res.render('about/index',{page:'about'}));
app.get('/about/management',(req,res)=>res.render('about/management',{page:'about'}));
app.get('/departments',(req,res)=>res.render('departments/index',{page:'departments'}));
app.get('/departments/:slug',(req,res)=>{const dept=res.locals.data.departments.find(d=>d.id===req.params.slug);if(!dept)return res.redirect('/departments');res.render('departments/single',{page:'departments',dept})});
app.get('/doctors',(req,res)=>res.render('doctors',{page:'doctors'}));
app.get('/book',(req,res)=>res.render('book',{page:'book',success:false,dept:req.query.dept||'',doctor:req.query.doctor||''}));
app.post('/book',(req,res)=>{const d=getData();const booking={id:Date.now(),date:new Date().toISOString(),patientName:req.body.patientName,patientEmail:req.body.patientEmail,patientPhone:req.body.patientPhone,department:req.body.department,doctor:req.body.doctor||'',preferredDate:req.body.preferredDate,preferredTime:req.body.preferredTime,reason:req.body.reason,medicalAid:req.body.medicalAid||'',status:'pending'};d.bookings.push(booking);if(!d.analytics.bookings)d.analytics.bookings={total:0,thisMonth:0,today:0,pending:0,confirmed:0,completed:0};d.analytics.bookings.total++;d.analytics.bookings.pending++;d.analytics.bookings.today++;saveData(d);res.render('book',{page:'book',success:true,dept:'',doctor:''})});
app.get('/news',(req,res)=>res.render('news',{page:'news'}));
app.get('/events',(req,res)=>res.render('events',{page:'events'}));
app.get('/careers',(req,res)=>res.render('careers',{page:'careers'}));
app.get('/contact',(req,res)=>res.render('contact',{page:'contact'}));
app.get('/gallery',(req,res)=>res.render('gallery',{page:'gallery'}));

// ===== API ROUTES =====
app.post('/api/chat',(req,res)=>{const d=getData();d.chatMessages.push({id:Date.now(),date:new Date().toISOString(),name:req.body.name,email:req.body.email,message:req.body.message,replied:false,replies:[]});saveData(d);res.json({success:true})});
app.post('/api/contact',(req,res)=>{const d=getData();if(!d.contactMessages)d.contactMessages=[];d.contactMessages.push({id:Date.now(),date:new Date().toISOString(),...req.body,read:false});saveData(d);res.json({success:true})});
app.get('/api/departments',(req,res)=>{const d=getData();res.json(d.departments)});
app.get('/api/doctors',(req,res)=>{const d=getData();const dept=req.query.dept;res.json(dept?d.doctors.filter(doc=>doc.department===dept):d.doctors)});
app.post('/api/booking',(req,res)=>{const d=getData();const booking={id:Date.now(),date:new Date().toISOString(),...req.body,status:'pending'};d.bookings.push(booking);saveData(d);res.json({success:true,bookingId:booking.id})});

// ===== ADMIN ROUTES =====
app.get('/admin/login',(req,res)=>res.render('admin/login',{page:'admin',error:null}));
app.post('/admin/login',async(req,res)=>{const d=getData();const{username,password}=req.body;const admin=d.admins.find(a=>a.username===username);if(admin&&await bcrypt.compare(password,admin.passwordHash)){req.session.adminId=admin.id;req.session.adminName=admin.name;req.session.adminRole=admin.role;return res.redirect('/admin')}res.render('admin/login',{page:'admin',error:'Invalid credentials'})});
app.get('/admin/logout',(req,res)=>{req.session.destroy();res.redirect('/')});
app.get('/admin',requireAuth,(req,res)=>res.render('admin/dashboard',{page:'admin',section:'overview',adminName:req.session.adminName,adminRole:req.session.adminRole}));
app.get('/admin/:section',requireAuth,(req,res)=>{const valid=['site','hero','departments','doctors','bookings','testimonials','stats','news','events','careers','partners','chat','contacts','analytics','admins','password','maintenance','gallery','team'];const s=req.params.section;if(!valid.includes(s))return res.redirect('/admin');res.render('admin/dashboard',{page:'admin',section:s,adminName:req.session.adminName,adminRole:req.session.adminRole})});

// Admin API
app.post('/admin/api/site',requireAuth,(req,res)=>{const d=getData();Object.assign(d.site,req.body);saveData(d);res.json({success:true})});
app.post('/admin/api/maintenance',requireAuth,(req,res)=>{const d=getData();d.site.maintenance=req.body.enabled===true||req.body.enabled==='true';if(req.body.message)d.site.maintenanceMessage=req.body.message;saveData(d);res.json({success:true,maintenance:d.site.maintenance})});
app.post('/admin/api/hero',requireAuth,(req,res)=>{const d=getData();d.heroSlides=JSON.parse(req.body.slides);saveData(d);res.json({success:true})});
app.post('/admin/api/upload-image',requireAuth,upload.single('image'),(req,res)=>{if(!req.file)return res.json({success:false});res.json({success:true,path:'/images/'+req.file.filename})});
['departments','doctors','testimonials','stats','news','events','careers','partners','team'].forEach(key=>{app.post('/admin/api/'+key,requireAuth,(req,res)=>{const d=getData();d[key]=JSON.parse(req.body[key]);saveData(d);res.json({success:true})})});
app.post('/admin/api/booking-status',requireAuth,(req,res)=>{const d=getData();const b=d.bookings.find(x=>x.id===parseInt(req.body.id));if(b){b.status=req.body.status;saveData(d)}res.json({success:true})});
app.post('/admin/api/chat-reply',requireAuth,(req,res)=>{const d=getData();const msg=d.chatMessages.find(m=>m.id===parseInt(req.body.id));if(msg){msg.replies.push({text:req.body.reply,date:new Date().toISOString(),by:req.session.adminName});msg.replied=true;saveData(d)}res.json({success:true})});
app.post('/admin/api/add-admin',requireAuth,async(req,res)=>{if(req.session.adminRole!=='superadmin')return res.json({success:false});const d=getData();d.admins.push({id:Date.now(),username:req.body.username,passwordHash:await bcrypt.hash(req.body.password,10),role:req.body.role||'admin',name:req.body.name});saveData(d);res.json({success:true})});
app.post('/admin/api/delete-admin',requireAuth,async(req,res)=>{if(req.session.adminRole!=='superadmin')return res.json({success:false});const d=getData();d.admins=d.admins.filter(a=>a.id!==parseInt(req.body.id)||a.role==='superadmin');saveData(d);res.json({success:true})});
app.post('/admin/api/password',requireAuth,async(req,res)=>{const d=getData();const admin=d.admins.find(a=>a.id===req.session.adminId);if(admin&&await bcrypt.compare(req.body.currentPassword,admin.passwordHash)){admin.passwordHash=await bcrypt.hash(req.body.newPassword,10);saveData(d);res.json({success:true})}else res.json({success:false,error:'Wrong password'})});
app.use((req,res)=>res.status(404).render('404',{page:'404'}));
app.listen(PORT,()=>{console.log(`\n  ╔══════════════════════════════════════════════╗\n  ║  Baines Intercare Medical Centre v2.0       ║\n  ║  Website  → http://localhost:${PORT}            ║\n  ║  Admin    → http://localhost:${PORT}/admin      ║\n  ║  Login: admin / baines2026                  ║\n  ╚══════════════════════════════════════════════╝\n`)});
