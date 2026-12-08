(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var V=28800,ANG=0,last=0,acc=0;function n(x){return x.toLocaleString('en-US');}
function bt(){$('bt-rv').textContent=n(V);var bps=V/3600,hz=bps/2;$('bt-hz').textContent=(hz%1?hz.toFixed(1):hz);$('bt-bps').textContent=(bps%1?bps.toFixed(1):bps);$('bt-day').textContent=n(V*24);
 var t='';for(var i=0;i<60*bps&&i<600;i++){var a=i/(60*bps)*Math.PI*2,big=i%bps===0,r1=big?84:90;t+='<line x1="'+(Math.sin(a)*r1).toFixed(1)+'" y1="'+(-Math.cos(a)*r1).toFixed(1)+'" x2="'+(Math.sin(a)*96).toFixed(1)+'" y2="'+(-Math.cos(a)*96).toFixed(1)+'" stroke="'+(big?'#5CE1E6':'#2E5C8A')+'" stroke-width="'+(big?1.6:.6)+'"/>';}$('bt-ticks').innerHTML=t;
 $('bt-x').textContent=V<=18000?'A gentle, visible tick. Common in vintage and some modern watches; easy on the oil.':V>=36000?'A high beat: very smooth sweep and good stability, with a little more wear on parts.':'A popular modern rate: a smooth sweep and a good balance of accuracy and durability.';}
function spin(ts){var bps=V/3600;if(!last)last=ts;acc+=ts-last;last=ts;var step=1000/bps;while(acc>=step){acc-=step;ANG+=6/bps;}var h=$('bt-hand');if(h)h.setAttribute('transform','rotate('+ANG.toFixed(2)+')');requestAnimationFrame(spin);}
if($('bt-hz')){[].slice.call(document.querySelectorAll('#bt-c button')).forEach(function(b){b.addEventListener('click',function(){V=+b.dataset.v;$('bt-r').value=V;[].slice.call(document.querySelectorAll('#bt-c button')).forEach(function(x){x.classList.toggle('on',x===b);});bt();});});
 $('bt-r').addEventListener('input',function(){V=+this.value;[].slice.call(document.querySelectorAll('#bt-c button')).forEach(function(x){x.classList.toggle('on',+x.dataset.v===V);});bt();});bt();requestAnimationFrame(spin);}
var RR=42,HS=12;function sp(f){var d='',turns=2+f*4,steps=120;for(var i=0;i<=steps;i++){var a=i/steps*turns*Math.PI*2,r=6+i/steps*(46-f*16);d+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1);}return d;}
function pr(){$('pr-hv').textContent=HS+' h';var left=Math.max(0,RR-HS),f=left/RR;$('pr-l').textContent=left+' h';$('pr-p').textContent=Math.round(f*100)+'%';$('pr-bar').style.width=(f*100)+'%';$('pr-sp').setAttribute('d',sp(f));
 var stop=new Date(Date.now()+left*3600000);$('pr-x').textContent=left===0?'Your watch has probably stopped. Wind it fully and reset the time.':'It should keep running until about '+stop.toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit'})+'. '+(f<0.25?'Give it a wind soon to keep accuracy steady.':'Plenty of power left.');}
if($('pr-l')){[].slice.call(document.querySelectorAll('#pr-r button')).forEach(function(b){b.addEventListener('click',function(){RR=+b.dataset.v;[].slice.call(document.querySelectorAll('#pr-r button')).forEach(function(x){x.classList.toggle('on',x===b);});pr();});});$('pr-h').addEventListener('input',function(){HS=+this.value;pr();});pr();}
})();
