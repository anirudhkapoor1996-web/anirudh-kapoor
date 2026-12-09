(function(){
if(!window.matchMedia('(hover:hover)').matches)return;
var Y=function(id){return 'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg';};
var P='/assets/projects/';
var cfg={
 brains:{k:'slides',imgs:['/assets/brains/aos-dashboard-mac.jpg','/assets/brains/aos-dashboard-iphone.jpg','/assets/brains/sample-hotel-brain.jpg','/assets/brains/sample-studio-automations.jpg']},
 studio:{k:'slides',imgs:[P+'A-01/hero.jpg',P+'A-01/cage.jpg',P+'A-02/A-02-01.jpg',P+'A-03/A-03-01.jpg',P+'A-11/A-11-cover.jpg',P+'A-15/A-15-club-panel.jpg']},
 khao:{k:'swipe',imgs:['/khao/assets/02-dish-detail.jpg','/khao/assets/04-leftover-remix.jpg','/khao/assets/03-dials.jpg','/khao/assets/05-household.jpg','/khao/assets/hero.jpg','/khao/assets/01-deck.jpg']},
 exports:{k:'words',words:['Gems','Jewellery','Handicrafts','Art and decor']},
 akres:{k:'video',src:'/assets/previews/akres.mp4'},
 rasa:{k:'rasa'},
 anom:{k:'grid',ids:['dGTrR-uWOsc','k9qTirsTxZQ','Ihh6i8gkcvQ','8a8UqgNHrEg','VKIvV7IFSAs','zr3Pk9CHhyA','kN7tww5uWbQ']},
 things:{k:'grid',ids:['6gUzyQoe1yk','1xRVOJ5CfC0','81GRkfVIGIE','Q598RbTHJHs','TnV-QE2wLMM','32KBSXq_MEM','pMbxECDgnvs','vlqxYIFN1zw','V4Jg0qZ3uWU']}
};
function mk(t,c){var e=document.createElement(t);if(c)e.className=c;return e;}
function cycle(els,ms){var i=0;function show(){els.forEach(function(s,k){s.classList.toggle('on',k===i);});i=(i+1)%els.length;}show();var t=setInterval(show,ms);return function(){clearInterval(t);};}
function slides(imgs,L){var els=imgs.map(function(u){var s=mk('div','sl');var b=mk('img','bg');b.src=u;b.alt='';var im=mk('img','fg');im.src=u;im.alt='';s.appendChild(b);s.appendChild(im);L.appendChild(s);return s;});return cycle(els,2200);}
function fit(el,L,ar){var W=L.clientWidth,H=L.clientHeight,w=Math.min(W,H*ar);el.style.width=w+'px';el.style.height=(w/ar)+'px';el.style.left=((W-w)/2)+'px';el.style.top=((H-w/ar)/2)+'px';}
function grid(ids,L){var els=[];for(var s=0;s<Math.ceil(ids.length/4);s++){var d=mk('div','sl');var g=mk('div','grid');fit(g,L,16/9);for(var k=0;k<4;k++){var im=mk('img');im.src=Y(ids[(s*4+k)%ids.length]);im.alt='';g.appendChild(im);}d.appendChild(g);L.appendChild(d);els.push(d);}return cycle(els,2400);}
function words(list,L){var els=list.map(function(w){var d=mk('div','sl');var x=mk('div','word');x.textContent=w;d.appendChild(x);L.appendChild(d);return d;});return cycle(els,1800);}
function video(src,L){var f=mk('div','vfit');fit(f,L,16/9);var v=mk('video');v.muted=true;v.loop=true;v.playsInline=true;v.src=src;f.appendChild(v);L.appendChild(f);var p=v.play();if(p&&p.catch)p.catch(function(){});return function(){v.pause();};}
function swipe(imgs,L){var w=mk('div','swipe');L.appendChild(w);var stack=imgs.map(function(u){var c=mk('div','scard');var im=mk('img');im.src=u;im.alt='';c.appendChild(im);w.appendChild(c);return c;});var n=0;
 function layout(){stack.forEach(function(c,i){c.style.zIndex=String(10-i);c.style.transform='translate(-50%,-50%) translateY('+(i*10)+'px) scale('+(1-i*0.06)+')';c.style.opacity=i>2?'0':'1';});}
 layout();
 function next(){var top=stack[0];var dir=(n++%2)?-1:1;var an=top.animate([{transform:top.style.transform,opacity:1},{transform:'translate(-50%,-50%) translateX('+(dir*135)+'%) rotate('+(dir*18)+'deg)',opacity:0}],{duration:650,easing:'ease-in'});an.onfinish=function(){an.cancel();stack.push(stack.shift());layout();};}
 var t=setInterval(next,1600);return function(){clearInterval(t);};}
function rasa(card,L){var lines=[['You felt it before it happened.',0],['The air changes.',5000],['The sky waits.',9500],['One drop.',14000],['Everything begins.',17500]];
 ['/rasalab/assets/I_The_First_Drop.png','/rasalab/assets/II_Pavement_Mirrors.png'].forEach(function(u){});
 var stopS=slides(['/rasalab/assets/I_The_First_Drop.png','/rasalab/assets/II_Pavement_Mirrors.png'],L);
 var poem=mk('div','poem');L.appendChild(poem);var tm=[];
 function run(){tm.forEach(clearTimeout);tm=[];poem.classList.remove('on');lines.forEach(function(l){tm.push(setTimeout(function(){poem.classList.remove('on');setTimeout(function(){poem.textContent=l[0];poem.classList.add('on');},350);},l[1]));});}
 run();var iv=setInterval(run,22000);
 var a=new Audio('/assets/previews/rasa.mp3');a.loop=true;var btn=mk('span','pvbtn');btn.setAttribute('role','button');card.appendChild(btn);
 function label(){btn.textContent=a.muted?'Sound off - tap for sound':'Sound on - tap to mute';}
 a.muted=!(navigator.userActivation&&navigator.userActivation.hasBeenActive);label();
 var p=a.play();if(p&&p.catch)p.catch(function(){a.muted=true;label();a.play().catch(function(){});});
 btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();a.muted=!a.muted;if(a.paused)a.play().catch(function(){});label();});
 return function(){clearInterval(iv);tm.forEach(clearTimeout);stopS();a.pause();if(btn.parentNode)btn.parentNode.removeChild(btn);};}
function attach(card,key){var c=cfg[key];if(!c)return;var timer=null,stop=null,L=null;
 function go(){if(card.classList.contains('pvon'))return;L=mk('div','pvl');card.insertBefore(L,card.firstChild);
  if(c.k==='slides')stop=slides(c.imgs,L);else if(c.k==='grid')stop=grid(c.ids,L);else if(c.k==='words')stop=words(c.words,L);else if(c.k==='video')stop=video(c.src,L);else if(c.k==='swipe')stop=swipe(c.imgs,L);else if(c.k==='rasa')stop=rasa(card,L);
  L.appendChild(mk('div','shade'));void L.offsetWidth;card.classList.add('pvon');}
 function off(){clearTimeout(timer);card.classList.remove('pvon');if(stop){stop();stop=null;}var l=L;L=null;if(l)setTimeout(function(){if(l.parentNode)l.parentNode.removeChild(l);},450);}
 function on(){clearTimeout(timer);timer=setTimeout(go,500);}
 card.addEventListener('mouseenter',on);card.addEventListener('mouseleave',off);card.addEventListener('focusin',on);card.addEventListener('focusout',off);}
Array.prototype.forEach.call(document.querySelectorAll('.vcard[data-pv]'),function(card){attach(card,card.getAttribute('data-pv'));});
})();
