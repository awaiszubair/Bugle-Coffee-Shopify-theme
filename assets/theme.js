document.addEventListener('DOMContentLoaded',()=>{const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}})}document.querySelectorAll('[data-share]').forEach(btn=>btn.addEventListener('click',async()=>{try{if(navigator.share){await navigator.share({title:document.title,url:location.href})}else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);btn.textContent='LINK COPIED'}else{window.prompt('Copy this link',location.href)}}catch(e){if(e.name!=='AbortError')window.prompt('Copy this link',location.href)}}))});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-cart-stepper]').forEach(stepper => {
    const input = stepper.querySelector('input[type="number"]');
    if (!input) return;
    stepper.querySelectorAll('[data-cart-step]').forEach(button => {
      button.hidden = false;
      button.addEventListener('click', () => {
        const current = Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : 0;
        input.value = String(Math.max(0, Math.trunc(current) + Number(button.dataset.cartStep)));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
  });
});
