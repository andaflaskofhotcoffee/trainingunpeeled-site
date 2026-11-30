/* © 2026 Nicholas Kennard. All rights reserved. This tool is the exclusive intellectual property of Nicholas Kennard. Unauthorised use, reproduction, or distribution of this tool, in whole or in part, is strictly prohibited without the express written consent of Nicholas Kennard. */
(function(){
var D=window.TU_IDEAS,KEY='tu-saved-ideas',st={role:'all',chal:'all'};
var $=function(id){return document.getElementById(id)};
function esc(s){return String(s).replace(/&(?!amp;|#|[a-z]+;)/g,'&amp;').replace(/</g,'&lt;')}
function getSaved(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function setSaved(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
function track(name,p){try{window.dataLayer&&window.dataLayer.push(Object.assign({event:name},p||{}))}catch(e){}}
function card(i,big){
  var sv=getSaved().indexOf(i.id)>-1, c=D.challenges[i.challenge];
  var prompt=esc(i.prompt).replace(/\[([^\]]+)\]/g,'<mark>[$1]</mark>');
  return '<article class="idea'+(big?' big':'')+'" id="idea-'+i.id+'"><div class="i-top"><span class="i-tag t-'+i.challenge+'">'+c.short+'</span><span class="i-mins">About '+i.mins+' min</span></div>'+
  '<h3>'+esc(i.title)+'</h3><p class="i-why">'+esc(i.why)+'</p>'+
  '<div class="i-prompt"><div class="p-head"><b>Try this prompt</b><button type="button" class="i-copy" data-id="'+i.id+'">Copy</button></div><p>'+prompt+'</p></div>'+
  '<p class="i-check"><span class="pq">Peel Test '+i.peel+'</span>'+esc(i.check)+'</p>'+
  '<div class="i-foot"><button type="button" class="i-save'+(sv?' on':'')+'" data-id="'+i.id+'" aria-pressed="'+sv+'">'+(sv?'Saved':'Save idea')+'</button>'+
  (i.evidence?'<a href="'+i.evidence+'">See the evidence</a>':'')+'<a href="#idea-'+i.id+'" class="i-share" data-id="'+i.id+'">Copy link</a></div></article>';
}
function weekIdea(){var now=new Date(),mon=new Date(Date.UTC(2026,10,30));var w=Math.floor((now-mon)/6048e5);var n=D.ideas.length;return D.ideas[((w%n)+n)%n];}
function chips(){
  var r='<button type="button" data-r="all">Any role</button>';for(var k in D.roles)r+='<button type="button" data-r="'+k+'">'+D.roles[k]+'</button>';$('roles').innerHTML=r;
  var t='<button type="button" data-c="all"><b>Show me everything</b><span>'+D.ideas.length+' ideas</span></button>';
  for(var c in D.challenges){var n=D.ideas.filter(function(i){return i.challenge===c}).length;t+='<button type="button" data-c="'+c+'" class="t-'+c+'"><b>'+D.challenges[c].label+'</b><span>'+n+' ideas</span></button>';}
  $('chal').innerHTML=t;
}
function render(){
  document.querySelectorAll('#roles button').forEach(function(b){var on=b.dataset.r===st.role;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  document.querySelectorAll('#chal button').forEach(function(b){var on=b.dataset.c===st.chal;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  var L=D.ideas.filter(function(i){return (st.chal==='all'||i.challenge===st.chal)&&(st.role==='all'||i.roles.indexOf(st.role)>-1)});
  $('list').innerHTML=L.map(function(i){return card(i)}).join('')||'<p>No ideas match yet. Try another role.</p>';
  $('count').innerHTML='<b>'+L.length+'</b> idea'+(L.length===1?'':'s');
  var S=getSaved().map(function(id){return D.ideas.filter(function(i){return i.id===id})[0]}).filter(Boolean);
  $('savedwrap').hidden=!S.length;$('saved').innerHTML=S.map(function(i){return card(i)}).join('');
  $('iow').innerHTML=card(weekIdea(),true);
  try{history.replaceState(null,'',location.pathname+(st.chal!=='all'||st.role!=='all'?'?c='+st.chal+'&r='+st.role:'')+location.hash)}catch(e){}
}
function copyText(t,btn,label){
  function done(){var o=btn.textContent;btn.textContent=label||'Copied';btn.classList.add('ok');setTimeout(function(){btn.textContent=o;btn.classList.remove('ok')},1600)}
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,function(){fallback()})}else fallback();
  function fallback(){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){}a.remove()}
}
document.addEventListener('click',function(e){
  var b=e.target.closest('button,a.i-share');if(!b)return;
  if(b.dataset.r){st.role=b.dataset.r;render();track('idea_filter',{role:st.role});return}
  if(b.dataset.c){st.chal=b.dataset.c;render();track('idea_filter',{challenge:st.chal});document.getElementById('count').scrollIntoView({behavior:'smooth',block:'start'});return}
  var id=b.dataset.id,idea=id&&D.ideas.filter(function(i){return i.id===id})[0];
  if(b.classList.contains('i-copy')&&idea){copyText(idea.prompt,b);track('idea_copy',{idea:id});}
  else if(b.classList.contains('i-save')&&idea){var s=getSaved(),k=s.indexOf(id);if(k>-1)s.splice(k,1);else s.unshift(id);setSaved(s);render();track('idea_save',{idea:id});}
  else if(b.classList.contains('i-share')&&idea){e.preventDefault();copyText(location.origin+location.pathname+'#idea-'+id,b,'Link copied');}
  else if(b.id==='surprise'){var i=D.ideas[Math.floor(Math.random()*D.ideas.length)];st.chal=i.challenge;st.role='all';render();var el=document.querySelector('#list #idea-'+i.id);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('flash');}track('idea_surprise');}
});
var own=function(o,k){return k!=null&&Object.prototype.hasOwnProperty.call(o,k)};
var q=new URLSearchParams(location.search);if(own(D.challenges,q.get('c')))st.chal=q.get('c');if(own(D.roles,q.get('r')))st.role=q.get('r');
var h=location.hash.replace('#idea-','');var hi=D.ideas.filter(function(i){return i.id===h})[0];if(hi&&!q.get('c'))st.chal=hi.challenge;
$('upd').textContent=D.updated;chips();render();
if(hi){var el=document.querySelector('#list #idea-'+hi.id);if(el){setTimeout(function(){el.scrollIntoView({block:'center'});el.classList.add('flash')},50)}}
})();
