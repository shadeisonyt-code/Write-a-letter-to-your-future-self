const $=id=>document.getElementById(id),KEY='future-letter';
let data=null,armed=false;
try{data=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const nice=s=>new Date(s+'T00:00').toLocaleDateString('en-CA',{dateStyle:'long'});
$('date').min=today();
function show(saved=true){
  $('form').hidden=!!data;$('sealed').hidden=!data;
  document.querySelectorAll("header,.tom,.llama").forEach(x=>x.hidden=!!data);
  if(!data)return;
  const ready=today()>=data.date;
  $('title').textContent=ready?'Your letter is ready':'Your letter is sealed';
  $('when').textContent=(ready?'Sealed for ':'Come back on ')+nice(data.date)+(saved?'':'. This browser couldn’t save it, so keep this tab open.');
  $('env').style.display='';$('letter').hidden=true;
  $('open').hidden=!ready;
  armed=false;$('reset').textContent='WRITE A NEW LETTER';
}
$('form').onsubmit=e=>e.preventDefault();
$('seal').onclick=()=>{
  const text=$('msg').value.trim(),date=$('date').value;
  if(!text)return $('err').textContent='Write your letter first.';
  if(!date||date<today())return $('err').textContent='Pick today or a later date.';
  data={text,date};let ok=true;
  try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){ok=false}
  $('err').textContent='';show(ok);scrollTo(0,0);
};
$('open').onclick=()=>{$('letter').textContent=data.text;$('letter').hidden=false;$('env').style.display='none';$('open').hidden=true;$('title').textContent='Dear future me,'};
$('reset').onclick=()=>{
  if(!armed){armed=true;return $('reset').textContent='TAP AGAIN TO DELETE THIS ONE'}
  try{localStorage.removeItem(KEY)}catch(e){}
  data=null;$('form').reset();show();
};
const fit=()=>document.querySelector('main').style.zoom=document.documentElement.clientWidth/1036;
onresize=fit;fit();show();

// background music
const songs=['song1.mp3','song2.mp3'];
const audio=$('audio');
let current=0;
audio.volume=0.4;
const playSong=()=>audio.play().catch(()=>{});
function nextSong(){
  current=(current+1)%songs.length;
  audio.src=songs[current];
  playSong();
}
$('stop').onclick=()=>audio.pause();
$('next').onclick=nextSong;
audio.onended=nextSong;
playSong();
// browsers often block sound until the first click or key press
addEventListener('pointerdown',playSong,{once:true});
addEventListener('keydown',playSong,{once:true});