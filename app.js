const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const read=(k,d=[])=>{try{return JSON.parse(localStorage.getItem('hi-'+k))??d}catch{return d}};
const write=(k,v)=>localStorage.setItem('hi-'+k,JSON.stringify(v));
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2100)}
function showPage(id){$$('.page').forEach(p=>p.classList.toggle('active',p.id===id));$$('[data-target]').forEach(b=>b.classList.toggle('selected',b.classList.contains('nav-item')&&b.dataset.target===id));window.scrollTo({top:0,behavior:'smooth'})}
$$('[data-target]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.target)));
function renderTasks(){const tasks=read('tasks');$('#taskList').innerHTML=tasks.map((t,i)=>`<article class="panel item"><div><label><input class="check" type="checkbox" data-done="${i}" ${t.done?'checked':''}> <b style="${t.done?'text-decoration:line-through;color:#87938b':''}">${escapeHtml(t.text)}</b></label></div><button class="delete" data-taskdel="${i}">حذف</button></article>`).join('')||'<div class="panel">هنوز کاری ثبت نشده است.</div>';$('#taskSummary').textContent=tasks.length?`${tasks.filter(x=>!x.done).length} کار باقی‌مانده از ${tasks.length} کار`:'هنوز کاری ثبت نکرده‌ای.'}
$('#taskForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#taskInput').value.trim();if(!v)return;const a=read('tasks');a.unshift({text:v,done:false});write('tasks',a);$('#taskInput').value='';renderTasks();toast('کار ذخیره شد')});
$('#taskList').addEventListener('change',e=>{if(e.target.dataset.done!==undefined){const a=read('tasks');a[+e.target.dataset.done].done=e.target.checked;write('tasks',a);renderTasks()}});
$('#taskList').addEventListener('click',e=>{if(e.target.dataset.taskdel!==undefined){const a=read('tasks');a.splice(+e.target.dataset.taskdel,1);write('tasks',a);renderTasks()}});
function renderNotes(){const a=read('notes');$('#noteList').innerHTML=a.map((n,i)=>`<article class="panel item"><div><b>یادداشت ${a.length-i}</b><p>${escapeHtml(n)}</p></div><button class="delete" data-notedel="${i}">حذف</button></article>`).join('')||'<div class="panel">یادداشتی نداری.</div>'}
$('#noteForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#noteInput').value.trim();if(!v)return;const a=read('notes');a.unshift(v);write('notes',a);$('#noteInput').value='';renderNotes();toast('یادداشت روی گوشی ذخیره شد')});
$('#noteList').addEventListener('click',e=>{if(e.target.dataset.notedel!==undefined){const a=read('notes');a.splice(+e.target.dataset.notedel,1);write('notes',a);renderNotes()}});
function renderListings(){const a=read('listings');$('#listingList').innerHTML=a.map((x,i)=>`<article class="panel item"><div><b>${escapeHtml(x.title)}</b><p>${escapeHtml(x.desc||'بدون توضیحات')}</p><small>ثبت‌شده روی این دستگاه</small></div><button class="delete" data-listdel="${i}">حذف</button></article>`).join('')||'<div class="panel">هنوز آگهی ثبت نشده است.</div>'}
$('#listingForm').addEventListener('submit',e=>{e.preventDefault();const a=read('listings');a.unshift({title:$('#listingTitle').value.trim(),desc:$('#listingDesc').value.trim()});write('listings',a);e.target.reset();renderListings();toast('آگهی فقط روی همین گوشی ذخیره شد')});
$('#listingList').addEventListener('click',e=>{if(e.target.dataset.listdel!==undefined){const a=read('listings');a.splice(+e.target.dataset.listdel,1);write('listings',a);renderListings()}});
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
try{$('#jalaliDate').textContent=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{dateStyle:'full'}).format(new Date())}catch{$('#jalaliDate').textContent='تقویم دستگاه'}
renderTasks();renderNotes();renderListings();
let deferredPrompt;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').hidden=false});
$('#installBtn').addEventListener('click',async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt=null;$('#installBtn').hidden=true});
if('serviceWorker'in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
