/* =========================================================================
   RACKWORK — app logic (see index.html for markup, style.css for styling)
   Edit WORKOUTS below to add your own exercises.
   Data (log, pasted media, custom exercises) is saved in the browser via
   localStorage, so it stays on your phone. No server, no account.
   ========================================================================= */

/* ---- 1. YOUR WORKOUTS -------------------------------------------------
   Add / edit freely. Each exercise:
     name   : shown on the card
     sets   : recommended number of sets (use "" for cardio/time-based)
     reps   : recommended reps OR a duration like "20–30 min"
     rest   : suggested rest between sets
     steps  : array of short how-to instructions
     image  : (optional) a photo URL showing the movement
     ig     : (optional) an Instagram post/reel URL to embed
     source : (optional) {name, url} reference link — swap in your sites
--------------------------------------------------------------------------*/
const WORKOUTS = {
  Push: [
    { name:"Overhead Press", sets:3, reps:"6–10 / side", rest:"60s",
      steps:["Start with the bell in the rack position at your shoulder.",
             "Brace your core and press straight up until your arm locks out overhead.",
             "Keep your ribs down — don't lean back to muscle it up.",
             "Lower under control back to the rack."],
      image:"", video:"https://youtube.com/shorts/xW3FwDQ59ms", source:{name:"Add your source site", url:"#"} },
    { name:"Thruster", sets:3, reps:"8–10", rest:"60s",
      steps:["Hold the bell in the rack (or goblet) and drop into a front squat.",
             "As you stand up explosively, use that drive to press the bell overhead.",
             "It's one fluid motion: squat, then let the leg drive launch the press.",
             "Return to the rack and go straight into the next squat."],
      image:"", video:"https://youtube.com/shorts/Id0Qefh4AHc", source:{name:"Add your source site", url:"#"} },
    { name:"Tricep Pushdown", sets:3, reps:"12–15", rest:"45s",
      steps:["Stand at the cable machine with a rope or bar attachment set at the high pulley.",
             "Pin your elbows to your sides and push down until your arms are fully extended.",
             "Squeeze your triceps at the bottom — if using the rope, spread it apart at full extension.",
             "Let the weight rise back under control, keeping elbows locked in place the whole set."],
      image:"", video:"https://youtube.com/shorts/NvZKjiZ8NYc?si=USVi_gaPUrVgnbo6", source:{name:"Add your source site", url:"#"} },
    { name:"Tricep Extension", sets:3, reps:"12–15", rest:"45s",
      steps:["Attach a rope to the high pulley and face away from the machine, rope overhead.",
             "Keep your elbows pointed forward and close to your ears.",
             "Extend your forearms forward until your arms are straight.",
             "Return under control, feeling the stretch in your triceps at the top."],
      image:"", video:"https://youtube.com/shorts/9Ark9S11uXw?si=MOEMriZiYtzrwGIC", source:{name:"Add your source site", url:"#"} },
  ],
  Pull: [
    { name:"Pull Up", sets:5, reps:"5", rest:"90s",
      steps:["Grab the bar with an overhand grip, hands just outside shoulder width.",
             "Hang with arms straight, then pull your shoulder blades down and back to start the rep.",
             "Drive your elbows down and pull until your chin clears the bar.",
             "Lower all the way down under control to a full hang before the next rep."],
      image:"", video:"https://youtube.com/shorts/OEXosPwzFdc?si=7RIaadDLGejgI-Yk", source:{name:"Add your source site", url:"#"} },
    { name:"Single Arm Row", sets:3, reps:"8–10 / side", rest:"60s",
      steps:["Set a kettlebell (or one in each hand) between your feet and hinge over with a flat back, knees soft.",
             "Grab the bell and brace your core — this is your gorilla-row stance.",
             "Row one bell up to your hip, driving the elbow straight back, keeping the other hand planted for support.",
             "Lower under control and row the other side, keeping your torso still — don't twist or yank."],
      image:"", video:"https://youtube.com/shorts/cURnLRn27jA", source:{name:"Add your source site", url:"#"} },
    { name:"Lat Pulldown", sets:3, reps:"10–12", rest:"60s",
      steps:["Sit at the cable machine, thighs locked under the pad, and take a wide overhand grip on the bar.",
             "Lean back slightly and pull the bar down to your upper chest, driving your elbows down and back.",
             "Squeeze your lats at the bottom without shrugging your shoulders up.",
             "Let the bar rise under control back to a full stretch."],
      image:"", video:"https://youtube.com/shorts/bNmvKpJSWKM?si=LE1MnRcUGZ9cBFC2", source:{name:"Add your source site", url:"#"} },
    { name:"Hammer Curl", sets:3, reps:"10–12", rest:"45s",
      steps:["Stand holding a dumbbell in each hand, palms facing your torso (neutral grip).",
             "Curl both (or alternate) up toward your shoulders, keeping elbows pinned to your sides.",
             "Squeeze at the top without letting your wrists rotate.",
             "Lower under control back to a full extension."],
      image:"", video:"https://youtube.com/shorts/8H5oWMNWWeQ?si=3ATqqu_8YC0wzb1g", source:{name:"Add your source site", url:"#"} },
    { name:"21s", sets:3, reps:"21 (7+7+7)", rest:"60s",
      steps:["Hold a dumbbell in each hand at your sides, standing tall.",
             "Do 7 curls through the bottom half only — dead hang to elbow at 90°.",
             "Do 7 curls through the top half only — 90° to full contraction.",
             "Finish with 7 full range-of-motion curls, top to bottom, without resting between the three blocks."],
      image:"", video:"https://youtube.com/shorts/jgmESOA4J5E?si=hyWFZLnB0MDFgyul", source:{name:"Add your source site", url:"#"} },
  ],
  "Lower Body": [
    { name:"Goblet Squat", sets:3, reps:"10–12", rest:"60s",
      steps:["Hold the bell by the horns against your chest, elbows down.",
             "Squat straight down, driving your knees out and keeping your chest tall.",
             "Let your elbows track inside your knees at the bottom.",
             "Push through your whole foot to stand back up."],
      image:"", video:"https://youtube.com/shorts/Fgyry0G9IfY", source:{name:"Add your source site", url:"#"} },
    { name:"Lunge", sets:3, reps:"8–10 / leg", rest:"60s",
      steps:["Hold the bell in the rack (one side) or as a goblet at your chest.",
             "Step back into a lunge until your back knee lightly taps the floor.",
             "Keep your front shin vertical and torso upright.",
             "Drive through the front foot to return, then switch legs."],
      image:"", video:"https://youtube.com/shorts/uEnyqgbDyI0", source:{name:"Add your source site", url:"#"} },
    { name:"Side Lunge", sets:3, reps:"8–10 / side", rest:"60s",
      steps:["Hold the bell as a goblet at your chest, feet wider than shoulders.",
             "Shift your weight to one side and sit your hip back into that knee.",
             "Keep the other leg straight and both feet flat.",
             "Push back to center and repeat to the other side."],
      image:"", video:"https://youtube.com/shorts/HHYjDD5TOxc", source:{name:"Add your source site", url:"#"} },
    { name:"Deadlift", sets:3, reps:"10", rest:"75s",
      steps:["Stand with the bell between your feet, hinge at the hips and grab the handle with a flat back.",
             "Keep the bell close to your shins as you stand, driving through your heels.",
             "Squeeze your glutes at the top — don't lean back or overextend.",
             "Hinge back down under control, keeping the bar path close to your body."],
      image:"", video:"https://youtube.com/shorts/I7q_EPywprs", source:{name:"Add your source site", url:"#"} },
    { name:"Front Rack Squat", sets:3, reps:"10", rest:"75s",
      steps:["Hold the bell(s) in the rack position at your shoulders, elbows tucked in.",
             "Brace hard and squat down, keeping your torso upright under the load.",
             "Sit back and down, knees tracking over your toes.",
             "Drive through your whole foot to stand, keeping the rack position tight the whole rep."],
      image:"", video:"https://youtube.com/shorts/rp-PBpxJpmU", source:{name:"Add your source site", url:"#"} },
  ],
  Power: [
    { name:"Kettlebell Swing", sets:4, reps:"15–20", rest:"60s",
      steps:["Stand with the bell a foot in front of you, hinge and hike it back between your legs.",
             "Snap your hips forward hard — the bell floats up to chest height on momentum, not arm lift.",
             "Let it fall back, catching it with a hip hinge, and repeat in a smooth pendulum.",
             "Keep your back flat and shoulders packed the whole time."],
      image:"", video:"https://youtube.com/shorts/8z-eMpNEdUQ", source:{name:"Add your source site", url:"#"} },
    { name:"Clean", sets:3, reps:"8–10 / side", rest:"60s",
      steps:["Start like a one-arm swing from the hike position.",
             "As the bell rises, pull your elbow in and guide it around the wrist — 'tame the arc,' don't let it bang.",
             "Catch it softly in the rack position: fist at your chest, elbow tight to your ribs.",
             "Lower back down along the same path into the next rep."],
      image:"", video:"https://youtube.com/shorts/xW3FwDQ59ms", source:{name:"Add your source site", url:"#"} },
    { name:"Snatch", sets:3, reps:"6–8 / side", rest:"75s",
      steps:["Begin with a strong one-arm swing to build speed.",
             "As the bell passes chest height, punch your hand straight up toward the ceiling.",
             "Finish locked out overhead in one motion — bell settled on the back of the wrist, arm straight.",
             "Guide it back down into a swing to start the next rep. Advanced move — build up slowly."],
      image:"", video:"https://youtube.com/shorts/htIxMMOK5Kk?si=1lwM82d5Mdy4vL5K", source:{name:"Add your source site", url:"#"} },
    { name:"High Pull", sets:3, reps:"12–15 / side", rest:"60s",
      steps:["Start with a strong one-arm swing to build momentum.",
             "As the bell rises to chest height, drive your elbow up and back, keeping the bell close to your torso.",
             "Lead with the elbow, not the hand — think 'elbow to the sky.'",
             "Let it fall back into the next swing and repeat."],
      image:"", video:"https://youtube.com/shorts/C7xDz_4_-N8", source:{name:"Add your source site", url:"#"} },
  ],
  Core: [
    { name:"Turkish Stand Up", sets:3, reps:"3–5 / side", rest:"75s",
      steps:["Lie on your back, press the bell straight up with one arm and keep it locked out the whole time.",
             "Roll onto your forearm, then your hand, and bridge your hips up.",
             "Sweep your leg back into a kneeling lunge, then stand tall — eyes on the bell.",
             "Reverse every step to get back down. Slow and deliberate beats fast."],
      image:"", video:"https://youtube.com/shorts/XVEMTDlNLyU", source:{name:"Add your source site", url:"#"} },
    { name:"March Hold", sets:3, reps:"30–45 sec", rest:"45s",
      steps:["Hold the bell in the rack or locked out overhead on one side.",
             "Brace your core hard so you don't lean toward the weight.",
             "March in place, driving each knee up to hip height, slow and controlled.",
             "Keep your torso stacked and steady the entire hold."],
      image:"", video:"https://youtu.be/edIzJHViuO0", source:{name:"Add your source site", url:"#"} },
    { name:"Russian Twist", sets:3, reps:"20 (10 / side)", rest:"45s",
      steps:["Sit down, lean your torso back to about 45°, and hold the bell at your chest.",
             "Lift your feet if you want more challenge, or keep heels down to start.",
             "Rotate your torso to tap the bell toward the floor on one side.",
             "Rotate to the other side — control the twist, don't fling it."],
      image:"", video:"https://youtube.com/shorts/rTTBzWIsUIM", source:{name:"Add your source site", url:"#"} },
    { name:"Halo", sets:3, reps:"8 / direction", rest:"45s",
      steps:["Hold the bell upside-down by the horns at chest height.",
             "Guide it around your head in a circle, staying close to your skull.",
             "Keep your ribs down and core braced — don't arch as it passes behind your head.",
             "Complete your reps one direction, then reverse."],
      image:"", video:"https://youtube.com/shorts/7oPYzH80bM4", source:{name:"Add your source site", url:"#"} },
    { name:"Farmer's Carry", sets:3, reps:"30 sec", rest:"45s",
      steps:["Pick up a heavy bell in each hand (or one, held at your side).",
             "Stand tall, shoulders back, core braced — don't let the weight pull you to one side.",
             "Walk with short, controlled steps, keeping your torso stacked over your hips.",
             "Set the bells down with control, not a drop."],
      image:"", video:"https://youtube.com/shorts/1uOs1hP3u4A", source:{name:"Add your source site", url:"#"} },
    { name:"Windmill", sets:3, reps:"6 / side", rest:"60s",
      steps:["Press a bell overhead on one side and lock it out — that arm stays vertical the whole set.",
             "Turn your feet slightly away from the loaded side.",
             "Hinge sideways at the hips, reaching your free hand down toward your foot while your eyes track the bell overhead.",
             "Reverse the hinge to stand back up, keeping the overhead arm locked the entire time."],
      image:"", video:"https://youtube.com/shorts/ujf4VuiOwsQ", source:{name:"Add your source site", url:"#"} },
    { name:"Plank Hold", sets:3, reps:"30 sec", rest:"45s",
      steps:["Forearms on the floor, elbows under shoulders, body in one straight line.",
             "Squeeze your glutes and brace your core — don't let your hips sag or pike up.",
             "Keep your neck neutral, eyes toward the floor.",
             "Breathe steadily and hold the position."],
      image:"", video:"https://youtube.com/shorts/dHaKSFqwwME", source:{name:"Add your source site", url:"#"} },
  ],
};

/* ---- 2. STORAGE HELPERS ---------------------------------------------- */
const LS = {
  get(k, fb){ try{ return JSON.parse(localStorage.getItem(k)) ?? fb; }catch{ return fb; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch{} }
};
const K_LOG = "rw_log_v1";      // array of log entries
const K_MEDIA = "rw_media_v1";  // { exId: {image, ig} } user-attached media
let LOG = LS.get(K_LOG, []);
let MEDIA = LS.get(K_MEDIA, {});

const exId = (cat, name) => cat + "::" + name;

/* merge template media with any user-pasted media */
function mediaFor(cat, ex){
  const saved = MEDIA[exId(cat, ex.name)] || {};
  return { image: saved.image || ex.image || "", video: saved.video || ex.video || "" };
}

/* Any supported video URL -> { type, src } for an <iframe>.
   YouTube (incl. Shorts) plays inline; Instagram shows a tap-to-watch card. */
function videoEmbed(url){
  if(!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:shorts\/|embed\/|live\/|v\/|watch\?v=)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if(yt) return { type:"youtube", src:`https://www.youtube.com/embed/${yt[1]}?rel=0&playsinline=1` };
  const ig = url.match(/instagram\.com\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  if(ig) return { type:"instagram", src:`https://www.instagram.com/p/${ig[1]}/embed` };
  return null;
}

/* ---- 3. BROWSE VIEW -------------------------------------------------- */
let currentCat = Object.keys(WORKOUTS)[0];

function renderChips(){
  const el = document.getElementById("chips");
  el.innerHTML = "";
  Object.keys(WORKOUTS).forEach(cat=>{
    const b = document.createElement("button");
    b.className = "chip" + (cat===currentCat ? " active":"");
    b.innerHTML = `${cat}<span class="n">${WORKOUTS[cat].length}</span>`;
    b.onclick = ()=>{ currentCat = cat; renderChips(); renderCards(); };
    el.appendChild(b);
  });
}

function renderCards(){
  document.getElementById("rackTitle").textContent = currentCat;
  const list = WORKOUTS[currentCat];
  document.getElementById("rackCnt").textContent = String(list.length).padStart(2,"0") + " moves";
  const wrap = document.getElementById("cards");
  wrap.innerHTML = "";
  list.forEach((ex, i)=>{
    const m = mediaFor(currentCat, ex);
    const emb = videoEmbed(m.video);
    const flag = emb ? (emb.type==="youtube" ? "Video" : "Reel") : (m.image ? "Photo" : "");
    const specReps = ex.sets ? `${ex.reps}` : ex.reps;
    const setsCell = ex.sets ? `<div class="cell"><div class="k">Sets</div><div class="v">${ex.sets}</div></div>` : "";
    const repsLabel = ex.sets ? "Reps" : "Dose";
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="eyebrow">${currentCat} · ${String(i+1).padStart(2,"0")}</div>
      <h3>${ex.name}</h3>
      <div class="spec">
        ${setsCell}
        <div class="cell"><div class="k">${repsLabel}</div><div class="v">${specReps}</div></div>
        <div class="cell"><div class="k">Rest</div><div class="v">${ex.rest}</div></div>
      </div>
      ${flag ? `<div class="media-flag"><span class="d"></span>${flag}</div>`:""}
      <svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
    `;
    card.onclick = ()=> openSheet(currentCat, ex);
    wrap.appendChild(card);
  });
}

/* ---- 4. DETAIL SHEET ------------------------------------------------- */
let sheetEx = null, sheetCat = null;

function openSheet(cat, ex){
  sheetEx = ex; sheetCat = cat;
  document.getElementById("dEye").textContent = cat;
  document.getElementById("dName").textContent = ex.name;
  document.getElementById("dSets").textContent = ex.sets || "—";
  document.getElementById("dReps").textContent = ex.reps;
  document.getElementById("dRest").textContent = ex.rest;

  const steps = document.getElementById("dSteps");
  steps.innerHTML = ex.steps.map(s=>`<li>${s}</li>`).join("");

  renderMedia();

  const refBlock = document.getElementById("dRefBlock");
  const ref = document.getElementById("dRef");
  if(ex.source && ex.source.url && ex.source.url !== "#"){
    refBlock.style.display=""; ref.href = ex.source.url; ref.textContent = "↗ " + ex.source.name;
  } else if(ex.source){
    refBlock.style.display=""; ref.removeAttribute("href");
    ref.textContent = "↗ " + ex.source.name + " (edit in file)"; ref.style.opacity=".55";
  } else { refBlock.style.display="none"; }

  document.getElementById("dLog").onclick = ()=>{
    switchView("log");
    closeSheet();
    const sel = document.getElementById("logEx");
    sel.value = exId(cat, ex.name);
    document.getElementById("logSets").focus();
  };

  document.getElementById("scrim").classList.add("open");
  document.getElementById("sheet").classList.add("open");
}

function renderMedia(){
  const box = document.getElementById("dMedia");
  const m = mediaFor(sheetCat, sheetEx);
  const emb = videoEmbed(m.video);
  if(emb){
    const isYT = emb.type === "youtube";
    const attrs = isYT
      ? 'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen'
      : 'allowtransparency="true" allowfullscreen scrolling="no"';
    box.innerHTML = `<div class="media-frame"><iframe src="${emb.src}" ${attrs}></iframe></div>
      <a class="ref" href="${m.video}" target="_blank" rel="noopener">▶ Won't play here? Open on ${isYT?"YouTube":"Instagram"} ↗</a>
      <button class="btn btn-ghost btn-block" style="margin-top:10px" id="mClear">Remove ${isYT?"video":"reel"}</button>`;
    document.getElementById("mClear").onclick = clearMedia;
  } else if(m.image){
    box.innerHTML = `<div class="media-frame"><img src="${m.image}" alt="${sheetEx.name} demonstration"></div>
      <button class="btn btn-ghost btn-block" style="margin-top:10px" id="mClear">Remove photo</button>`;
    document.getElementById("mClear").onclick = clearMedia;
  } else {
    box.innerHTML = `
      <div class="media-empty">
        <div class="big">No demo yet</div>
        Paste a YouTube, Instagram, or image link to attach one. It saves on this device.
      </div>
      <div class="paste-row">
        <input id="mInput" type="url" placeholder="Paste YouTube, Instagram, or image link…">
        <button class="btn btn-accent" id="mAdd" style="padding:12px 16px">Add</button>
      </div>`;
    document.getElementById("mAdd").onclick = ()=>{
      const val = document.getElementById("mInput").value.trim();
      if(!val) return;
      const id = exId(sheetCat, sheetEx.name);
      MEDIA[id] = MEDIA[id] || {};
      if(videoEmbed(val)) MEDIA[id].video = val;
      else MEDIA[id].image = val;
      LS.set(K_MEDIA, MEDIA);
      renderMedia(); renderCards(); toast("Demo added");
    };
  }
}
function clearMedia(){
  const id = exId(sheetCat, sheetEx.name);
  delete MEDIA[id]; LS.set(K_MEDIA, MEDIA);
  renderMedia(); renderCards(); toast("Removed");
}
function closeSheet(){
  document.getElementById("scrim").classList.remove("open");
  document.getElementById("sheet").classList.remove("open");
}
document.getElementById("scrim").onclick = closeSheet;
document.getElementById("sheetClose").onclick = closeSheet;

/* ---- 5. LOG VIEW ----------------------------------------------------- */
function fillLogSelect(){
  const sel = document.getElementById("logEx");
  sel.innerHTML = "";
  Object.keys(WORKOUTS).forEach(cat=>{
    const og = document.createElement("optgroup"); og.label = cat;
    WORKOUTS[cat].forEach(ex=>{
      const o = document.createElement("option");
      o.value = exId(cat, ex.name); o.textContent = ex.name;
      og.appendChild(o);
    });
    sel.appendChild(og);
  });
}

document.getElementById("logSave").onclick = ()=>{
  const val = document.getElementById("logEx").value;
  const name = val.split("::")[1];
  const entry = {
    id: Date.now(),
    ex: name,
    sets: document.getElementById("logSets").value.trim(),
    reps: document.getElementById("logReps").value.trim(),
    wt: document.getElementById("logWt").value.trim(),
    note: document.getElementById("logNote").value.trim(),
    ts: Date.now()
  };
  if(!entry.sets && !entry.reps && !entry.wt){ toast("Add sets or reps first"); return; }
  LOG.unshift(entry); LS.set(K_LOG, LOG);
  document.getElementById("logSets").value="";
  document.getElementById("logReps").value="";
  document.getElementById("logWt").value="";
  document.getElementById("logNote").value="";
  renderLog(); toast("Logged ✓");
};

function renderLog(){
  const wrap = document.getElementById("logList");
  if(LOG.length===0){
    wrap.innerHTML = `<div class="empty"><div class="big">Empty log</div>Nothing recorded yet. Do a set, then jot it down here.</div>`;
    return;
  }
  // group by day
  const days = {};
  LOG.forEach(e=>{
    const d = new Date(e.ts);
    const key = d.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
    (days[key] = days[key] || []).push(e);
  });
  wrap.innerHTML = Object.entries(days).map(([day, entries])=>`
    <div class="log-day"><span class="date">${day}</span><span class="rule"></span></div>
    ${entries.map(e=>{
      const parts = [];
      if(e.sets) parts.push(e.sets+"×"+(e.reps||"?"));
      else if(e.reps) parts.push(e.reps);
      if(e.wt) parts.push("@ "+e.wt);
      return `<div class="log-entry">
        <span class="name">${e.ex}</span>
        <span class="num">${parts.join("  ")}</span>
        <button class="del" data-id="${e.id}" aria-label="Delete">✕</button>
        ${e.note?`<span class="note">“${e.note}”</span>`:""}
      </div>`;
    }).join("")}
  `).join("");
  wrap.querySelectorAll(".del").forEach(btn=>{
    btn.onclick = ()=>{
      LOG = LOG.filter(e=>String(e.id)!==btn.dataset.id);
      LS.set(K_LOG, LOG); renderLog();
    };
  });
}

/* ---- 6. NAV + BOOT --------------------------------------------------- */
function switchView(v){
  document.querySelectorAll(".view").forEach(el=>el.classList.remove("active"));
  document.getElementById("view-"+v).classList.add("active");
  document.querySelectorAll("nav.tabbar button").forEach(b=>b.classList.toggle("active", b.dataset.v===v));
  window.scrollTo(0,0);
}

let toastTimer;
function toast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 1600);
}

function boot(){
  renderChips();
  renderCards();
  fillLogSelect();
  renderLog();
  initBuilder();
}

/* ---- 7. WORKOUT BUILDER --------------------------------------------- */
const K_GEN = "rw_gen_v1";
const MAIN_CATS = Object.keys(WORKOUTS).filter(c => c !== "Core"); // everything but Core
const LEG_CATS = ["Lower Body"];
const UPPER_CATS = ["Power", "Pull", "Push"];
let genCatsOn = new Set(MAIN_CATS);      // superset + interval draw pool
let genComplexOn = new Set();            // exercise names selected for the complex sequence
let genStyle = "superset";

// canonical order for the complex picker — matches "swing, snatch, press, squat" style chippers
// every exercise is available for a complex/chipper — pulled straight from WORKOUTS in category order
const COMPLEX_ORDER = Object.values(WORKOUTS).flat().map(ex => ex.name);
const COMPLEX_DEFAULT = ["Kettlebell Swing","Snatch","Overhead Press","Goblet Squat"];

// curated one-tap complexes — only rep-counted movements (no timed holds/carries, those don't fit a uniform "reps each" field)
const COMPLEX_PRESETS = [
  { key:"classic", name:"Classic Ballistic", ex:["Kettlebell Swing","Snatch","Overhead Press","Goblet Squat"], reps:5, rounds:5,
    note:"The original chipper: swing, snatch, press, squat. Good all-around starting point." },
  { key:"strength", name:"Full-Body Strength", ex:["Deadlift","Clean","Front Rack Squat","Overhead Press"], reps:5, rounds:5,
    note:"Heavier and grindier — hinge, clean, squat, press. Go up in weight, keep reps low." },
  { key:"posterior", name:"Posterior Chain", ex:["Kettlebell Swing","Deadlift","Single Arm Row","Lunge"], reps:8, rounds:4,
    note:"Hip-and-pull focused — swings, hinge, row, lunge." },
  { key:"power", name:"Explosive Power", ex:["Snatch","High Pull","Thruster","Side Lunge"], reps:6, rounds:5,
    note:"Faster and more athletic — snatch, high pull, thruster, side lunge." },
];

const rnd = arr => arr[Math.floor(Math.random()*arr.length)];
// flatten selected categories into {cat, ex} entries
function pool(cats){
  const out = [];
  cats.forEach(c => (WORKOUTS[c]||[]).forEach(ex => out.push({cat:c, ex})));
  return out;
}
// pick one entry, trying to avoid a given exercise name
function draw(p, avoid){
  if(!p.length) return null;
  const ok = p.filter(e => e.ex.name !== avoid);
  return rnd(ok.length ? ok : p);
}
// find {cat, ex} by exercise name across all categories
function findByName(name){
  for(const cat of Object.keys(WORKOUTS)){
    const ex = WORKOUTS[cat].find(e=>e.name===name);
    if(ex) return {cat, ex};
  }
  return null;
}

// force at least `minCount` appearances of an exercise across Main rounds, one per round, spread out.
// `protect` names won't be overwritten (so favored moves don't clobber each other);
// `fallbackFirst` allows dropping into the first slot when no upper slot is free.
function ensureMinExercise(rounds, name, minCount, {protect = [], fallbackFirst = false} = {}){
  const hit = findByName(name);
  if(!hit) return;
  const count = ()=> rounds.reduce((a,r)=>a + r.slots.filter(s=>s.ex.name===name).length, 0);
  for(let i=0; i<rounds.length && count()<minCount; i++){
    const r = rounds[i];
    if(r.kind !== "Main") continue;
    if(r.slots.some(s=>s.ex.name===name)) continue; // already has one, spread to a different round
    let idx = r.slots.findIndex(s=>UPPER_CATS.includes(s.cat) && !protect.includes(s.ex.name));
    if(idx === -1 && fallbackFirst && !protect.includes(r.slots[0]?.ex.name)) idx = 0;
    if(idx === -1) continue; // nothing safe to replace in this round
    r.slots[idx] = hit;
  }
}

const STYLE_HINTS = {
  superset: "Your normal training day: legs + upper body paired into supersets for the main sets, then a core finisher at the end.",
  complex: "A complex (a.k.a. chipper) is a sequence of moves done back-to-back with no rest between them — e.g. swing → snatch → press → squat. Once you finish the sequence, that's one round: rest, then repeat.",
  interval: "Alternate a fixed work period and rest period for a set number of rounds — like an EMOM. A new exercise rotates in each round from the categories you pick."
};

function setStyle(style){
  genStyle = style;
  document.querySelectorAll("#genStyle button").forEach(b=>b.classList.toggle("on", b.dataset.style===style));
  document.getElementById("cfgSuperset").style.display = style==="superset" ? "" : "none";
  document.getElementById("cfgComplex").style.display  = style==="complex"  ? "" : "none";
  document.getElementById("cfgInterval").style.display = style==="interval" ? "" : "none";
  document.getElementById("styleHint").textContent = STYLE_HINTS[style] || "";
}

function initBuilder(){
  const saved = LS.get(K_GEN, null);
  if(saved){
    genStyle = saved.style || "superset";
    document.getElementById("genTotal").value = saved.total ?? 10;
    document.getElementById("genCore").value  = saved.core  ?? 3;
    document.getElementById("genPer").value    = saved.per   ?? 2;
    document.getElementById("genPair").checked = saved.pair  ?? true;
    document.getElementById("genSwing").checked = saved.swing ?? true;
    if(Array.isArray(saved.cats) && saved.cats.length) genCatsOn = new Set(saved.cats);
    if(Array.isArray(saved.complexEx) && saved.complexEx.length) genComplexOn = new Set(saved.complexEx);
    document.getElementById("genComplexReps").value   = saved.complexReps   ?? 5;
    document.getElementById("genComplexRounds").value = saved.complexRounds ?? 5;
    document.getElementById("genIntWork").value    = saved.intWork    ?? 45;
    document.getElementById("genIntRest").value    = saved.intRest    ?? 15;
    document.getElementById("genIntRounds").value  = saved.intRounds  ?? 10;
  }
  if(genComplexOn.size === 0) genComplexOn = new Set(COMPLEX_DEFAULT.filter(n=>findByName(n)));

  // style chips
  document.querySelectorAll("#genStyle button").forEach(b=>{
    b.onclick = ()=> setStyle(b.dataset.style);
  });
  setStyle(genStyle);

  // superset + interval category chips (shared pool logic, separate DOM nodes)
  [["genCats", genCatsOn], ["genIntCats", genCatsOn]].forEach(([id, set])=>{
    const wrap = document.getElementById(id);
    wrap.innerHTML = "";
    MAIN_CATS.forEach(c=>{
      const b = document.createElement("button");
      b.innerHTML = `<span class="cb"></span><span class="lbl">${c}</span>`;
      b.className = set.has(c) ? "on" : "";
      b.onclick = ()=>{
        if(set.has(c)) set.delete(c); else set.add(c);
        document.querySelectorAll(`#genCats button, #genIntCats button`).forEach(el=>{
          if(el.textContent===c) el.className = set.has(c) ? "on" : "";
        });
      };
      wrap.appendChild(b);
    });
  });

  // complex movement picker
  renderComplexPicker();
  renderComplexPresets();

  document.getElementById("genGo").onclick = ()=> generatePlan();
}

function renderComplexPicker(){
  const cwrap = document.getElementById("genComplexEx");
  cwrap.innerHTML = "";
  COMPLEX_ORDER.filter(n=>findByName(n)).forEach(name=>{
    const b = document.createElement("button");
    b.innerHTML = `<span class="cb"></span><span class="lbl">${name}</span>`;
    b.className = genComplexOn.has(name) ? "on" : "";
    b.onclick = ()=>{
      if(genComplexOn.has(name)) genComplexOn.delete(name); else genComplexOn.add(name);
      b.className = genComplexOn.has(name) ? "on" : "";
      renderComplexPresets(); // re-check whether the manual edit still matches a preset
    };
    cwrap.appendChild(b);
  });
}

// does the current selection + reps + rounds match one of the curated presets?
function detectComplexPreset(){
  const cur = [...genComplexOn];
  const reps = parseInt(document.getElementById("genComplexReps").value)||0;
  const rounds = parseInt(document.getElementById("genComplexRounds").value)||0;
  const hit = COMPLEX_PRESETS.find(p =>
    p.reps===reps && p.rounds===rounds && p.ex.length===cur.length && p.ex.every(n=>cur.includes(n)));
  return hit ? hit.key : "custom";
}

function applyComplexPreset(p){
  genComplexOn = new Set(p.ex.filter(n=>findByName(n)));
  document.getElementById("genComplexReps").value = p.reps;
  document.getElementById("genComplexRounds").value = p.rounds;
  renderComplexPicker();
  renderComplexPresets();
}

function renderComplexPresets(){
  const wrap = document.getElementById("genComplexPresets");
  const active = detectComplexPreset();
  wrap.innerHTML = "";
  COMPLEX_PRESETS.forEach(p=>{
    const b = document.createElement("button");
    b.textContent = p.name;
    b.className = active===p.key ? "on" : "";
    b.onclick = ()=> applyComplexPreset(p);
    wrap.appendChild(b);
  });
  const custom = document.createElement("button");
  custom.textContent = "Custom";
  custom.className = active==="custom" ? "on" : "";
  custom.onclick = ()=>{ document.getElementById("presetHint").textContent = "Pick your own movements below, in the order you'll do them."; };
  wrap.appendChild(custom);

  const hit = COMPLEX_PRESETS.find(p=>p.key===active);
  document.getElementById("presetHint").textContent = hit ? hit.note : "Pick your own movements below, in the order you'll do them.";
}

function readCfg(){
  const total = Math.max(1, Math.min(30, parseInt(document.getElementById("genTotal").value)||10));
  let core = Math.max(0, Math.min(total, parseInt(document.getElementById("genCore").value)||0));
  const per = Math.max(1, Math.min(3, parseInt(document.getElementById("genPer").value)||2));
  const cfg = {
    style: genStyle,
    total, core, per,
    pair: document.getElementById("genPair").checked,
    swing: document.getElementById("genSwing").checked,
    cats: [...genCatsOn],
    complexEx: [...genComplexOn],
    complexReps: Math.max(1, parseInt(document.getElementById("genComplexReps").value)||5),
    complexRounds: Math.max(1, parseInt(document.getElementById("genComplexRounds").value)||5),
    intWork: Math.max(5, parseInt(document.getElementById("genIntWork").value)||45),
    intRest: Math.max(0, parseInt(document.getElementById("genIntRest").value)||15),
    intRounds: Math.max(1, parseInt(document.getElementById("genIntRounds").value)||10),
  };
  LS.set(K_GEN, cfg);
  return cfg;
}

function generatePlan(){
  completedRounds = new Set();
  const cfg = readCfg();
  if(cfg.style === "superset")      generateSuperset(cfg);
  else if(cfg.style === "complex")  generateComplex(cfg);
  else                              generateInterval(cfg);
}

/* Tricep accessory work — excluded from the normal draw pools and tacked on as a fixed finisher instead */
const isTricep = ex => /^Tricep/.test(ex.name);
const TRICEP_REPS = "8–12"; // shown on the tricep finisher slots

/* ---- Style A: Superset days (legs + upper, core finisher, tricep finisher) ---- */
function generateSuperset(cfg){
  if(cfg.cats.length === 0){ toast("Pick at least one focus"); return; }

  // Pull-only day: straight list of the pull work, no pairing, no core, no tricep finisher
  if(cfg.cats.length === 1 && cfg.cats[0] === "Pull"){
    const rounds = pool(["Pull"]).map(sl => ({ kind:"Pull", slots:[sl] }));
    if(!rounds.length){ toast("No pull exercises"); return; }
    renderPlan({ type:"superset", rounds });
    return;
  }

  const mainCount = cfg.total - cfg.core;
  const legPool   = pool(LEG_CATS.filter(c=>genCatsOn.has(c)));
  const upperPool = pool(UPPER_CATS.filter(c=>genCatsOn.has(c))).filter(e=>!isTricep(e.ex));
  const mainPool  = pool(cfg.cats).filter(e=>!isTricep(e.ex));
  const corePool  = pool(["Core"]);
  const tricepPool = pool(["Push"]).filter(e=>isTricep(e.ex));
  const rounds = [];

  let last = null;
  for(let i=0;i<mainCount;i++){
    const slots = [];
    if(cfg.per === 2 && cfg.pair && legPool.length && upperPool.length){
      const leg = draw(legPool, last), up = draw(upperPool, last);
      slots.push(...(i%2 ? [up, leg] : [leg, up]));
    } else {
      for(let s=0;s<cfg.per;s++){
        const avoid = slots.length ? slots[slots.length-1].ex.name : last;
        slots.push(draw(mainPool, avoid));
      }
    }
    last = slots[slots.length-1]?.ex.name;
    rounds.push({ kind:"Main", slots });
  }

  // Favor a couple of Power moves rather than leaving them to chance.
  // Snatch first (user favorite — light floor of 1), then swings, each protected from the other.
  if(genCatsOn.has("Power")){
    ensureMinExercise(rounds, "Snatch", 1, { protect:["Kettlebell Swing"] });
    if(cfg.swing) ensureMinExercise(rounds, "Kettlebell Swing", 2, { protect:["Snatch"], fallbackFirst:true });
  }

  // Core finisher — the last three core supersets each lead with Turkish Stand Up,
  // paired with a different core move (e.g. "Turkish + Halo", "Turkish + Plank").
  const tgu = corePool.find(e => /turkish/i.test(e.ex.name));
  const partnerPool = corePool.filter(e => !/turkish/i.test(e.ex.name));
  const drawPool = partnerPool.length ? partnerPool : corePool;
  const tguStart = Math.max(0, cfg.core - 3);
  let cLast = null;
  for(let i=0;i<cfg.core;i++){
    const slots = [];
    const leadTGU = !!tgu && i >= tguStart;
    for(let s=0;s<cfg.per;s++){
      let pick;
      if(s === 0 && leadTGU){ pick = tgu; }
      else {
        const avoid = slots.length ? slots[slots.length-1].ex.name : cLast;
        pick = draw(drawPool, avoid);
      }
      slots.push(pick);
    }
    cLast = slots[slots.length-1]?.ex.name;
    rounds.push({ kind:"Core", slots });
  }

  // tricep finisher — one fixed section after core listing both tricep moves, not part of the main total count
  if(tricepPool.length){
    rounds.push({ kind:"Tricep", slots: tricepPool });
  }

  renderPlan({ type:"superset", rounds });
}

/* ---- Style B: Complex / chipper — e.g. 5 swings, 5 snatches, 5 presses, 5 squats, rest, repeat ---- */
function generateComplex(cfg){
  const seq = COMPLEX_ORDER.filter(n=>cfg.complexEx.includes(n)).map(findByName).filter(Boolean);
  if(seq.length === 0){ toast("Pick at least one movement"); return; }
  renderPlan({ type:"complex", seq, reps:cfg.complexReps, rounds:cfg.complexRounds });
}

/* ---- Style C: Timed intervals — Work/Rest x rounds, rotating exercises ---- */
function generateInterval(cfg){
  if(cfg.cats.length === 0){ toast("Pick at least one focus"); return; }
  const p = pool(cfg.cats);
  const rounds = [];
  let last = null;
  for(let i=0;i<cfg.intRounds;i++){
    const pick = draw(p, last);
    last = pick?.ex.name;
    rounds.push(pick);
  }
  renderPlan({ type:"interval", rounds, work:cfg.intWork, rest:cfg.intRest });
}

/* ---- Rendering ---- */
let completedRounds = new Set(); // resets whenever a new plan is generated

function renderPlan(plan){
  const wrap = document.getElementById("planWrap");
  const head = (title)=> `
    <div class="plan-head">
      <h2>${title}</h2>
      <div class="actions">
        <button class="lg" id="planLog">Log plan</button>
        <button class="cp" id="planCopy">Copy</button>
        <button class="re" id="planRe">Reshuffle</button>
      </div>
    </div>`;

  const slotHtml = (sl, label)=>{
    const m = mediaFor(sl.cat, sl.ex);
    const hasVid = !!videoEmbed(m.video);
    return `<div class="slot" data-cat="${sl.cat}" data-name="${encodeURIComponent(sl.ex.name)}">
      <span class="lab">${label}</span>
      ${hasVid?'<span class="flag"></span>':''}
      <span class="nm">${sl.ex.name}</span>
      <span class="rp">${sl.rp||""}</span>
    </div>`;
  };

  const doneBtn = (ridx)=>{
    const on = completedRounds.has(ridx);
    return `<button class="doneBtn ${on?'on':''}" data-ridx="${ridx}">${on?'Done ✓':'Done'}</button>`;
  };

  let ridx = 0;
  let body = "";
  if(plan.type === "superset"){
    const letters = ["A","B","C"];
    body = plan.rounds.map((r,i)=>{
      const isCore = r.kind === "Core";
      const isTricepRound = r.kind === "Tricep";
      const isPullRound = r.kind === "Pull";
      const rid = String(ridx++);
      const repFor = sl => isTricepRound ? `3 × ${TRICEP_REPS}`
                         : isPullRound && sl.ex.sets ? `${sl.ex.sets} × ${sl.ex.reps}`
                         : sl.ex.reps;
      const slots = r.slots.map((sl,j)=> slotHtml({...sl, rp: repFor(sl)}, (isTricepRound||isPullRound) ? "•" : (letters[j]||"+"))).join("");
      const kindLabel = isCore ? 'Core finish'
                      : isTricepRound ? 'Tricep finisher · 3 × '+TRICEP_REPS
                      : isPullRound ? 'Pull'
                      : 'Legs + Upper';
      const roundClass = isTricepRound ? 'tricep' : isCore ? 'core' : '';
      return `<div class="round ${roundClass} ${completedRounds.has(rid)?'done':''}">
        <div class="rhead">
          <span class="snum">${String(i+1).padStart(2,"0")}</span>
          <span class="kind">${kindLabel}</span>
          ${doneBtn(rid)}
        </div>
        ${slots}
      </div>`;
    }).join("");
    wrap.innerHTML = head("Today's plan") + body;
  }
  else if(plan.type === "complex"){
    const rid = String(ridx++);
    const slots = plan.seq.map((sl,j)=> slotHtml(sl, String(j+1))).join("");
    body = `<div class="round ${completedRounds.has(rid)?'done':''}">
      <div class="rhead">
        <span class="snum">${plan.rounds}×</span>
        <span class="kind">Complex — ${plan.reps} reps each, no rest between movements</span>
        ${doneBtn(rid)}
      </div>
      ${slots}
      <p class="hint" style="margin:10px 4px 0">Do the sequence back-to-back for time. Rest, then repeat for ${plan.rounds} rounds total.</p>
    </div>`;
    wrap.innerHTML = head("Today's complex") + body;
  }
  else { // interval
    body = plan.rounds.map((sl,i)=>{
      const rid = String(ridx++);
      return `<div class="round ${completedRounds.has(rid)?'done':''}">
        <div class="rhead">
          <span class="snum">${String(i+1).padStart(2,"0")}</span>
          <span class="kind">Work ${plan.work}s / Rest ${plan.rest}s</span>
          ${doneBtn(rid)}
        </div>
        ${slotHtml(sl, "•")}
      </div>`;
    }).join("");
    wrap.innerHTML = head("Today's intervals") + body;
  }

  wrap.querySelectorAll(".slot").forEach(el=>{
    el.onclick = ()=>{
      const cat = el.dataset.cat, name = decodeURIComponent(el.dataset.name);
      const ex = (WORKOUTS[cat]||[]).find(e=>e.name===name);
      if(ex) openSheet(cat, ex);
    };
  });
  wrap.querySelectorAll(".doneBtn").forEach(btn=>{
    btn.onclick = (e)=>{
      e.stopPropagation();
      const rid = btn.dataset.ridx;
      const card = btn.closest(".round");
      if(completedRounds.has(rid)){
        completedRounds.delete(rid);
        card.classList.remove("done");
        btn.classList.remove("on");
        btn.textContent = "Done";
      } else {
        completedRounds.add(rid);
        card.classList.add("done");
        btn.classList.add("on");
        btn.textContent = "Done ✓";
      }
    };
  });
  document.getElementById("planRe").onclick = ()=> generatePlan();
  document.getElementById("planCopy").onclick = ()=> copyPlan(plan);
  document.getElementById("planLog").onclick = ()=> logWholePlan(plan);
  wrap.scrollIntoView({behavior:"smooth", block:"start"});
}

function logWholePlan(plan){
  const ts = Date.now();
  const entries = [];
  if(plan.type === "superset"){
    plan.rounds.forEach(r=>{
      const isTri = r.kind === "Tricep";
      const tag = r.kind === "Core" ? "Core finisher" : isTri ? "Tricep finisher" : r.kind === "Pull" ? "Pull day" : "Main set";
      r.slots.forEach(sl=>{
        const sets = isTri ? "3" : (sl.ex.sets ? String(sl.ex.sets) : "");
        const reps = isTri ? TRICEP_REPS : (sl.ex.reps || "");
        entries.push({ ex: sl.ex.name, sets, reps, wt: "", note: `${tag} — from Build` });
      });
    });
  } else if(plan.type === "complex"){
    plan.seq.forEach(sl=>{
      entries.push({ ex: sl.ex.name, sets: String(plan.rounds), reps: String(plan.reps), wt: "", note: "Complex round — from Build" });
    });
  } else { // interval
    plan.rounds.forEach((sl,i)=>{
      entries.push({ ex: sl.ex.name, sets: "1", reps: `${plan.work}s work / ${plan.rest}s rest`, wt: "", note: `Interval round ${i+1} — from Build` });
    });
  }
  entries.forEach((e,i)=> LOG.unshift({ id: ts+i, ...e, ts }));
  LS.set(K_LOG, LOG);
  renderLog();
  switchView("log");
  toast(`Logged ${entries.length} ✓`);
}

function copyPlan(plan){
  let text;
  if(plan.type === "superset"){
    const lines = plan.rounds.map((r,i)=>{
      const isTri = r.kind === "Tricep";
      const isPull = r.kind === "Pull";
      const tag = r.kind === "Core" ? "CORE" : isTri ? "TRICEP" : isPull ? "PULL" : "MAIN";
      const ex = r.slots.map(s=>{
        const rp = isTri ? `3 × ${TRICEP_REPS}` : isPull && s.ex.sets ? `${s.ex.sets} × ${s.ex.reps}` : s.ex.reps;
        return `${s.ex.name} (${rp})`;
      }).join(isTri ? "  ·  " : "  +  ");
      return `${String(i+1).padStart(2,"0")}. [${tag}] ${ex}`;
    });
    text = "TODAY'S KETTLEBELL PLAN\n" + lines.join("\n");
  } else if(plan.type === "complex"){
    const seq = plan.seq.map(s=>`${s.ex.name} x${plan.reps}`).join(" -> ");
    text = `TODAY'S COMPLEX (x${plan.rounds} rounds)\n${seq}\nRest between rounds, repeat.`;
  } else {
    const lines = plan.rounds.map((sl,i)=>`${String(i+1).padStart(2,"0")}. ${sl.ex.name} — work ${plan.work}s / rest ${plan.rest}s`);
    text = "TODAY'S INTERVALS\n" + lines.join("\n");
  }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=>toast("Copied ✓"), ()=>toast("Copy failed"));
  } else { toast("Copy not supported"); }
}

/* Everything is defined — safe to start the app now. */
boot();
