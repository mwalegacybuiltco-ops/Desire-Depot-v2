
function bindCartTierSelectors(){
  document.querySelectorAll(".tierSelect").forEach(sel=>{
    sel.onchange = ()=>{
      const idx = Number(sel.getAttribute("data-tier"));
      const tier = sel.value;
      if(!Number.isFinite(idx) || !state.cart[idx]) return;
      state.cart[idx].size = tier; // store tier on cart item
      // also update sizeSelections so product page stays consistent
      setSelectedSize(state.cart[idx].catalogId, tier);
      save(STORAGE_KEYS.CART, state.cart);
      render(); // instant refresh shipping + tasks preview
    };
  });
}

// Desire Depot — Vanilla PWA
// Adds: Warehouse Categories + Aisles + Order Tasks Editor + Journal + Custom Product Builder
const STORAGE_KEYS = {
  CART: "dd_cart_v5",
  ORDERS: "dd_orders_v5",
  SETTINGS: "dd_settings_v5",
  CHECKINS: "dd_checkins_v5",
  JOURNAL: "dd_journal_v1",
  CUSTOM_PRODUCTS: "dd_custom_products_v1",
  WISHLIST: "dd_wishlist_v1"
};

const CATEGORIES = [
  "All",
  "Money & Freedom",
  "Wealth Building",
  "Career & Skills",
  "Business & Career",
  "Confidence & Identity",
  "Mindset & Beliefs",
  "Peace & Nervous System",
  "Health & Body",
  "Self Care",
  "Home & Lifestyle",
  "Time Freedom",
  "Love & Relationships",
  "Family & Parenting",
  "Purpose & Spiritual"
];

const AISLES = {
  "Money & Freedom": ["All aisles", "Income", "Bills", "Cash Flow"],
  "Wealth Building": ["All aisles", "Savings", "Debt", "Investing"],
  "Career & Skills": ["All aisles", "Learning", "Confidence", "Resume"],
  "Business & Career": ["All aisles", "Branding", "Content", "Sales", "Systems"],
  "Confidence & Identity": ["All aisles", "Consistency", "Self Trust", "Courage"],
  "Mindset & Beliefs": ["All aisles", "Story Rewrite", "Worthiness", "Discipline"],
  "Peace & Nervous System": ["All aisles", "Anxiety", "Regulation", "Boundaries"],
  "Health & Body": ["All aisles", "Movement", "Nutrition", "Strength"],
  "Self Care": ["All aisles", "Rest", "Basics", "Boundaries"],
  "Home & Lifestyle": ["All aisles", "Reset", "Declutter", "Routines"],
  "Time Freedom": ["All aisles", "Priorities", "Time Blocks", "Focus"],
  "Love & Relationships": ["All aisles", "Connection", "Communication", "Repair"],
  "Family & Parenting": ["All aisles", "Calm Parent", "Routines", "Support"],
  "Purpose & Spiritual": ["All aisles", "Alignment", "Gratitude", "Faith"]
};

// Built-in inventory
const BUILTIN_CATALOG = [
  { id:"m1", title:"$1K Extra / Month", category:"Money & Freedom", aisle:"Income", commitment:"5 min/day", delivery:"30–60 days", prime:true,
    description:"Breathing room. Less panic. More control.",
    daily:{ script:"Money responds to my structure. I take one income-producing step today.",
            visualize:"See your bills paid early and your shoulders relaxed.",
            action:"Do one income action (post, message, apply, list an item)." },
    defaultTasks:["Post one short piece of content","Start one conversation (DM/comment)","Track one number (income/expense)"]
  },
  { id:"m2", title:"Bill Calm Plan", category:"Money & Freedom", aisle:"Bills", commitment:"5 min/day", delivery:"14–45 days", prime:false,
    description:"Stop avoiding the numbers. Face them without shame.",
    daily:{ script:"I can face my bills calmly. I take one step today.",
            visualize:"See yourself opening your banking app with zero panic.",
            action:"Open your bills list and choose ONE next step." },
    defaultTasks:["Open your bills list","Choose 1 next step","Set a reminder"]
  },
  { id:"m3", title:"Cash Flow Reset", category:"Money & Freedom", aisle:"Cash Flow", commitment:"10 min/day", delivery:"14–60 days", prime:true,
    description:"Where your money goes decides how you feel.",
    daily:{ script:"I tell my money where to go. I don’t wonder where it went.",
            visualize:"See your week planned and controlled.",
            action:"Track spending for 10 minutes and name one leak." },
    defaultTasks:["Track spending 10 min","Name 1 leak","Replace 1 habit"]
  },

  { id:"w1", title:"Emergency Fund Starter", category:"Wealth Building", aisle:"Savings", commitment:"5 min/day", delivery:"30–90 days", prime:false,
    description:"Build a buffer so life stops feeling like a threat.",
    daily:{ script:"I am building safety one small deposit at a time.",
            visualize:"See yourself handling surprises with calm.",
            action:"Move $1–$10 to savings or a separate envelope." },
    defaultTasks:["Move a small amount to savings","Cancel/replace one leak","Check balance without shame"]
  },
  { id:"w2", title:"Debt-Free Energy", category:"Wealth Building", aisle:"Debt", commitment:"5 min/day", delivery:"60–180 days", prime:false,
    description:"Progress without panic.",
    daily:{ script:"I face numbers calmly. I move one step closer to freedom.",
            visualize:"Picture the moment you make the last payment.",
            action:"Review one bill and choose one micro-payment or plan." },
    defaultTasks:["Open your numbers (no avoidance)","Choose one micro-payment","Set tomorrow’s minimum"]
  },
  { id:"w3", title:"Investing Confidence", category:"Wealth Building", aisle:"Investing", commitment:"5 min/day", delivery:"30–120 days", prime:true,
    description:"You’re not ‘bad with money’—you just weren’t taught.",
    daily:{ script:"I learn money skills. I build future security.",
            visualize:"See your future self proud and stable.",
            action:"Read one investing concept and write it in plain language." },
    defaultTasks:["Learn 1 concept","Write it simply","Set 1 tiny action (auto-transfer)"]
  },

  { id:"cs1", title:"New Skill in 30 Days", category:"Career & Skills", aisle:"Learning", commitment:"10 min/day", delivery:"30 days", prime:true,
    description:"Confidence comes from reps, not motivation.",
    daily:{ script:"I learn fast because I practice daily.",
            visualize:"See yourself explaining the skill clearly.",
            action:"10 minutes: lesson, practice, note 1 takeaway." },
    defaultTasks:["10 minutes learning","Practice 1 rep","Write 1 takeaway"]
  },
  { id:"cs2", title:"Interview Confidence", category:"Career & Skills", aisle:"Confidence", commitment:"5 min/day", delivery:"14–30 days", prime:false,
    description:"Show up like you belong (because you do).",
    daily:{ script:"I speak with clarity and calm. I am qualified.",
            visualize:"See yourself answering smoothly.",
            action:"Practice one answer out loud." },
    defaultTasks:["Practice 1 answer","Write 1 story result","Dress rehearsal 1 minute"]
  },
  { id:"cs3", title:"Resume Refresh", category:"Career & Skills", aisle:"Resume", commitment:"10 min/day", delivery:"7–21 days", prime:false,
    description:"Make your value obvious.",
    daily:{ script:"My experience matters. I present it clearly.",
            visualize:"See recruiters ‘get it’ instantly.",
            action:"Rewrite one bullet with result + numbers." },
    defaultTasks:["Rewrite 1 bullet","Add 1 metric","Apply to 1 role"]
  },

  { id:"b1", title:"Brand Clarity", category:"Business & Career", aisle:"Branding", commitment:"5 min/day", delivery:"7–30 days", prime:false,
    description:"People should know what you do in 5 seconds.",
    daily:{ script:"I communicate clearly. Simple beats confusing every time.",
            visualize:"See your profile and people instantly ‘get it’.",
            action:"Write one clear line about who you help + how." },
    defaultTasks:["Write your one-line identity","Update one bio line","Post one clarity line"]
  },
  { id:"b2", title:"Content Consistency", category:"Business & Career", aisle:"Content", commitment:"10 min/day", delivery:"14–60 days", prime:true,
    description:"Visibility beats perfection.",
    daily:{ script:"I post to serve, not to perform.",
            visualize:"See your content stacking like proof.",
            action:"Create and publish one small piece today." },
    defaultTasks:["Post 1 piece","Reply to 3 comments/DMs","Save 1 idea for tomorrow"]
  },
  { id:"b3", title:"Sales Without Pressure", category:"Business & Career", aisle:"Sales", commitment:"5 min/day", delivery:"14–60 days", prime:true,
    description:"Clarity converts. Calm closes.",
    daily:{ script:"I sell by explaining, not convincing.",
            visualize:"See people saying ‘that makes sense’.",
            action:"Answer one FAQ in plain language." },
    defaultTasks:["Answer 1 FAQ","Start 1 conversation","Follow up with 1 person"]
  },
  { id:"b4", title:"System Setup Starter", category:"Business & Career", aisle:"Systems", commitment:"10 min/day", delivery:"14–45 days", prime:false,
    description:"A system beats motivation every time.",
    daily:{ script:"I build structure that supports me.",
            visualize:"See your plan running without chaos.",
            action:"Organize one list: leads, tasks, or content." },
    defaultTasks:["Organize 1 list","Set 1 reminder","Batch 1 task"]
  },

  { id:"ci1", title:"Consistent Era", category:"Confidence & Identity", aisle:"Consistency", commitment:"5 min/day", delivery:"14–60 days", prime:true,
    description:"Stop restarting. Start stacking.",
    daily:{ script:"I keep promises to myself. One small rep counts.",
            visualize:"Picture your streak growing—proof stacking.",
            action:"Keep one tiny promise today and log it." },
    defaultTasks:["Keep one promise","Do the smallest version","Log proof"]
  },
  { id:"ci2", title:"Self-Trust Builder", category:"Confidence & Identity", aisle:"Self Trust", commitment:"5 min/day", delivery:"7–30 days", prime:true,
    description:"Trust comes from follow-through.",
    daily:{ script:"I trust myself because I do what I say.",
            visualize:"See your future self relying on you.",
            action:"Pick one promise and complete it." },
    defaultTasks:["Pick 1 promise","Do it","Write 1 line of proof"]
  },
  { id:"ci3", title:"Courage Reps", category:"Confidence & Identity", aisle:"Courage", commitment:"5 min/day", delivery:"7–30 days", prime:false,
    description:"Bravery is a muscle.",
    daily:{ script:"I can do hard things in small doses.",
            visualize:"See yourself doing the scary thing calmly.",
            action:"Do one tiny brave action (post, ask, apply)." },
    defaultTasks:["Do 1 brave action","Breathe after","Celebrate the rep"]
  },

  { id:"mb1", title:"Rewrite the Story", category:"Mindset & Beliefs", aisle:"Story Rewrite", commitment:"5 min/day", delivery:"7–30 days", prime:true,
    description:"Your life follows your internal script. Edit it.",
    daily:{ script:"I’m not behind. I’m rebuilding. That’s powerful.",
            visualize:"See yourself choosing a new response.",
            action:"Write the old thought. Replace it with a true one." },
    defaultTasks:["Catch 1 old thought","Write the replacement","Act like it’s true"]
  },
  { id:"mb2", title:"Worthiness Upgrade", category:"Mindset & Beliefs", aisle:"Worthiness", commitment:"5 min/day", delivery:"14–60 days", prime:false,
    description:"Receive without proving.",
    daily:{ script:"I am worthy because I exist, not because I perform.",
            visualize:"See yourself receiving support with ease.",
            action:"Write 3 reasons you’re worthy today." },
    defaultTasks:["Write 3 reasons","Accept 1 compliment","Ask for 1 support"]
  },
  { id:"mb3", title:"Discipline Without Shame", category:"Mindset & Beliefs", aisle:"Discipline", commitment:"5 min/day", delivery:"14–60 days", prime:true,
    description:"Structure is self-love.",
    daily:{ script:"I use structure to take care of me.",
            visualize:"See the calm that comes from routine.",
            action:"Do the smallest version of your plan." },
    defaultTasks:["Smallest version","Set tomorrow’s minimum","Log proof"]
  },

  { id:"pn1", title:"Anxiety Downshift", category:"Peace & Nervous System", aisle:"Anxiety", commitment:"5 min/day", delivery:"7–30 days", prime:true,
    description:"Less spiral. More steady.",
    daily:{ script:"I can be calm in motion. My body learns safety through practice.",
            visualize:"See yourself handling stress with control.",
            action:"Box breathe 3 rounds + name the feeling out loud." },
    defaultTasks:["Box breathe (3 rounds)","Name the feeling","Do one tiny next step"]
  },
  { id:"pn2", title:"Regulation Routine", category:"Peace & Nervous System", aisle:"Regulation", commitment:"5 min/day", delivery:"14–60 days", prime:true,
    description:"Regulate first. Then respond.",
    daily:{ script:"I pause to regulate. Then I choose my response.",
            visualize:"See yourself responding calmly.",
            action:"3 breaths + feet on the ground + slow exhale." },
    defaultTasks:["3 breaths","Grounding 30 sec","Choose response"]
  },
  { id:"pn3", title:"Boundary Builder", category:"Peace & Nervous System", aisle:"Boundaries", commitment:"5 min/day", delivery:"14–60 days", prime:false,
    description:"No is a complete sentence.",
    daily:{ script:"I protect my peace with calm boundaries.",
            visualize:"See yourself saying no without guilt.",
            action:"Write one boundary sentence you’ll use today." },
    defaultTasks:["Write boundary sentence","Use it once","Log how it felt"]
  },

  { id:"hb1", title:"Gym Confidence", category:"Health & Body", aisle:"Movement", commitment:"5 min/day", delivery:"14–60 days", prime:true,
    description:"You don’t have to be fit to belong.",
    daily:{ script:"I belong in spaces that support my health. I show up anyway.",
            visualize:"See yourself walking in steady, not rushed.",
            action:"Show up for 5 minutes minimum (walk, stretch, one machine)." },
    defaultTasks:["Show up (even 5 minutes)","Do the smallest workout","Log proof (streak)"]
  },
  { id:"hb2", title:"Protein & Water Basics", category:"Health & Body", aisle:"Nutrition", commitment:"5 min/day", delivery:"14–45 days", prime:false,
    description:"Basics change everything.",
    daily:{ script:"I fuel my body with simple choices.",
            visualize:"See your energy improving daily.",
            action:"Drink water + add protein to one meal." },
    defaultTasks:["Drink water","Add protein to 1 meal","Prep 1 snack"]
  },
  { id:"hb3", title:"Strength Starter", category:"Health & Body", aisle:"Strength", commitment:"10 min/day", delivery:"30–90 days", prime:true,
    description:"Strength makes life easier.",
    daily:{ script:"I build strength with small reps.",
            visualize:"See yourself carrying life with ease.",
            action:"Do 2 sets of one simple movement." },
    defaultTasks:["2 sets strength","Stretch 1 minute","Log rep"]
  },

  { id:"sc1", title:"Self Care Without Guilt", category:"Self Care", aisle:"Basics", commitment:"5 min/day", delivery:"7–30 days", prime:false,
    description:"You don’t earn rest. You need it.",
    daily:{ script:"Caring for me supports everyone around me.",
            visualize:"See yourself choosing rest without guilt.",
            action:"One care action: water, walk, stretch, early bed." },
    defaultTasks:["Drink water","Do one care action","Say no to one unnecessary thing"]
  },
  { id:"sc2", title:"Rest Reset", category:"Self Care", aisle:"Rest", commitment:"5 min/day", delivery:"7–21 days", prime:true,
    description:"Sleep is a strategy.",
    daily:{ script:"Rest is part of my plan, not a reward.",
            visualize:"See yourself waking up with energy.",
            action:"Set a bedtime alarm + one wind-down step." },
    defaultTasks:["Set bedtime alarm","Wind-down 1 step","Phone away 10 min"]
  },
  { id:"sc3", title:"Boundary Self Care", category:"Self Care", aisle:"Boundaries", commitment:"5 min/day", delivery:"14–60 days", prime:false,
    description:"Protect your energy.",
    daily:{ script:"I don’t sacrifice myself to be liked.",
            visualize:"See yourself choosing yourself calmly.",
            action:"Say no to one draining thing." },
    defaultTasks:["Say no once","Replace with yes to you","Log the win"]
  },

  { id:"hl1", title:"Peaceful Home Energy", category:"Home & Lifestyle", aisle:"Reset", commitment:"5 min/day", delivery:"14–60 days", prime:false,
    description:"Your space affects your nervous system.",
    daily:{ script:"Order creates peace. I reset my space in minutes.",
            visualize:"See a calm corner that feels like relief.",
            action:"Declutter 5 items and put them away/donate/trash." },
    defaultTasks:["Clear 5 items","Wipe one surface","Set tomorrow’s reset"]
  },
  { id:"hl2", title:"Declutter Sprint", category:"Home & Lifestyle", aisle:"Declutter", commitment:"10 min/day", delivery:"7–30 days", prime:true,
    description:"Less stuff. More breathing room.",
    daily:{ script:"I let go to make room for my next chapter.",
            visualize:"See the space opening up.",
            action:"Fill one small bag (trash/donate)." },
    defaultTasks:["Fill 1 small bag","Put it by the door","Celebrate the space"]
  },
  { id:"hl3", title:"Home Routine Builder", category:"Home & Lifestyle", aisle:"Routines", commitment:"5 min/day", delivery:"14–60 days", prime:false,
    description:"Routines reduce overwhelm.",
    daily:{ script:"My routine supports me.",
            visualize:"See mornings with less chaos.",
            action:"Pick one routine and do it today." },
    defaultTasks:["Pick 1 routine","Do it","Write the next step"]
  },

  { id:"tf1", title:"Time Freedom Starter", category:"Time Freedom", aisle:"Priorities", commitment:"5 min/day", delivery:"7–30 days", prime:true,
    description:"Stop living in reaction mode.",
    daily:{ script:"I protect my time because my life depends on it.",
            visualize:"See yourself ending the day with energy left.",
            action:"Choose your 1–2 priorities and time-block 15 minutes." },
    defaultTasks:["Pick 1 priority","Time-block 15 minutes","Say no to 1 distraction"]
  },
  { id:"tf2", title:"Time Block Builder", category:"Time Freedom", aisle:"Time Blocks", commitment:"5 min/day", delivery:"14–45 days", prime:true,
    description:"Schedule the life you want.",
    daily:{ script:"I decide my day before my day decides me.",
            visualize:"See your calendar supporting you.",
            action:"Block one 15-minute focus session." },
    defaultTasks:["Block 15 minutes","Protect it","Do the block"]
  },
  { id:"tf3", title:"Focus Reset", category:"Time Freedom", aisle:"Focus", commitment:"5 min/day", delivery:"7–21 days", prime:false,
    description:"Your attention is your power.",
    daily:{ script:"I focus on what moves the needle.",
            visualize:"See yourself finishing a small task.",
            action:"One 10-minute timer. One task." },
    defaultTasks:["Set 10-min timer","Do 1 task","Stop when timer ends"]
  },

  { id:"lr1", title:"Love & Connection", category:"Love & Relationships", aisle:"Connection", commitment:"5 min/day", delivery:"14–60 days", prime:false,
    description:"Connection is built in small moments.",
    daily:{ script:"I create closeness with small consistent bids.",
            visualize:"See a warm conversation without tension.",
            action:"Send one kind message or offer one small bid for connection." },
    defaultTasks:["Send one kind message","Listen 2 minutes without fixing","Express one appreciation"]
  },
  { id:"lr2", title:"Communication Clarity", category:"Love & Relationships", aisle:"Communication", commitment:"5 min/day", delivery:"14–60 days", prime:true,
    description:"Say it clean.",
    daily:{ script:"I speak clearly and kindly. I don’t hint.",
            visualize:"See yourself being understood.",
            action:"Use: ‘When X happens, I feel Y, I need Z.’" },
    defaultTasks:["Say 1 clear sentence","Ask 1 question","Pause before reacting"]
  },
  { id:"lr3", title:"Repair After Conflict", category:"Love & Relationships", aisle:"Repair", commitment:"5 min/day", delivery:"7–30 days", prime:false,
    description:"Repair builds trust.",
    daily:{ script:"I can repair without losing myself.",
            visualize:"See peace returning after tension.",
            action:"One repair line: ‘I care about us. Can we reset?’" },
    defaultTasks:["Use 1 repair line","Own 1 part","Name 1 hope"]
  },

  { id:"fp1", title:"Calm Parent Energy", category:"Family & Parenting", aisle:"Calm Parent", commitment:"5 min/day", delivery:"14–60 days", prime:true,
    description:"Regulate first. Then respond.",
    daily:{ script:"I can be calm and firm at the same time.",
            visualize:"See yourself responding with control.",
            action:"Pause 3 breaths before replying. Choose the calm boundary." },
    defaultTasks:["Pause before responding","Name the boundary","Praise one good thing"]
  },
  { id:"fp2", title:"Family Routine Anchor", category:"Family & Parenting", aisle:"Routines", commitment:"5 min/day", delivery:"14–60 days", prime:false,
    description:"Routines lower stress for everyone.",
    daily:{ script:"I create simple routines that make life easier.",
            visualize:"See evenings with less chaos.",
            action:"Pick one anchor routine for today." },
    defaultTasks:["Pick 1 routine","Do it","Prep the next step"]
  },
  { id:"fp3", title:"Ask for Support", category:"Family & Parenting", aisle:"Support", commitment:"5 min/day", delivery:"7–30 days", prime:false,
    description:"You don’t have to hold it all.",
    daily:{ script:"I am allowed to ask for help.",
            visualize:"See someone stepping in to support you.",
            action:"Ask one person for one specific thing." },
    defaultTasks:["Ask for 1 thing","Accept the help","Thank them"]
  },

  { id:"ps1", title:"Purpose Alignment", category:"Purpose & Spiritual", aisle:"Alignment", commitment:"5 min/day", delivery:"7–30 days", prime:false,
    description:"Get quiet enough to hear what you want.",
    daily:{ script:"I trust my inner knowing. I act in alignment today.",
            visualize:"See yourself choosing the aligned option.",
            action:"Write: what matters today? Do one aligned step." },
    defaultTasks:["2 minutes quiet","Write what matters today","Do one aligned step"]
  },
  { id:"ps2", title:"Gratitude Rewire", category:"Purpose & Spiritual", aisle:"Gratitude", commitment:"5 min/day", delivery:"7–21 days", prime:true,
    description:"Gratitude changes what you notice.",
    daily:{ script:"I notice what’s working. I expand it.",
            visualize:"See the good stacking up.",
            action:"Write 3 gratitudes + why." },
    defaultTasks:["Write 3 gratitudes","Add ‘why’","Read them out loud"]
  },
  { id:"ps3", title:"Faith & Trust", category:"Purpose & Spiritual", aisle:"Faith", commitment:"5 min/day", delivery:"14–60 days", prime:false,
    description:"Trust the process when you can’t see it yet.",
    daily:{ script:"I move with faith. I do my part today.",
            visualize:"See yourself steady through uncertainty.",
            action:"Do one aligned action and release the outcome." },
    defaultTasks:["One aligned action","Release outcome","Write 1 line of trust"]
  }
];

function load(key, fallback){ try{ const raw=localStorage.getItem(key); return raw?JSON.parse(raw):fallback; }catch{ return fallback; } }
function save(key, val){ localStorage.setItem(key, JSON.stringify(val)); }


function isLoggedIn(){
  return !!(state.auth && state.auth.loggedIn);
}
function setLoggedIn(profile){
  state.auth = { loggedIn:true, name: profile.name||"", email: profile.email||"" };
  save(STORAGE_KEYS.AUTH, state.auth);
}
function signOutLocal(){
  state.auth = { loggedIn:false, name:"", email:"" };
  save(STORAGE_KEYS.AUTH, state.auth);
}

function uid(){ return Math.random().toString(16).slice(2)+Date.now().toString(16); }
function todayISO(){ const d=new Date(); const y=d.getFullYear(); const m=String(d.getMonth()+1).padStart(2,"0"); const da=String(d.getDate()).padStart(2,"0"); return `${y}-${m}-${da}`; }


function shippingForTier(tier){
  if(tier==="Basic") return { label:"21–30 days", daysMin:21, daysMax:30, speed:"Standard Shipping" };
  if(tier==="Standard") return { label:"14–21 days", daysMin:14, daysMax:21, speed:"Prime Shipping" };
  if(tier==="Deluxe") return { label:"7–14 days", daysMin:7, daysMax:14, speed:"Prime Accelerated" };
  return { label:"14–21 days", daysMin:14, daysMax:21, speed:"Prime Shipping" };
}


function taskCountForTier(tier){
  if(tier==="Basic") return {min:1,max:2};
  if(tier==="Standard") return {min:3,max:4};
  if(tier==="Deluxe") return {min:5,max:7};
  return {min:3,max:4};
}
function buildTasksForOrder(order, catalogItem){
  // Start with any built-in task suggestions on the product (if present)
  const base = (catalogItem && Array.isArray(catalogItem.tasks) && catalogItem.tasks.length)
    ? catalogItem.tasks.slice()
    : [
        "Send 1 bold message (DM, email, or text) that moves this order forward",
        "Take 1 tiny action within 15 minutes",
        "Write a 3-line journal check-in: what I want, why I want it, what I’m doing today",
        "Declutter 10 minutes of friction (phone, desk, space)",
        "Move your body for 10 minutes",
        "Replace one negative thought with an affirmation",
        "Do one ‘future proof’ action: plan, save, learn, or track"
      ];

  const tier = order.tier || order.size || "Standard";
  const rng = taskCountForTier(tier);
  const target = Math.floor(Math.random()*(rng.max-rng.min+1)) + rng.min;

  // Shuffle and pick target
  const shuffled = base.map(x=>({x, r:Math.random()})).sort((a,b)=>a.r-b.r).map(o=>o.x);
  const picked = shuffled.slice(0, Math.min(target, shuffled.length));

  // If Deluxe needs more than base length, pad with generic actions
  while(picked.length < target){
    picked.push("Add one extra ‘high-leverage’ action: outreach, content, skill, or follow-up");
  }
  return picked;
}


function getTasksForDate(order, date){
  state.dayTaskCache = state.dayTaskCache || {};
  if(!state.dayTaskCache[date]) state.dayTaskCache[date] = {};
  if(!state.dayTaskCache[date][order.orderId]){
    const item = catalogById(order.catalogId);
    state.dayTaskCache[date][order.orderId] = buildTasksForOrder(order, item);
    save("dd_day_task_cache_v1", state.dayTaskCache);
  }
  return state.dayTaskCache[date][order.orderId];
}


function deliveryEstimate(size){
  if(size==="Basic") return "Estimated delivery: 21–30 days";
  if(size==="Standard") return "Estimated delivery: 14–21 days";
  if(size==="Deluxe") return "Estimated delivery: 7–14 days ⚡ Prime Accelerated";
  return "";
}

function escapeHtml(str){ return String(str??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;"); }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }


function getStreakInfo(){
  // streak = consecutive days with at least 1 fulfilled order (done=true)
  const checkins = state.checkins || {};
  const hasDone = (iso)=>{
    const day = checkins[iso];
    if(!day) return false;
    return Object.values(day).some(v => v && v.done === true);
  };
  // walk backwards from today
  let streak = 0;
  let d = new Date();
  for(let i=0;i<365;i++){
    const iso = d.toISOString().slice(0,10);
    if(hasDone(iso)){
      streak++;
      d.setDate(d.getDate()-1);
    }else{
      break;
    }
  }
  const badge = streak>=30 ? {name:"LegacyBuilt Legend", icon:"🏆", boost:"Overnight+"} :
                streak>=14 ? {name:"Prime Elite", icon:"⚡", boost:"Overnight"} :
                streak>=7  ? {name:"Prime Member", icon:"✨", boost:"Prime"} :
                streak>=3  ? {name:"Fast Track", icon:"🚀", boost:"Standard+"} :
                             {name:"Starter", icon:"📦", boost:"Standard"};
  return {streak, badge};
}


function parseDeliveryDays(delivery){
  // Supports: "30–60 days", "30-60 days", "30 days", "7–21 days", "14–45 days"
  const s = String(delivery||"").toLowerCase();
  const nums = (s.match(/\d+/g) || []).map(n=>parseInt(n,10)).filter(n=>!isNaN(n));
  if(nums.length===0) return null;
  if(nums.length===1) return {min: nums[0], max: nums[0]};
  return {min: nums[0], max: nums[1]};
}

function formatDeliveryDays(min,max){
  if(min===max) return `${min} days`;
  return `${min}–${max} days`;
}

function boostMultiplier(boost){
  // Badge boost label -> multiplier (lower = faster)
  // Standard = no boost; Standard+ small; Prime medium; Overnight big; Overnight+ max
  if(boost==="Overnight+") return 0.60;
  if(boost==="Overnight")  return 0.70;
  if(boost==="Prime")      return 0.80;
  if(boost==="Standard+")  return 0.90;
  return 1.00;
}

function boostedDelivery(delivery){
  const info = getStreakInfo();
  const mult = boostMultiplier(info.badge.boost);
  const parsed = parseDeliveryDays(delivery);
  if(!parsed) return {text: delivery || "", boosted:false, boost: info.badge.boost};
  const bmin = Math.max(1, Math.round(parsed.min * mult));
  const bmax = Math.max(bmin, Math.round(parsed.max * mult));
  const txt = formatDeliveryDays(bmin,bmax);
  return {text: txt, boosted: mult<1.0, boost: info.badge.boost};
}

function deliveryPillHtml(delivery){
  const b = boostedDelivery(delivery);
  if(!b.text) return "";
  return b.boosted ? `Delivery: ${escapeHtml(b.text)} ⚡` : `Delivery: ${escapeHtml(b.text)}`;
}


function isInWishlist(id){ return state.wishlist.some(w=>w.catalogId===id); }

function addToWishlist(id){
  if(isInWishlist(id)) { toast("Already on wishlist"); return; }
  state.wishlist.unshift({catalogId:id, addedAt:Date.now()});
  save(STORAGE_KEYS.WISHLIST, state.wishlist);
  toast("Saved to wishlist");
  normalizeOrders();
render();
}

function removeFromWishlist(i){
  state.wishlist.splice(i,1);
  save(STORAGE_KEYS.WISHLIST, state.wishlist);
  toast("Removed");
  render();
}


const state = {
  search:"",
  category:"All",
  aisle:"All aisles",
  cart: load(STORAGE_KEYS.CART, []),
  orders: load(STORAGE_KEYS.ORDERS, []),
  settings: load(STORAGE_KEYS.SETTINGS, { primeModeDefault:false, shareProgress:false }),
  checkins: load(STORAGE_KEYS.CHECKINS, {}),
  dayTaskCache: load("dd_day_task_cache_v1", {}),
  journal: load(STORAGE_KEYS.JOURNAL, {}),
  customProducts: load(STORAGE_KEYS.CUSTOM_PRODUCTS, []),
  wishlist: load(STORAGE_KEYS.WISHLIST, []),
  auth: load(STORAGE_KEYS.AUTH, { loggedIn:false, name:"", email:"" }),
  sizeSelections: load(STORAGE_KEYS.SIZES, {})
};


function normalizeOrders(){
  state.orders = state.orders || [];
  state.orders.forEach(o=>{
    if(!o.tier) o.tier = o.size || "Standard";
    if(!o.shippingLabel){
      const s = shippingForTier(o.tier);
      o.shippingLabel = s.label;
      o.shippingSpeed = s.speed;
    }
  });
  save(STORAGE_KEYS.ORDERS, state.orders);
}



// Combine catalog
function getCatalog(){
  // Custom products have id like "u_xxx"
  return [...state.customProducts, ...BUILTIN_CATALOG];
}

const appEl = document.getElementById("app");
const toastEl = document.getElementById("toast");
const cartBadge = document.getElementById("cartBadge");
const searchInput = document.getElementById("searchInput");
const searchClear = document.getElementById("searchClear");
const chipsEl = document.getElementById("categoryChips");
const aisleRow = document.getElementById("aisleRow");
const aisleSelect = document.getElementById("aisleSelect");

function toast(msg){ toastEl.textContent=msg; toastEl.classList.add("show"); setTimeout(()=>toastEl.classList.remove("show"), 1800); }
function updateBadges(){ cartBadge.textContent=String(state.cart.length); }


function productEmoji(p){
  if(p && p.emoji) return p.emoji;
  const map = {"Money & Freedom": "\ud83d\udcb8", "Wealth Building": "\ud83c\udfe6", "Career & Skills": "\ud83e\udde0", "Business & Career": "\ud83d\udcbc", "Confidence & Identity": "\ud83d\udc51", "Mindset & Beliefs": "\ud83e\uddff", "Peace & Nervous System": "\ud83d\udd4a\ufe0f", "Health & Body": "\ud83d\udcaa", "Self Care": "\ud83e\uddd6\u200d\u2640\ufe0f", "Home & Lifestyle": "\ud83c\udfe1", "Time Freedom": "\u23f3", "Love & Relationships": "\ud83d\udc96", "Family & Parenting": "\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d\udc66", "Purpose & Spiritual": "\u2728"};
  const cat = (p && p.category) ? p.category : "";
  return map[cat] || "📦";
}

function productImage(p, sizeName){
  const cat = p.category || "__default__";
  const fallback = "images/default-standard.png";
  const map = (window.__DD_IMAGE_MAP__ && window.__DD_IMAGE_MAP__[cat]) ? window.__DD_IMAGE_MAP__[cat] : null;
  if(p.mockups && sizeName && p.mockups[sizeName]) return p.mockups[sizeName];
  if(p.image) return p.image;
  if(map && sizeName && map[sizeName]) return map[sizeName];
  if(map && map["Standard"]) return map["Standard"];
  return fallback;
}
function getSelectedSize(productId){
  return (state.sizeSelections && state.sizeSelections[productId]) ? state.sizeSelections[productId] : "Standard";
}
function setSelectedSize(productId, sizeName){
  state.sizeSelections = state.sizeSelections || {};
  state.sizeSelections[productId] = sizeName;
  save(STORAGE_KEYS.SIZES, state.sizeSelections);
}


function catalogById(id){ return getCatalog().find(x=>x.id===id); }
function orderById(orderId){ return state.orders.find(o=>o.orderId===orderId); }
function isCustomProduct(id){ return String(id).startsWith("u_"); }


function buildProgressSummary(){
  const info = getStreakInfo();
  const orders = (state.orders||[]).slice(0,5).map(o=>{
    const p = catalogById(o.catalogId);
    return `• ${p?.title||"Order"} (Day ${o.dayCount||0}, Ship: ${o.shippingLabel || shippingForTier(o.tier||o.size||"Standard").label})`;
  }).join("\n") || "• No active orders yet";

  // last 7 days checkins count (done)
  const checkins = state.checkins || {};
  let doneCount = 0;
  let totalCount = 0;
  const today = new Date();
  for(let i=0;i<7;i++){
    const d = new Date(today);
    d.setDate(d.getDate()-i);
    const iso = d.toISOString().slice(0,10);
    const day = checkins[iso];
    if(day){
      Object.values(day).forEach(v=>{
        if(!v) return;
        totalCount++;
        if(v.done) doneCount++;
      });
    }
  }

  const name = "Desire Depot";
  const header = `${name} Progress Update`;
  const meta = `Streak: ${info.streak} days • Badge: ${info.badge.name} ${info.badge.icon} • Boost: ${info.badge.boost}`;
  const check = `Last 7 days: ${doneCount} fulfilled check-ins (${totalCount} saved total)`;
  const footer = `Powered by LegacyBuilt Tech · All rights reserved`;

  return `${header}\n${meta}\n${check}\n\nActive orders:\n${orders}\n\n${footer}`;
}

async function shareProgress(){
  const text = buildProgressSummary();
  try{
    if(navigator.share){
      await navigator.share({ title: "Desire Depot Progress", text });
      toast("Shared");
      return;
    }
  }catch(e){
    // fall back to copy
  }
  try{
    await navigator.clipboard.writeText(text);
    toast("Copied progress to clipboard");
  }catch(e){
    // last resort: prompt
    window.prompt("Copy your progress:", text);
  }
}


function setActiveNav(hash){
  const ids=["navHome","navCart","navDaily","navJournal","navWishlist","navAccount","navOrders"];
  ids.forEach(id=>document.getElementById(id)?.classList.remove("active"));
  if(hash.startsWith("#cart")) document.getElementById("navCart").classList.add("active");
  else if(hash.startsWith("#daily")) document.getElementById("navDaily").classList.add("active");
  else if(hash.startsWith("#journal")) document.getElementById("navJournal").classList.add("active");
  else if(hash.startsWith("#wishlist")) document.getElementById("navWishlist").classList.add("active");
  else if(hash.startsWith("#orders")) document.getElementById("navOrders").classList.add("active");
  else document.getElementById("navHome").classList.add("active");
}

function renderChips(){
  chipsEl.innerHTML="";
  CATEGORIES.forEach(cat=>{
    const b=document.createElement("button");
    b.className="chip"+(state.category===cat?" active":"");
    b.textContent=cat;
    b.onclick=()=>{
      state.category=cat;
      state.aisle="All aisles";
      location.hash="#home";
      render();
    };
    chipsEl.appendChild(b);
  });
}

function renderAisles(){
  const aisles = AISLES[state.category];
  if(!aisles){ aisleRow.style.display="none"; return; }
  aisleRow.style.display="block";
  aisleSelect.innerHTML = aisles.map(a=>`<option value="${escapeHtml(a)}"${state.aisle===a?" selected":""}>${escapeHtml(a)}</option>`).join("");
  aisleSelect.onchange=()=>{ state.aisle=aisleSelect.value; location.hash="#home"; render(); };
}

function filteredCatalog(){
  const q=state.search.trim().toLowerCase();
  const catalog=getCatalog();
  return catalog.filter(p=>{
    const catOk = state.category==="All" || p.category===state.category;
    const aisleOk = (state.category==="All" || !AISLES[state.category] || state.aisle==="All aisles") ? true : (p.aisle===state.aisle);
    const qOk = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || (p.aisle||"").toLowerCase().includes(q);
    return catOk && aisleOk && qOk;
  });
}

function parseHash(){
  const h=location.hash||"#home";
  const [path,qs]=h.split("?");
  const params=new URLSearchParams(qs||"");
  return {path,params};
}

function cardHtml(p){
  const customTag = isCustomProduct(p.id) ? `<span class="pill">Custom</span>` : "";
  return `
    <div class="card">
      
      <div class="kicker">${escapeHtml(p.category)} • ${escapeHtml(p.aisle||"")}</div>
      <h3>${productEmoji(p)} ${escapeHtml(p.title)}</h3>
      <div class="cardDesc">${escapeHtml(p.description||"")}</div>
      <div class="meta">
        <span class="pill">${escapeHtml(p.commitment)}</span>
        <span class="pill">${escapeHtml(p.delivery)}</span>
        ${p.prime?`<span class="pill prime">Prime</span>`:""}
        ${customTag}
      </div>
      <div class="btnRow">
        <button class="btn" data-view="${p.id}">View</button>
        <button class="btn" data-wish="${p.id}">${isInWishlist(p.id) ? "Saved" : "Save"}</button>
        <button class="btn primary" data-add="${p.id}">Add</button>
      </div>
      ${isCustomProduct(p.id) ? `
      <div class="btnRow" style="margin-top:8px">
        <button class="btn" data-editprod="${p.id}">Edit Listing</button>
        <button class="btn" data-delprod="${p.id}">Delete</button>
      </div>` : ""}
    </div>
  `;
}

function viewHome(){
  const catalog=getCatalog();
  const list=filteredCatalog();
  const featured=catalog.filter(p=>p.prime).slice(0,4);

  const headline = state.category==="All"
    ? "Warehouse Aisles"
    : `${state.category}${(AISLES[state.category] && state.aisle!=="All aisles") ? " • "+state.aisle : ""}`;

  const browseBlock = list.length
    ? `<div class="grid">${list.map(cardHtml).join("")}</div>`
    : `<div class="panel"><b>Nothing in stock here yet.</b><div style="color:var(--muted); font-size:13px; margin-top:6px">Switch aisles or categories — or create your own listing.</div></div>`;

  appEl.innerHTML = `
    <div class="panel" style="margin-bottom:12px">
      <div class="sectionTitle" style="margin-top:0"><h2>New Listing</h2><div class="hint">Create your own “order”</div></div>
      <div class="btnRow">
        <button class="btn primary" id="createListingBtn">Create Your Own Product</button>
        <button class="btn" id="manageListingsBtn">Manage Listings</button>
      </div>
      <div style="color:var(--muted);font-size:12px;margin-top:8px">Make it Amazon-style: title, category, aisle, rituals, and starter tasks.</div>
    </div>

    <div class="sectionTitle"><h2>Featured for You</h2><div class="hint">Prime picks + best sellers</div></div>
    <div class="grid">${featured.map(cardHtml).join("")}</div>

    <div class="sectionTitle"><h2>${escapeHtml(headline)}</h2><div class="hint">${list.length} in stock</div></div>
    ${browseBlock}
  `;

  document.getElementById("createListingBtn").onclick=()=>location.hash="#create";
  document.getElementById("manageListingsBtn").onclick=()=>location.hash="#listings";

  document.querySelectorAll("[data-view]").forEach(btn=>btn.onclick=()=>location.hash=`#product?id=${encodeURIComponent(btn.getAttribute("data-view"))}`);
  document.querySelectorAll("[data-add]").forEach(btn=>btn.onclick=()=>addToCart(btn.getAttribute("data-add")));

  document.querySelectorAll("[data-wish]").forEach(btn=>btn.onclick=()=>addToWishlist(btn.getAttribute("data-wish")));

  document.querySelectorAll("[data-editprod]").forEach(btn=>btn.onclick=()=>location.hash=`#edit?id=${encodeURIComponent(btn.getAttribute("data-editprod"))}`);
  document.querySelectorAll("[data-delprod]").forEach(btn=>btn.onclick=()=>deleteListing(btn.getAttribute("data-delprod")));
}


function viewProduct(){
  const id = location.hash.split("?id=")[1];
  const p = catalogById(id);
  if(!p) return;

  const size = getSelectedSize(p.id);

  appEl.innerHTML = `
    <div class="panel">
      <div class="productMeta">by Desire Depot Warehouse</div>
      <h2>${productEmoji(p)} ${escapeHtml(p.title)}</h2>
      <div class="rating">⭐ 4.9 Prime Rated</div>
      <p style="color:var(--muted)">${escapeHtml(p.description||"")}</p>

      <div class="tierBox">
        <div class="tierLabel">Basic</div>
        <div>✔ Core focus • 1 daily action</div>
        <div class="delivery">${deliveryEstimate("Basic")}</div>
      </div>

      <div class="tierBox recommended">
        <div class="tierLabel">Standard · Most Chosen</div>
        <div>✔ 3 daily actions • journal prompt</div>
        <div class="delivery">${deliveryEstimate("Standard")}</div>
      </div>

      <div class="tierBox">
        <div class="tierLabel">Deluxe · Recommended</div>
        <div>✔ Ritual • priority tracking</div>
        <div class="delivery">${deliveryEstimate("Deluxe")}</div>
      </div>

      <label style="font-weight:900">Choose Tier</label>
      <select id="sizeSelect">
        ${["Basic","Standard","Deluxe"].map(s=>`<option value="${s}" ${size===s?"selected":""}>${s}</option>`).join("")}
      </select>

      <div class="btnRow" style="margin-top:14px">
        <button class="btn primary" id="addBtn">Add to Cart</button>
        <button class="btn" id="backBtn">Back</button>
      </div>
    </div>
  `;

  document.getElementById("backBtn").onclick = ()=>history.back();
  document.getElementById("addBtn").onclick = ()=>addToCart(p.id);

  const sel = document.getElementById("sizeSelect");
  if(sel){
    sel.onchange = ()=>{
      setSelectedSize(p.id, sel.value);
      render();
    };
  }
}


function addToCart(catalogId){
  state.cart.push({catalogId, addedAt: Date.now()});
  save(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  toast("Added to cart");
}

function removeFromCart(i){
  state.cart.splice(i,1);
  save(STORAGE_KEYS.CART, state.cart);
  updateBadges();
  render();
}


function ensureOrderTasks(order){
  const tier = order.tier || order.size || "Standard";
  const info = taskCountForTier(tier);
  // Always regenerate if task count doesn't match tier (keeps it accurate when tier changes)
  const desired = info.fixed || info.max;
  const p=catalogById(order.catalogId);
  const seeds = (p && Array.isArray(p.defaultTasks) && p.defaultTasks.length)
    ? p.defaultTasks.slice(0,12)
    : genericTaskSeeds();
  const picked = pickTasksFromSeeds(seeds, desired);
  order.tasks = picked.map(t=>({id:uid(), text:t, createdAt:Date.now(), archived:false}));
}

function viewCart(){
  if(state.cart.length===0){
    appEl.innerHTML = `
      <div class="panel">
        <div class="sectionTitle" style="margin-top:0"><h2>Your Cart</h2><div class="hint">Empty</div></div>
        <p style="margin:0;color:var(--muted)">Nothing in your cart yet. Go add the life you want.</p>
        <div style="height:10px"></div>
        <a class="btn primary" style="display:inline-block;text-align:center;text-decoration:none" href="#home">Browse the Depot</a>
      </div>`;
    return;
  }

  const items = state.cart.map((c,idx)=>{
    const p=catalogById(c.catalogId);
    return `
      <div class="row">
        <div class="left">
          <div style="font-weight:900">${escapeHtml(p?.title||"Unknown")}</div>
          <div class="small">${escapeHtml(p?.category||"")} • ${escapeHtml(p?.aisle||"")}</div>
          <div class="small">Tier: <select class="tierSelect" data-tier="${idx}">${["Basic","Standard","Deluxe"].map(t=>`<option value="${t}" ${(c.size||getSelectedSize(c.catalogId)||"Standard")===t?"selected":""}>${t}</option>`).join("")}</select></div>
          <div class="small">Daily tasks included: ${taskCountForTier(c.size||getSelectedSize(c.catalogId)||"Standard").label}</div>
          <div class="small">Estimated delivery: ${shippingForTier(c.size||getSelectedSize(c.catalogId)||"Standard").label}</div>
        </div>
        <div class="right">
          <button class="smallBtn" data-view="${c.catalogId}">View</button>
          <button class="smallBtn" data-remove="${idx}">Remove</button>
        </div>
      </div>`;
  }).join("");

  appEl.innerHTML = `
    <div class="panel">
      <div class="sectionTitle" style="margin-top:0"><h2>Your Order</h2><div class="hint">${state.cart.length} item(s)</div></div>
      ${items}
      <hr/>
      <div class="sectionTitle" style="margin:0 0 8px"><h2>Checkout</h2><div class="hint">Commitment &gt; wishing</div></div>
      <div class="streakBox" style="margin-bottom:10px">
        ${(() => { const info=getStreakInfo(); return `<div class="streakRow"><div><div style="font-weight:900">Shipping Boost</div><div style="color:var(--muted);font-size:12px">${info.badge.icon} ${escapeHtml(info.badge.name)} • ${info.streak} day streak</div></div><div class="badgePill">Boost: ${escapeHtml(info.badge.boost)}</div></div>`; })()}
      </div>
      <div style="color:var(--muted);font-size:12px;margin:-2px 0 10px">Current boost will speed up delivery estimates automatically.</div>
      <label>Shipping speed</label>
      <select id="shippingSelect">
        <option value="Standard">Standard (5 min/day)</option>
        <option value="Prime">Prime (10–15 min/day)</option>
        <option value="Overnight">Overnight (30-Day Lock-In)</option>
      </select>
      <div style="height:10px"></div>
      <label>Deliver to (Identity statement)</label>
      <input id="identityInput" type="text" placeholder="The version of me who keeps promises to herself." />
      <div style="height:10px"></div>
      <label><input id="primeDefault" type="checkbox" ${state.settings.primeModeDefault?"checked":""}/> Default to Prime Mode for new orders</label>
      <div style="height:12px"></div>
      <div class="btnRow">
        <button class="btn" id="clearCartBtn">Clear Cart</button>
        <button class="btn primary" id="placeOrderBtn">Place Order</button>
      </div>
    </div>`;

  document.querySelectorAll("[data-remove]").forEach(btn=>btn.onclick=()=>removeFromCart(Number(btn.getAttribute("data-remove"))));
  document.querySelectorAll("[data-view]").forEach(btn=>btn.onclick=()=>location.hash=`#product?id=${encodeURIComponent(btn.getAttribute("data-view"))}`);
  document.getElementById("clearCartBtn").onclick=()=>{ state.cart=[]; save(STORAGE_KEYS.CART,state.cart); updateBadges(); render(); };

  const primeDefault=document.getElementById("primeDefault");
  primeDefault.onchange=()=>{ state.settings.primeModeDefault=primeDefault.checked; save(STORAGE_KEYS.SETTINGS,state.settings); };

  bindCartTierSelectors();

  document.getElementById("placeOrderBtn").onclick=()=>{
    try{
      const identityEl=document.getElementById("identityInput");
      const identity=(identityEl?.value?.trim()||"The version of me who keeps promises to herself.");
      placeOrdersFromCart(identity);
    }catch(err){
      console.error(err);
      toast("Could not place order (app error). Try refreshing.");
    }
  };
}



function safeEnsureOrderTasks(order){
  try{
    ensureOrderTasks(order);
  }catch(e){
    // Failsafe: generate generic tasks based on tier if product lookup or legacy data breaks.
    const tier = order.tier || order.size || "Standard";
    const info = (typeof taskCountForTier==="function") ? taskCountForTier(tier) : {fixed: (tier==="Deluxe"?7:(tier==="Basic"?2:4))};
    const desired = info.fixed || 4;
    const seeds = (typeof genericTaskSeeds==="function") ? genericTaskSeeds() : [
      "Take one tiny action within 15 minutes",
      "Write a 3-line journal check-in",
      "Send one message that moves this forward",
      "Do one high-leverage action",
      "Move your body for 10 minutes",
      "Replace one negative thought with an affirmation",
      "Remove one friction point"
    ];
    order.tasks = seeds.slice(0, desired).map(t=>({id:uid(), text:t, createdAt:Date.now(), archived:false}));
  }
}


function placeOrdersFromCart(identity){
  const now=Date.now();
  state.orders = state.orders || [];

  let created = 0;

  const cartArr = Array.isArray(state.cart) ? state.cart : [];
  cartArr.forEach(item=>{
    try{
      const rawId = item?.catalogId;
      const catalogId = (rawId && String(rawId).trim().length) ? String(rawId) : ("custom-" + uid());
      const tier = item?.size || (typeof getSelectedSize==="function" ? getSelectedSize(catalogId) : null) || "Standard";
      const ship = (typeof shippingForTier==="function") ? shippingForTier(tier) : {label:"14–21 days", speed:"Prime Shipping"};

      const order={
        orderId: uid(),
        catalogId,
        createdAt: now,
        tier,
        identity,
        shippingSpeed: ship.speed,
        shippingLabel: ship.label,
        status:"In Transit",
        dayCount:0,
        tasks:[],
        // If this was a partial cart item, keep any text we can to display later
        customTitle: item?.title || item?.name || ""
      };

      safeEnsureOrderTasks(order);
      state.orders.unshift(order);
      created += 1;
    }catch(err){
      console.error("Order item failed:", err);
    }
  });

  // Absolute failsafe: if nothing could be created but user clicked Place Order,
  // create a placeholder order so flow never blocks.
  if(created === 0){
    const tier = "Standard";
    const ship = (typeof shippingForTier==="function") ? shippingForTier(tier) : {label:"14–21 days", speed:"Prime Shipping"};
    const order={
      orderId: uid(),
      catalogId: "custom-" + uid(),
      createdAt: now,
      tier,
      identity,
      shippingSpeed: ship.speed,
      shippingLabel: ship.label,
      status:"In Transit",
      dayCount:0,
      tasks:[],
      customTitle: "Custom Order"
    };
    safeEnsureOrderTasks(order);
    state.orders.unshift(order);
    created = 1;
  }

  // Clear cart no matter what (Amazon-style checkout)
  state.cart=[];
  save(STORAGE_KEYS.CART,state.cart);
  save(STORAGE_KEYS.ORDERS,state.orders);
  updateBadges();
  toast(created>0 ? "Order placed" : "Order created");
  location.hash="#orders";
}

function viewOrders(){
  if(state.orders.length===0){
    appEl.innerHTML=`<div class="panel"><div class="sectionTitle" style="margin-top:0"><h2>Your Orders</h2><div class="hint">None yet</div></div>
      <p style="margin:0;color:var(--muted)">Place an order to start building your next chapter.</p>
      <div style="height:10px"></div><a class="btn primary" style="display:inline-block;text-align:center;text-decoration:none" href="#home">Browse</a></div>`;
    return;
  }
  const date=todayISO();
  const cards = state.orders.map(o=>{
    const p=catalogById(o.catalogId);
    const doneToday=!!(state.checkins?.[date]?.[o.orderId]?.done);
    return `
      <div class="panel" style="margin-bottom:12px">
        <div class="sectionTitle" style="margin-top:0">
          <h2>${escapeHtml(p?.title||"Unknown")}</h2>
          <div class="hint">${escapeHtml(o.status)}</div>
        </div>
        <div class="meta" style="margin-bottom:8px">
          <span class="pill">${escapeHtml(p?.category||"")} • ${escapeHtml(p?.aisle||"")}</span>
          <span class="pill">Ship: ${escapeHtml(o.shipping)}</span>
          <span class="pill">${deliveryPillHtml(p?.delivery||"")}</span>
          <span class="pill">Boost: ${escapeHtml(getStreakInfo().badge.boost)}</span>
          <span class="pill">Day ${escapeHtml(String(o.dayCount))}</span>
        <span class="pill">Shipping: ${escapeHtml((o.shippingLabel||shippingForTier(o.tier||o.size||"Standard").label))}</span>
          <span class="pill">${doneToday?"Fulfilled today ✅":"Not fulfilled today"}</span>
        </div>
        <div style="color:var(--muted);font-size:13px"><b>Deliver to:</b> ${escapeHtml(o.identity)}</div>
        <div style="height:10px"></div>
        <div class="btnRow">
          <button class="btn" data-plan="${o.orderId}">View Plan</button>
          <button class="btn primary" data-daily="${o.orderId}">Fulfill Today</button>
        </div>
        <div class="btnRow" style="margin-top:8px">
          <button class="btn" data-tasks="${o.orderId}">Edit Tasks</button>
          <button class="btn" data-toggle="${o.orderId}">${o.primeMode?"Disable":"Enable"} Prime Mode</button>
        </div>
      </div>`;
  }).join("");
  appEl.innerHTML = `<div class="sectionTitle"><h2>Your Orders</h2><div class="hint">Custom listings supported</div></div>${cards}`;

  document.querySelectorAll("[data-plan]").forEach(b=>b.onclick=()=>openPlan(b.getAttribute("data-plan")));
  document.querySelectorAll("[data-daily]").forEach(b=>b.onclick=()=>location.hash=`#daily?orderId=${encodeURIComponent(b.getAttribute("data-daily"))}`);
  document.querySelectorAll("[data-tasks]").forEach(b=>b.onclick=()=>location.hash=`#tasks?orderId=${encodeURIComponent(b.getAttribute("data-tasks"))}`);
  document.querySelectorAll("[data-toggle]").forEach(b=>b.onclick=()=>togglePrime(b.getAttribute("data-toggle")));
}

function togglePrime(orderId){
  const o=orderById(orderId); if(!o) return;
  o.primeMode=!o.primeMode;
  save(STORAGE_KEYS.ORDERS,state.orders);
  toast(o.primeMode?"Prime Mode on":"Prime Mode off");
  render();
}

function openPlan(orderId){
  const o=orderById(orderId);
  const pRaw=o?catalogById(o.catalogId):null;
  if(!o){ toast("Order not found"); return; }
  const tier = o.tier || o.size || "Standard";
  const ship = (typeof shippingForTier==="function") ? shippingForTier(tier) : {label:"14–21 days", speed:"Prime Shipping"};
  const p = pRaw || {
    title: o.customTitle || "Custom Order",
    description: "",
    category: "Custom",
    aisle: "",
    commitment: `Tier: ${tier}`,
    delivery: ship.label,
    prime: true
  };
  safeEnsureOrderTasks(o);
  save(STORAGE_KEYS.ORDERS,state.orders);

  appEl.innerHTML = `
    <div class="panel">
      <div class="sectionTitle" style="margin-top:0"><h2>Plan: ${escapeHtml(p.title)}</h2><div class="hint">${escapeHtml(p.category)} • ${escapeHtml(p.aisle||"")}</div></div>
      <div class="meta" style="margin-bottom:10px">
        <span class="pill">${escapeHtml(p.commitment)}</span>
        <span class="pill">${deliveryPillHtml(o.shippingLabel || p.delivery)}</span>
        <span class="pill">${(o.primeMode?"Prime Mode":"Standard Mode")}</span>
      </div>

      <div class="step"><div class="stepNum">1</div><div><div style="font-weight:900">Script</div><div style="color:var(--muted)">${escapeHtml(p.daily?.script||"")}</div></div></div>
      <div style="height:10px"></div>
      <div class="step"><div class="stepNum">2</div><div><div style="font-weight:900">Visualize</div><div style="color:var(--muted)">${escapeHtml(p.daily?.visualize||"")}</div></div></div>
      <div style="height:10px"></div>
      <div class="step"><div class="stepNum">3</div><div><div style="font-weight:900">Micro Action</div><div style="color:var(--muted)">${escapeHtml(p.daily?.action||"")}</div></div></div>

      <hr/>
      <div class="sectionTitle" style="margin:0 0 8px"><h2>Daily Tasks</h2><div class="hint">Small reps, stacked</div></div>
      ${o.tasks.filter(t=>!t.archived).map(t=>`
        <div class="taskItem">
          <input type="checkbox" disabled />
          <div class="tMain">
            <div class="tText">${escapeHtml(t.text)}</div>
            <div class="tSub">You’ll check this off inside Prime Daily</div>
          </div>
        </div>`).join("")}

      <hr/>
      <div class="btnRow">
        <button class="btn" id="backOrders">Back</button>
        <button class="btn" id="editTasksBtn">Edit Tasks</button>
      </div>
      <div class="btnRow" style="margin-top:8px">
        <button class="btn primary" id="goDaily">Fulfill Today</button>
        <a class="btn gold" style="text-align:center;text-decoration:none" href="#journal">Journal</a>
      </div>
    </div>`;

  document.getElementById("backOrders").onclick=()=>location.hash="#orders";
  document.getElementById("editTasksBtn").onclick=()=>location.hash=`#tasks?orderId=${encodeURIComponent(orderId)}`;
  document.getElementById("goDaily").onclick=()=>location.hash=`#daily?orderId=${encodeURIComponent(orderId)}`;
}

// ---------- TASKS EDITOR ----------
function taskRowHtml(t){
  return `
    <div class="row" data-taskrow="${t.id}">
      <div class="left">
        <div style="font-weight:900">${escapeHtml(t.text)}</div>
        <div class="small">Daily task</div>
      </div>
      <div class="right">
        <button class="smallBtn" data-edit="${t.id}">Edit</button>
        <button class="smallBtn" data-del="${t.id}">Delete</button>
      </div>
    </div>`;
}

function renderTasksInline(order){
  const listEl=document.getElementById("taskList");
  if(!listEl) return;
  listEl.innerHTML = order.tasks.filter(t=>!t.archived).map(t=>taskRowHtml(t)).join("");
  bindTaskRowHandlers(order);
}

function bindTaskRowHandlers(order){
  document.querySelectorAll("[data-edit]").forEach(btn=>{
    btn.onclick=()=>{
      const id=btn.getAttribute("data-edit");
      const t=order.tasks.find(x=>x.id===id);
      if(!t) return;
      const newText=prompt("Edit task", t.text);
      if(newText===null) return;
      const cleaned=newText.trim();
      if(!cleaned) return toast("Task can't be empty");
      t.text=cleaned;
      renderTasksInline(order);
    };
  });
  document.querySelectorAll("[data-del]").forEach(btn=>{
    btn.onclick=()=>{
      const id=btn.getAttribute("data-del");
      const idx=order.tasks.findIndex(x=>x.id===id);
      if(idx>=0){ order.tasks.splice(idx,1); renderTasksInline(order); }
    };
  });
}

function viewTasks(orderId){
  const o=orderById(orderId);
  if(!o){ appEl.innerHTML=`<div class="panel">Order not found. <a href="#orders">Back</a></div>`; return; }
  safeEnsureOrderTasks(o);
  const p=catalogById(o.catalogId);

  appEl.innerHTML = `
    <div class="panel">
      <div class="sectionTitle" style="margin-top:0"><h2>Edit Tasks</h2><div class="hint">${escapeHtml(p?.title||"")}</div></div>
      <p style="margin:0;color:var(--muted);font-size:13px">These are the daily tasks tied to this order. Keep them tiny.</p>
      <hr/>
      <div id="taskList">${o.tasks.filter(t=>!t.archived).map(t=>taskRowHtml(t)).join("")}</div>
      <div style="height:10px"></div>
      <label>Add a new task</label>
      <input id="newTaskText" type="text" placeholder="Example: Post one 10-second video" />
      <div style="height:10px"></div>
      <div class="btnRow">
        <button class="btn" id="backBtn">Back</button>
        <button class="btn primary" id="addTaskBtn">Add Task</button>
      </div>
      <div class="btnRow" style="margin-top:8px">
        <button class="btn gold" id="saveTasksBtn">Save</button>
        <button class="btn" id="resetTasksBtn">Reset tasks</button>
      </div>
    </div>`;

  document.getElementById("backBtn").onclick=()=>history.back();
  document.getElementById("addTaskBtn").onclick=()=>{
    const text=document.getElementById("newTaskText").value.trim();
    if(!text) return toast("Type a task first");
    o.tasks.unshift({id:uid(), text, createdAt:Date.now(), archived:false});
    document.getElementById("newTaskText").value="";
    renderTasksInline(o);
  };
  document.getElementById("saveTasksBtn").onclick=()=>{
    save(STORAGE_KEYS.ORDERS,state.orders);
    toast("Tasks saved");
    location.hash=`#daily?orderId=${encodeURIComponent(orderId)}`;
  };
  document.getElementById("resetTasksBtn").onclick=()=>{
    o.tasks = [];
    safeEnsureOrderTasks(o);
    renderTasksInline(o);
    toast("Tasks reset");
  };

  bindTaskRowHandlers(o);
}

// ---------- PRIME DAILY ----------
function viewDaily(orderId){
  const o = orderById(orderId) || state.orders[0];
  if(!o){ appEl.innerHTML=`<div class="panel">No active orders yet. <a href="#home">Browse</a></div>`; return; }
  safeEnsureOrderTasks(o);
  const p = catalogById(o.catalogId);
  const date=todayISO();
  const check = (state.checkins[date] && state.checkins[date][o.orderId]) ? state.checkins[date][o.orderId] : { done:false, mood:"", note:"", tasks:{} };
  const tasks = o.tasks.filter(t=>!t.archived);

  appEl.innerHTML = `
    <div class="panel">
      <div class="sectionTitle" style="margin-top:0"><h2>Prime Daily</h2><div class="hint">${escapeHtml(p?.title||"Order")}</div></div>
      <div class="meta" style="margin-bottom:10px">
        <span class="pill">${escapeHtml(p?.category||"")} • ${escapeHtml(p?.aisle||"")}</span>
        <span class="pill">Day ${escapeHtml(String(o.dayCount))}</span>
        <span class="pill">Shipping: ${escapeHtml((o.shippingLabel||shippingForTier(o.tier||o.size||"Standard").label))}</span>
        <span class="pill">${escapeHtml(date)}</span>
      </div>

      <div class="panel" style="box-shadow:none;border:1px solid var(--line);margin-bottom:12px">
        <div style="font-weight:900;margin-bottom:6px">Ritual: Script</div>
        <div style="color:var(--muted)">${escapeHtml(p?.daily?.script||"")}</div>
      </div>

      <div class="panel" style="box-shadow:none;border:1px solid var(--line);margin-bottom:12px">
        <div style="font-weight:900;margin-bottom:6px">Ritual: Visualize</div>
        <div style="color:var(--muted)">${escapeHtml(p?.daily?.visualize||"")}</div>
      </div>

      <div class="panel" style="box-shadow:none;border:1px solid var(--line);margin-bottom:12px">
        <div style="font-weight:900;margin-bottom:6px">Ritual: Micro Action</div>
        <div style="color:var(--muted)">${escapeHtml(p?.daily?.action||"")}</div>
      </div>

      <div class="panel" style="box-shadow:none;border:1px solid var(--line);margin-bottom:12px">
        <div class="sectionTitle" style="margin:0 0 8px"><h2 style="font-size:14px">Daily Tasks</h2><div class="hint">Check off what you do</div></div>
        ${tasks.length? tasks.map(t=>`
          <div class="taskItem">
            <input type="checkbox" data-taskchk="${t.id}" ${check.tasks && check.tasks[t.id] ? "checked":""} />
            <div class="tMain">
              <div class="tText">${escapeHtml(t.text)}</div>
              <div class="tSub">Tiny rep = delivery speed</div>
            </div>
          </div>`).join("") : `<p style="margin:0;color:var(--muted);font-size:13px">No tasks yet. Add some in “Edit Tasks”.</p>`}
        <div style="height:10px"></div>
        <div class="btnRow">
          <button class="btn" id="editTasks">Edit Tasks</button>
          <a class="btn gold" style="text-align:center;text-decoration:none" href="#journal">Journal</a>
        </div>
      </div>

      <div class="panel" style="box-shadow:none;border:1px solid var(--line);margin-bottom:12px">
        <div style="font-weight:900;margin-bottom:6px">Mindset Check-in</div>
        <label>Mood</label>
        <select id="moodSel">
          <option value="">Select…</option>
          <option value="😵">😵</option>
          <option value="😐">😐</option>
          <option value="🙂">🙂</option>
          <option value="😤">😤</option>
          <option value="😌">😌</option>
        </select>
        <div style="height:10px"></div>
        <label>Note (optional)</label>
        <textarea id="noteBox" placeholder="What helped? What got in the way?"></textarea>
        <div style="height:10px"></div>
        <label><input id="doneChk" type="checkbox" ${check.done?"checked":""}/> I fulfilled today’s order</label>
        <div style="height:12px"></div>
        <div class="btnRow">
          <button class="btn" id="reset2">I Need a Reset (2 min)</button>
          <button class="btn primary" id="saveCheck">Save Proof</button>
        </div>
      </div>

      <p style="margin:0;font-size:12px;color:var(--muted)">Your order “delivers” through reps. Missed days aren’t failure—just shipping delays.</p>
    </div>
  `;

  const moodSel=document.getElementById("moodSel");
  const noteBox=document.getElementById("noteBox");
  const doneChk=document.getElementById("doneChk");
  moodSel.value=check.mood||"";
  noteBox.value=check.note||"";

  document.querySelectorAll("[data-taskchk]").forEach(chk=>{
    chk.onchange=()=>{
      const tid=chk.getAttribute("data-taskchk");
      if(!state.checkins[date]) state.checkins[date]={};
      if(!state.checkins[date][o.orderId]) state.checkins[date][o.orderId]={done:false,mood:"",note:"",tasks:{}};
      if(!state.checkins[date][o.orderId].tasks) state.checkins[date][o.orderId].tasks={};
      state.checkins[date][o.orderId].tasks[tid]=chk.checked;
      save(STORAGE_KEYS.CHECKINS,state.checkins);
    
    };
  });

  document.getElementById("editTasks").onclick=()=>location.hash=`#tasks?orderId=${encodeURIComponent(o.orderId)}`;
  document.getElementById("reset2").onclick=()=>{ moodSel.value="😌"; noteBox.value="Reset: breathe 4-4-4-4 x 3 rounds. Then do the smallest version of the first task."; toast("Reset loaded"); };

  document.getElementById("saveCheck").onclick=()=>{
    const mood=moodSel.value;
    const note=noteBox.value.trim();
    const done=doneChk.checked;

    const tasksState = {};
    document.querySelectorAll("[data-taskchk]").forEach(chk=>{ tasksState[chk.getAttribute("data-taskchk")] = chk.checked; });

    if(!state.checkins[date]) state.checkins[date]={};
    const prev = state.checkins[date][o.orderId]?.done || false;
    state.checkins[date][o.orderId] = { done, mood, note, tasks: tasksState, createdAt: Date.now() };
    save(STORAGE_KEYS.CHECKINS,state.checkins);
    

    if(done && !prev){
      o.dayCount = Number(o.dayCount||0) + 1;
      save(STORAGE_KEYS.ORDERS,state.orders);
      toast("Proof saved ✅");
    }else{
      toast(done ? "Saved ✅" : "Saved (not fulfilled)");
    }
    render();
  };
}

// ---------- JOURNAL ----------
const JOURNAL_PROMPTS = [
  "What did I do today that proves I’m becoming her?",
  "What story tried to pull me back—and what did I choose instead?",
  "What’s one tiny win I’m not giving myself credit for?",
  "What do I need to release so I can receive?",
  "If my future self wrote me a note, what would she say?"
];

const AFFIRMATIONS = [
  "I keep promises to myself.",
  "My life changes when my habits change.",
  "I am safe to be seen and supported.",
  "I create results with small daily reps.",
  "I am allowed to start over without shame.",
  "I choose structure over stress.",
  "I receive what I’m ready to sustain."
];

function viewJournal(){
  const date=todayISO();
  const existing = state.journal[date] || { entry:"", affirmation: pick(AFFIRMATIONS), prompt: pick(JOURNAL_PROMPTS) };

  appEl.innerHTML = `
    <div class="panel">
      <div class="sectionTitle" style="margin-top:0"><h2>Mindset Journal</h2><div class="hint">${escapeHtml(date)}</div></div>

      <div class="panel" style="box-shadow:none;border:1px solid var(--line);margin-bottom:12px">
        <div style="font-weight:900;margin-bottom:6px">Today’s Prompt</div>
        <div id="promptText" style="color:var(--muted)">${escapeHtml(existing.prompt)}</div>
      </div>

      <label>Your entry</label>
      <textarea id="journalEntry" placeholder="Write it out. Keep it real.">${escapeHtml(existing.entry)}</textarea>

      <div style="height:12px"></div>

      <div class="panel" style="box-shadow:none;border:1px solid var(--line);margin-bottom:12px">
        <div style="font-weight:900;margin-bottom:6px">Affirmation</div>
        <div id="affirmText" style="color:var(--muted);font-size:14px">${escapeHtml(existing.affirmation)}</div>
        <div style="height:10px"></div>
        <div class="btnRow">
          <button class="btn" id="newAff">New affirmation</button>
          <button class="btn" id="newPrompt">New prompt</button>
        </div>
      </div>

      <div class="btnRow">
        <button class="btn" id="saveJournal">Save</button>
        <button class="btn primary" id="saveAndGoDaily">Save + Go Prime Daily</button>
      </div>

      <p style="margin:10px 0 0;font-size:12px;color:var(--muted)">Journaling is proof. Proof builds belief.</p>
    </div>
  `;

  const entryEl=document.getElementById("journalEntry");
  const affirmEl=document.getElementById("affirmText");
  const promptEl=document.getElementById("promptText");

  document.getElementById("newAff").onclick=()=>{ affirmEl.textContent = pick(AFFIRMATIONS); };
  document.getElementById("newPrompt").onclick=()=>{ promptEl.textContent = pick(JOURNAL_PROMPTS); };

  function saveJournal(){
    state.journal[date] = { entry: entryEl.value.trim(), affirmation: affirmEl.textContent, prompt: promptEl.textContent, createdAt: Date.now() };
    save(STORAGE_KEYS.JOURNAL,state.journal);
    toast("Journal saved");
  }

  document.getElementById("saveJournal").onclick=()=>saveJournal();
  document.getElementById("saveAndGoDaily").onclick=()=>{ saveJournal(); location.hash="#daily"; };
}

// ---------- CUSTOM LISTINGS (create/edit/manage) ----------
function listingFormHtml(mode, existing){
  const isEdit = mode==="edit";
  const p = existing || {
    title:"",
    category:"Money & Freedom",
    aisle:"Income",
    commitment:"5 min/day",
    delivery:"30 days",
    prime:true,
    description:"",
    daily:{script:"",visualize:"",action:""},
    defaultTasks:[""]
  };

  // If category doesn't have aisles, fallback
  const aisles = AISLES[p.category] ? AISLES[p.category].filter(a=>a!=="All aisles") : ["Custom"];
  const aisleVal = aisles.includes(p.aisle) ? p.aisle : (aisles[0] || "Custom");

  return `
    <div class="panel">
      <div class="sectionTitle" style="margin-top:0">
        <h2>${isEdit ? "Edit Listing" : "Create a Listing"}</h2>
        <div class="hint">Build your own “order”</div>
      </div>

      <label>Title</label>
      <input id="lpTitle" type="text" placeholder="Example: Pay Off My Credit Card" value="${escapeHtml(p.title)}" />

      <div style="height:10px"></div>
      <label>Category</label>
      <select id="lpCategory">
        ${CATEGORIES.filter(c=>c!=="All").map(c=>`<option value="${escapeHtml(c)}"${p.category===c?" selected":""}>${escapeHtml(c)}</option>`).join("")}
      </select>

      <div style="height:10px"></div>
      <label>Aisle</label>
      <select id="lpAisle">
        ${aisles.map(a=>`<option value="${escapeHtml(a)}"${a===aisleVal?" selected":""}>${escapeHtml(a)}</option>`).join("")}
      </select>

      <div style="height:10px"></div>
      <label>Commitment</label>
      <input id="lpCommit" type="text" placeholder="Example: 10 min/day" value="${escapeHtml(p.commitment)}" />

      <div style="height:10px"></div>
      <label>Delivery estimate</label>
      <input id="lpDelivery" type="text" placeholder="Example: 30–60 days" value="${escapeHtml(p.delivery)}" />

      <div style="height:10px"></div>
      <label><input id="lpPrime" type="checkbox" ${p.prime?"checked":""}/> Prime eligible</label>

      <div style="height:10px"></div>
      <label>Description (short)</label>
      <textarea id="lpDesc" placeholder="What does this change for them?">${escapeHtml(p.description||"")}</textarea>

      <hr/>
      <div class="sectionTitle" style="margin:0 0 8px"><h2>Daily Ritual</h2><div class="hint">Script + Visualize + Micro Action</div></div>

      <label>Script</label>
      <textarea id="lpScript" placeholder="Example: I am the kind of person who…">${escapeHtml(p.daily?.script||"")}</textarea>

      <div style="height:10px"></div>
      <label>Visualize</label>
      <textarea id="lpVisualize" placeholder="Example: See yourself…">${escapeHtml(p.daily?.visualize||"")}</textarea>

      <div style="height:10px"></div>
      <label>Micro Action</label>
      <textarea id="lpAction" placeholder="Example: Do one small step…">${escapeHtml(p.daily?.action||"")}</textarea>

      <hr/>
      <div class="sectionTitle" style="margin:0 0 8px"><h2>Starter Tasks</h2><div class="hint">One per line</div></div>
      <textarea id="lpTasks" placeholder="Example:\nPost one video\nFollow up with one person\nTrack one number">${escapeHtml((p.defaultTasks||[]).filter(Boolean).join("\n"))}</textarea>

      <div style="height:12px"></div>
      <div class="btnRow">
        <button class="btn" id="lpCancel">Cancel</button>
        <button class="btn primary" id="lpSave">${isEdit ? "Save Changes" : "Create Listing"}</button>
      </div>
      ${isEdit ? `<div class="btnRow" style="margin-top:8px"><button class="btn" id="lpDelete">Delete Listing</button></div>` : ""}
    </div>
  `;
}

function viewCreate(){
  appEl.innerHTML = listingFormHtml("create", null);

  const catSel = document.getElementById("lpCategory");
  const aisleSel = document.getElementById("lpAisle");

  catSel.onchange = ()=>{
    const cat = catSel.value;
    const aisles = (AISLES[cat] ? AISLES[cat].filter(a=>a!=="All aisles") : ["Custom"]);
    aisleSel.innerHTML = aisles.map(a=>`<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");
  };

  document.getElementById("lpCancel").onclick=()=>history.back();
  document.getElementById("lpSave").onclick=()=>{
    const title=document.getElementById("lpTitle").value.trim();
    if(!title) return toast("Title is required");

    const category=document.getElementById("lpCategory").value;
    const aisle=document.getElementById("lpAisle").value;
    const commitment=document.getElementById("lpCommit").value.trim() || "5 min/day";
    const delivery=document.getElementById("lpDelivery").value.trim() || "30 days";
    const prime=document.getElementById("lpPrime").checked;
    const description=document.getElementById("lpDesc").value.trim();

    const script=document.getElementById("lpScript").value.trim();
    const visualize=document.getElementById("lpVisualize").value.trim();
    const action=document.getElementById("lpAction").value.trim();

    const tasksRaw=document.getElementById("lpTasks").value.split("\n").map(s=>s.trim()).filter(Boolean);
    const defaultTasks=tasksRaw.length?tasksRaw:["Show up for 5 minutes","Do the smallest next step","Log proof"];

    const prod={
      id:"u_"+uid(),
      title, category, aisle, commitment, delivery, prime,
      description,
      daily:{script, visualize, action},
      defaultTasks,
      createdAt: Date.now()
    };

    state.customProducts.unshift(prod);
    save(STORAGE_KEYS.CUSTOM_PRODUCTS, state.customProducts);
    toast("Listing created");
    location.hash=`#product?id=${encodeURIComponent(prod.id)}`;
  };
}

function viewEdit(productId){
  const prod = state.customProducts.find(p=>p.id===productId);
  if(!prod){ appEl.innerHTML=`<div class="panel">Listing not found. <a href="#home">Back</a></div>`; return; }

  appEl.innerHTML = listingFormHtml("edit", prod);

  const catSel = document.getElementById("lpCategory");
  const aisleSel = document.getElementById("lpAisle");

  catSel.onchange = ()=>{
    const cat = catSel.value;
    const aisles = (AISLES[cat] ? AISLES[cat].filter(a=>a!=="All aisles") : ["Custom"]);
    aisleSel.innerHTML = aisles.map(a=>`<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join("");
  };

  document.getElementById("lpCancel").onclick=()=>history.back();

  document.getElementById("lpSave").onclick=()=>{
    const title=document.getElementById("lpTitle").value.trim();
    if(!title) return toast("Title is required");

    prod.title=title;
    prod.category=document.getElementById("lpCategory").value;
    prod.aisle=document.getElementById("lpAisle").value;
    prod.commitment=document.getElementById("lpCommit").value.trim() || "5 min/day";
    prod.delivery=document.getElementById("lpDelivery").value.trim() || "30 days";
    prod.prime=document.getElementById("lpPrime").checked;
    prod.description=document.getElementById("lpDesc").value.trim();

    prod.daily = {
      script: document.getElementById("lpScript").value.trim(),
      visualize: document.getElementById("lpVisualize").value.trim(),
      action: document.getElementById("lpAction").value.trim()
    };

    const tasksRaw=document.getElementById("lpTasks").value.split("\n").map(s=>s.trim()).filter(Boolean);
    prod.defaultTasks = tasksRaw.length?tasksRaw:["Show up for 5 minutes","Do the smallest next step","Log proof"];
    prod.updatedAt = Date.now();

    save(STORAGE_KEYS.CUSTOM_PRODUCTS, state.customProducts);
    toast("Listing updated");
    location.hash=`#product?id=${encodeURIComponent(prod.id)}`;
  };

  document.getElementById("lpDelete").onclick=()=>deleteListing(prod.id);
}

function deleteListing(productId){
  if(!confirm("Delete this listing?")) return;
  // remove from custom products
  state.customProducts = state.customProducts.filter(p=>p.id!==productId);
  save(STORAGE_KEYS.CUSTOM_PRODUCTS, state.customProducts);

  // remove from cart
  state.cart = state.cart.filter(c=>c.catalogId!==productId);
  save(STORAGE_KEYS.CART, state.cart);

  toast("Listing deleted");
  location.hash="#home";
}

function viewListings(){
  const list = state.customProducts;
  appEl.innerHTML = `
    <div class="sectionTitle"><h2>Your Listings</h2><div class="hint">${list.length} custom product(s)</div></div>
    ${list.length ? `<div class="grid">${list.map(cardHtml).join("")}</div>` : `
      <div class="panel"><b>No custom listings yet.</b><div style="color:var(--muted);font-size:13px;margin-top:6px">Create your first listing and “order” your next chapter.</div>
      <div style="height:10px"></div><button class="btn primary" id="goCreate">Create listing</button></div>`}
  `;
  const goCreate=document.getElementById("goCreate");
  if(goCreate) goCreate.onclick=()=>location.hash="#create";

  document.querySelectorAll("[data-view]").forEach(btn=>btn.onclick=()=>location.hash=`#product?id=${encodeURIComponent(btn.getAttribute("data-view"))}`);
  document.querySelectorAll("[data-add]").forEach(btn=>btn.onclick=()=>addToCart(btn.getAttribute("data-add")));

  document.querySelectorAll("[data-wish]").forEach(btn=>btn.onclick=()=>addToWishlist(btn.getAttribute("data-wish")));
  document.querySelectorAll("[data-editprod]").forEach(btn=>btn.onclick=()=>location.hash=`#edit?id=${encodeURIComponent(btn.getAttribute("data-editprod"))}`);
  document.querySelectorAll("[data-delprod]").forEach(btn=>btn.onclick=()=>deleteListing(btn.getAttribute("data-delprod")));
}



function viewWishlist(){
  const list = state.wishlist || [];
  if(list.length===0){
    appEl.innerHTML = `
      <div class="panel">
        <div class="sectionTitle" style="margin-top:0"><h2>Wishlist</h2><div class="hint">Empty</div></div>
        <p style="margin:0;color:var(--muted)">Save items here without adding them to cart.</p>
        <div style="height:10px"></div>
        <a class="btn primary" style="display:inline-block;text-align:center;text-decoration:none" href="#home">Browse the Depot</a>
      </div>`;
    return;
  }

  const rows = list.map((w,idx)=>{
    const p=catalogById(w.catalogId);
    const tier = w.size || getSelectedSize(w.catalogId) || "Standard";
    return `
      <div class="row">
        <div class="left">
          <div style="font-weight:900">${productEmoji(p)} ${escapeHtml(p?.title||"Unknown")}</div>
          <div class="small">${escapeHtml(p?.category||"")} • ${escapeHtml(p?.aisle||"")}</div>
          <div class="small">Tier:
            <select class="wishlistTierSelect" data-wtier="${idx}">
              ${["Basic","Standard","Deluxe"].map(t=>`<option value="${t}" ${tier===t?"selected":""}>${t}</option>`).join("")}
            </select>
          </div>
          <div class="small">Estimated delivery: ${escapeHtml(shippingForTier(tier).label)}</div>
        </div>
        <div class="right">
          <button class="smallBtn" data-wmove="${idx}">Move to Cart</button>
          <button class="smallBtn" data-wremove="${idx}">Remove</button>
        </div>
      </div>`;
  }).join("");

  appEl.innerHTML = `
    <div class="panel">
      <div class="sectionTitle" style="margin-top:0"><h2>Wishlist</h2><div class="hint">${list.length} item(s)</div></div>
      ${rows}
      <hr/>
      <p class="small" style="margin:0;color:var(--muted)">Saved items stay here until you move them to cart.</p>
    </div>`;

  document.querySelectorAll("[data-wremove]").forEach(btn=>{
    btn.onclick = ()=>{
      const i = Number(btn.getAttribute("data-wremove"));
      if(!Number.isFinite(i)) return;
      state.wishlist.splice(i,1);
      save(STORAGE_KEYS.WISHLIST, state.wishlist);
      updateBadges();
      render();
    };
  });

  document.querySelectorAll("[data-wmove]").forEach(btn=>{
    btn.onclick = ()=>{
      const i = Number(btn.getAttribute("data-wmove"));
      if(!Number.isFinite(i) || !state.wishlist[i]) return;
      const it = state.wishlist[i];
      // move to cart
      state.cart.push({ catalogId: it.catalogId, size: it.size || "Standard" });
      save(STORAGE_KEYS.CART, state.cart);
      // remove from wishlist
      state.wishlist.splice(i,1);
      save(STORAGE_KEYS.WISHLIST, state.wishlist);
      updateBadges();
      location.hash = "#cart";
    };
  });

  document.querySelectorAll(".wishlistTierSelect").forEach(sel=>{
    sel.onchange = ()=>{
      const i = Number(sel.getAttribute("data-wtier"));
      if(!Number.isFinite(i) || !state.wishlist[i]) return;
      const tier = sel.value;
      state.wishlist[i].size = tier;
      setSelectedSize(state.wishlist[i].catalogId, tier);
      save(STORAGE_KEYS.WISHLIST, state.wishlist);
      render();
    };
  });
}





function viewAccount(){
  const a = state.auth || {loggedIn:false,name:"",email:""};
  const logged = !!a.loggedIn;

  appEl.innerHTML = `
    <div class="panel">
      <div class="sectionTitle" style="margin-top:0">
        <h2>Account</h2>
        <div class="hint">${logged ? "Welcome in" : "Enter Desire Depot"}</div>
      </div>

      ${logged ? `
        <div class="panel" style="box-shadow:none;border:1px solid var(--line);margin-bottom:12px">
          <div style="font-weight:900">${escapeHtml(a.name||"Member")}</div>
          <div style="color:var(--muted);font-size:13px">${escapeHtml(a.email||"")}</div>
        </div>

        <div class="btnRow">
          <button class="btn" id="shareProgressBtnAcc">Share progress</button>
          <button class="btn" id="signOutBtn">Sign out</button>
          <a class="btn primary" style="text-align:center;text-decoration:none" href="#home">Shop the Depot</a>
        </div>
      ` : `
        <p style="margin:0;color:var(--muted)">This is a simple “enter the Depot” login — no passwords, no tech headaches.</p>
        <div style="height:12px"></div>

        <label>Your name</label>
        <input id="accName" type="text" placeholder="Your name" />
        <div style="height:10px"></div>
        <label>Email (optional)</label>
        <input id="accEmail" type="email" placeholder="you@email.com (optional)" />
        <div style="height:12px"></div>

        <div class="btnRow">
          <button class="btn" id="shareProgressBtnAcc">Share progress</button>
          <button class="btn primary" id="enterBtn">Enter Desire Depot</button>
        </div>
      `}
    </div>
  `;

  const spAcc=document.getElementById("shareProgressBtnAcc");
  if(spAcc) spAcc.onclick=()=>shareProgress();

  if(logged){
    const outBtn=document.getElementById("signOutBtn");
    if(outBtn) outBtn.onclick=()=>{ signOutLocal(); toast("Signed out"); location.hash="#account"; };
    return;
  }

  const enterBtn=document.getElementById("enterBtn");
  const nameEl=document.getElementById("accName");
  const emailEl=document.getElementById("accEmail");
  if(enterBtn) enterBtn.onclick=()=>{
    const name=(nameEl.value||"").trim();
    const email=(emailEl.value||"").trim();
    if(!name) return toast("Add your name to enter");
    setLoggedIn({name,email});
    toast("Welcome to Desire Depot");
    location.hash="#home";
  };
}







// ---------- ROUTER ----------
function render(){
  // loginGate: simple local login
  const splash = document.getElementById('splashScreen');
  const splashHidden = splash && splash.style.display === 'none';
  if(splashHidden && !isLoggedIn() && location.hash && !location.hash.startsWith('#account')){
    location.hash = '#account';
    return;
  }

  updateBadges();
  renderChips();
  renderAisles();

  const {path, params} = parseHash();
  setActiveNav(path);

  if(path==="#home" || path==="#product" || path==="#listings" || path==="#wishlist"){
    searchInput.disabled=false; searchInput.style.opacity="1";
  }else{
    searchInput.disabled=true; searchInput.style.opacity=".75";
  }

  if(path==="#cart") return viewCart();
  if(path==="#orders") return viewOrders();
  if(path==="#daily") return viewDaily(params.get("orderId"));
  if(path==="#journal") return viewJournal();
  if(path==="#wishlist") return viewWishlist();
  if(path==="#account") return viewAccount();
  
  
  if(path==="#tasks") return viewTasks(params.get("orderId"));
  if(path==="#product") return viewProduct(params.get("id"));
  if(path==="#create") return viewCreate();
  if(path==="#edit") return viewEdit(params.get("id"));
  if(path==="#listings") return viewListings();
  return viewHome();
}

searchInput.addEventListener("input", ()=>{ state.search=searchInput.value; render(); });
searchClear.addEventListener("click", ()=>{ searchInput.value=""; state.search=""; render(); });

window.addEventListener("hashchange", render);
if(!location.hash) location.hash="#home";
window.__dd_last_date = todayISO();
render();

// Auto-reset daily tasks at date change (if app stays open overnight)
setInterval(()=>{
  const nowDate = todayISO();
  if(nowDate !== window.__dd_last_date){
    window.__dd_last_date = nowDate;
    if(location.hash.startsWith("#daily")){
      render(); // re-render Prime Daily for new date, tasks unchecked
    }
  }
}, 60*1000);

document.addEventListener("DOMContentLoaded", ()=>{
  const splash = document.getElementById("splashScreen");
  const btn = document.getElementById("enterAppBtn");
  if(btn){
    btn.onclick = ()=>{
      splash.style.display = "none";
      if(!isLoggedIn()){
        location.hash = "#account";
      } else {
        location.hash = "#home";
      }
    };
  }
});


document.addEventListener("DOMContentLoaded", ()=>{
  const accepted = localStorage.getItem(STORAGE_KEYS.DISCLAIMER);
  const modal = document.getElementById("disclaimerModal");
  const btn = document.getElementById("acceptDisclaimerBtn");

  if(!accepted && modal){
    modal.style.display = "flex";
  }

  if(btn){
    btn.onclick = ()=>{
      localStorage.setItem(STORAGE_KEYS.DISCLAIMER, "accepted");
      modal.style.display = "none";
    };
  }
});

try{ window.enterDepot = enterDepot; window.render = render; }catch(e){}
