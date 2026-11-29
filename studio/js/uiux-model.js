(function(root,factory){'use strict';const model=factory();if(typeof module==='object'&&module.exports)module.exports=model;else root.Elv8StudioDesign=model;})(globalThis,function(){'use strict';
const FONTS=Object.freeze({system:'Apple / System',serif:'Editorial Serif',mono:'Monospace',humanist:'Humanist',geometric:'Geometric',heavy:'Heavy Headlines'});
const PALETTES=Object.freeze({natural:"Original",aurora:'Aurora',ocean:'Ocean',forest:'Forest',ember:'Ember',violet:'Violet',orchid:'Orchid',graphite:'Graphite',gold:'Golden Hour'});
const PRESETS=Object.freeze({easy:'Easy Read',clean:'Clean',editorial:'Editorial',bold:'Bold',depth:'3D Explore'});
const STOCK=Object.freeze({claudebomb:'ClaudeBomb',apple:'Apple-inspired',dimensional:'3D'});
const KEYS=Object.freeze({stock:Object.keys(STOCK),theme:['system','light','dark'],font:Object.keys(FONTS),size:['normal','large','xlarge'],lines:['normal','roomy','open'],palette:Object.keys(PALETTES),layout:['default','gallery','single'],depth:['off','soft','crisp'],accent:['off','rainbow'],underline:[false,true],focus:[false,true],motion:[true,false],contrast:[false,true],preset:['',...Object.keys(PRESETS)]});
const base={stock:'claudebomb',theme:'system',font:'system',size:'normal',lines:'normal',palette:'natural',layout:'default',depth:'off',accent:'off',underline:false,focus:false,motion:true,contrast:false,preset:''};
const DEFAULT=Object.freeze(base);
function normalize(data){const out={};for(const k in KEYS){out[k]=Object.hasOwn(data||{},k)&&KEYS[k].includes(data[k])?data[k]:base[k];}return out}
const same=(x,y)=>Object.keys(base).every(k=>x[k]===y[k]);
function next(list,value){return list[(list.indexOf(value)+1)%list.length]}
function choose(list,prng){return list[Math.min(list.length-1,Math.max(0,Math.floor(prng()*list.length)))]}
const ACCESS=['size','lines','underline','focus','motion','contrast'];
function variant(id,s,rolled){
 const meta={easy:{font:'system',palette:'ocean',layout:'single',size:'large',lines:'roomy',underline:true,focus:true},clean:{font:'system',palette:'graphite',layout:'default',depth:'off',accent:'off'},editorial:{font:'serif',palette:'ember',layout:'single'},bold:{font:'heavy',palette:'violet',layout:'gallery',accent:'rainbow'},depth:{font:'geometric',palette:'orchid',layout:'gallery',depth:'crisp',accent:'rainbow'}};
 let out=normalize({...s,...meta[id],preset:id});
 if(rolled) {
   // Repeat the active preset: keep its comfort and depth properties, change its visual variation.
   out.palette=next(KEYS.palette,s.palette);
   if(id!=='easy')out.font=next(KEYS.font,s.font);
 }
 return out;
}
class StudioDesign {
 constructor(random=Math.random, start=DEFAULT){this.random=random;this.current=normalize(start);this.past=[]}
 commit(raw){const n=normalize(raw);if(same(n,this.current))return false;this.past.push(this.current);if(this.past.length>80)this.past.shift();this.current=n;return true}
 change(k,value){if(!Object.hasOwn(KEYS,k)||k==='preset'||!KEYS[k].includes(value))return false;
  const patch={[k]:value,preset:''};
  if(k==='depth'&&value!==this.current.depth&&value!=='off')patch.palette=next(KEYS.palette,this.current.palette);
  return this.commit({...this.current,...patch});}
 applyStock(k){
  if(!Object.hasOwn(STOCK,k))return false;
  const defaults={claudebomb:{theme:'system',font:'system',layout:'default',palette:'natural',depth:'off',accent:'off'},apple:{theme:'light',font:'system',layout:'default',palette:'natural',depth:'off',accent:'rainbow'},dimensional:{theme:'dark',font:'geometric',layout:'gallery',palette:'aurora',depth:'crisp',accent:'rainbow'}};
  return this.commit({...this.current,...defaults[k],stock:k,preset:''});
 }
 applyPreset(k){if(!Object.hasOwn(PRESETS,k))return false;return this.commit(variant(k,this.current,this.current.preset===k));}
 forward(){
  const s=this.current;const n={...s,preset:'',theme:choose(KEYS.theme,this.random),font:choose(KEYS.font,this.random),palette:choose(KEYS.palette,this.random),layout:choose(KEYS.layout,this.random),depth:choose(KEYS.depth,this.random),accent:choose(KEYS.accent,this.random)};
  if(same(s,n))n.palette=next(KEYS.palette,s.palette);
  ACCESS.forEach(k=>{n[k]=s[k]});
  return this.commit(n);
 }
 back(){if(!this.past.length)return false;this.current=this.past.pop();return true}
 reset(){return this.commit(DEFAULT)}
}
function safeSaved(rows){return Array.isArray(rows)?rows.slice(0,30).filter(x=>x&&typeof x.name==='string'&&typeof x.id==='string'&&/^des-[\w-]{1,72}$/.test(x.id)&&x.state&&typeof x.state==='object').map(x=>({id:x.id,name:x.name.trim().slice(0,60)||'Saved design',state:normalize(x.state)})):[]}
return Object.freeze({KEYS,FONTS,PALETTES,PRESETS,STOCK,DEFAULT,StudioDesign,same,normalize,safeSaved});
});
