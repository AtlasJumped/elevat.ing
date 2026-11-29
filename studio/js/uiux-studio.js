(function () {
'use strict';
const api=window.Elv8StudioDesign;
if(!api||document.querySelector('.uiux-shell')) return;
const root=document.documentElement;
const state=new api.StudioDesign();
const id='elv8-uiux-studio';
const storage='elv8.uiux.v1.saved';
const readonly=Boolean(document.querySelector('script[data-uiux-readonly]'));
if(readonly)root.setAttribute('data-uiux-readonly','');
let currentTab='Style';
let saved=[];
let sessionOnly=false;
try {saved=api.safeSaved(JSON.parse(window.localStorage.getItem(storage)||'[]'));}catch(e){sessionOnly=true;}
const make=(tag,text,attrs,parent)=>{
 const n=document.createElement(tag);
 if(text!==null)n.textContent=text;
 if(attrs)for(const [k,v] of Object.entries(attrs))if(v!==null)n.setAttribute(k,String(v));
 if(parent)parent.appendChild(n);
 return n;
};
const button=(text,parent,fn,attrs={})=>{
 const b=make('button',text,{type:'button',...attrs},parent);
 b.addEventListener('click',fn);
 return b;
};
const shell=make('div',null,{class:'uiux-shell'},document.body);
const panel=make('section',null,{class:'uiux-panel',id,'aria-labelledby':'uiux-title',hidden:''},shell);
const launcher=button('UI/UX Studio',shell,()=>{if(panel.hidden)open();else shut();},{class:'uiux-open','aria-controls':id,'aria-expanded':'false'});
const head=make('div',null,{class:'uiux-panel-head'},panel);
const title=make('h2','UI/UX Studio',{id:'uiux-title',tabindex:'-1'},head);
button('Close',head,()=>shut(),{'aria-label':'Close UI/UX Studio'});
const moves=make('div',null,{class:'uiux-actions',role:'group','aria-label':'Design history'},panel);
const back=button('‹ Back',moves,()=>{
 if(state.back()){refresh();say('Previous design restored.')}
 else say('No earlier design. Browsing history was not changed.');
},{'aria-label':'Back to previous design',title:'Design only; does not navigate the page'});
button('Forward ›',moves,()=>{state.forward();refresh();say('New random design. Comfort settings preserved.')},{'aria-label':'Forward to a random design',title:'Random design only; does not navigate the page'});
button('Reset',moves,()=>{state.reset();refresh();say('Original page styling restored.')},{title:'Reset design to original'});
const nav=make('div',null,{class:'uiux-nav',role:'group','aria-label':'Studio sections'},panel);
const tabs={}, zones={};
const body=make('div',null,{class:'uiux-scroll',tabindex:'0',role:'region','aria-label':'Scrollable Studio settings'},panel);
const status=make('p','Changes affect this view only.',{class:'uiux-status',role:'status','aria-live':'polite'},panel);
function say(t){status.textContent=t}
function open(){panel.hidden=false;launcher.setAttribute('aria-expanded','true');title.focus();}
function shut(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.focus();}
for(const name of ['Style','Type','Comfort','Saved']){
 const fragment='uiux-'+name.toLowerCase();
 tabs[name]=button(name,nav,()=>chooseTab(name),{'aria-pressed':'false','aria-controls':fragment});
 zones[name]=make('div',null,{id:fragment,hidden:''},body);
}
function chooseTab(name){
 currentTab=name;
 for(const [n,z] of Object.entries(zones)){
  z.hidden=n!==name;
  tabs[n].setAttribute('aria-pressed',String(n===name));
 }
 body.scrollTop=0;
 if(name==='Saved')renderSaved();
}
const fields={},togs={},presetBtns={},stockBtns={};
function select(pref,label,choices,zone){
 const section=make('div',null,{class:'uiux-set'},zone),key='uiux-control-'+pref;
 make('label',label,{for:key},section);
 const s=make('select',null,{id:key},section);
 for(const [v,text] of Object.entries(choices))make('option',text,{value:v},s);
 s.addEventListener('change',()=>{state.change(pref,s.value);refresh();say(pref==='depth'&&s.value!=='off'?'3D and a matching palette applied. You can still choose any palette.':label+' updated.')});
 fields[pref]=s;
}
function toggle(pref,label,target,reverse=false){
 const t=button(label,target,()=>{state.change(pref,!state.current[pref]);refresh();say(label+((reverse?!state.current[pref]:state.current[pref])?' on.':' off.'))},{'aria-pressed':'false'});
 togs[pref]={button:t,reverse};
}
make('p','Start with a stock layout. You can still change the palette, depth, and type.',{},zones.Style);
const layouts=make('div',null,{class:'uiux-grid uiux-stock',role:'group','aria-label':'Stock layouts'},zones.Style);
for(const [code,label] of Object.entries(api.STOCK))stockBtns[code]=button(label,layouts,()=>{
 state.applyStock(code);refresh();say(label+' layout applied. Your content and comfort settings are unchanged.');
},{'aria-pressed':'false'});
make('p','Try a preset, then tap it again for another variation. Your text and navigation stay in place.',{},zones.Style);
const picks=make('div',null,{class:'uiux-grid',role:'group','aria-label':'Presets'},zones.Style);
for(const [code,label] of Object.entries(api.PRESETS))presetBtns[code]=button(label,picks,()=>{
 const variant=state.current.preset===code;
 state.applyPreset(code);refresh();say(label+(variant?' shuffled to another variation.':' applied to this page.'));
},{'aria-pressed':'false'});
const sg=make('div',null,{class:'uiux-grid'},zones.Style);
select('theme','Light & dark',{system:'Use device setting',light:'Light',dark:'Dark'},sg);
select('palette','Color palette',api.PALETTES,sg);
select('layout','Layout',{default:'Original',gallery:'Gallery',single:'Reading column'},sg);
select('depth','3D depth',{off:'Off',soft:'Soft depth',crisp:'Crisp depth'},sg);
select('accent','Accent',{off:'Original',rainbow:'Rainbow accents'},sg);
make('p','Bold headlines, distinct text faces, and larger copy. The Studio controls don’t resize when you change the page.',{},zones.Type);
select('font','Font',api.FONTS,zones.Type);
select('size','Text size',{normal:'Original',large:'Larger',xlarge:'Largest'},zones.Type);
select('lines','Line spacing',{normal:'Original',roomy:'Roomy',open:'Very roomy'},zones.Type);
make('p','These controls are never randomized by Forward. Motion also respects your device’s Reduce Motion setting.',{},zones.Comfort);
const comfort=make('div',null,{class:'uiux-grid',role:'group','aria-label':'Page comfort controls'},zones.Comfort);
toggle('underline','Underline page links',comfort);
toggle('focus','Strong keyboard focus',comfort);
toggle('motion','Stop page animations',comfort,true);
toggle('contrast','Extra contrast',comfort);
const full=button('Full screen (recommended)',zones.Comfort,tryFullscreen,{'aria-label':'Enter or exit full screen'});
make('p','Full screen works only where your browser supports it. Esc exits on desktop.',{},zones.Comfort);
make('p','Saved designs stay in this browser. No account or sync.',{},zones.Saved);
const nameRow=make('div',null,{class:'uiux-set'},zones.Saved);
make('label','Design name (optional)',{for:'uiux-save-name'},nameRow);
const name=make('input',null,{id:'uiux-save-name',type:'text',maxlength:'60',autocomplete:'off',placeholder:'My design'},nameRow);
button('Save this design',zones.Saved,createSaved);
const savedList=make('div',null,{'aria-label':'Saved designs'},zones.Saved);
function persist(){
 try{window.localStorage.setItem(storage,JSON.stringify(saved));sessionOnly=false;}
 catch(e){sessionOnly=true;}
}
function createSaved(){
 if(saved.length>=30){say('You can save up to 30 designs. Remove one before adding another.');return;}
 const key='des-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
 saved.unshift({id:key,name:name.value.trim()||'Design '+new Date().toLocaleDateString(),state:api.normalize(state.current)});
 persist();name.value='';renderSaved();say(sessionOnly?'Saved for this session only; storage was unavailable.':'Design saved in this browser.');
}
function renderSaved(){
 savedList.replaceChildren();
 if(!saved.length)make('p','No saved designs yet.',{},savedList);
 for(const item of saved){
  const row=make('div',null,{class:'uiux-saved'},savedList);
  const use=button(item.name,row,()=>{state.commit(item.state);refresh();say(item.name+' restored.')});
  button('Remove',row,()=>{saved=saved.filter(s=>s.id!==item.id);persist();renderSaved();name.focus();say(item.name+' removed from saved designs.')},{'aria-label':'Remove '+item.name});
 }
}
let raf=0;
const motionQuery=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
function wantScroll(){return state.current.depth!=='off'&&state.current.motion&&!(motionQuery?.matches)}
function paint(){
 raf=0;
 if(wantScroll())root.style.setProperty('--u-scroll',String(Math.min(720,Math.max(0,Math.round(window.scrollY||0)))));
}
function onScroll(){if(!raf&&wantScroll())raf=window.requestAnimationFrame(paint)}
function updateMotion(){
 if(!wantScroll()){if(raf)window.cancelAnimationFrame(raf);raf=0;root.style.setProperty('--u-scroll','0');}
 else onScroll();
}
window.addEventListener('scroll',onScroll,{passive:true});
if(motionQuery?.addEventListener)motionQuery.addEventListener('change',updateMotion);
else if(motionQuery?.addListener)motionQuery.addListener(updateMotion);
function refresh(){
 const s=state.current;
 for(const key of ['stock','theme','size','lines','palette','layout','depth','accent','underline','focus','motion','contrast'])root.setAttribute('data-u-'+key,String(s[key]));
 if(s.font==='system')root.removeAttribute('data-u-font');else root.setAttribute('data-u-font',s.font);
 for(const [k,control] of Object.entries(fields))control.value=s[k];
 for(const [k,t] of Object.entries(togs))t.button.setAttribute('aria-pressed',String(t.reverse?!s[k]:s[k]));
 for(const [k,b] of Object.entries(stockBtns))b.setAttribute('aria-pressed',String(k===s.stock));
 for(const [k,b] of Object.entries(presetBtns))b.setAttribute('aria-pressed',String(k===s.preset));
 back.setAttribute('data-available',String(Boolean(state.past.length)));
 updateMotion();
}
async function tryFullscreen(){
 if(document.fullscreenElement){
  try{await document.exitFullscreen();}catch(e){say('The browser could not exit full screen. Use your browser’s exit control.');}
  return;
 }
 if(!root.requestFullscreen||document.fullscreenEnabled===false){say('Full screen is not available in this browser.');return;}
 try{await root.requestFullscreen();}catch(e){say('Your browser did not allow full screen.');}
}
document.addEventListener('fullscreenchange',()=>{
 full.textContent=document.fullscreenElement?'Exit full screen':'Full screen (recommended)';
 full.setAttribute('aria-label',full.textContent);
});
shell.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!panel.hidden&&!document.fullscreenElement){e.preventDefault();e.stopPropagation();shut();}
});
chooseTab(currentTab);
refresh();
})();
