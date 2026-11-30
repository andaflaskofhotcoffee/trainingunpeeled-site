/* © 2026 Nicholas Kennard. All rights reserved. This tool is the exclusive intellectual property of Nicholas Kennard. Unauthorised use, reproduction, or distribution of this tool, in whole or in part, is strictly prohibited without the express written consent of Nicholas Kennard. */
/* The FRESH self-check. Runs entirely in the browser: answers are never stored or sent anywhere. */
(function(){
var COL=["#FF6A13","#FFD60A","#8FD82B","#FF4D7A","#FF8A3D","#FFE45C","#B5E66B","#FF7FA0"];
var STAGE=["Unmanaged","Exploring","Structured","Embedded","Leading"];
var STAGE_TXT=["AI is being used, but nobody is steering it, so the risks are invisible.","There's interest and pockets of use, but little shared guidance yet.","You have agreed rules, approved tools and named owners. The foundations are in place.","AI is part of your normal quality, CPD and planning cycles.","Evidence drives your decisions, and you share practice beyond your organisation."];
var SEG=[
["Strategy and leadership","Does anyone own AI at the top?",["We have no stated position on AI.","Leaders are interested, but there's no owner, plan or budget.","A named senior owner and an agreed position on AI, with priorities for the year.","AI goals are in our business and quality plans, and the board hears about them regularly.","Leaders steer investment using evidence of impact."],"Name one senior owner for AI and agree a short position statement: what you'll use it for, and what you won't."],
["Governance, safety and data","Is it safe?",["We have no AI policy, and staff use free tools with learner data.","We have a draft or generic policy, but no approved tool list.","We have an acceptable use policy, an approved tool list and data protection checks for each tool.","AI risks are on our risk register and reviewed every term.","New tools are assessed quickly and our use is audited regularly."],"Publish an approved tool list, and make one rule clear to everyone: no learner personal data in tools that aren't on it."],
["Teaching, training and feedback","How does AI show up in delivery?",["Any use is individual and unseen.","Pockets of enthusiasm, with uneven quality checks.","Agreed uses, such as feedback drafts, each with guidance and a human check.","Uses are designed around how people learn and checked in normal quality assurance.","We have evidence that learners progress better as a result."],"Agree two or three approved uses, each with a short guide and a named human check. The idea finder is a good place to start."],
["Assessment integrity and EPA","Can you trust the evidence?",["We haven't considered AI and the authenticity of portfolio evidence.","We have concerns, and rely on detectors or individual judgement.","Learners have clear guidance, and authentication is built into portfolios and reviews.","Assessment is designed so learners show competence AI can't fake.","We review assessment design with awarding bodies and EPAOs."],"Give learners plain guidance on acceptable AI use, and add a short professional discussion to check evidence is their own."],
["Staff capability and culture","Are staff confident?",["Most staff are unaware of AI, or anxious about it.","A few self-taught enthusiasts and a one-off awareness session.","Baseline training for everyone, with time to practise and a champions network.","Role-specific CPD, with its impact checked.","Staff confidently judge and improve AI use."],"Run a short baseline session for all staff on safe, effective use, and give them protected time to practise."],
["Learner and employer readiness","Are learners ready for AI at work?",["We don't know how learners use AI, and haven't asked employers.","Learners are told what not to do, with little positive guidance.","Learners are taught to use AI safely and critically in their occupation.","AI literacy is woven into the curriculum and matched to the tools used at work.","Employers help design how we teach AI skills."],"Ask three employers which AI tools their staff use, and build one session on using them safely and critically."],
["Tools, data and systems","Do you know what's in use?",["We have no inventory, and tools appear everywhere.","A partial tool list, with licences bought by individuals.","A full inventory, and every tool is checked before use.","Tools connect safely to our systems, and total cost is tracked.","We regularly review our tools against their impact."],"List every AI tool in use, then score each one with The Peel Test before renewing or buying anything new."],
["Impact and evaluation","How do you know it helps?",["We judge success by enthusiasm.","We have anecdotes and usage counts.","Baselines are set, with one or two measures per use.","Small trials with a comparison, reported to leaders.","Evaluation decides what scales and what stops."],"Pick one AI use and one measure, record a baseline now, and check it again in six weeks."]
];
var $=function(id){return document.getElementById(id)};
function orange(scores,size){
  var r=100,ri=87.5,n=8,g=2.2*Math.PI/180,o='<svg viewBox="-104 -104 208 208" width="'+size+'" height="'+size+'" role="img" aria-label="Maturity profile"><circle r="100" fill="#FF6A13"/><circle r="92" fill="#FFF8EA"/>';
  if(scores)for(var k=1;k<=5;k++)o+='<circle r="'+(ri*k/5).toFixed(1)+'" fill="none" stroke="#073F3B" stroke-opacity=".15" stroke-dasharray="2 2"/>';
  for(var i=0;i<n;i++){var a0=(-90+360*i/n)*Math.PI/180+g,a1=(-90+360*(i+1)/n)*Math.PI/180-g,am=(a0+a1)/2,rr=scores?ri*scores[i]/5:ri,c0=5;
    o+='<path d="M'+(Math.cos(am)*c0).toFixed(1)+','+(Math.sin(am)*c0).toFixed(1)+' L'+(Math.cos(a0)*rr).toFixed(1)+','+(Math.sin(a0)*rr).toFixed(1)+' A'+rr.toFixed(1)+','+rr.toFixed(1)+' 0 0 1 '+(Math.cos(a1)*rr).toFixed(1)+','+(Math.sin(a1)*rr).toFixed(1)+' Z" fill="'+COL[i]+'" stroke="'+COL[i]+'" stroke-width="2.5" stroke-linejoin="round"/>';
    var lx=Math.cos(am)*(scores?ri*.8:ri*.62),ly=Math.sin(am)*(scores?ri*.8:ri*.62);
    o+='<circle cx="'+lx.toFixed(1)+'" cy="'+ly.toFixed(1)+'" r="10" fill="#FFF8EA"/><text x="'+lx.toFixed(1)+'" y="'+(ly+4.2).toFixed(1)+'" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-weight="800" font-size="12" fill="#073F3B">'+(i+1)+'</text>';}
  return o+'<circle r="5" fill="#FFF8EA"/></svg>';
}
var m=$('fr-orange');if(m)m.innerHTML=orange(null,'100%');
var form=$('fr-form');if(!form)return;
form.innerHTML=SEG.map(function(s,i){return '<fieldset class="fr-q"><legend><span class="fr-n" style="background:'+COL[i]+'">'+(i+1)+'</span><span><b>'+s[0]+'</b><small>'+s[1]+'</small></span></legend><div class="fr-opts">'+
  s[2].map(function(t,k){return '<label><input type="radio" name="s'+i+'" value="'+(k+1)+'"><span><b>'+(k+1)+'</b>'+t+'</span></label>'}).join('')+'</div></fieldset>'}).join('')+
  '<div class="fr-go"><button type="submit" class="btn btn-ink">See my profile</button><p class="fr-left" id="fr-left" aria-live="polite">8 questions to go</p></div>';
function left(){var n=0;for(var i=0;i<8;i++)if(form.querySelector('input[name=s'+i+']:checked'))n++;$('fr-left').textContent=n===8?'All done':(8-n)+' question'+(8-n===1?'':'s')+' to go';return n}
form.addEventListener('change',left);
form.addEventListener('submit',function(e){e.preventDefault();
  if(left()<8){var f=[].find.call(form.querySelectorAll('fieldset'),function(fs,i){return !form.querySelector('input[name=s'+i+']:checked')});if(f){f.scrollIntoView({behavior:'smooth',block:'center'});f.classList.add('fr-miss');setTimeout(function(){f.classList.remove('fr-miss')},1500)}return}
  var sc=[];for(var i=0;i<8;i++)sc.push(+form.querySelector('input[name=s'+i+']:checked').value);
  var avg=sc.reduce(function(a,b){return a+b},0)/8,st=Math.min(Math.floor(avg),sc[1]+1);st=Math.max(1,Math.min(5,st));
  var capped=Math.floor(avg)>sc[1]+1,lo=sc.indexOf(Math.min.apply(null,sc));
  var order=sc.map(function(v,i){return[v,i]}).sort(function(a,b){return a[0]-b[0]}).slice(0,3);
  $('fr-result').innerHTML='<div class="fr-res"><div class="fr-res-o">'+orange(sc,'100%')+'</div><div><p class="fr-k">Your rough stage</p><h3 class="fr-stage">'+st+' &middot; '+STAGE[st-1]+'</h3><p class="fr-lede">'+STAGE_TXT[st-1]+'</p>'+
  '<p class="fr-avg">Average score '+avg.toFixed(1)+' out of 5.'+(capped?' Your stage is held back by Governance, safety and data: mature teaching on unsafe foundations isn&rsquo;t maturity.':'')+'</p>'+
  '<h4>Start here: your three lowest segments</h4><ol class="fr-next">'+order.map(function(p){return '<li><span class="fr-n" style="background:'+COL[p[1]]+'">'+(p[1]+1)+'</span><div><b>'+SEG[p[1]][0]+' ('+p[0]+'/5)</b><p>'+SEG[p[1]][3]+'</p></div></li>'}).join('')+'</ol>'+
  '<p class="fr-note">This is a quick self-check, not an audit. A full FRESH review scores each segment from evidence, not opinion, and the gap between the two is often the most useful finding.</p>'+
  '<p><button type="button" class="btn btn-ghost fr-again" id="fr-again">Start again</button></p></div></div>';
  $('fr-result').hidden=false;$('fr-result').scrollIntoView({behavior:'smooth',block:'start'});
  try{window.dataLayer&&window.dataLayer.push({event:'fresh_selfcheck',stage:st})}catch(e){}
});
document.addEventListener('click',function(e){if(e.target.id==='fr-again'){form.reset();left();$('fr-result').hidden=true;form.scrollIntoView({behavior:'smooth'})}});
})();
