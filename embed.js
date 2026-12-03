(function(){
var s=document.currentScript,base=s.src.substring(0,s.src.lastIndexOf('/')+1);
var mode=s.getAttribute('data-mode')||'synced',tz=s.getAttribute('data-tz')||'America/New_York',style=s.getAttribute('data-style')||'dos',theme=s.getAttribute('data-theme')||'light';

if(mode==='synced'){
var f=document.createElement('iframe');
f.src=base+'index.html?embed=1&tz='+encodeURIComponent(tz)+'&style='+style+'&theme='+theme;
f.style.cssText='width:100%;max-width:320px;height:310px;border:0';
s.parentNode.insertBefore(f,s);return;}

var PINNED='1.1.0';
var TH={light:{bg:'#ffffff',fg:'#222222',sec:'#e53935'},dark:{bg:'#1c1c24',fg:'#eeeeee',sec:'#ff5a5a'},blue:{bg:'#e8f1ff',fg:'#12326b',sec:'#ff8a00'}};
function drawClock(c,tz,style,theme){
var s=c.width,r=s/2,g=c.getContext('2d'),dos=style==='dos',T=dos?{bg:'#000000',fg:'#33ff33',sec:'#33ff33'}:(TH[theme]||TH.light),v={};
new Intl.DateTimeFormat('en-US',{timeZone:tz,hourCycle:'h23',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(new Date()).forEach(function(x){v[x.type]=+x.value;});
var sec=v.second,min=v.minute+sec/60,hr=(v.hour%12)+min/60;
g.clearRect(0,0,s,s);g.fillStyle=T.bg;g.strokeStyle=T.fg;g.lineCap=dos?'butt':'round';
if(dos){g.fillRect(0,0,s,s);g.lineWidth=3;g.strokeRect(4,4,s-8,s-8);}else{g.beginPath();g.arc(r,r,r-4,0,6.2832);g.fill();g.lineWidth=2;g.stroke();}
for(var i=0;i<(dos?12:60);i++){var big=dos||i%5===0,a=i*(dos?30:6)*Math.PI/180,o=r-(dos?14:8),n=o-(big?(dos?10:12):5);g.strokeStyle=T.fg;g.lineWidth=big?3:1;g.beginPath();g.moveTo(r+Math.sin(a)*o,r-Math.cos(a)*o);g.lineTo(r+Math.sin(a)*n,r-Math.cos(a)*n);g.stroke();}
function h(f,l,w,col){var a=f*2*Math.PI;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(r,r);g.lineTo(r+Math.sin(a)*l*r,r-Math.cos(a)*l*r);g.stroke();}
h(hr/12,.5,5,T.fg);h(min/60,.75,3,T.fg);h(sec/60,.85,dos?1:2,T.sec);
g.fillStyle=T.sec;g.beginPath();g.arc(r,r,4,0,6.2832);g.fill();}

var box=document.createElement('div');
box.style.cssText='display:inline-block;text-align:center;padding:12px;font-family:system-ui,sans-serif;font-size:13px';
var notice=document.createElement('div');
notice.style.cssText='display:none;margin-bottom:8px;padding:6px 8px;background:#fff3cd;color:#664d03;border:1px solid #e0b800;border-radius:4px';
var c=document.createElement('canvas');c.width=c.height=220;
var ctl=document.createElement('div');ctl.style.cssText='margin-top:8px';
function mk(opts,val,cb){var e=document.createElement('select');opts.forEach(function(o){e.add(new Option(o,o));});e.value=val;e.onchange=function(){cb(e.value);};e.style.margin='0 2px';return e;}
var zones=(Intl.supportedValuesOf?Intl.supportedValuesOf('timeZone'):['America/New_York','UTC']);
if(zones.indexOf(tz)<0)zones.unshift(tz);
var themeSel=mk(['light','dark','blue'],theme,function(v){theme=v;tick();});
var styleSel=mk(['dos','modern'],style,function(v){style=v;themeSel.disabled=(v==='dos');tick();});
themeSel.disabled=(style==='dos');
ctl.append(mk(zones,tz,function(v){tz=v;tick();}),styleSel,themeSel);
var note=document.createElement('div');note.style.cssText='opacity:.7;margin-top:6px';
note.textContent='Standalone copy, pinned at v'+PINNED;
box.append(notice,c,ctl,note);s.parentNode.insertBefore(box,s);
function tick(){drawClock(c,tz,style,theme);}
tick();setInterval(tick,1000);

function check(){
fetch(base+'version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){
if(j.version!==PINNED){notice.style.display='block';notice.textContent='OUT OF SYNC: this copy is v'+PINNED+'. The live application is v'+j.version+'.';}
else{notice.style.display='none';}
}).catch(function(){notice.style.display='block';notice.textContent='Sync status unknown: could not reach the live application.';});}
check();setInterval(check,300000);
})();
