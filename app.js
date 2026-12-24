/* Jnana Patha Quiz v3.4 — login, saved sessions, six teams, 12 team + 2 audience questions per subject; General Knowledge questions 7 to 12 are picture questions */
const QUESTIONS=(RAW1+"\n"+RAW2).split("\n").map((l,i)=>{const p=l.split("|"),q={id:"q"+i,s:p[0],c:+p[1],a:+p[2],q:p[3],o:p.slice(4,8)};if(p[8]){q.kq=p[8];if(p[9])q.ko=p.slice(9,13)}return q});
/* picture round: the photo is img/poets/<key>.jpg; three other names from the list are the wrong options */
const POETS=[["kuvempu","Kuvempu","ಕುವೆಂಪು"],["bendre","D. R. Bendre","ದ.ರಾ. ಬೇಂದ್ರೆ"],["karnad","Girish Karnad","ಗಿರೀಶ್ ಕಾರ್ನಾಡ್"],["masti","Masti Venkatesha Iyengar","ಮಾಸ್ತಿ ವೆಂಕಟೇಶ ಅಯ್ಯಂಗಾರ್"],["karanth","K. Shivaram Karanth","ಕೆ. ಶಿವರಾಮ ಕಾರಂತ"],["pai","M. Govinda Pai","ಎಂ. ಗೋವಿಂದ ಪೈ"],["tagore","Rabindranath Tagore","ರವೀಂದ್ರನಾಥ ಟ್ಯಾಗೋರ್"]];
POETS.forEach((p,i)=>{const d=[1,3,5].map(k=>POETS[(i+k)%POETS.length]),a=(i*3+1)%4;d.splice(a,0,p);QUESTIONS.push({id:"p"+i,s:"pic",c:0,a,q:"Who is this writer?",o:d.map(z=>z[1]),kq:"ಈ ಸಾಹಿತಿ ಯಾರು?",ko:d.map(z=>z[2]),img:"poets/"+p[0]})});
/* song questions: audio/<key>.mp3 plays for 15 seconds; list entries are [key, English title, Kannada title]. Needs at least 4 songs. */
const SONGS=window.SONGS||[];
if(SONGS.length>=4)SONGS.forEach((p,i)=>{const d=[1,2,3].map(k=>SONGS[(i+k)%SONGS.length]),a=(i*3+2)%4;d.splice(a,0,p);QUESTIONS.push({id:"a"+i,s:"aud",c:0,a,q:"Listen. Which song is this?",o:d.map(z=>z[1]),kq:"ಕೇಳಿ. ಇದು ಯಾವ ಹಾಡು?",ko:d.map(z=>z[2]),snd:p[0]})});
const STAFF=["ಶ್ರೀ ಸಂತೋಷ್ ರಾಮಚಂದ್ರ ಸಾಬಣೆ","ಶ್ರೀ ಪರಗೊಂಡ ರಾಣಪ್ಪ ಕಟ್ಟಿ","ಲೋಹಿತ್ ಮೇತ್ರಿ","ಈರಣ್ಣ ಗಂಗಾಪುರ","ಕಿರಣ್ ನಾಗವಗೋಳ","ಶ್ರೀಮತಿ ಭಾಗ್ಯಶ್ರೀ ಸಿಂಧೆ","ಕುಮಾರ ಮಿಲನ ಬಿಳ್ಳೂರ","ಕವಿತಾ ಕಾಳೆ","ಶ್ರೀಮತಿ ಆರತಿ ತೇಲಿ","ಶ್ರೀಮತಿ ಸಂಗೀತ ಇಂಗಳಗಿ","ಕುಮಾರ್ ಶಿವಾನಂದ ಠಕ್ಕನವರ","ಕುಮಾರಿ ನಿತಾ ಮನಿಕೇರಿ","ಕುಮಾರಿ ದಾನಮ್ಮ ಬಂಗಿ","ಕುಮಾರ ರಫೀಕ್ ಮುಲ್ಲಾ","ಶ್ರೀ ಸದಾಶಿವ ಸತ್ತಿ ಗೌಡರ","ಕುಮಾರಿ ಪೂಜಾ ಆದೇಪ್ಪನವರ","ಕುಮಾರಿ ತನುಜಾ ದೇಗೌಡ","ಶ್ರೀಮತಿ ಸುಷ್ಮಾ ಖೇಬ್ಬಾಣಿ","ಕುಮಾರಿ ಅಮೃತ ಅಡಹಳ್ಳಿ","ಶ್ರೀಮತಿ ಮಹಾನಂದ ಮೋದಿ","ಕುಮಾರಿ ಮಹಾಲಕ್ಷ್ಮಿ ಹಿಪ್ಪರಗಿ","ಶ್ರೀಮತಿ ಸುಧಾ ಬಾಬಾನಗರ","ನಿರ್ಮಲ ಕಮಲದಿನ್ನಿ"];
const SUBJ={kan:{en:"Kannada",kn:"ಕನ್ನಡ"},eng:{en:"English",kn:"ಇಂಗ್ಲಿಷ್"},hin:{en:"Hindi",kn:"ಹಿಂದಿ"},soc:{en:"Social Science",kn:"ಸಮಾಜ ವಿಜ್ಞಾನ"},sci:{en:"Science",kn:"ವಿಜ್ಞಾನ"},mat:{en:"Mathematics",kn:"ಗಣಿತ"},gk:{en:"General Knowledge",kn:"ಸಾಮಾನ್ಯ ಜ್ಞಾನ"},pic:{en:"Recognise the Writer",kn:"ಸಾಹಿತಿಯನ್ನು ಗುರುತಿಸಿ"}};
const ORDER=["kan","eng","hin","soc","sci","mat","gk"],NT=6,PTS=10,LAST=4;
/* questions in a round, and how many of them go to teams (the rest go to the audience) */
const NQ=s=>14,TQ=s=>12;
/* six writer photos take the second lap of General Knowledge (questions 7 to 12); the seventh name is only a wrong option */
/* up to six songs take the second lap of Kannada (questions 7 to 12) */
function songs(st,sp){if(SONGS.length<4||st.kan.some(c=>c.id[0]==="a"))return;for(let i=0;i<Math.min(6,SONGS.length);i++){const c=st.kan[6+i];if(c&&!c.res){sp.kan.unshift(c.id);c.id="a"+i}}}
function pics(st,sp){const a=st.gk[12];if(a&&a.id==="p6"&&sp.gk.length){a.id=sp.gk.shift();a.res=null;a.sel=null}if(st.gk.some(c=>c.id[0]==="p"))return;for(let i=0;i<6;i++){const c=st.gk[6+i];if(c&&!c.res){sp.gk.unshift(c.id);c.id="p"+i}}}
const USERS=[["Headmaster","123456"],["Teacher 1","123456"],["Teacher 2","123456"],["Teacher 3","123456"],["Teacher 4","123456"]];
const T={en:{setup:"Set up the quiz",teams:"Team names",lang:"Question language",timer:"Timer per question",lap:"Second lap order",rev:"Turn back (6 to 1)",same:"Same order (1 to 6)",off:"Off",note:"7 subjects. Each has 12 team questions (2 per team, "+PTS+" points each) and 2 audience questions with no marks, which can be skipped.",start:"Start the quiz",resume:"Continue the quiz",reset:"Reset marks",reset2:"Press again to clear all scores",intro:"Replay introduction",lock:"Lock answer",next:"Next question",nextSub:s=>"Next subject: "+s,finish:"Final scores",read:"Read aloud",sound:on=>"Sound: "+(on?"On":"Off"),fs:"Full screen",board:"Scoreboard",setupB:"Setup",pick:"Choose an option",sure:"Selected. Press Lock answer to confirm.",locked:"Answer locked…",right:"Correct answer!  +"+PTS,wrong:a=>"Wrong answer. Correct answer: "+a,time:a=>"Time is up. Correct answer: "+a,skipped:"Question skipped.",q:(a,b)=>"Question "+a+" of "+b,cl:c=>"Class "+c,turn:"Turn",swap:"Replace question",again:"Ask again",skip:"Skip",sub:"Subject",ques:"Question",scores:"Scores",back:"Back to questions",cont:"Continue",team:n=>"Team "+n,sayR:"Correct answer",sayW:"Wrong answer. Next question.",sayS:"Question skipped",aud:"Audience",rightA:"Correct answer!",sessions:"Sessions",newS:"New session",sess:n=>"Session "+n,sname:"Session name",host:"Host name",hostL:"Host",del:"Delete session",del2:"Press again to delete",logout:"Log out",ans:(a,b)=>a+" of "+b+" answered",none:"No saved sessions yet. Press New session.",by:"Created by",open:"Open / Edit",delS:"Delete"},
kn:{setup:"ರಸಪ್ರಶ್ನೆ ಸಿದ್ಧತೆ",teams:"ತಂಡಗಳ ಹೆಸರು",lang:"ಪ್ರಶ್ನೆಯ ಭಾಷೆ",timer:"ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ ಸಮಯ",lap:"ಎರಡನೇ ಸುತ್ತಿನ ಕ್ರಮ",rev:"ಹಿಂತಿರುಗಿ (6 ರಿಂದ 1)",same:"ಅದೇ ಕ್ರಮ (1 ರಿಂದ 6)",off:"ಬೇಡ",note:"7 ವಿಷಯಗಳು. ಪ್ರತಿ ವಿಷಯದಲ್ಲಿ ತಂಡಗಳಿಗೆ 12 ಪ್ರಶ್ನೆಗಳು (ಪ್ರತಿ ತಂಡಕ್ಕೆ 2, ತಲಾ "+PTS+" ಅಂಕ) ಮತ್ತು ಪ್ರೇಕ್ಷಕರಿಗೆ ಅಂಕವಿಲ್ಲದ 2 ಪ್ರಶ್ನೆಗಳು; ಅವನ್ನು ಬಿಡಬಹುದು.",start:"ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭಿಸಿ",resume:"ರಸಪ್ರಶ್ನೆ ಮುಂದುವರಿಸಿ",reset:"ಅಂಕ ಮರುಹೊಂದಿಸಿ",reset2:"ಎಲ್ಲ ಅಂಕ ಅಳಿಸಲು ಮತ್ತೆ ಒತ್ತಿ",intro:"ಪರಿಚಯ ಮತ್ತೆ ತೋರಿಸಿ",lock:"ಉತ್ತರ ಖಚಿತಪಡಿಸಿ",next:"ಮುಂದಿನ ಪ್ರಶ್ನೆ",nextSub:s=>"ಮುಂದಿನ ವಿಷಯ: "+s,finish:"ಅಂತಿಮ ಅಂಕಗಳು",read:"ಓದಿ ಹೇಳಿ",sound:on=>"ಧ್ವನಿ: "+(on?"ಇದೆ":"ಇಲ್ಲ"),fs:"ಪೂರ್ಣ ಪರದೆ",board:"ಅಂಕಪಟ್ಟಿ",setupB:"ಸಿದ್ಧತೆ",pick:"ಒಂದು ಆಯ್ಕೆ ಆರಿಸಿ",sure:"ಆಯ್ಕೆಯಾಗಿದೆ. ಖಚಿತಪಡಿಸಲು ಗುಂಡಿ ಒತ್ತಿ.",locked:"ಉತ್ತರ ಖಚಿತವಾಗಿದೆ…",right:"ಸರಿಯಾದ ಉತ್ತರ!  +"+PTS,wrong:a=>"ತಪ್ಪು ಉತ್ತರ. ಸರಿ ಉತ್ತರ: "+a,time:a=>"ಸಮಯ ಮುಗಿಯಿತು. ಸರಿ ಉತ್ತರ: "+a,skipped:"ಪ್ರಶ್ನೆ ಬಿಡಲಾಗಿದೆ.",q:(a,b)=>"ಪ್ರಶ್ನೆ "+a+" / "+b,cl:c=>c+"ನೇ ತರಗತಿ",turn:"ಸರದಿ",swap:"ಪ್ರಶ್ನೆ ಬದಲಿಸಿ",again:"ಮತ್ತೆ ಕೇಳಿ",skip:"ಬಿಟ್ಟುಬಿಡಿ",sub:"ವಿಷಯ",ques:"ಪ್ರಶ್ನೆ",scores:"ಅಂಕಗಳು",back:"ಪ್ರಶ್ನೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ",cont:"ಮುಂದುವರಿಸಿ",team:n=>"ತಂಡ "+n,sayR:"ಸರಿಯಾದ ಉತ್ತರ",sayW:"ತಪ್ಪು ಉತ್ತರ. ಮುಂದಿನ ಪ್ರಶ್ನೆ.",sayS:"ಪ್ರಶ್ನೆ ಬಿಡಲಾಗಿದೆ",aud:"ಪ್ರೇಕ್ಷಕರು",rightA:"ಸರಿಯಾದ ಉತ್ತರ!",sessions:"ಅಧಿವೇಶನಗಳು",newS:"ಹೊಸ ಅಧಿವೇಶನ",sess:n=>"ಅಧಿವೇಶನ "+n,sname:"ಅಧಿವೇಶನದ ಹೆಸರು",host:"ನಿರೂಪಕರ ಹೆಸರು",hostL:"ನಿರೂಪಕರು",del:"ಅಧಿವೇಶನ ಅಳಿಸಿ",del2:"ಅಳಿಸಲು ಮತ್ತೆ ಒತ್ತಿ",logout:"ಲಾಗ್ ಔಟ್",ans:(a,b)=>b+" ರಲ್ಲಿ "+a+" ಉತ್ತರಿಸಲಾಗಿದೆ",none:"ಉಳಿಸಿದ ಅಧಿವೇಶನಗಳಿಲ್ಲ. ಹೊಸ ಅಧಿವೇಶನ ಒತ್ತಿ.",by:"ರಚಿಸಿದವರು",open:"ತೆರೆಯಿರಿ / ತಿದ್ದಿ",delS:"ಅಳಿಸಿ"}};
const G="#e8c35a",ICON={kan:'<text x="32" y="43" text-anchor="middle" font-size="30" font-weight="700" fill="'+G+'" font-family="Noto Sans Kannada,sans-serif">ಕ</text>',eng:'<text x="32" y="43" text-anchor="middle" font-size="30" font-weight="700" fill="'+G+'" font-family="Chakra Petch,sans-serif">A</text>',hin:'<text x="32" y="43" text-anchor="middle" font-size="30" font-weight="700" fill="'+G+'" font-family="Noto Sans Devanagari,sans-serif">अ</text>',soc:'<g fill="none" stroke="'+G+'" stroke-width="2.4"><circle cx="32" cy="32" r="15"/><ellipse cx="32" cy="32" rx="6.5" ry="15"/><path d="M17 32h30M20 24h24M20 40h24"/></g>',sci:'<g fill="none" stroke="'+G+'" stroke-width="2.2"><ellipse cx="32" cy="32" rx="17" ry="6.5"/><ellipse cx="32" cy="32" rx="17" ry="6.5" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="17" ry="6.5" transform="rotate(120 32 32)"/></g><circle cx="32" cy="32" r="3" fill="#dfe4ec"/>',mat:'<text x="32" y="44" text-anchor="middle" font-size="32" font-weight="700" fill="'+G+'" font-family="Noto Sans,serif">π</text>',pic:'<g fill="none" stroke="'+G+'" stroke-width="2.4"><rect x="16" y="13" width="32" height="38" rx="4"/><circle cx="32" cy="27" r="6"/><path d="M21 46c2-7 6-10 11-10s9 3 11 10"/></g>',gk:'<path d="M32 14l5.3 11.6 12.7 1.4-9.4 8.6 2.6 12.4L32 41.7 20.8 48l2.6-12.4-9.4-8.6 12.7-1.4z" fill="none" stroke="'+G+'" stroke-width="2.4" stroke-linejoin="round"/>'};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const byId=Object.fromEntries(QUESTIONS.map(q=>[q.id,q]));

/* 14 questions per subject, taken class by class (7, 8, 9, 10, 7, …): 12 for teams, 2 for the audience; the rest are spares */
function plan(){const st={},sp={};for(const s of ORDER){const N=NQ(s),g=[0,7,8,9,10].map(c=>QUESTIONS.filter(q=>q.s===s&&q.c===c).map(q=>q.id)),pick=[];while(pick.length<N&&g.some(a=>a.length))for(const a of g)if(a.length&&pick.length<N)pick.push(a.shift());st[s]=pick.map(id=>({id,res:null,sel:null}));sp[s]=g.flat()}pics(st,sp);songs(st,sp);return{st,sp}}
function newCur(){return{sel:null,hidden:[],left:S.timer,phase:"ask",timeup:false}}
function fresh(){const p=plan();return{id:"s"+Date.now().toString(36)+Math.floor(Math.random()*1e4),name:"",host:"",by:A.user||"",at:new Date().toISOString().slice(0,10),lang:"en",timer:45,rev:true,teams:Array(NT).fill(""),scores:Array(NT).fill(0),ff:Array(NT).fill(false),si:0,qi:0,st:p.st,sp:p.sp,cur:null,started:false}}
/* A = this device (who is logged in, saved sessions); S = the session that is open */
let A={screen:"login",slide:0,sound:true,user:null,sid:null,list:[]},S=fresh(),tick=null,pending=null,armed="",pickU=0;
const L=()=>T[S.lang],tn=i=>i<0?L().aud:S.teams[i].trim()||L().team(i+1);
/* clockwise 1 to 6, then back 6 to 1 (or 1 to 6 again) */
function teamOf(i){if(i>=TQ(ORDER[S.si]))return -1;const lap=Math.floor(i/NT),p=i%NT;return lap%2&&S.rev?NT-1-p:p}

/* ---------- sound: all tones are synthesised in the browser ---------- */
const AU={ctx:null,bed:null};
function ac(){if(!AU.ctx){try{AU.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}if(AU.ctx.state==="suspended")AU.ctx.resume().catch(()=>{});return AU.ctx}
function tone(f,d,o={}){if(!A.sound)return;const c=ac();if(!c)return;const t=c.currentTime+(o.at||0),os=c.createOscillator(),g=c.createGain();os.type=o.type||"sine";os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(o.vol||0.18,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+d);os.connect(g).connect(c.destination);os.start(t);os.stop(t+d+0.05)}
const SFX={click(){tone(880,.08,{type:"triangle",vol:.12})},whoosh(){tone(180,.5,{to:1200,type:"sawtooth",vol:.06})},chime(i){tone(660+(i%5)*110,.35,{type:"sine",vol:.09})},select(){tone(520,.12,{type:"square",vol:.08});tone(780,.14,{type:"square",vol:.08,at:.08})},lock(){tone(110,.9,{type:"sawtooth",vol:.14});tone(220,1.4,{to:660,type:"triangle",vol:.1})},right(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.45,{type:"triangle",vol:.16,at:i*.11}));tone(1568,.9,{vol:.08,at:.6})},wrong(){tone(300,.5,{to:90,type:"sawtooth",vol:.2});tone(150,.7,{to:60,type:"square",vol:.1,at:.1})},tick(){tone(1000,.05,{type:"square",vol:.05})},urgent(){tone(1400,.09,{type:"square",vol:.09})},life(){tone(400,.3,{to:1600,type:"sine",vol:.12});tone(1600,.3,{vol:.08,at:.25})},win(){[392,523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,.5,{type:"triangle",vol:.17,at:i*.14}))}};
function bed(on){const c=ac();if(!c)return;if(on&&!AU.bed&&A.sound){const g=c.createGain(),f=c.createBiquadFilter(),l=c.createOscillator(),lg=c.createGain();g.gain.value=.035;f.type="lowpass";f.frequency.value=420;l.frequency.value=.12;lg.gain.value=180;l.connect(lg).connect(f.frequency);const os=[55,82.4,110.4].map(fr=>{const o=c.createOscillator();o.type="sawtooth";o.frequency.value=fr;o.connect(f);o.start();return o});f.connect(g).connect(c.destination);l.start();AU.bed={g,os,l}}else if(!on&&AU.bed){try{AU.bed.os.forEach(o=>o.stop());AU.bed.l.stop()}catch(e){}AU.bed=null}}
function setSound(on){A.sound=on;if(!on){bed(false);try{speechSynthesis.cancel()}catch(e){}}else bed(A.screen==="game");labels()}
function speak(text,lang){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=lang;u.rate=.92;const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith(lang.slice(0,2)));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
/* spoken verdict: Kannada only when the device has a Kannada voice */
function say(k){if(!A.sound)return;try{const kn=S.lang==="kn"&&speechSynthesis.getVoices().some(v=>/^kn/i.test(v.lang));setTimeout(()=>speak(T[kn?"kn":"en"][k],kn?"kn-IN":"en-IN"),700)}catch(e){}}
/* a song clip: 15 seconds, then it stops by itself */
const CLIP=new Audio();let clipT=null;
function stopClip(){clearTimeout(clipT);try{CLIP.pause()}catch(e){}const b=$("gPlay");if(b)b.textContent="▶ 15 s";if(A.screen==="game")bed(true)}
function playClip(k){stopClip();bed(false);CLIP.src=(window.SOUNDS||{})[k]||"audio/"+k+".mp3";CLIP.currentTime=0;const b=$("gPlay");CLIP.play().then(()=>{if(b)b.textContent="■ Stop";clipT=setTimeout(stopClip,15000)}).catch(()=>{if(b)b.textContent="Song file missing"})}
function fullscreen(){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}catch(e){}}

/* ---------- background stage: gold and silver rings ---------- */
(function(){const cv=$("bg"),x=cv.getContext("2d");let w,h,ps=[];const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
function size(){w=cv.width=innerWidth;h=cv.height=innerHeight;ps=Array.from({length:Math.min(70,Math.floor(w*h/20000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18,r:Math.random()*1.6+.4,g:Math.random()<.5}))}
function draw(t){x.fillStyle="#08080b";x.fillRect(0,0,w,h);const g=x.createRadialGradient(w/2,h*.42,0,w/2,h*.42,Math.max(w,h)*.7);g.addColorStop(0,"#26221a");g.addColorStop(.5,"#121216");g.addColorStop(1,"#08080b");x.fillStyle=g;x.fillRect(0,0,w,h);
x.save();x.translate(w/2,h*.42);for(let i=0;i<4;i++){x.rotate((t/14000)*(i%2?1:-1)+i);x.strokeStyle=i%2?"#dfe4ec1c":"#e8c35a26";x.lineWidth=1.5;x.setLineDash([10+i*14,22+i*10]);x.beginPath();x.arc(0,0,Math.min(w,h)*(.24+i*.13),0,7);x.stroke()}x.restore();x.setLineDash([]);
for(const p of ps){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;x.fillStyle=p.g?"#e8c35a":"#dfe4ec";x.globalAlpha=.6;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
x.globalAlpha=1;if(!still)requestAnimationFrame(draw)}
addEventListener("resize",()=>{size();if(still)draw(0)});size();draw(0)})();

/* ---------- screens ---------- */
function show(name){A.screen=name;for(const s of document.querySelectorAll(".scr"))s.classList.toggle("on",s.id===name);bed(name==="game");if(name!=="game"){stopTimer();stopClip()}save()}
function labels(){const t=L();$("introSound").textContent=$("gSound").textContent=t.sound(A.sound);$("introFs").textContent=$("gFs").textContent=t.fs;$("gRead").textContent=t.read;$("gBoard").textContent=t.board;$("gSetup").textContent=t.setupB;$("gLang").textContent=S.lang==="en"?"ಕನ್ನಡ":"English";$("suTitle").textContent=t.setup;$("suNameL").textContent=t.sname;$("suHostL").textContent=t.host;$("suTeams").textContent=t.teams;$("suLang").textContent=t.lang;$("suT").textContent=t.timer;$("suLap").textContent=t.lap;$("suNote").textContent=t.note;$("suStart").textContent=S.started?t.resume:t.start;$("suReset").textContent=armed==="reset"?t.reset2:t.reset;$("suDel").textContent=armed==="del"?t.del2:t.del;$("suBack").textContent=$("rSess").textContent=$("seTitle").textContent=t.sessions;$("seIntro").textContent=t.intro;$("seOut").textContent=t.logout;$("seNew").textContent=t.newS;$("rBack").textContent=t.back;$("mClose").textContent=t.cont;$("gSwap").textContent=t.swap;$("gAgain").textContent=t.again;$("gSkip").textContent=t.skip;$("sdSub").textContent=t.sub;$("sdQ").textContent=t.ques;$("sdSc").textContent=t.scores}

/* photos: built-in picture, or one chosen on this device by tapping the frame */
const PH=window.PHOTOS||{};
function wire(root){root.querySelectorAll("img[data-k]").forEach(im=>{const k=im.dataset.k,box=im.parentElement;let s=null;try{s=localStorage.getItem("jp-ph-"+k)}catch(e){}im.onerror=()=>box.classList.add("empty");im.onload=()=>box.classList.remove("empty");im.src=(s&&s.startsWith("data:image/")?s:0)||PH[k]||"img/"+k+".jpg";if(box.classList.contains("qpic"))box.onclick=e=>{if(!box.classList.contains("empty"))e.preventDefault()}});
root.querySelectorAll("input[data-k]").forEach(inp=>inp.onchange=()=>{const f=inp.files[0],k=inp.dataset.k;if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const m=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*m);c.height=Math.round(im.height*m);c.getContext("2d").drawImage(im,0,0,c.width,c.height);const d=c.toDataURL("image/jpeg",.85);document.querySelector('img[data-k="'+k+'"]').src=d;try{localStorage.setItem("jp-ph-"+k,d)}catch(e){}};im.src=r.result};r.readAsDataURL(f)})}
wire(document);

/* intro */
$("staff").innerHTML=STAFF.map((n,i)=>'<div class="st an" style="--i:'+(i+1)+'"><i>'+(i+1)+'</i><span>'+esc(n)+'</span></div>').join("");
function slide(n,quiet){A.slide=Math.max(0,Math.min(LAST,n));document.querySelectorAll(".slide").forEach((s,i)=>s.classList.toggle("on",i===A.slide));[...$("dots").children].forEach((d,i)=>d.classList.toggle("on",i===A.slide));$("introBack").disabled=A.slide===0;$("introNext").textContent=A.slide===LAST?"ರಸಪ್ರಶ್ನೆ ಪ್ರಾರಂಭ · Start quiz":"ಮುಂದೆ · Next";
if(!quiet){SFX.whoosh();const k=document.querySelectorAll(".slide.on .an").length;for(let i=0;i<Math.min(k,24);i++)setTimeout(()=>SFX.chime(i),200+i*90)}save()}
$("introNext").onclick=()=>{ac();if(A.slide<LAST)slide(A.slide+1);else{SFX.click();openSessions()}};
$("introBack").onclick=()=>slide(A.slide-1);
$("introSkip").onclick=()=>{ac();SFX.click();openSessions()};
for(const id of["introSound","gSound"])$(id).onclick=()=>{setSound(!A.sound);SFX.click();save()};
for(const id of["introFs","gFs"])$(id).onclick=fullscreen;

/* login: a simple screen lock; the names and passwords are in this file */
function renderLogin(){const el=$("cUser");el.innerHTML="";USERS.forEach(([u],i)=>{const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=u;b.setAttribute("aria-pressed",String(i===pickU));b.onclick=()=>{pickU=i;$("lMsg").textContent="";renderLogin();$("lPass").focus()};el.appendChild(b)})}
$("loginForm").onsubmit=e=>{e.preventDefault();ac();if($("lPass").value===USERS[pickU][1]){A.user=USERS[pickU][0];$("lPass").value="";$("lMsg").textContent="";SFX.right();show("intro");slide(0)}else{$("lMsg").textContent="ತಪ್ಪು ಪಾಸ್‌ವರ್ಡ್ · Wrong password";SFX.wrong()}};
$("seOut").onclick=()=>{A.user=null;SFX.click();renderLogin();show("login")};

/* sessions: each one keeps its host, teams, marks and every answer on this device */
const total=s=>ORDER.reduce((n,k)=>n+s.st[k].length,0);
function answered(s){let n=0;for(const k of ORDER)for(const c of s.st[k])if(c.res)n++;return n}
function drop(id){A.list=A.list.filter(s=>s.id!==id);if(A.sid===id){A.sid=null;S=fresh()}}
function openSessions(){armed="";stopTimer();renderSessions();show("sessions")}
function renderSessions(){const t=L();labels();$("seUser").textContent=A.user||"";$("seList").innerHTML=A.list.length?A.list.map(s=>'<div class="ses"><div><b class="gold">'+esc(s.name||"-")+"</b><small>"+esc(t.hostL)+": "+esc(s.host||"-")+" · "+esc(t.by)+": "+esc(s.by||"-")+" · "+esc(s.at)+"</small><small>"+esc(t.ans(answered(s),total(s)))+" · "+esc(t.scores)+": "+s.scores.join(", ")+'</small></div><div class="tools"><button type="button" class="btn" data-o="'+esc(s.id)+'">'+esc(t.open)+'</button><button type="button" class="btn" data-d="'+esc(s.id)+'">'+esc(armed==="d:"+s.id?t.del2:t.delS)+"</button></div></div>").join(""):'<div class="note">'+esc(t.none)+"</div>";
for(const b of $("seList").querySelectorAll("[data-o]"))b.onclick=()=>{SFX.click();openSession(b.dataset.o)};
for(const b of $("seList").querySelectorAll("[data-d]"))b.onclick=()=>{const k="d:"+b.dataset.d;if(armed!==k){armed=k;renderSessions();return}drop(b.dataset.d);armed="";SFX.click();renderSessions();save()}}
function openSession(id){const s=A.list.find(z=>z.id===id);if(!s)return;S=s;A.sid=id;openSetup()}
$("seNew").onclick=()=>{ac();const s=fresh();s.lang=S.lang;let n=A.list.length+1;while(A.list.some(z=>z.name===T.en.sess(n)))n++;s.name=T.en.sess(n);A.list.push(s);SFX.life();openSession(s.id)};
$("seIntro").onclick=()=>{show("intro");slide(0)};

/* setup: the details of one session */
function chips(el,items,cur,set){el.innerHTML="";for(const [v,label] of items){const b=document.createElement("button");b.type="button";b.className="chip";b.textContent=label;b.setAttribute("aria-pressed",String(v===cur));b.onclick=()=>{SFX.click();set(v);renderSetup();save()};el.appendChild(b)}}
function renderSetup(){const t=L();labels();$("suName").value=S.name;$("suHost").value=S.host;$("suInfo").textContent=t.by+": "+(S.by||"-")+" · "+S.at+" · "+t.ans(answered(S),total(S));const box=$("tnames");box.innerHTML="";S.teams.forEach((v,i)=>{const inp=document.createElement("input");inp.type="text";inp.maxLength=30;inp.autocomplete="off";inp.placeholder=t.team(i+1);inp.setAttribute("aria-label",t.team(i+1));inp.value=v;inp.oninput=()=>{S.teams[i]=inp.value;save()};box.appendChild(inp)});
chips($("cLang"),[["en","English"],["kn","ಕನ್ನಡ"]],S.lang,v=>S.lang=v);chips($("cT"),[[0,t.off],[30,"30 s"],[45,"45 s"],[60,"60 s"]],S.timer,v=>{S.timer=v;if(S.cur)S.cur.left=v});chips($("cLap"),[[true,t.rev],[false,t.same]],S.rev,v=>S.rev=v);$("suMarks").innerHTML=S.started?rows(false):""}
$("suName").oninput=e=>{S.name=e.target.value;save()};
$("suHost").oninput=e=>{S.host=e.target.value;save()};
function openSetup(){armed="";renderSetup();show("setup")}
$("suBack").onclick=$("rSess").onclick=()=>{SFX.click();openSessions()};
/* reset keeps the session, its host and team names, and clears every mark and answer */
$("suReset").onclick=()=>{if(armed!=="reset"){armed="reset";labels();return}const n=Object.assign(fresh(),{id:S.id,name:S.name,host:S.host,by:S.by,at:S.at,lang:S.lang,timer:S.timer,rev:S.rev,teams:S.teams});A.list[A.list.indexOf(S)]=n;S=n;SFX.click();openSetup()};
$("suDel").onclick=()=>{if(armed!=="del"){armed="del";labels();return}drop(S.id);SFX.click();openSessions()};
$("setupForm").onsubmit=e=>{e.preventDefault();ac();S.started=true;if(!S.cur)S.cur=newCur();SFX.whoosh();show("game");renderGame(true)};
$("gSetup").onclick=()=>{SFX.click();openSetup()};

/* game */
function qtext(q){const kn=S.lang==="kn"&&q.kq;return{q:kn?q.kq:q.q,o:kn&&q.ko?q.ko:q.o,lang:q.s==="kan"||kn?"kn-IN":q.s==="hin"?"hi-IN":"en-IN"}}
const cell=()=>S.st[ORDER[S.si]][S.qi];
const LEN=()=>S.st[ORDER[S.si]].length;
const atEnd=()=>S.si===ORDER.length-1&&S.qi===LEN()-1;
function renderGame(fr){const t=L(),sub=ORDER[S.si],c=cell(),q=byId[c.id],x=qtext(q),tm=teamOf(S.qi),done=!!c.res,cu=S.cur,ans="ABCD"[q.a]+". "+x.o[q.a],NTQ=TQ(sub);labels();
$("gBadge").innerHTML='<svg viewBox="0 0 64 64">'+ICON[sub]+'</svg><span>'+esc(SUBJ[sub][S.lang])+(q.c?" · "+esc(t.cl(q.c)):"")+"</span>";
$("gInfo").textContent=(tm<0?t.aud+" "+(S.qi-NTQ+1):t.q(S.qi+1,NTQ))+" · "+t.turn;$("gHost").textContent=(S.name?S.name+" · ":"")+(S.host?t.hostL+": "+S.host:"");$("gTeam").textContent=tn(tm);
const qb=$("gQ");if(q.img){if(qb.dataset.img!==q.img){qb.innerHTML='<label class="ph qpic"><img data-k="'+q.img+'" alt=""><input type="file" accept="image/*" hidden data-k="'+q.img+'"></label><div></div>';qb.dataset.img=q.img;wire(qb)}qb.lastChild.textContent=x.q}else if(q.snd){if(qb.dataset.img!=="snd:"+q.snd){qb.innerHTML='<button type="button" class="btn go" id="gPlay" style="margin-bottom:12px">▶ 15 s</button><div></div>';qb.dataset.img="snd:"+q.snd;$("gPlay").onclick=()=>{if(CLIP.paused)playClip(q.snd);else stopClip()}}qb.lastChild.textContent=x.q}else{qb.dataset.img="";qb.textContent=x.q}if(fr){qb.style.animation="none";void qb.offsetWidth;qb.style.animation=""}
const shown=done&&c.res!=="s";
$("gOpts").innerHTML=x.o.map((o,i)=>{let k="opt";if(!done){if(cu.hidden.includes(i))k+=" gone";if(cu.sel===i)k+=" sel"+(cu.phase==="locked"?" lock":"")}else if(shown){if(i===q.a)k+=" ok";else if(i===c.sel)k+=" no"}
return '<button type="button" class="'+k+'" style="--i:'+(fr?i:-3)+'" data-i="'+i+'"'+(done||cu.phase!=="ask"?" disabled":"")+"><i>"+"ABCD"[i]+"</i><span>"+esc(o)+"</span></button>"}).join("");
for(const b of $("gOpts").children)b.onclick=()=>pick(+b.dataset.i);
const m=$("gMsg");m.className="msg"+(c.res==="r"?" good":c.res==="w"||c.res==="t"?" bad":c.res==="s"?" skip":"");
m.textContent=c.res==="r"?(tm<0?t.rightA:t.right):c.res==="w"?t.wrong(ans):c.res==="t"?t.time(ans):c.res==="s"?t.skipped:cu.phase==="locked"?t.locked:cu.sel===null?t.pick:t.sure;
const lk=!done&&cu.phase==="locked",mb=$("gMain");mb.disabled=lk||(!done&&cu.sel===null);mb.textContent=!done?t.lock:atEnd()?t.finish:S.qi===LEN()-1?t.nextSub(SUBJ[ORDER[S.si+1]][S.lang]):t.next;
$("gFF").disabled=done||lk||tm<0||S.ff[tm];$("gFF").style.textDecoration=S.ff[tm]?"line-through":"";$("gSwap").disabled=lk||!S.sp[sub].length;$("gAgain").hidden=!done;$("gSkip").hidden=done;$("gSkip").disabled=lk;
$("gTabs").innerHTML=ORDER.map((s,i)=>'<button type="button" class="tab'+(i===S.si?" on":"")+'" data-i="'+i+'">'+(i+1)+". "+esc(SUBJ[s][S.lang])+"</button>").join("");
for(const b of $("gTabs").children)b.onclick=()=>go(+b.dataset.i,0);
$("gNums").innerHTML=S.st[sub].map((z,i)=>'<button type="button" class="num'+(z.res?" "+(z.res==="t"?"w":z.res):"")+(i===S.qi?" on":"")+(i>=NTQ?" au":"")+'" data-i="'+i+'" title="'+esc(tn(teamOf(i)))+'">'+(i<NTQ?i+1:esc(t.aud)+" "+(i-NTQ+1))+"</button>").join("");
for(const b of $("gNums").children)b.onclick=()=>go(S.si,+b.dataset.i);
$("gScores").innerHTML=S.scores.map((v,i)=>'<div class="sc'+(i===tm?" on":"")+'"><span>'+esc(tn(i))+"</span><b>"+v+"</b></div>").join("");
$("gTimer").style.visibility=S.timer&&!done?"visible":"hidden";paintTimer();if(!done&&cu.phase==="ask"&&fr)startTimer();save()}
function paintTimer(){const cu=S.cur;if(!cu||!S.timer)return;$("gSec").textContent=cu.left;$("gArc").style.strokeDashoffset=213.6*(1-cu.left/S.timer);$("gArc").style.stroke=cu.left<=10?"#ff5a6e":"#dfe4ec"}
function startTimer(){stopTimer();if(!S.timer)return;tick=setInterval(()=>{const cu=S.cur;if(A.screen!=="game"||!cu||cell().res||cu.phase!=="ask"||$("modal").classList.contains("on"))return;cu.left--;paintTimer();if(cu.left<=10&&cu.left>0)SFX.urgent();else if(cu.left>0)SFX.tick();if(cu.left<=0){cu.timeup=true;cu.sel=null;reveal()}},1000)}
function stopTimer(){if(tick){clearInterval(tick);tick=null}}
function pick(i){const cu=S.cur;if(cell().res||cu.phase!=="ask"||cu.hidden.includes(i))return;cu.sel=i;SFX.select();renderGame()}
function lockIn(){const cu=S.cur;if(cell().res||cu.phase!=="ask"||cu.sel===null)return;cu.phase="locked";stopTimer();SFX.lock();renderGame();pending=setTimeout(reveal,2000)}
/* a wrong answer never stops the quiz: it is announced and Next moves on */
function reveal(){const cu=S.cur,c=cell(),q=byId[c.id];stopTimer();clearTimeout(pending);if(c.res)return;c.sel=cu.sel;
if(cu.sel===q.a){c.res="r";if(teamOf(S.qi)>=0)S.scores[teamOf(S.qi)]+=PTS;SFX.right();say("sayR")}else{c.res=cu.timeup?"t":"w";SFX.wrong();say("sayW")}renderGame()}
function undo(){const c=cell();if(c.res==="r"&&teamOf(S.qi)>=0)S.scores[teamOf(S.qi)]-=PTS;c.res=null;c.sel=null;clearTimeout(pending)}
function go(si,qi){stopClip();stopTimer();clearTimeout(pending);S.si=si;S.qi=qi;S.cur=newCur();SFX.whoosh();renderGame(true)}
function next(){if(S.qi<LEN()-1)go(S.si,S.qi+1);else if(S.si<ORDER.length-1)go(S.si+1,0);else finish()}
function mainBtn(){SFX.click();if(cell().res)next();else lockIn()}
$("gMain").onclick=mainBtn;
$("gSkip").onclick=()=>{const c=cell();if(S.cur.phase==="locked")return;if(!c.res){c.res="s";say("sayS")}next()};
$("gAgain").onclick=()=>{undo();S.cur=newCur();SFX.click();renderGame(true)};
$("gSwap").onclick=()=>{const sp=S.sp[ORDER[S.si]];if(!sp.length||S.cur.phase==="locked")return;undo();cell().id=sp.shift();S.cur=newCur();SFX.life();renderGame(true)};
$("gFF").onclick=()=>{const cu=S.cur,tm=teamOf(S.qi),q=byId[cell().id];if(tm<0||cell().res||cu.phase!=="ask"||S.ff[tm])return;S.ff[tm]=true;const w=[0,1,2,3].filter(i=>i!==q.a).sort(()=>Math.random()-.5).slice(0,2);cu.hidden=w;if(w.includes(cu.sel))cu.sel=null;SFX.life();renderGame()};
$("gLang").onclick=()=>{S.lang=S.lang==="en"?"kn":"en";SFX.click();renderGame()};
$("gRead").onclick=()=>{const x=qtext(byId[cell().id]),h=cell().res?[]:S.cur.hidden;speak(x.q+". "+x.o.map((o,i)=>h.includes(i)?"":"ABCD"[i]+". "+o).join(". "),x.lang)};

/* scores */
function rows(adj){const r=S.scores.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);return r.map(([v,i],k)=>'<div class="rk'+(v>0&&k<2?" p"+(k+1):"")+'" style="--i:'+k+'"><i>'+(k+1)+"</i><span>"+esc(tn(i))+"</span><b>"+v+"</b>"+(adj?'<span class="adj"><button type="button" data-i="'+i+'" data-d="-'+PTS+'" aria-label="minus">−</button><button type="button" data-i="'+i+'" data-d="'+PTS+'" aria-label="plus">+</button></span>':"<span></span>")+"</div>").join("")}
function board(){$("mTitle").textContent=L().board;$("mBody").innerHTML=rows(true);for(const b of $("mBody").querySelectorAll("button"))b.onclick=()=>{S.scores[+b.dataset.i]+=+b.dataset.d;SFX.click();board();save()};$("modal").classList.add("on")}
$("gBoard").onclick=()=>{SFX.click();board()};
$("mClose").onclick=()=>{$("modal").classList.remove("on");SFX.click();if(A.screen==="game")renderGame()};
function finish(){stopTimer();$("rTitle").textContent=L().finish;$("rList").innerHTML=rows(false);labels();show("result");SFX.win()}
$("rBack").onclick=()=>{SFX.click();show("game");renderGame(true)};
addEventListener("keydown",e=>{if(e.target.tagName==="INPUT")return;const k=e.key.toLowerCase();if($("modal").classList.contains("on")){if(k==="escape"||k==="enter")$("mClose").click();return}if(A.screen==="intro"){if(k==="arrowright"||k==="enter"||k===" "){e.preventDefault();$("introNext").click()}else if(k==="arrowleft")$("introBack").click()}else if(A.screen==="game"){const i="abcd".indexOf(k);if(i>=0&&k.length===1)pick(i);else if(k==="enter"&&!$("gMain").disabled){e.preventDefault();mainBtn()}}});

/* everything is saved on this device, so a reload or a closed tab loses nothing */
function save(){const d=JSON.stringify(A);try{localStorage.setItem("jp3-app",d)}catch(e){}try{window.claude?.hot?.snapshot(()=>JSON.parse(d))}catch(e){}}
function valid(d){return d&&d.id&&d.st&&d.sp&&Array.isArray(d.teams)&&d.teams.length===NT&&ORDER.every(s=>Array.isArray(d.st[s])&&d.st[s].length===NQ(s)&&d.st[s].every(c=>byId[c.id])&&Array.isArray(d.sp[s]))}
function boot(d){if(!d||!Array.isArray(d.list)){try{d=JSON.parse(localStorage.getItem("jp3-app"))}catch(e){d=null}}if(d&&Array.isArray(d.list)){for(const z of d.list)if(z&&z.st&&z.sp&&Array.isArray(z.st.gk)&&Array.isArray(z.sp.gk)){pics(z.st,z.sp);if(Array.isArray(z.st.kan)&&Array.isArray(z.sp.kan))songs(z.st,z.sp);if(z.si>=ORDER.length){z.si=ORDER.length-1;z.qi=0;z.cur=null}}d.list=d.list.filter(valid);A=Object.assign(A,d);const s=A.list.find(z=>z.id===A.sid);if(s){S=s;if(!S.cur&&S.started)S.cur=newCur();if(S.cur&&S.cur.phase==="locked")S.cur.phase="ask"}else A.sid=null}
renderLogin();labels();slide(A.slide,true);const has=!!A.sid;
if(!A.user)show("login");else if(A.screen==="setup"&&has)openSetup();else if(A.screen==="game"&&has&&S.cur){show("game");renderGame(true)}else if(A.screen==="result"&&has){$("rTitle").textContent=L().finish;$("rList").innerHTML=rows(false);show("result")}else if(A.screen==="intro")show("intro");else openSessions()}
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??null);
