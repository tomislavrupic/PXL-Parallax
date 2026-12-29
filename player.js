'use strict';
const $=q=>document.querySelector(q);
const theme=$('#theme'), root=document.documentElement;
const video=$('#demo'), play=$('#play'), seek=$('#seek'), steps=$('#steps');
const chapters=[...document.querySelectorAll('[data-cue]')];
const captions=[
  'Put on headphones. Orbit follows the beat as a single sound plays in the centre.',
  'Spread rises to 72%. Watch the fountains open as the room widens.',
  'Nova lights up. Mono Maker centres the kick as the cutoff sweeps from 60 to 300 Hz.',
  'Follow the beams as the sound moves from left to right, rises and opens into a 76° pair.'
];
function reflectTheme(){
  const light=root.dataset.theme==='light';
  theme.setAttribute('aria-pressed',String(light));
  $('meta[name=theme-color]').content=light?'#f4f3ec':'#060609';
}
reflectTheme();
theme.onclick=()=>{
  root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
  try{localStorage.parallaxTheme=root.dataset.theme}catch{}
  reflectTheme();
};
let chapter=0;
function position(t){
  const total=video.duration || 680/30;
  seek.value=t;
  seek.parentElement.style.setProperty('--progress',Math.min(100,t/total*100)+'%');
  $('#elapsed').textContent='0:'+String(t>=total-.02?23:Math.floor(t)).padStart(2,'0');
  seek.setAttribute('aria-valuetext',t.toFixed(1)+' seconds');
  const cue=chapters.reduce((n,button,i)=>t+.001>=Number(button.dataset.cue)?i:n,0);
  if(cue!==chapter){
    chapters[chapter].removeAttribute('aria-current');
    chapters[cue].setAttribute('aria-current','true');
    steps.textContent=captions[cue];
    chapter=cue;
  }
}
function filmUI(){
  play.querySelector('use').setAttribute('href',video.paused?'#start':'#pause');
  play.querySelector('span').textContent=video.paused?(video.ended?'Replay demo':'Play demo'):'Pause demo';
}
function filmError(){ $('#filmError').hidden=false; }
function watch(t){
  stopLoop();
  if(t!==undefined)video.currentTime=t;
  $('#filmError').hidden=true;
  video.play().catch(e=>{if(e.name!=='AbortError')filmError();});
}
function toggle(){if(video.paused)watch();else video.pause()}
play.onclick=toggle;
video.onclick=()=>{if(!video.controls)toggle()};
video.onplay=()=>{stopLoop();filmUI()};
video.onpause=video.onended=filmUI;
video.ontimeupdate=()=>position(video.currentTime);
video.onloadedmetadata=()=>{seek.max=video.duration;position(video.currentTime)};
video.onerror=filmError;
video.querySelector('source').onerror=filmError;
seek.oninput=()=>{
  if(video.networkState===0)video.load();
  video.currentTime=Number(seek.value);
  position(Number(seek.value));
};
chapters.forEach(button=>button.onclick=()=>watch(Number(button.dataset.cue)));
// Give the eye a few beats in Orbit before the Nova switch at frame 227.
const replayMotion=$('#replayMotion');
replayMotion.hidden=false;
replayMotion.onclick=()=>{
  $('#watch').scrollIntoView({block:'center'});
  watch(5.67);
};
video.controls=false;
const full=$('#full');
full.onclick=async()=>{
  if(video.paused)watch();
  try{
    if(video.requestFullscreen)await video.requestFullscreen();
    else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();
    else video.controls=true;
  }catch{video.controls=true}
};
document.addEventListener('fullscreenchange',()=>video.controls=!!document.fullscreenElement);
video.addEventListener('webkitendfullscreen',()=>video.controls=false);

// Schedule all four recordings against the same sample clock. Only the gains change.
const compare=$('#compare'), loopPlay=$('#loopPlay'), note=$('#listenNote');
const options=[...document.querySelectorAll('[data-take]')];
const descriptions={
  mono:'Identical left and right channels draw a vertical line.',
  wide:'Spread at 72% adds width and room reflections around the mono input.',
  maker:'The same stereo render with Mono Maker at 300 Hz. Listen for a narrower kick.',
  orbit:'On headphones, follow the sound from left to right and back. Mono Maker is at 120 Hz.'
};
let audio, loading, sources=[], selection='mono', starting=false, token=0, offset=0, origin=0;
const scope=$('#scope'), pen=scope.getContext('2d'), statusText=$('#scopeStatus');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lastDraw=0, raf;
function draw(now=0){
  if(sources.length)raf=requestAnimationFrame(draw);
  if(now && now-lastDraw<(reduced.matches?200:32))return;
  lastDraw=now;
  const g=pen;
  g.setTransform(2,0,0,2,520,370);
  g.clearRect(-260,-185,520,370);
  g.beginPath();
  for(let r=36;r<=144;r+=36){
    g.moveTo(r,0);g.arc(0,0,r,0,Math.PI*2);
  }
  for(let i=0;i<96;i++){
    const a=2*Math.PI*i/96,c=Math.cos(a),s=Math.sin(a),r=i%12?148:155;
    g.moveTo(c*141,s*141);g.lineTo(c*r,s*r);
    if(i%12===0){g.moveTo(0,0);g.lineTo(c*141,s*141)}
  }
  g.strokeStyle='#344364';g.lineWidth=.75;g.stroke();
  g.fillStyle='#98a6cb';g.font='11px Menlo,monospace';g.textAlign='center';
  for(let [word,x,y] of [['L',-118,-111],['R',118,-111],['M',0,-162],['S',168,4],['S',-168,4]])g.fillText(word,x,y);
  const buffer=sources.find(s=>s.id===selection)?.node.buffer;
  g.globalCompositeOperation='lighter';
  if(buffer){
    const l=buffer.getChannelData(0),r=buffer.getChannelData(1);
    const n=buffer.length, index=Math.floor(Math.max(0,audio.currentTime-origin)*buffer.sampleRate)%n;
    for(let i=0;i<4096;i+=2){
      const k=(index-i+n)%n;
      const x=(l[k]-r[k])*106,y=-(l[k]+r[k])*96;
      g.fillStyle=i<512?'#ffbf412e':i<1750?'#377aff2c':'#3456fd13';
      g.fillRect(x-1,y-1,2,2);
    }
  }else{
    // The stopped scope shows only the calibrated axes and the centre.
    g.fillStyle='#ffcf48';g.beginPath();g.arc(0,0,4,0,Math.PI*2);g.fill();
  }
  g.globalCompositeOperation='source-over';
}
draw();
function loopUI(){
  const on=!!sources.length;
  compare.classList.toggle('playing',on);
  loopPlay.querySelector('use').setAttribute('href',on||starting?'#pause':'#start');
  loopPlay.setAttribute('aria-label',starting?'Cancel loading':on?'Pause loop':'Play loop');
  options.forEach(button=>button.setAttribute('aria-pressed',String(selection===button.dataset.take)));
  note.textContent=starting?'Loading four audio loops…':descriptions[selection];
  statusText.textContent=starting?'Loading':on?'Playing · '+options.find(b=>b.dataset.take===selection).textContent:'Paused';
}
function fade(strip,level){
  const gain=strip.gain.gain,t=audio.currentTime;
  gain.cancelScheduledValues(t);
  gain.setValueAtTime(gain.value,t);
  gain.linearRampToValueAtTime(level,t+.025);
}
function stopLoop(){
  ++token;starting=false;
  if(sources.length){
    offset=Math.max(0,audio.currentTime-origin)%sources[0].node.buffer.duration;
    sources.forEach(strip=>{fade(strip,0);strip.node.stop(audio.currentTime+.03)});
    sources=[];
  }
  cancelAnimationFrame(raf);
  draw();loopUI();
}
async function listen(id){
  selection=id;
  video.pause();
  if(sources.length){
    sources.forEach(s=>fade(s,Number(s.id===selection)));
    loopUI();return;
  }
  if(starting){loopUI();return}
  const job=++token;
  starting=true;loopUI();
  try{
    audio ??= new (window.AudioContext||window.webkitAudioContext)();
    await audio.resume();
    if(job!==token)return;
    loading ??= Promise.all(options.map(async button=>{
      const id=button.dataset.take;
      const response=await fetch('media/'+id+'.wav');
      if(!response.ok)throw Error('Missing recording');
      return {id,buffer:await audio.decodeAudioData(await response.arrayBuffer())};
    })).catch(error=>{loading=null;throw error});
    const recordings=await loading;
    if(job!==token)return;
    const when=audio.currentTime+.035;
    origin=when-offset;
    for(const recording of recordings){
      const node=audio.createBufferSource(), gain=audio.createGain();
      node.buffer=recording.buffer;node.loop=true;
      gain.gain.value=0;
      node.connect(gain);gain.connect(audio.destination);
      node.start(when,offset);
      if(recording.id===selection)gain.gain.linearRampToValueAtTime(1,when+.018);
      sources.push({node,gain,id:recording.id});
    }
    starting=false;loopUI();draw();
  }catch{
    if(job!==token)return;
    stopLoop();note.textContent='Open the individual WAV files to listen.';
    $('#audioFallback').hidden=false;
  }
}
loopPlay.onclick=()=>starting||sources.length?stopLoop():listen(selection);
options.forEach(button=>button.onclick=()=>listen(button.dataset.take));
window.addEventListener('pagehide',()=>{video.pause();stopLoop()});
loopUI();
