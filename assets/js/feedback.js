/* TSG feedback pop-up: asks once (every 30 days) if the site was easy to use, links to free Tally forms. */
(function(){
  var KEY='tsgFeedbackAsked', DAYS=30;
  var FEEDBACK='https://tally.so/r/NqL7WG', REVIEW='https://tally.so/r/Z9l260';
  try{var last=+localStorage.getItem(KEY)||0;if(Date.now()-last<DAYS*864e5)return;}catch(e){}
  var css='.tsg-fb{position:fixed;left:16px;bottom:16px;z-index:80;width:min(330px,calc(100% - 32px));padding:16px 16px 14px;border:1px solid rgba(0,245,255,.35);border-radius:16px;background:rgba(7,7,13,.94);backdrop-filter:blur(16px);box-shadow:0 16px 44px rgba(0,0,0,.5);color:#f4f4f8;font:14px/1.45 "DM Sans",system-ui,sans-serif;transform:translateY(24px);opacity:0;transition:transform .35s ease,opacity .35s ease}'+
  '.tsg-fb.show{transform:none;opacity:1}.tsg-fb b{display:block;font-size:15px;margin-bottom:4px;padding-right:22px}.tsg-fb p{margin:0 0 12px;color:#b9b9c6;font-size:13px}'+
  '.tsg-fb .row{display:flex;gap:8px;flex-wrap:wrap}.tsg-fb a{flex:1 1 auto;text-align:center;padding:9px 12px;border-radius:999px;font-weight:800;font-size:13px;text-decoration:none}'+
  '.tsg-fb a.p{background:#00f5ff;color:#050508}.tsg-fb a.s{border:1px solid rgba(255,255,255,.2);color:#f4f4f8}'+
  '.tsg-fb button{position:absolute;top:8px;right:8px;width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:#b9b9c6;font-size:20px;cursor:pointer}.tsg-fb button:hover{color:#fff}'+
  '@media(max-width:960px){.tsg-fb{bottom:84px}}@media(prefers-reduced-motion:reduce){.tsg-fb{transition:none}}';
  var shown=false;
  function gateOpen(){var g=document.querySelector('.entry-gate');if(!g)return false;var s=getComputedStyle(g);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05;}
  function show(){
    if(shown)return; if(gateOpen()){setTimeout(show,5000);return;}
    shown=true; try{localStorage.setItem(KEY,String(Date.now()));}catch(e){}
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var d=document.createElement('aside');d.className='tsg-fb';d.setAttribute('role','dialog');d.setAttribute('aria-label','Website feedback');
    d.innerHTML='<button type="button" aria-label="Close">&times;</button><b>Quick question \uD83D\uDEFC</b><p>Was our site easy to use? Tell us in 3 taps, or leave a review of your class.</p><div class="row"><a class="p" href="'+FEEDBACK+'" target="_blank" rel="noopener">Give feedback</a><a class="s" href="'+REVIEW+'" target="_blank" rel="noopener">Leave a review</a></div>';
    document.body.appendChild(d);
    function close(){d.classList.remove('show');setTimeout(function(){d.remove();},400);}
    d.querySelector('button').onclick=close; d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setTimeout(close,300);});});
    requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('show');});});
  }
  setTimeout(show,35000);
  window.addEventListener('scroll',function(){var h=document.documentElement;if(h.scrollTop/(h.scrollHeight-innerHeight||1)>0.6)show();},{passive:true});
})();
