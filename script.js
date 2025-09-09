// Mobile nav toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', ()=> nav.classList.toggle('open'));

// Smooth link scrolling (handles header offset)
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    const el = document.querySelector(href);
    if(!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({top, behavior:'smooth'});
    nav.classList.remove('open');
  });
});

// Reveal skill bars when in view
const bars = document.querySelectorAll('.bar span');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.style.width = entry.target.getAttribute('data-width') || '80%';
      io.unobserve(entry.target);
    }
  });
},{threshold:0.2});

bars.forEach(b=> io.observe(b));

// Contact form demo
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', e=>{
    e.preventDefault();
    alert('Thanks — your message was sent (demo).');
    form.reset();
  });
}

// Set projects count dynamically (count project cards)
document.addEventListener('DOMContentLoaded', ()=>{
  const count = document.querySelectorAll('.project-card').length || 0;
  const el = document.getElementById('projectsCount');
  if(el) el.textContent = count;
});
