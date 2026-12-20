const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
const get=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastTimer;function toast(message){let el=$('.toast');if(!el){el=document.createElement('div');el.className='toast';el.setAttribute('role','status');document.body.append(el)}el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2700)}
let modalTrigger;function openModal(html){let m=$('.modal');modalTrigger=document.activeElement;$('.modal-body',m).innerHTML=html;m.classList.add('open');document.body.style.overflow='hidden';$('.close',m).focus()}
function closeModal(){let m=$('.modal');if(m?.classList.contains('open')){m.classList.remove('open');document.body.style.overflow='';modalTrigger?.focus()}}
document.addEventListener('click',e=>{if(e.target.closest('.close')||e.target.classList.contains('modal'))closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if(e.key==='Tab'&&$('.modal.open')){let items=$$('button:not([disabled]),a,input,select,textarea',$('.modal.open')).filter(x=>x.offsetParent!==null);let first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
