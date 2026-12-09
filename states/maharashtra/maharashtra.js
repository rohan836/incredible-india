/* Maharashtra-only enhancement of the shared presentation engine. */
(() => {
  "use strict";
  if (!state || state.name !== "Maharashtra") return;
  const originalRender=render, originalDock=renderDock;
  const langIndex=()=>lang==="hi"?1:lang==="regional"?2:0;
  const L=(value)=>Array.isArray(value)?value[langIndex()]:value;
  const T=(key)=>L(MH_TEXT[key]);
  const photos=Object.fromEntries(MH_MEDIA.map(p=>[p.id,p]));
  const figure=(id,portrait=false)=>{
    const p=photos[id];
    return '<figure class="mh-photo '+(portrait?'mh-portrait':'')+'" data-photo="'+id+'"><img alt="'+esc(p.alt)+'" decoding="async"><div class="mh-fallback" aria-hidden="true">'+esc(p.alt)+' — photograph unavailable offline</div><figcaption><span>'+esc(p.author)+' · '+esc(p.license)+'</span><a href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">Source</a></figcaption></figure>';
  };
  const bindPhotos=()=>document.querySelectorAll(".mh-photo").forEach(f=>{
    const p=photos[f.dataset.photo], img=f.querySelector("img");
    let fallback=false;
    img.onerror=()=>{
      if(!fallback){fallback=true;img.src=p.remote;return}
      f.classList.add("missing");
    };
    img.onload=()=>f.classList.remove("missing");
    img.src=p.local;
  });
  const card=(id,title,desc,portrait=false)=>'<article class="mh-card">'+figure(id,portrait)+'<h3>'+esc(title)+'</h3><p>'+esc(desc)+'</p></article>';
  const chip=(s)=>'<span class="mh-chip">'+esc(s)+'</span>';
  const button=(id,label)=>'<button type="button" class="mh-action" id="'+id+'">'+esc(label)+'</button>';
  let musicContext=null, musicGain=null, musicTimer=null, musicEnabled=false;
  const stopMusic=()=>{
    clearInterval(musicTimer);musicTimer=null;musicEnabled=false;
    if(musicContext){const old=musicContext;musicContext=null;musicGain=null;old.close().catch(()=>{})}
    const b=document.getElementById("mh-music");if(b){b.textContent="Music OFF";b.classList.remove("on");b.setAttribute("aria-pressed","false")}
  };
  function scheduleMusic(){
    if(!musicContext||!musicGain)return;
    const c=musicContext, t=c.currentTime+.07;
    // Original light instrumental pattern; synthesized, not a recording of a traditional song.
    const pulse=.34;
    const tone=(freq,when,dur,level,type="sine",endFreq=freq)=>{
      const o=c.createOscillator(), g=c.createGain();o.type=type;
      o.frequency.setValueAtTime(freq,when);o.frequency.exponentialRampToValueAtTime(endFreq,when+dur*.75);
      g.gain.setValueAtTime(.0001,when);g.gain.exponentialRampToValueAtTime(level,when+.012);g.gain.exponentialRampToValueAtTime(.0001,when+dur);
      o.connect(g);g.connect(musicGain);o.start(when);o.stop(when+dur+.02);
    };
    [0,3,4,6].forEach(i=>tone(124,t+i*pulse,.16,.30,"sine",65));
    [1,2,5,7].forEach(i=>tone(430,t+i*pulse,.09,.13,"triangle",235));
    [261.63,293.66,329.63,392,329.63,293.66,261.63,293.66].forEach((n,i)=>tone(n,t+i*pulse,.28,.055,"triangle"));
  }
  async function toggleMusic(){
    if(musicEnabled){stopMusic();return}
    if(music){music.pause();musicOn=false;}
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx){alert("Background music is unavailable in this browser.");return}
    try{
      musicContext=new AudioCtx();musicGain=musicContext.createGain();musicGain.gain.value=audio ? .045 : .14;musicGain.connect(musicContext.destination);
      await musicContext.resume();musicEnabled=true;scheduleMusic();musicTimer=setInterval(scheduleMusic,2720);
      renderDock();
    }catch(e){stopMusic();alert("Background music could not start.")}
  }
  function setMusicLevel(){
    if(musicContext&&musicGain)musicGain.gain.setTargetAtTime(audio ? .045 : .14,musicContext.currentTime,.12);
  }
  window.addEventListener("pagehide",stopMusic);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stopMusic()});
  renderDock=function(){
    originalDock();
    const select=document.getElementById("language");
    select.options[1].textContent="हिन्दी";
    select.options[2].textContent="मराठी";
    const b=document.createElement("button");b.id="mh-music";b.type="button";b.textContent="Music "+(musicEnabled?"ON":"OFF");
    b.setAttribute("aria-label","Original instrumental background music");b.setAttribute("aria-pressed",String(musicEnabled));b.classList.toggle("on",musicEnabled);b.onclick=toggleMusic;
    document.getElementById("audio").insertAdjacentElement("afterend",b);setMusicLevel();
  };
  narrate=function(){
    const script=L(MH_TEXT.narration[slide]);
    return slide===3?script+" "+L(MH_TEXT.placeFacts[place]):script;
  };
  speakText=function(text){
    if(!("speechSynthesis" in window))return;
    const locale=["en-IN","hi-IN","mr-IN"][langIndex()];
    const all=window.speechSynthesis.getVoices(), prefix=locale.slice(0,2);
    const candidates=all.filter(v=>v.lang.toLowerCase()===locale.toLowerCase()).concat(all.filter(v=>v.lang.toLowerCase().startsWith(prefix)&&v.lang.toLowerCase()!==locale.toLowerCase()));
    const u=new SpeechSynthesisUtterance(text);u.lang=locale;u.rate=.88;
    if(candidates.length){
      const matcher=voiceMode==="female"?/female|veena|heera|priya|neerja|raveena|aditi|aarohi/i:voiceMode==="male"?/\bmale\b|ravi|prabhat|arjun|madhur/i:null;
      u.voice=(matcher?candidates.find(v=>matcher.test(v.name)):null)||candidates[0];
    }
    // Let the browser resolve the locale if voices have not yet loaded; do not claim a guaranteed voice.
    u.onerror=()=>{const status=document.getElementById("mh-voice-status");if(status)status.textContent="Voice unavailable — use presenter notes or choose another language."};
    window.speechSynthesis.speak(u);
  };
  const originalSettings=settings;
  settings=function(){
    originalSettings();
    const hint=Array.from(dialogCard.querySelectorAll(".hint")).find(p=>p.textContent.includes("Voice selection"));
    if(hint)hint.textContent="Maharashtra has English, Hindi and Marathi narration scripts; playback requires a compatible device voice. Use Music in the dock for the original synthesized instrumental. Imported tracks remain optional.";
    const partial=Array.from(dialogCard.querySelectorAll(".hint")).find(p=>p.textContent.includes("Hindi changes"));
    if(partial)partial.textContent="This showcase has English, Hindi and Marathi slide text. Translations are draft and should be reviewed by a Marathi/Hindi-speaking teacher.";
    for(const id of ["transField","transText","saveTrans","photoFile"]){const el=document.getElementById(id);if(el)el.hidden=true;}
    const reset=document.getElementById("reset"), oldReset=reset.onclick;reset.onclick=()=>{stopMusic();oldReset()};
    const localToggle=document.getElementById("musicToggle"), oldToggle=localToggle.onclick;localToggle.onclick=()=>{stopMusic();return oldToggle()};
  };
  function credits(){
    showDialog("Photo credits & audio",'<p>All photographs are selected from Wikimedia Commons. Photos are framed for display; the original files retain their own licences.</p>'+MH_MEDIA.map(p=>'<p><a href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">'+esc(p.alt)+'</a> — '+esc(p.author)+' · <a href="'+esc(p.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(p.license)+'</a></p>').join("")+'<p>Background: original synthesized percussion and flute-like melody, not a traditional recording. Narration: browser text-to-speech.</p>');
  }
  render=function(){
    if(!state||state.name!=="Maharashtra")return originalRender();
    let content="";
    if(slide===0){
      content='<div class="mh-hero"><div class="mh-hero-copy"><div class="mh-greet">नमस्कार</div><div class="mh-roman">Namaskar</div><p class="mh-lead">'+esc(T("subtitle"))+'</p><p class="mh-lead">'+esc(T("identity"))+'</p><div class="mh-tags">'+chip(T("capital"))+chip(T("language"))+'</div></div>'+figure("raigad")+'</div>';
    }else if(slide===1){
      content='<div class="mh-gallery">'+card("nauvari",L(["Women’s attire","महिलाओं की वेशभूषा","महिलांची वेशभूषा"]),T("women"),true)+card("pheta",L(["Men’s attire","पुरुषों की वेशभूषा","पुरुषांची वेशभूषा"]),T("men"),true)+card("ganesh",L(["Festivals","त्योहार","सण"]),T("festivals"))+'</div>'+button("mh-attire",T("attire"));
    }else if(slide===2){
      content='<div class="mh-gallery">'+card("lavani",T("dance"),T("rhythm"))+card("warli",L(["Warli painting","वारली चित्रकला","वारली चित्रकला"]),L(["Everyday life in simple shapes","सरल आकृतियों में जीवन","साध्या आकारांतून जीवन"]))+card("paithani",L(["Paithani weaving","पैठणी बुनाई","पैठणी विणकाम"]),L(["Silk and decorative borders","रेशम और सुंदर किनारे","रेशीम आणि सुंदर काठ"]),true)+'</div>'+button("mh-art",L(["Discover the art","कला को जानें","कलेची माहिती"]));
    }else if(slide===3){
      const names=MH_TEXT.placeNames, ids=["raigad","ajanta","ellora","gateway"];
      content='<div class="mh-place"><div class="mh-place-controls">'+names.map((n,i)=>'<button type="button" class="'+(i===place?'active':'')+'" data-mh-place="'+i+'" aria-pressed="'+(i===place)+'">'+(i+1)+'. '+esc(L(n))+'</button>').join("")+'</div><div class="mh-place-detail">'+figure(ids[place])+'<h3>'+esc(L(names[place]))+'</h3><p>'+esc(L(MH_TEXT.placeFacts[place]))+'</p></div></div>';
    }else if(slide===4){
      content='<div class="mh-gallery">'+["vada","puran","modak"].map((id,i)=>card(id,L(MH_TEXT.foodNames[i]),L(MH_TEXT.foodFacts[i]))).join("")+'</div><div class="mh-pride"><span>'+esc(T("products"))+'</span><span>· '+esc(T("pride"))+'</span>'+button("mh-products",L(["Local crafts","स्थानीय शिल्प","स्थानिक कला"]))+'</div>';
    }else{
      content='<div class="mh-quiz"><div class="mh-quiz-copy"><h3>'+esc(T("question"))+'</h3>'+MH_TEXT.options.map((x,i)=>'<button class="mh-option '+(answer===i?(i===state.quiz.correct?'good':'bad'):'')+'" data-mh-answer="'+i+'">'+("ABC"[i])+'. '+esc(L(x))+'</button>').join("")+'<div class="mh-feedback" aria-live="polite">'+(answer===null?"":esc(T(answer===state.quiz.correct?"correct":"incorrect")))+'</div><div class="mh-credits"><div>'+esc(T("presented"))+'<strong>'+esc(prefs.names[state.id]||"—")+'</strong></div>'+button("mh-names",L(["Edit names","नाम बदलें","नावे बदला"]))+'</div><p class="mh-closing">'+esc(T("closing"))+'</p></div>'+figure("paithani",true)+'</div>';
    }
    view.innerHTML='<section class="screen mh-screen" lang="'+["en","hi","mr"][langIndex()]+'"><div class="mh-top"><span>INCREDIBLE INDIA · '+esc(L(["WEST INDIA","पश्चिम भारत","पश्चिम भारत"]))+'</span><span>'+String(slide+1).padStart(2,"0")+' / 06</span></div><header class="mh-head"><h1>'+esc(T("name"))+'</h1><h2>'+esc(L(MH_TEXT.titles[slide]))+'</h2></header><div class="mh-body">'+content+'</div><footer class="mh-footer"><span id="mh-voice-status">'+esc(L(["Paithani-inspired theme","पैठणी से प्रेरित शैली","पैठणी प्रेरित शैली"]))+'</span><button id="mh-credits">Photo & audio credits</button></footer></section>';
    dock.hidden=false;dock.classList.remove("hide");renderDock();bindPhotos();
    const bind=(id,fn)=>{const el=document.getElementById(id);if(el)el.onclick=fn};
    bind("mh-attire",()=>showDialog(T("attire"),'<p>'+esc(T("attireText"))+'</p>'));
    bind("mh-art",()=>showDialog(T("craft"),'<p>'+esc(T("artFact"))+'</p>'));
    bind("mh-products",()=>{showDialog(T("products"),'<div style="display:flex;gap:10px;min-height:240px">'+figure("paithani",true)+figure("chappal",true)+'</div><p>'+esc(T("pride"))+'</p>');bindPhotos()});
    bind("mh-names",editNames);bind("mh-credits",credits);
    document.querySelectorAll("[data-mh-place]").forEach(b=>b.onclick=()=>{place=+b.dataset.mhPlace;render();if(audio)speak()});
    document.querySelectorAll("[data-mh-answer]").forEach(b=>b.onclick=()=>{answer=+b.dataset.mhAnswer;render();if(audio){stopSpeech();speakText(T(answer===state.quiz.correct?"correct":"incorrect"))}});
    showDock();
    try{sessionStorage.setItem("indiaLast",JSON.stringify({state:state.id,slide}))}catch(e){}
  };
  render();
})();
