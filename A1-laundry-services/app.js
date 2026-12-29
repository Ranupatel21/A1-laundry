// Change the temporary brand here; also update the static title, meta and JSON-LD in index.html for SEO.
const BUSINESS = {brand: 'A1', name: 'A1 Laundry Services', whatsapp: '917999707168'};
document.querySelectorAll('[data-brand]').forEach(el=>el.textContent=BUSINESS.brand);
document.querySelectorAll('[data-full-brand]').forEach(el=>el.textContent=BUSINESS.name);
document.getElementById('year').textContent=new Date().getFullYear();
const menu=document.querySelector('.menu'), nav=document.getElementById('navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));
const form=document.getElementById('enquiry');
document.querySelectorAll('.service-select').forEach(btn=>btn.addEventListener('click',()=>{form.elements.service.value=btn.dataset.service;document.getElementById('contact').scrollIntoView({behavior:'smooth'});form.elements.name.focus({preventScroll:true});}));
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const message=['Hello '+BUSINESS.name+', I would like a commercial laundry quote.','', 'Name: '+data.get('name'),'Business: '+data.get('business'),'Phone: '+data.get('phone'),'Business type: '+data.get('service'),'Location: '+data.get('location'),'Laundry requirements: '+data.get('details')].join('\n');const url='https://wa.me/'+BUSINESS.whatsapp+'?text='+encodeURIComponent(message);document.getElementById('status').textContent='Your message is ready. Please send it in WhatsApp to complete the enquiry.';window.location.href=url;});
