const menuToggle=document.getElementById('menuToggle');
const navLinks=document.getElementById('navLinks');
const themeToggle=document.getElementById('themeToggle');

menuToggle.addEventListener('click',()=>{
  const open=navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.textContent=open?'✕':'☰';
});
document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>{
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.textContent='☰';
}));
themeToggle.addEventListener('click',()=>{
  document.body.classList.toggle('dark');
  themeToggle.textContent=document.body.classList.contains('dark')?'☀':'☾';
});
document.querySelectorAll('.filter-btn').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter-btn').forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  const filter=button.dataset.filter;
  document.querySelectorAll('.project-card').forEach(card=>{
    card.hidden=filter!=='all' && card.dataset.category!==filter;
  });
}));
document.getElementById('year').textContent=new Date().getFullYear();
