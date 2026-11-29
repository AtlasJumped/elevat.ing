'use strict';
const REQUIRED=6*60*60*1000, RECENT=60*1000, STEP_MAX=2500;
function advisory(value) {
 const n=[...value].length;
 if(!n)return {score:0,label:'Enter made-up characters to preview the meter.'};
 const diversity=[/\p{Ll}/u,/\p{Lu}/u,/\p{N}/u,/[^\p{L}\p{N}\s]/u].filter(p=>p.test(value)).length;
 const unique=new Set(value).size;
 if(n>=14&&diversity>=3&&unique>=8)return {score:3,label:'Strong sample pattern. This is advisory only.'};
 if(n>=8&&diversity>=2&&unique>=4)return {score:2,label:'Medium sample pattern. This is advisory only.'};
 return {score:1,label:'Weak sample pattern. This is advisory only.'};
}
function timer(){return {interest:false,elapsed:0,lastTick:null,lastAction:null,demo:false,sample:false,choice:null,membership:false};}
function setInterest(s,on,now){
 s.interest=on;s.elapsed=0;s.lastTick=now;s.lastAction=on?now:null;s.demo=false;s.choice=null;s.membership=false;
}
function recordAction(s,now){if(s.interest){tick(s,now,true);s.lastAction=now;}}
function tick(s,now,foreground){
 const prev=s.lastTick;s.lastTick=now;
 if(!s.interest||!foreground||prev===null||s.lastAction===null||now-prev>STEP_MAX||now<prev||s.lastAction>now)return;
 const end=Math.min(now,s.lastAction+RECENT);
 const start=Math.max(prev,s.lastAction);
 s.elapsed=Math.min(REQUIRED,s.elapsed+Math.max(0,end-start));
}
function loseForeground(s,now){s.lastTick=now;s.lastAction=null;}
function invited(s){return s.interest&&(s.elapsed>=REQUIRED||(s.sample&&s.demo));}
function select(s,choice){if(invited(s)&&['explore','stay'].includes(choice)){s.choice=choice;if(choice==='stay')s.membership=false;}}
function optMember(s,on){if(invited(s)&&s.choice==='explore')s.membership=!!on;}
function stopSample(s){s.sample=false;if(s.demo){s.demo=false;s.choice=null;s.membership=false;}}
if(typeof module!=='undefined')module.exports={REQUIRED,RECENT,advisory,timer,setInterest,recordAction,tick,loseForeground,invited,select,optMember,stopSample};
if(typeof document!=='undefined'){
 const $=id=>document.getElementById(id);
 const s=timer();
 const clock=()=>performance.now();
 const foreground=()=>document.visibilityState==='visible'&&document.hasFocus();
 const knownHTTPS=new Set(['funsies.fun']); // Strict HTTPS 200 verified by launch review at 04:28 UTC. Journal checks are pending.
 for(const item of document.querySelectorAll('#play-sites li[data-host]')){
   const host=item.dataset.host,t=document.createElement('span');
   t.className='tag';
   if(knownHTTPS.has(host)){
    const link=document.createElement('a');
    link.href='https://'+host+'/';link.textContent=item.textContent.trim();
    item.replaceChildren(link);t.textContent='Exact HTTPS checked';
   }else t.textContent='Reference only · not verified';
   item.append(t);
 }
 let lastRender='';
 function paint(){
  const open=invited(s),min=Math.floor(s.elapsed/60000);
  const detail=[s.interest,min,open,s.choice,s.membership,s.demo,s.sample].join('|');
  if(detail===lastRender)return;
  lastRender=detail;
  $('sample').hidden=!s.sample;
  $('demo-clock').hidden=!s.sample||!s.interest;
  $('choices').hidden=!open||s.choice!==null;
  $('hmr-overview').hidden=!open||s.choice!=='explore';
  $('active-read').textContent=!s.interest?'The clock is off until you opt in.':Math.floor(min/60)+' hours '+min%60+' minutes of recorded foreground use.'+(s.demo?' Sample simulation is on; no six hours were measured.':'');
  $('invite-status').textContent=!s.interest?'No invitation requested.':s.choice==='stay'?'You chose to stay. Dashboard access is unchanged.':s.choice==='explore'?'You chose to read about HMR. No membership has been added.':open?'An optional invitation is ready.':'Invitation requested. It stays hidden until the six foreground hours are reached.';
  $('member').checked=s.membership;
  $('member-status').textContent=s.membership?'Membership interest checked in this tab only. No application or access change.':'No membership interest recorded.';
 }
 function clearMeter(){for(const id of ['sample-value','strength'])$(id).value=id==='strength'?0:'';$('meter-message').textContent=advisory('').label;}
 if($('copy-audit')) $('copy-audit').onclick=async()=>{const input=$('audit-prompt'),status=$('copy-status');try{await navigator.clipboard.writeText(input.value);status.textContent='Copied. Paste it into the AI you already use.';}catch(e){input.focus();input.select();status.textContent='Clipboard unavailable. Copy the selected text or download it.';}};
 $('sample-start').onclick=()=>{s.sample=true;clearMeter();paint();$('sample-value').focus();};
 $('clear-sample').onclick=()=>{clearMeter();stopSample(s);paint();$('sample-start').focus();};
 $('sample-value').addEventListener('input',e=>{const a=advisory(e.target.value);$('strength').value=a.score;$('meter-message').textContent=a.label;});
 $('interest').addEventListener('change',e=>{setInterest(s,e.target.checked,clock());paint();});
 $('demo-clock').onclick=()=>{if(s.sample&&s.interest){s.demo=true;s.choice=null;s.membership=false;paint();$('explore').focus();}};
 $('explore').onclick=()=>{select(s,'explore');paint();$('member').focus();};
 $('stay').onclick=()=>{select(s,'stay');paint();$('audit-prompt').focus();};
 $('member').addEventListener('change',e=>{optMember(s,e.target.checked);paint();});
 for(const type of ['pointerdown','keydown','scroll'])document.addEventListener(type,e=>{if(e.isTrusted&&foreground())recordAction(s,clock());},{passive:true});
 document.addEventListener('visibilitychange',()=>{if(!foreground())loseForeground(s,clock());});
 window.addEventListener('blur',()=>loseForeground(s,clock()));
 window.addEventListener('pageshow',e=>{if(e.persisted){clearMeter();Object.assign(s,timer());$('interest').checked=false;paint();}});
 setInterval(()=>{tick(s,clock(),foreground());paint();},1000);
 paint();
}
