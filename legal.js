fetch("site.json?v="+Date.now()).then(r=>r.ok?r.json():null).then(d=>{const L=(d&&d.legal)||{};
document.querySelectorAll("[data-f]").forEach(e=>{const v=L[e.dataset.f];if(v){e.textContent=v;e.classList.remove("ph")}});
if(L.validado){const r=document.getElementById("rasc");if(r)r.remove()}}).catch(()=>{});
