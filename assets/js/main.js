
const menu=document.querySelector('.menu'),links=document.querySelector('.nav-links');
if(menu) menu.addEventListener('click',()=>{links.classList.toggle('open');menu.setAttribute('aria-expanded',links.classList.contains('open'))});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const form=document.querySelector('#contactForm');
if(form){form.addEventListener('submit',async e=>{e.preventDefault();const s=document.querySelector('.form-status');const btn=form.querySelector('button');if(form.website.value){s.textContent='Unable to submit.';return}if(!form.checkValidity()){form.reportValidity();return}btn.disabled=true;btn.textContent='Sending…';s.textContent='';try{
  // Server-side ready: replace /api/contact with your deployed mail endpoint.
  const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});
  if(!r.ok)throw new Error(); s.textContent='Thank you. Your message has been received.';form.reset();
}catch{ s.textContent='The form is ready, but the mail endpoint is not configured yet. Please use the contact email shown on this page.'}
finally{btn.disabled=false;btn.textContent='Send message →'}})}
