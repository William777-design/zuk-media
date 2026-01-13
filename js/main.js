// Main interactions for Zuk Media landing page
(function(){
  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  const printBtn = document.getElementById('printBtn');
  const stored = localStorage.getItem('zukTheme');
  if(stored) document.documentElement.classList.toggle('theme-black', stored === 'black');

  if (themeToggle) themeToggle.addEventListener('click', () => {
    const isBlack = document.documentElement.classList.toggle('theme-black');
    localStorage.setItem('zukTheme', isBlack ? 'black' : 'maroon');
  });
  if (printBtn) printBtn.addEventListener('click', ()=>window.print());

  // Lightbox / Gallery
  const thumbs = Array.from(document.querySelectorAll('.portfolio-item img'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.querySelector('.lightbox-image');
  let curIndex = 0;

  function openLightbox(index){
    curIndex = index;
    lightboxImage.src = thumbs[curIndex].src;
    lightbox.classList.add('open');
    lightbox.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  function showPrev(){ curIndex = (curIndex-1+thumbs.length)%thumbs.length; lightboxImage.src = thumbs[curIndex].src }
  function showNext(){ curIndex = (curIndex+1)%thumbs.length; lightboxImage.src = thumbs[curIndex].src }

  thumbs.forEach((t,i)=> t.addEventListener('click', ()=> openLightbox(i)) );
  document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  document.querySelector('.lightbox-prev').addEventListener('click', showPrev);
  document.querySelector('.lightbox-next').addEventListener('click', showNext);
  lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) closeLightbox() });
  document.addEventListener('keydown', (e)=>{
    if(!lightbox.classList.contains('open')) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') showPrev();
    if(e.key === 'ArrowRight') showNext();
  });

  // Contact form handling (Formspree placeholder)
  const form = document.getElementById('contactForm');
  const statusBox = document.getElementById('formStatus');
  if(form){
    form.addEventListener('submit', async (e)=>{
      e.preventDefault();
      statusBox.textContent = 'Sending...';
      const data = new FormData(form);
      try{
        const resp = await fetch(form.action, { method:'POST', body: data, headers: { 'Accept': 'application/json' }});
        if(resp.ok){
          statusBox.textContent = 'Thanks — we received your message.';
          form.reset();
        } else {
          const err = await resp.json();
          statusBox.textContent = err.error || 'Submission failed. Please try email: hello@zukmedia.example';
        }
      }catch(err){
        statusBox.textContent = 'Network error. Please try again or email hello@zukmedia.example';
      }
    });
  }
})();