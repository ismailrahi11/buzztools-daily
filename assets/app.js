// BuzzTools Daily — share helper
document.querySelectorAll('[data-share]').forEach(b=>b.addEventListener('click',e=>{if(navigator.share){e.preventDefault();navigator.share({title:document.title,url:location.href})}}));
