/* Be-You experience prototype · 2026-11. No libraries; compatible with local v3 backend.
   Public GitHub Pages has NO AI, real matching, real users, or messaging service.
   Realistic synthetic portraits are included; on-demand image generation is not connected.
   Private user data: browser localStorage is NOT encrypted. Do not use this for real user deployment. */
(() => {
  'use strict';
  const app = document.getElementById('app');
  const LOCAL = ['127.0.0.1', 'localhost'].includes(location.hostname) && location.port === '8765';
  const PREVIEW_MODE = (location.pathname.endsWith('/vibe-preview.html') || new URLSearchParams(location.search).get('preview') === 'vibes');
  const KEY = PREVIEW_MODE ? 'beyou-vibe-preview-only-v1' : 'beyou-experience-v1';
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalize = s => String(s ?? '').trim();
  const today = () => new Date().toLocaleDateString('en-CA');
  const first = (s, n=190) => String(s||'').slice(0,n);
  const makeDefaults = () => ({stage:0, onboardComplete:false, basic:{}, deep:{}, physical:{}, adult:{}, adultConsent:false, consentAcknowledged:false, ratings:[], ratingsDate:'', visualPlans:{}, photoDrafts:{}, affection:{give:[],receive:[],giveOther:'',receiveOther:''}, studioStartedAt:0, previewJudgments:{}, focus:'hair', previewNotes:{}, previewDone:{}, likes:{}, vibeIndex:"2", mediaIndex:0, demoMessages:{}, matchStories:{}, expanded:true, demoChats:[], consentToTwin:false,privatePhotos:[],guidedIndex:0,guidedMessages:[],twinPrivacyAcknowledged:false,twinInlineAttraction:false});
  let store;
  try {store = {...makeDefaults(), ...JSON.parse(localStorage.getItem(KEY)||'{}')};}
  catch {store = makeDefaults();}
  for (const k of ['basic','deep','physical','adult','photoDrafts','previewNotes','previewDone','previewJudgments','affection','likes','demoMessages','matchStories']) store[k] = store[k] && typeof store[k]==='object' ? store[k]:{};
  store.affection.give=Array.isArray(store.affection.give)?store.affection.give:[];
  store.affection.receive=Array.isArray(store.affection.receive)?store.affection.receive:[];
  for (const k of ['ratings','demoChats','privatePhotos','guidedMessages']) store[k] = Array.isArray(store[k])?store[k]:[];
  if(PREVIEW_MODE){store.onboardComplete=true;store.consentAcknowledged=true;store.vibeIndex=store.vibeIndex||'2';}
  const save = () => {try {localStorage.setItem(KEY, JSON.stringify(store));} catch {notice('Browser storage is unavailable. Your draft may not be saved.');}};
  let route = PREVIEW_MODE ? 'discover' : 'home'; // Preview is a separate, explicitly requested design sandbox.
  let studioIndex=0, studioEditing=false, studioReviewOpen=false;
  let abstractLast=-1, abstractStudio=1;
  function nextAbstract(){let next=(Math.floor(Math.random()*7)+1); if(abstractLast>0&&next>=abstractLast)next++; abstractLast=next;return next;}
  const artPath=n=>`assets/art/personality-abstract-${String(n).padStart(2,'0')}.svg`;
  let studioInterval=null;
  // RELEASE CONFIGURATION: TEMPORARY TWO-MINUTE TEST.
  // To restore daily releases, change RELEASE_MODE to 'daily'.
  const RELEASE_MODE = 'daily'; // 18:00 local release schedule.
  const TEST_RELEASE_PREVIEW = true; // PROTOTYPE ONLY: lets testers open fictional vibe cards before 18:00. Set false for a release-gated test.
  const canExploreVibes = () => TEST_RELEASE_PREVIEW || releaseIsOpen();
  const DEMO_RELEASE_DURATION_MS = 2 * 60 * 1000;
  const DEMO_RELEASE_STORAGE_KEY = 'beyou-release-demo-120s-v1';
  const DAILY_RELEASE_HOUR = 18;
  const DAILY_RELEASE_MINUTE = 0;
  function localDateKey(date=new Date()){
    return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  }
  function demoReleaseStart(){
    const saved=Number(localStorage.getItem(DEMO_RELEASE_STORAGE_KEY)||0);
    if(Number.isFinite(saved)&&saved>0)return saved;
    const started=Date.now();
    try{localStorage.setItem(DEMO_RELEASE_STORAGE_KEY,String(started));}catch{}
    return started;
  }
  function todaysRelease(){const date=new Date();date.setHours(DAILY_RELEASE_HOUR,DAILY_RELEASE_MINUTE,0,0);return date;}
  function releaseIsOpen(){
    return PREVIEW_MODE || (RELEASE_MODE==='demo' ? Date.now() >= demoReleaseStart()+DEMO_RELEASE_DURATION_MS : Date.now()>=todaysRelease().getTime());
  }
  function timeUntilRelease(){
    const next=RELEASE_MODE==='demo' ? demoReleaseStart()+DEMO_RELEASE_DURATION_MS : (()=>{const d=todaysRelease();if(Date.now()>=d.getTime())d.setDate(d.getDate()+1);return d.getTime();})();
    const seconds=Math.max(0,Math.ceil((next-Date.now())/1000));
    return `${String(Math.floor(seconds/3600)).padStart(2,'0')}:${String(Math.floor(seconds%3600/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`;
  }
  function releaseLabel(){return RELEASE_MODE==='demo'?'2-minute test':todaysRelease().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});}
  function prepareDailyDemo(){
    if(!canExploreVibes())return;
    const key=RELEASE_MODE==='demo'?'two-minute-demo-v1':localDateKey();
    if(store.lastDemoReleaseKey!==key){
      // Fresh fictional cards each release; never change retained chat/profile data.
      if(store.lastDemoReleaseKey)store.priorDemoLikes={...(store.priorDemoLikes||{}),[store.lastDemoReleaseKey]:{...store.likes}};
      store.likes={};store.mediaIndex=0;store.vibeIndex='2';store.lastDemoReleaseKey=key;save();
    }
  }
  // Positive, original Be-You messaging. Aspirations; not claims of superior matching.
  const STUDIO_MESSAGES=[
    ['Let’s explore a little','chemistry.'],
    ['Dating is hard.','Thanks for taking a shot.'],
    ['Thank you for','being you.'],
    ['Human personalities are','more than five pictures.'],
    ['You deserve to feel','represented.'],
    ['You aren’t perfect.','Neither are we.'],
    ['Let us see the person','behind the profile.'],
    ['Humanizing digital dating','with AI. Paradoxical? Maybe.'],
    ['Swipe on the vibe.','Meet the person.'],
    ['A photo can’t capture','the sound of a laugh.'],
    ['Some chemistry only','happens in person.'],
    ['The aim isn’t more scrolling.','It’s a real hello.'],
    ['Thank you for being brave','enough to share your story.'],
    ['Some things are best','discovered face to face.']
  ];
  let editingPhotosFromTwin=false, calibrationFromTwin=false;
  let introIndex = 0, waiting=false, backendState=null, backendError='', showTwinSettings=false, showPortrait=false, showDemoMessage='', selectedInbox='twin', inboxOpen=false, modal='', showPrivacy=false;
  const questionFields=[
    {key:'interests',label:'What are your interests, and do you ever lose yourself in them?',help:'Activities, passions and little obsessions; and what draws you into them.',hint:'I can talk for hours about…'},
    {key:'story',label:'Tell me something funny, unexpected, or very you.',help:'A tiny everyday moment is perfect.',hint:'One time I…'},
    {key:'closeness',label:'When do you feel understood by another person?',help:'Maybe a friendship, disagreement, romantic connection, or shared moment.',hint:'I feel understood when…'},
    {key:'change',label:'Has an experience changed how you see yourself or the world?',help:'Only what you feel comfortable sharing. Skipping is fine.',hint:'I used to think… but now…'},
    {key:'worldview',label:'What do you believe in, question, or care about deeply?',help:'Your philosophy, community, worldviews, sense of humour or personal principles.',hint:'Something I care strongly about is…'}
  ];
  // Introduction follows fictional Maja (28) through the product concept.
  // Everything in her story is illustrative, not a live reservation or alert.
  const originalSlides=[
    {label:'',title:'Connection first. Photos later',copy:'A little like Love Is Blind: tell your Twin who you are, what draws you in, what helps you feel at ease, who you are attracted to and what your type is. Then your Twin explores possible compatibility and attraction. You decide what happens next.',visual:''},
    {label:'1 · Talk to your Twin',title:'',copy:'Your Twin learns the parts a normal profile misses — your humour, contradictions, attraction, soft spots and slightly messy human edges. You can correct it at any time, so it represents you better.',visual:''},
    {label:'2 · Virtual twin dates',title:'',copy:'Your Twin explores conversations with other Twins. It is not there to judge you for being complicated. It looks for the kind of fit that might let you feel seen.',visual:''},
    {label:'3 · Swipe the vibe',title:'',copy:'Instead of judging a face in a split second, you first meet a possible connection through mood, photographs, art, music and shared feeling.',visual:''},
    {label:'4 · Chat and meet',title:'',copy:'If the interest is mutual, start talking, share photos when you are ready, and let the connection become human from there.',visual:''}
  ];  function majaStoryVisual(i){
    const turn=(who,words)=>`<div class="maja-turn ${who==='Maja'?'maja-mine':''}"><b>${who}</b><p>${words}</p></div>`;
    if(i===1)return `<div class="maja-story"><div class="maja-eyebrow">A STORY · MAJA, 28</div>
      ${turn('Maja','I’m a bit reserved at first. I teach art, love a terrible pun, and once took a train to Copenhagen just to see a tiny jazz club.')}
      ${turn('My Twin','What kind of connection are you hoping for?')}
      ${turn('Maja','Someone curious and grounded. I like expressive eyes, tattoos, an easy smile, and people who aren’t afraid to be a little odd.')}
      ${turn('My Twin','Want to try ten optional appearance examples to help me understand your taste?')}
      <div class="maja-micro-actions"><span>10 example swipes</span><span>♥ / ×</span><span>Optional</span></div>
      ${turn('Maja','I’ll add a photo too, but I don’t want strangers scrolling through it.')}
      ${turn('My Twin','That’s the idea. No public photo profile; in a real version, any private attraction assessment would need your permission and proper safeguards.')}
    </div>`;
    if(i===2)return `<div class="intro-board board-dates board-dates-v21 board-dates-v23 board-dates-v24">
      <div class="board-caption board-network-line"><span>TWIN NETWORK</span></div>
      <div class="board-drop-field board-drop-field-v24" aria-label="Three example Twin-to-Twin conversations exploring different connections">
        <div class="intro-date-pair pair-one compact-pair"><div class="studio-float-dialogue compact-dialogue"><span class="studio-float-bubble other">There’s a gallery open late.</span><span class="studio-float-bubble mine">Perfect. Let’s argue about the art.</span></div></div>
        <div class="intro-date-pair pair-two compact-pair"><div class="studio-float-dialogue compact-dialogue"><span class="studio-float-bubble other">A hike before breakfast?</span><span class="studio-float-bubble mine">Only if coffee comes first.</span></div></div>
        <div class="intro-date-pair pair-three compact-pair selected-pair"><div class="studio-float-dialogue compact-dialogue"><span class="studio-float-bubble other">I took a train just for jazz.</span><span class="studio-float-bubble mine">Good. I’ll bring snacks and bad ideas.</span></div><span class="drop-match">A promising possibility · attraction checked</span></div>
      </div>
    </div>`;
    if(i===3)return `<div class="maja-story"><div class="maja-eyebrow">MAJA'S DISCOVERY · ONE POSSIBILITY</div>
      <div class="maja-vibe-sample"><img src="assets/vibes/human/warm-twilight-walk.webp" alt="Twilight walk photograph" loading="lazy"><div><b>Late-night wanderers</b><p>Jazz, small adventures, comfortable silences.</p></div></div>
      ${turn('Your Twin','You two both joke about getting lost on purpose. Here’s one moment from your imagined date:')}
      ${turn('Alex’s Twin','Are we still walking or are we looking for a place to eat?')}
      ${turn('Maja’s Twin','Both. I’ve been hungry since the second bridge.')}
      <div class="maja-micro-actions"><span>← Not my vibe</span><span>♥ I’m curious →</span></div>
      <div class="maja-story-foot">She chooses to connect. No public photo gallery required.</div>
    </div>`;
    if(i===4)return `<div class="maja-story"><div class="maja-eyebrow">MAJA + ALEX · THE HUMAN PART</div>
      ${turn('Alex','So… did you really go to Copenhagen just for a jazz set?')}
      ${turn('Maja','Absolutely. I missed the last train. Great evening, awful morning 😂')}
      ${turn('Alex','Okay, that’s dangerously close to my idea of a perfect date.')}
      <div class="maja-unlocked">✦ New choice unlocked: share photos — only if both want to.</div>
      ${turn('Maja','Wait, you’re actually my type. The little smile and the tattoos!')}
      ${turn('My Twin','You both mentioned Italian food. Want me to suggest a place for Monday? I can help plan it; a booking still needs your approval.')}
      ${turn('Maja','Let’s ask Alex about 19:00 first.')}
      ${turn('Alex','Monday at 19:00 sounds lovely. Shall we book it?')}
      <div class="maja-eyebrow">BE SAFE · PLANNING AHEAD</div>
      ${turn('Maja','Dinner with Alex on Monday at 19:00. Can we plan a check-in with my trusted contact for 23:00?')}
      ${turn('Be Safe','Yes. Save the plan, send it to your trusted contact, and set a phone reminder. Automatic contact alerts are not connected in this demo.')}
    </div>`;
    return '';
  }
  // The four storyboard illustrations are deliberately self-contained, including at
  // 360px phone widths: no clipped subscroll, no stacked mobile substitutes.
  function originalSlideVisual(i){
    if(i===1)return `<div class="intro-board board-twin board-twin-split board-twin-v19">
      <div class="board-caption">MAJA, 28 · GET TO KNOW YOUR TWIN</div>
      <div class="board-split-grid">
        <section class="board-mini-phone board-mini-phone-chat" aria-label="First part of Maja's conversation">
          <div class="board-phone-top"><span class="board-phone-dot"></span><b>My Twin</b></div>
          <div class="board-phone-messages">
            <div class="board-phone-msg sent"><b>Maja</b>I'm an art teacher. I like people who notice beautiful little things.</div>
            <div class="board-selected-action">♡ Attraction selected</div>
            <div class="board-phone-msg"><b>My Twin</b>What usually catches your eye?</div>
            <div class="board-phone-msg sent"><b>Maja</b>Warm eyes, a playful smile, some character. Maybe tattoos.</div>
            <div class="board-phone-msg"><b>My Twin</b>Want to swipe through a few examples?</div>
          </div>
        </section>
        <section class="board-mini-phone board-mini-phone-upload" aria-label="Attraction swipes and Maja's private photo">
          <div class="board-phone-top"><span class="board-phone-dot"></span><b>Attraction &amp; photos</b></div>
          <div class="board-phone-messages">
            <div class="board-phone-msg"><b>My Twin</b>Try these. Swipe through a few examples.</div>
            <div class="board-swipe-preview"><img src="assets/people/portrait-12.webp" alt="Illustrative attraction example"><span>× &nbsp; ♡</span></div>
            <div class="board-phone-msg sent board-upload-message"><b>Maja</b><span class="board-attach-line">📎 I uploaded a private photo too.</span></div>
            <div class="board-phone-msg"><b>My Twin</b>Thanks. That would only be seen by other virtual Twins to assess attraction compatibility. Tell me more about what you like?</div>
          </div>
        </section>
      </div>
    </div>`;
    if(i===2)return `<div class="intro-board board-dates board-dates-v21 board-dates-v23 board-dates-v24">
      <div class="board-caption board-network-line"><span>TWIN NETWORK</span></div>
      <div class="board-drop-field board-drop-field-v24" aria-label="Three example Twin-to-Twin conversations exploring different connections">
        <div class="intro-date-pair pair-one compact-pair"><div class="studio-float-dialogue compact-dialogue"><span class="studio-float-bubble other">There’s a gallery open late.</span><span class="studio-float-bubble mine">Perfect. Let’s argue about the art.</span></div></div>
        <div class="intro-date-pair pair-two compact-pair"><div class="studio-float-dialogue compact-dialogue"><span class="studio-float-bubble other">A hike before breakfast?</span><span class="studio-float-bubble mine">Only if coffee comes first.</span></div></div>
        <div class="intro-date-pair pair-three compact-pair selected-pair"><div class="studio-float-dialogue compact-dialogue"><span class="studio-float-bubble other">I took a train just for jazz.</span><span class="studio-float-bubble mine">Good. I’ll bring snacks and bad ideas.</span></div><span class="drop-match">A promising possibility · attraction checked</span></div>
      </div>
    </div>`;
    if(i===3)return `<div class="intro-board board-vibes">
      <div class="board-caption">THREE DIFFERENT CONNECTIONS</div>
      <div class="board-mini-profiles">
        <article class="board-mini-profile">
          <div class="board-vibe-images"><img src="https://images.unsplash.com/photo-1767987470398-60f61e270383?auto=format&fit=crop&w=1400&q=83" data-fallback="assets/vibes/human/wonder-aurora.webp" onerror="this.onerror=null;this.src=this.dataset.fallback" alt="Aurora under a quiet night sky"><img src="assets/vibes/human/wonder-library.webp" alt="Library photograph"></div>
          <b>Between the words</b><span class="board-mood">Deep · mysterious</span>
          <p>Late library talks</p><blockquote>I like the quiet bits.</blockquote>
          <span class="board-track">♫ Sanctuary</span>
          <div class="board-twin-quote">Twin Date: Let’s keep talking.</div>
        </article>
        <article class="board-mini-profile">
          <div class="board-vibe-images"><img src="https://images.unsplash.com/photo-1763431921797-0882f6dec492?auto=format&fit=crop&w=1400&q=83" data-fallback="assets/vibes/human/warm-twilight-walk.webp" onerror="this.onerror=null;this.src=this.dataset.fallback" alt="Moody twilight photograph"><img src="assets/vibes/human/warm-orange-flower.webp" alt="Vivid orange flower photograph"></div>
          <b>The night that never ended</b><span class="board-mood">Passionate · electric</span>
          <p>Jazz after dinner</p><blockquote>Just one more song.</blockquote>
          <span class="board-track">♫ Distances</span>
          <div class="board-twin-quote">Twin Date: Last train? What train?</div>
        </article>
        <article class="board-mini-profile">
          <div class="board-vibe-images"><img src="https://images.unsplash.com/photo-1741340418533-8e6b487f3920?auto=format&fit=crop&w=1400&q=83" data-fallback="assets/vibes/human/wonder-mountain-sunset.webp" onerror="this.onerror=null;this.src=this.dataset.fallback" alt="Mountain adventure photograph"><img src="assets/vibes/human/wonder-mountain-sunset.webp" alt="Golden mountain sunset photograph"></div>
          <b>Take the wrong turn</b><span class="board-mood">Spontaneous · playful</span>
          <p>Unplanned train trip</p><blockquote>Which way now?</blockquote>
          <span class="board-track">♫ Spaces Between</span>
          <div class="board-twin-quote">Twin Date: I packed snacks.</div>
        </article>
      </div>
    </div>`;
    if(i===4)return `<div class="intro-board board-chats board-chats-v17">
      <div class="board-caption">CHAT, PLAN A DATE, STAY SAFE</div>
      <div class="board-chat-pair">
        <div class="board-mini-phone"><div class="board-phone-top"><span class="board-phone-dot"></span><b>Alex &amp; Maja</b></div>
          <div class="board-phone-messages">
            <div class="board-phone-msg"><b>Alex</b>Jazz next week? Then photos unlocked?</div>
            <div class="board-phone-msg sent"><b>Maja</b>Okay… you are very much my type. Almost 😉</div>
            <div class="board-phone-hint">✦ Photos unlocked</div>
            <div class="board-phone-msg private"><b>My Twin · private</b>You both like Italian food. Monday at 19:00 could fit.</div>
            <div class="board-phone-msg sent"><b>Maja</b>Italian on Monday?</div>
            <div class="board-phone-msg"><b>Alex</b>Perfect. That sounds like a real date.</div>
            <div class="board-phone-msg sent"><b>Maja</b>Great. I’ll book us in.</div>
          </div>
        </div>
        <div class="board-mini-phone safe"><div class="board-phone-top"><span class="board-phone-dot"></span><b>Be Safe</b></div>
          <div class="board-phone-messages">
            <div class="board-phone-msg sent"><b>Maja</b>Dinner with Alex on Monday at 19:00. Can my trusted contact check on me at 23:00?</div>
            <div class="board-phone-msg"><b>Be Safe</b>Okay. I can prepare a message for trusted contact 1 with your plans and check-in time.</div>
            <div class="board-phone-msg sent"><b>Maja</b>Thanks, I’ll send it. And if I’m late?</div><div class="board-phone-msg"><b>Be Safe</b>Let your contact know directly. You can update your plan anytime.</div>
          </div>
        </div>
      </div>
    </div>`;
    return '';
  }
  function majaExamplePanel(){
    const bubble=(who,msg)=>`<div class="maja-example-turn ${who==='Maja'?'mine':''}"><b>${who}</b><span>${msg}</span></div>`;
    return `<article class="maja-example-journey" aria-label="Fictional example with Maja, 28">
      <p class="maja-example-note">A fictional journey · From first Twin chat to first date</p>
      <section class="maja-example-chapter"><span class="maja-example-step">1 · HER TWIN GETS TO KNOW HER</span>
        ${bubble('Maja','I teach art. I love jazz, impulsive train trips, and conversations that surprise me.')}
        ${bubble('My Twin','What are you drawn to in someone?')}
        ${bubble('Maja','Someone curious and warm. Expressive eyes, tattoos, an easy smile, a little mischief.')}
        <p class="maja-example-chip">Optional: 10 appearance swipes · Type calibration</p>
        ${bubble('Maja','I’ll upload my photo. But not for people to scroll through.')}
        ${bubble('My Twin','Your photo is not shown as a public profile. In the intended product, Twins would assess attraction privately, with your consent. That matching system is not live in this demo.')}
      </section>
      <section class="maja-example-chapter"><span class="maja-example-step">2 · THE VIRTUAL DATES</span>
        <div class="maja-date-row"><span>Robin’s Twin</span><small>A thoughtful conversation. Different expectations.</small></div>
        <div class="maja-date-row"><span>Luca’s Twin</span><small>Common interests, but not much spark.</small></div>
        <div class="maja-date-row accent"><span>Alex’s Twin</span><small>“A jazz club in another city?” “We could miss the last train.”</small></div>
      </section>
      <section class="maja-example-chapter"><span class="maja-example-step">3 · SHE SWIPES THE VIBE</span>
        <img class="maja-example-image" src="assets/vibes/human/warm-twilight-walk.webp" alt="Photograph of an evening walk" loading="lazy">
        <p class="maja-example-caption">A long walk, a jazz soundtrack, a conversation that keeps going. She chooses to connect.</p>
      </section>
      <section class="maja-example-chapter"><span class="maja-example-step">4 · THE REAL CONNECTION</span>
        ${bubble('Alex','You really went to Copenhagen just for one jazz concert?')}
        ${bubble('Maja','Yes. I missed the last train. Worth it 😂')}
        <p class="maja-example-chip">✦ New choice unlocked: share photos · both must agree</p>
        ${bubble('Maja','Wait. The smile and the tattoos. You’re my type!')}
        ${bubble('My Twin','You both mentioned Italian food. Want a restaurant suggestion for Monday? I can help plan, but booking needs confirmation.')}
        ${bubble('Maja','Monday at 19:00, Alex?')}
        ${bubble('Alex','Perfect. Let’s find a place!')}
        <p class="maja-example-step">BE SAFE · BEFORE THEY MEET</p>
        ${bubble('Maja','Dinner Monday at 19:00. Can my trusted contact know the plan and check in with me at 23:00?')}
        ${bubble('Be Safe','We can prepare a message and a check-in plan. You still need to send it and arrange an alarm. Automatic alerts are not available in this demo.')}
      </section>
    </article>`;
  }

  const italics = text => text.replace(/\bYou\b/g, '<i>You</i>');
  let restoredQuoteTimer = null;
  const authenticityLines=['The real You.','The uncurated You.','The You who laughs until you cry.','The unedited You.','The You who cries at 3 a.m.','The You who calls at 3 a.m.','The wonderfully curious You.','The You who dances in the kitchen.','The You who overshares.','The You who laughs like a kid.'];
  function startRestoredAuthenticity() {
    const line = document.querySelector('#authLine');
    const count = document.querySelector('#authCount');
    const lead = document.querySelector('.want');
    const options = [...authenticityLines];
    const quotes = Array.from({length: 4}, () => options.splice(Math.floor(Math.random() * options.length), 1)[0]);
    let index = 0;
    function show() {
      line.classList.add('visible');
      if (index === quotes.length) {
        line.innerHTML = 'So just <strong>Be-You.</strong>';
        lead.style.visibility = 'hidden';
        count.textContent = 'Be-You';
        clearInterval(restoredQuoteTimer);
        return;
      }
      line.innerHTML = italics(quotes[index]);
      count.textContent = `0${++index} / 04`;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) index = quotes.length;
    restoredQuoteTimer = setInterval(show, 2800);
    show();
  }

  const AFFECTION_STYLES=[
    ['words','Kind words'],['time','Quality time'],['touch','Affection'],
    ['care','Caregiving'],['cooking','Cooking'],['gifts','Thoughtful gifts'],
    ['play','Shared fun']
  ];
  function affectionControls(side,title,desc){
    const a=store.affection || {give:[],receive:[],giveOther:'',receiveOther:''};
    const sel=new Set(Array.isArray(a[side])?a[side]:[]);
    const key=side==='give'?'giveOther':'receiveOther';
    return `<section class="affection-side"><h4>${e(title)}</h4><p>${e(desc)}</p><div class="affection-tags">${AFFECTION_STYLES.map(([id,label])=>`<button type="button" class="affection-chip ${sel.has(id)?'selected':''}" data-action="affection-toggle" data-side="${side}" data-tag="${id}" aria-pressed="${sel.has(id)}">${e(label)}</button>`).join('')}</div><label class="form-field"><span>Anything else? (optional)</span><input data-group="affection" name="${key}" maxlength="260" value="${e(a[key]||'')}" placeholder="Your own words are welcome…"></label></section>`;
  }
  const SCENARIOS=[
    {other:'I have an overly serious question: what is the most overrated city in Europe?',you:'Overrated according to whom? We need criteria before we cause a diplomatic incident 😂',label:'Playful disagreement'},
    {other:'I love travelling with absolutely no itinerary.',you:'That sounds fun until we end up sleeping at a train station. Maybe spontaneous with a backup plan?',label:'Spontaneity & compromise'},
    {other:'I think you learn more from disagreeing than agreeing.',you:'Sometimes, but only if both people are genuinely curious rather than trying to win.',label:'Intellectual connection'}
  ];
  // Three fictional conversational contexts for reviewing the twin, not actual matches.
  const STUDIO_CONTEXTS = [
    [
      {side:'other',text:'Do you think any European city is a little overrated?'},
      {side:'mine',text:'Probably, but I might get into trouble depending on which one I pick.'}
    ],
    [
      {side:'other',text:'I always remember the unplanned parts of a trip.'},
      {side:'mine',text:'I like a little spontaneity too, as long as we can get home afterward.'}
    ],
    [
      {side:'other',text:'My friends say I love a good debate.'},
      {side:'mine',text:'Depends on whether we both actually listen to each other.'}
    ]
  ];
  // People can appreciate both visible details and an overall impression.
  // Impression tags describe how the IMAGE feels, not verified personality traits.
  const PHOTO_FEEDBACK_TAGS = [
    ['eyes','Eyes'],['smile','Smile'],['hair','Hair'],['figure','Figure'],
    ['style','Style'],['vibe','Vibe'],['confidence','Confidence'],['overall','Overall look']
  ];
  // Three fictional, manually curated vibes. Images below are CROPS OF REAL ART / PHOTOS
  // supplied with permission by the user, not AI-generated artwork. These are not
  // actual assessed connections. Creators are credited by their visible account names.
  const VIBES=[
    {id:'2',title:'The night that never ended',subtitle:'Passionate, electric, a little reckless. Two people who can argue, dance, and still want another hour together.',tags:['Magnetic','Expressive','Late-night energy'],why:'An imagined connection built on bold humour, creative intensity and unexpected tenderness.',colors:['#f0cec1','#f6dcb1'],exchange:[],scenes:[]},
    {id:'1',title:'Between the words',subtitle:'Mysterious, thoughtful, intimate. The kind of attraction that grows through silences, secrets and a shared curiosity.',tags:['Depth','Mystery','Quiet intimacy'],why:'An imagined connection about patience, honesty and feeling understood beyond small talk.',colors:['#a8b8c5','#d7d4d1'],exchange:[],scenes:[]},
    {id:'3',title:'Take the wrong turn',subtitle:'Spontaneous, joyful, always in motion. Curious people who turn a small plan into a story worth retelling.',tags:['Adventure','Play','Spontaneity'],why:'An imagined connection sparked by risk-free mischief, outdoor curiosity and shared laughter.',colors:['#d3d9b7','#f5d48e'],exchange:[],scenes:[]}
  ];
  const VIBE_PEOPLE={'1':{name:'Mira',age:28},'2':{name:'Alex',age:29},'3':{name:'Noa',age:27}};
  const vibePerson=v=>`${VIBE_PEOPLE[v.id].name}, ${VIBE_PEOPLE[v.id].age}`;
  const HUMAN_ART='assets/vibes/human/';
  const VIBE_MEDIA={
    '1':[
      {kind:'photo',role:'Atmosphere',src:'https://images.unsplash.com/photo-1767987470398-60f61e270383?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/human/wonder-aurora.webp',caption:'Swiss alpine lake at blue hour',creator:'Chris Weiher',sourceUrl:'https://unsplash.com/photos/snow-capped-mountains-reflected-in-a-lake-at-sunset-3epCdVoYCds',license:'Unsplash License'},
      {kind:'photo',role:'Where we meet',src:'https://images.unsplash.com/photo-1739918075668-fc7844c6d921?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/human/wonder-library.webp',caption:'An old, warmly lit library',creator:'Brett Wharton',sourceUrl:'https://unsplash.com/photos/a-large-library-with-a-lot-of-books-on-the-shelves-XaVW0jy1hd4',license:'Unsplash License'},
      {kind:'photo',role:'Something to share',src:'https://images.unsplash.com/photo-1720692739658-ee952b1aebb1?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/coffee-table.webp',caption:'A cappuccino and warm croissants',creator:'Esra Afşar',sourceUrl:'https://unsplash.com/photos/a-cappuccino-and-croissant-on-a-table-3FziX7DFVJY',license:'Unsplash License'},
      {kind:'photo',role:'Painting',src:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Bridge_over_a_Pond_of_Water_Lilies_by_Claude_Monet_%281899%29.jpg/960px-Bridge_over_a_Pond_of_Water_Lilies_by_Claude_Monet_%281899%29.jpg',fallback:'assets/vibes/human/warm-rain-shelter.webp',caption:'Bridge over a Pond of Water Lilies (1899)',creator:'Claude Monet',sourceUrl:'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Bridge_over_a_Pond_of_Water_Lilies_by_Claude_Monet_%281899%29.jpg/960px-Bridge_over_a_Pond_of_Water_Lilies_by_Claude_Monet_%281899%29.jpg',license:'Public domain'},
      {kind:'photo',role:'After the city',src:'https://images.unsplash.com/photo-1770347314659-7fd45b638f87?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/human/wonder-aurora.webp',caption:'Still lake beneath a pink alpine dusk',creator:'eldhose kuriyan',sourceUrl:'https://unsplash.com/photos/mountains-at-sunset-with-colorful-clouds-over-water-lXiU_b9hMb4',license:'Unsplash License'}
    ],
    '2':[
      {kind:'photo',role:'Atmosphere',src:'https://images.unsplash.com/photo-1763431921797-0882f6dec492?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/human/warm-twilight-walk.webp',caption:'Neon lights and rain-soaked city streets',creator:'Rochelle Lee',sourceUrl:'https://unsplash.com/photos/neon-signs-illuminate-a-rainy-street-at-night-z6rKHkXMfRw',license:'Unsplash License'},
      {kind:'photo',role:'A night out',src:'https://images.unsplash.com/photo-1774437303066-0111ae6e0289?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/human/warm-orange-flower.webp',caption:'Musicians performing live on stage',creator:'Pierre Goiffon',sourceUrl:'https://unsplash.com/photos/musicians-playing-brass-and-saxophones-on-stage-t_0TKUsvbS8',license:'Unsplash License'},
      {kind:'photo',role:'Dinner',src:'https://images.unsplash.com/photo-1772479020020-9bd8d2f577d0?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/coffee-table.webp',caption:'Candlelit dinner for two',creator:'Yimeng Zhao',sourceUrl:'https://unsplash.com/photos/a-romantic-dinner-setting-with-food-and-candles--zcILE8jS0M',license:'Unsplash License'},
      {kind:'photo',role:'Painting',src:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Vincent-van-gogh-cafe-terrace-on-the-place-du-forum-arles-at-night-the.jpg/960px-Vincent-van-gogh-cafe-terrace-on-the-place-du-forum-arles-at-night-the.jpg',fallback:'assets/vibes/human/warm-tension-painting.webp',caption:'Café Terrace at Night (1888)',creator:'Vincent van Gogh',sourceUrl:'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Vincent-van-gogh-cafe-terrace-on-the-place-du-forum-arles-at-night-the.jpg/960px-Vincent-van-gogh-cafe-terrace-on-the-place-du-forum-arles-at-night-the.jpg',license:'Public domain'},
      {kind:'photo',role:'Last song',src:'assets/vibes/human/warm-orange-flower.webp',caption:'Colour, just before dawn',creator:'Be-You human-art contributor',license:'Contributor-supplied image'}
    ],
    '3':[
      {kind:'photo',role:'Atmosphere',src:'https://images.unsplash.com/photo-1741340418533-8e6b487f3920?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/human/wonder-mountain-sunset.webp',caption:'Pink sunset over snowy alpine mountains',creator:'Francesco Ungaro',sourceUrl:'https://unsplash.com/photos/dramatic-sunset-over-snowy-mountains-and-lake-VwEDsOKoQtw',license:'Unsplash License'},
      {kind:'photo',role:'An adventure',src:'https://images.unsplash.com/photo-1594832512784-dbd688e0572e?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/human/wonder-mountain-hike.webp',caption:'Red jacket on an alpine ridge',creator:'Luca Massimilian',sourceUrl:'https://unsplash.com/photos/person-in-red-jacket-standing-on-rock-mountain-during-daytime-NCFCbcNVSVQ',license:'Unsplash License'},
      {kind:'photo',role:'Food for the road',src:'https://images.unsplash.com/photo-1767747909245-cb4d4841a321?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/sunday-picnic.webp',caption:'Strawberries, croissants and a meadow picnic',creator:'Dina Makhmutova',sourceUrl:'https://unsplash.com/photos/picnic-blanket-with-food-and-drinks-in-grassy-field-XlUqWzW_pR8',license:'Unsplash License'},
      {kind:'photo',role:'Painting',src:'https://commons.wikimedia.org/wiki/Special:FilePath/Cezanne_mont-sainte-victoire.jpg?width=1280',fallback:'assets/vibes/human/play-lemons.webp',caption:'Mont Sainte-Victoire',creator:'Paul Cézanne',sourceUrl:'https://commons.wikimedia.org/wiki/Special:FilePath/Cezanne_mont-sainte-victoire.jpg?width=1280',license:'Public domain'},
      {kind:'photo',role:'The long way home',src:'https://images.unsplash.com/photo-1633230329829-a52df5940e69?auto=format&fit=crop&w=1400&q=83',fallback:'assets/vibes/human/wonder-mountain-hike.webp',caption:'Mountain road twisting into the sunset',creator:'Will Truettner',sourceUrl:'https://unsplash.com/photos/a-winding-road-in-the-middle-of-a-mountain-range-HHwr5FZ_aE4',license:'Unsplash License'}
    ]
  };
  // Verified public-domain literary excerpts, credited to their authors.
  // Ambient links point to HUMAN-MADE CC BY tracks by named musicians on Free Music Archive.
  const VIBE_LITERATURE={
    '1':{quote:'The Soul selects her own Society —',author:'Emily Dickinson',work:'Poem 303'},
    '2':{quote:'I have loved the stars too fondly to be fearful of the night.',author:'Sarah Williams',work:'The Old Astronomer'},
    '3':{quote:'To travel hopefully is a better thing than to arrive.',author:'Robert Louis Stevenson',work:'El Dorado'}
  };
  const VIBE_AUDIO={
    '1':{title:'Whispers',artist:'Kjartan Abel',url:'https://commons.wikimedia.org/wiki/File:Whispers-by-Kjartan-Abel.ogg',stream:'https://commons.wikimedia.org/wiki/Special:FilePath/Whispers-by-Kjartan-Abel.ogg',license:'CC BY-SA 4.0'},
    '2':{title:'Freejazz',artist:'The Unknown Trio',url:'https://commons.wikimedia.org/wiki/File:The_Unknown_Trio_-_Freejazz.ogg',stream:'https://commons.wikimedia.org/wiki/Special:FilePath/The_Unknown_Trio_-_Freejazz.ogg',license:'CC BY 4.0'},
    '3':{title:'25 for 25',artist:'Kjartan Abel',url:'https://commons.wikimedia.org/wiki/File:25-for-25-by-Kjartan-Abel.ogg',stream:'https://commons.wikimedia.org/wiki/Special:FilePath/25-for-25-by-Kjartan-Abel.ogg',license:'CC BY-SA 4.0'}
  };
  const shortTwinExchange=id=>(VIBE_EXTRAS[id]||[]).find(x=>x.kind==='exchange')?.text||'';
  // Keep the conversational meaning intact while presenting each turn like a chat.
  function twinDateBubbles(id){
    const transcript=shortTwinExchange(id);
    return `<div class="vibe-twin-thread" role="group" aria-label="Twin Date conversation">${transcript.split('\n').filter(Boolean).map(line=>{
      const match=line.match(/^(Your Twin|Other Twin):\s*(.*)$/);
      if(!match)return `<p class="vibe-twin-unattributed">${e(line)}</p>`;
      const mine=match[1]==='Your Twin';
      return `<div class="vibe-twin-turn ${mine?'mine':'other'}"><span class="vibe-twin-speaker">${match[1]}</span><div class="vibe-twin-bubble">${e(match[2])}</div></div>`;
    }).join('')}</div>`;
  }

  // Editorial samples: the twin exchanges are illustrative, not logged conversations.
  const VIBE_EXTRAS={
    '1':[
      {kind:'sound',title:'Soundtrack',audio:VIBE_AUDIO['1'],text:'An unhurried midnight soundtrack.'},
      {kind:'activity',text:'Sit somewhere quiet after the city has slowed down. Tell each other a story you rarely tell.'},
      {kind:'exchange',text:'Your Twin: Do you ever feel more yourself around someone you barely know?\nOther Twin: Sometimes. A stranger has no old version of you to compare you to.\nYour Twin: That sounds either wonderful or terrifying.\nOther Twin: Maybe it should be a little of both.\nYour Twin: I could sit with that answer for a while.\nOther Twin: Good. I dislike rushing the interesting bits.'}
    ],
    '2':[
      {kind:'sound',title:'Soundtrack',audio:VIBE_AUDIO['2'],text:'Something with a pulse, for the walk after dinner.'},
      {kind:'activity',text:'A live-music night that runs late, followed by street food and an argument about which song was best.'},
      {kind:'exchange',text:'Other Twin: I have a controversial opinion about dancing.\nYour Twin: That it should be compulsory?\nOther Twin: That the terrible dancers are having the most fun.\nYour Twin: You are absolutely right, and I resent how quickly you convinced me.\nOther Twin: Then we already agree on our first bad decision.\nYour Twin: One dance. Then a proper conversation.'}
    ],
    '3':[
      {kind:'sound',title:'Soundtrack',audio:VIBE_AUDIO['3'],text:'A track for open windows and leaving the map behind.'},
      {kind:'activity',text:'Pick a train stop neither person knows, bring snacks, and see what is worth exploring.'},
      {kind:'exchange',text:'Your Twin: The train leaves in nine minutes. We have no plans.\nOther Twin: That is an excellent plan. Do you have snacks?\nYour Twin: I have an apple and a questionable sandwich.\nOther Twin: We will survive. Where do we get off?\nYour Twin: Third station. Unless we see something interesting first.\nOther Twin: Deal. But you are responsible for getting us home.'}
    ]
  };
  const mediaFor=v=>(VIBE_MEDIA[v.id]||[]);
  let galleryOpen=false, consentTarget=null;
  const PHOTO_POOL = [
    {id:'photo-01',src:'assets/people/portrait-01.webp',presentation:'m',hair:'red',face:'classic',style:'casual'},
    {id:'photo-02',src:'assets/people/portrait-02.webp',presentation:'f',hair:'dark',face:'soft',style:'casual'},
    {id:'photo-03',src:'assets/people/portrait-03.webp',presentation:'m',hair:'dark',face:'angular',style:'outdoors'},
    {id:'photo-04',src:'assets/people/portrait-04.webp',presentation:'f',hair:'dark',face:'soft',style:'creative'},
    {id:'photo-05',src:'assets/people/portrait-05.webp',presentation:'m',hair:'dark',face:'soft',style:'classic'},
    {id:'photo-06',src:'assets/people/portrait-06.webp',presentation:'f',hair:'blonde',face:'angular',style:'sporty'},
    {id:'photo-07',src:'assets/people/portrait-07.webp',presentation:'m',hair:'dark',face:'oval',style:'casual'},
    {id:'photo-08',src:'assets/people/portrait-08.webp',presentation:'f',hair:'dark',face:'oval',style:'outdoors'},
    {id:'photo-09',src:'assets/people/portrait-09.webp',presentation:'m',hair:'brown',face:'angular',style:'outdoors'},
    {id:'photo-10',src:'assets/people/portrait-10.webp',presentation:'f',hair:'dark',face:'soft',style:'creative'},
    {id:'photo-11',src:'assets/people/portrait-11.webp',presentation:'m',hair:'dark',face:'angular',style:'creative'},
    {id:'photo-12',src:'assets/people/portrait-12.webp',presentation:'f',hair:'brown',face:'soft',style:'outdoors'},
    {id:'photo-13',src:'assets/people/portrait-13.webp',presentation:'f',hair:'red',face:'angular',style:'urban'},
    {id:'photo-14',src:'assets/people/portrait-14.webp',presentation:'m',hair:'dark',face:'angular',style:'classic'},
    {id:'photo-15',src:'assets/people/portrait-15.webp',presentation:'f',hair:'dark',face:'soft',style:'casual'},
    {id:'photo-16',src:'assets/people/portrait-16.webp',presentation:'m',hair:'blonde',face:'angular',style:'outdoors'},
    {id:'photo-17',src:'assets/people/portrait-17.webp',presentation:'f',hair:'dark',face:'oval',style:'casual'},
    {id:'photo-18',src:'assets/people/portrait-18.webp',presentation:'m',hair:'brown',face:'soft',style:'outdoors'},
    {id:'photo-19',src:'assets/people/portrait-19.webp',presentation:'f',hair:'blonde',face:'oval',style:'creative'},
    {id:'photo-20',src:'assets/people/portrait-20.webp',presentation:'m',hair:'dark',face:'soft',style:'casual'},
    {id:'photo-21',src:'assets/people/portrait-21.webp',presentation:'f',hair:'dark',face:'oval',style:'classic'},
    {id:'photo-22',src:'assets/people/portrait-22.webp',presentation:'m',hair:'brown',face:'angular',style:'classic'},
    {id:'photo-23',src:'assets/people/portrait-23.webp',presentation:'f',hair:'dark',face:'angular',style:'creative'},
    {id:'photo-24',src:'assets/people/portrait-24.webp',presentation:'m',hair:'brown',face:'soft',style:'casual'},
    {id:'photo-25',src:'assets/people/portrait-25.webp',presentation:'m',hair:'dark',face:'soft',style:'casual'},
    {id:'photo-26',src:'assets/people/portrait-26.webp',presentation:'f',hair:'brown',face:'soft',style:'casual'},
    {id:'photo-27',src:'assets/people/portrait-27.webp',presentation:'m',hair:'dark',face:'oval',style:'outdoors'},
    {id:'photo-28',src:'assets/people/portrait-28.webp',presentation:'f',hair:'dark',face:'soft',style:'creative'},
    {id:'photo-29',src:'assets/people/portrait-29.webp',presentation:'m',hair:'blonde',face:'angular',style:'casual'},
    {id:'photo-30',src:'assets/people/portrait-30.webp',presentation:'f',hair:'dark',face:'oval',style:'urban'},
    {id:'photo-31',src:'assets/people/portrait-31.webp',presentation:'f',hair:'red',face:'soft',style:'casual'},
    {id:'photo-32',src:'assets/people/portrait-32.webp',presentation:'m',hair:'dark',face:'angular',style:'classic'},
    {id:'photo-33',src:'assets/people/portrait-33.webp',presentation:'f',hair:'dark',face:'soft',style:'classic'},
    {id:'photo-34',src:'assets/people/portrait-34.webp',presentation:'m',hair:'dark',face:'angular',style:'sporty'},
    {id:'photo-35',src:'assets/people/portrait-35.webp',presentation:'f',hair:'blonde',face:'oval',style:'outdoors'},
    {id:'photo-36',src:'assets/people/portrait-36.webp',presentation:'m',hair:'dark',face:'angular',style:'urban'}
  ];
  const PHOTO_DAILY_COUNT = 12;
  function sampleHash(value){let h=2166136261;for(const c of String(value)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return (h>>>0)/4294967295}
  function applicablePhotos(){const seeking=store.basic.intent==='friends'?'all':store.basic.seeking;if(seeking==='women')return PHOTO_POOL.filter(p=>p.presentation==='f');if(seeking==='men')return PHOTO_POOL.filter(p=>p.presentation==='m');return PHOTO_POOL}
  function visualRatingHistory(){return store.ratings.filter(r=>r.source==='synthetic-photo'&&r.attributes)}
  function imagePreferenceScore(person,history){
    // A transparent small adaptive ranking algorithm, not face analysis or a trained model.
    let sum=0;
    for(const key of ['hair','face','style']){
      const relevant=history.filter(r=>r.attributes[key]===person[key]);
      const positive=relevant.reduce((n,r)=>n+(r.rating==='like'?1:r.rating==='unsure'?.5:0),0);
      const smoothed=(1+positive)/(2+relevant.length); // Beta(1,1) smoothed preference
      sum+=(smoothed-.5)/3;
    }
    // User-selected tags make attribute feedback more informative than a bare like;
    // only hair/face/style are represented in this small, synthetic image library.
    for (const r of history) {
      if (r.rating!=='like'||!Array.isArray(r.tags)) continue;
      for (const [tag,key] of [['hair','hair'],['face','face'],['style','style']]) {
        if (r.tags.includes(tag)&&r.attributes[key]===person[key]) sum+=0.07;
      }
    }
    return sum;
  }
  function dailyVisualPlan(){
    const day=today(),eligible=applicablePhotos();
    if(!store.visualPlans||typeof store.visualPlans!=='object')store.visualPlans={};
    const cached=store.visualPlans[day];
    if(Array.isArray(cached)&&cached.length&&cached.every(id=>eligible.some(p=>p.id===id)))return cached;
    const history=visualRatingHistory();const seen=new Set(history.map(r=>r.candidate));
    // A balanced mix of exploration and modest feedback-driven exploitation.
    // Avoid showing previously rated candidates until the pool is exhausted.
    let pool=eligible.filter(p=>!seen.has(p.id));
    if(pool.length<PHOTO_DAILY_COUNT)pool=eligible.slice();
    const scored=pool.map(p=>({p,score:imagePreferenceScore(p,history),noise:sampleHash(day+p.id)}));
    const explore=scored.slice().sort((a,b)=>b.noise-a.noise).slice(0,Math.min(5,scored.length));
    const chosen=explore.slice(),taken=new Set(chosen.map(x=>x.p.id));
    const exploit=scored.filter(x=>!taken.has(x.p.id)).sort((a,b)=>(b.score+.14*b.noise)-(a.score+.14*a.noise));
    chosen.push(...exploit.slice(0,Math.max(0,PHOTO_DAILY_COUNT-chosen.length)));
    const result=chosen.slice(0,PHOTO_DAILY_COUNT).map(x=>x.p.id);
    store.visualPlans[day]=result;
    save();return result;
  }
  function activeVisualCandidate(){const plan=dailyVisualPlan(),done=calibrationToday().length;return PHOTO_POOL.find(p=>p.id===plan[done])||null}
  function visualSummary(){const history=visualRatingHistory();
    const reasons={};for(const r of history)if(r.rating==='like')for(const tag of (r.tags||[])) reasons[tag]=(reasons[tag]||0)+1;
    const top=Object.entries(reasons).sort((a,b)=>b[1]-a[1]).slice(0,3).filter(([,n])=>n>=2);
    const tagNames=Object.fromEntries(PHOTO_FEEDBACK_TAGS);
    if(top.length)return `You mentioned ${top.map(([tag,n])=>`${tagNames[tag]||tag} (${n})`).join(', ')} on liked photos. This reflects what you selected, not an AI diagnosis.`;
    if(history.length<5)return 'Still exploring;  your ratings and optional tags will guide future examples.';
    let best=null;for(const key of ['hair','face','style']){for(const value of [...new Set(history.map(r=>r.attributes[key]))]){const subset=history.filter(r=>r.attributes[key]===value);if(subset.length<2)continue;const score=(1+subset.reduce((n,r)=>n+(r.rating==='like'?1:r.rating==='unsure'?.5:0),0))/(2+subset.length);if(!best||score>best.score)best={key,value,score};}}
    return best?`Very tentative pattern: ${best.value} ${best.key} appeared in several appealing examples. Swipe feedback is not proof a feature caused attraction.`:'Not enough repeated examples yet to infer reliable preferences.';
  }
  const focusMap={hair:['Short & textured','Shoulder-length waves','Long & straight','Curly volume','Closely cropped','Soft fringe'],face:['Soft rounded contours','Defined cheekbones','Angular profile','Oval contours','Wider jaw','Heart-shaped outline'],style:['Relaxed outdoors','Tailored minimal','Creative vintage','Sporty casual','Warm earth tones','Bold modern'],build:['Slender silhouette','Athletic silhouette','Broad silhouette','Soft silhouette','Tall-looking proportions','Compact proportions'],tattoos:['No visible tattoos','Small illustrative tattoos','Statement sleeve','Minimal line art','Small hand design','Colour accents']};
  const calibrationSeeds=[
    {hair:0,face:0,style:0,build:0,tattoos:0,skin:'#ddbb9b',coat:'#718d7c',bg:'#d8e4d9'},
    {hair:1,face:1,style:1,build:1,tattoos:1,skin:'#a47859',coat:'#9b8183',bg:'#e3d4d4'},
    {hair:2,face:2,style:2,build:2,tattoos:0,skin:'#c49774',coat:'#8b92ab',bg:'#cfd7e1'},
    {hair:3,face:3,style:3,build:3,tattoos:2,skin:'#764a36',coat:'#b4987d',bg:'#e8dccb'},
    {hair:4,face:4,style:4,build:4,tattoos:3,skin:'#efc3a4',coat:'#657875',bg:'#cfdbd8'},
    {hair:5,face:5,style:5,build:5,tattoos:0,skin:'#b38869',coat:'#8f84a1',bg:'#ddd7e4'},
    {hair:2,face:4,style:2,build:1,tattoos:1,skin:'#cfaa83',coat:'#8b9c83',bg:'#e0e8db'},
    {hair:0,face:3,style:4,build:2,tattoos:0,skin:'#86593f',coat:'#b6a6a0',bg:'#e5d8d1'},
    {hair:3,face:1,style:0,build:3,tattoos:3,skin:'#e7c6ab',coat:'#879e98',bg:'#dfebe5'},
    {hair:1,face:5,style:1,build:5,tattoos:2,skin:'#b58c6d',coat:'#9c8e83',bg:'#dfddd5'},
    {hair:4,face:2,style:3,build:4,tattoos:1,skin:'#ac795d',coat:'#688b99',bg:'#cedfe3'},
    {hair:5,face:0,style:5,build:0,tattoos:0,skin:'#deb394',coat:'#a78f9f',bg:'#e3d6df'}
  ];
  const icon = (s) => `<span aria-hidden="true">${s}</span>`;
  function notice(text){const t=document.getElementById('toast');t.textContent=text;t.hidden=false;clearTimeout(notice._timer);notice._timer=setTimeout(()=>t.hidden=true,3600)}
  async function api(path, payload){
    if(!LOCAL) throw Error('A connected AI service is not available on this site.');
    const options=payload===undefined ? {cache:'no-store'} : {method:'POST',headers:{'Content-Type':'application/json','X-BeYou-Local':'1'},body:JSON.stringify(payload)};
    const resp=await fetch(path,options);const data=await resp.json();if(!resp.ok)throw Error(data.error||`HTTP ${resp.status}`);return data;
  }
  function consentGate(next){
    consentTarget=next;
    document.getElementById('modal-root').innerHTML=`<div class="modal-scrim" data-dismiss="consent"><section class="consent-modal" role="dialog" aria-modal="true" aria-labelledby="consent-modal-title"><div class="row spread"><div class="eyebrow">CONSENT GUIDELINES</div><button class="modal-x" data-action="close-modal" aria-label="Close">×</button></div><h2 id="consent-modal-title">Respect comes first.</h2><p>Online or in person: be honest, kind and respectful. No pressure, no entitlement, no pushing past a boundary.</p><p>Sexual consent must be clear, mutual and ongoing. Anyone can change their mind at any time.</p><label class="inline-check consent-confirm"><input type="checkbox" id="consent-gate-check"><span>I understand these guidelines and agree to respect other people's boundaries.</span></label><button class="btn" id="consent-gate-continue" data-action="accept-consent" disabled>Continue</button></section></div>`;
  }
  function setRoute(next){
    const openingTwin=next==='twin';
    // Normal Messages navigation opens the inbox list; explicit Twin links open that chat.
    if(openingTwin){selectedInbox='twin';inboxOpen=true;next='messages';}
    else if(next==='messages')inboxOpen=false;
    if(next==='messages'&&inboxOpen&&selectedInbox==='twin'&&!store.twinPrivacyAcknowledged&&LOCAL){showTwinPrivacyGate();return;}
    if(next==='discover')next='studio';
    else if(next==='vibes')next=canExploreVibes()?'discover':'studio';
    if(store.onboardComplete&&!store.consentAcknowledged&&['discover','studio'].includes(next)){consentGate(next);return;}
    clearInterval(restoredQuoteTimer);restoredQuoteTimer=null;
    if(next!=='studio'){clearInterval(studioInterval);studioInterval=null;studioReviewOpen=false;const overlay=document.querySelector('#modal-root .studio-overlay');if(overlay)overlay.remove();}
    if(next==='studio'&&route!=='studio'){
      if(!store.studioStartedAt)store.studioStartedAt=Date.now();
      abstractStudio=1;studioEditing=false;studioReviewOpen=false;studioIndex=0;save();
    }
    if(next==='discover')prepareDailyDemo();
    if(next!=='discover'&&galleryOpen){document.getElementById('modal-root').innerHTML='';galleryOpen=false;}
    route=next;render();window.scrollTo(0,0);
    // Discovery opens directly; the explanatory modal is available from Preferences.
  }
  function nav(){
    const items=[['messages','Messages'],['studio','Discover'],['preferences','Preferences']];
    const active=route==='twin'?'messages':(route==='discover'?'studio':route);
    document.getElementById('main-nav').innerHTML=items.map(([key,label])=>`<button class="nav-btn ${active===key?'active':''}" data-route="${key}">${label}</button>`).join('');
    const actions=document.getElementById('header-actions');
    if(actions){
      if(route==='home'){
        actions.className='top-actions home-header-actions';
        actions.removeAttribute('aria-hidden');
        actions.innerHTML='<button class="small-link" data-action="clear-browser">Delete data</button><button class="small-link" data-action="open-privacy">Privacy</button>';
      } else {
        actions.className='top-actions header-art';
        actions.setAttribute('aria-hidden','true');
        actions.innerHTML='<img src="assets/art/be-you-corner-v11.svg" width="124" height="88" alt="">';
      }
    }
    const env=document.getElementById('environment-label');if(env)env.textContent='Be-You';
    document.getElementById('footer-status').textContent='Human connection · 18+';
  }
  function render(){nav();if(route==='home')return renderHome();if(route==='onboard')return renderOnboard();if(route==='studio')return renderStudio();if(route==='twin')return renderTwin();if(route==='discover')return renderDiscover();if(route==='messages')return renderMessages();if(route==='safe')return renderBeSafe();if(route==='preferences')return renderPreferences();setRoute('home')}
  function renderHome(){
    clearInterval(restoredQuoteTimer);
    app.innerHTML=`<div class="restored-home page-enter"><section class="heritage-hero"><div class="hero-copy"><p class="want" style="font-size:clamp(2rem, 5vw, 4rem)">I want</p><h1 id="authLine" aria-live="polite"></h1><p class="catchphrase">Show people the Real <i>You</i>.</p><div class="hero-actions"><button class="btn heritage-cta" data-action="intro">Be-You <span aria-hidden="true">→</span></button></div></div><div class="heritage-abstract" aria-hidden="true"><img src="${artPath(nextAbstract())}" alt="" width="600" height="420"></div><div class="hero-side"><span id="authCount">01 / 04</span><span class="side-line"></span></div></section>${LOCAL&&backendState?.started?'<div class="heritage-resume"><button class="btn outline small" data-action="resume-twin">Continue with my existing Twin</button></div>':''}</div>`;
    startRestoredAuthenticity();
  }
  function showIntro(){
    document.getElementById('modal-root').innerHTML=`<div class="modal-scrim" data-dismiss="intro">
      <section class="v28-intro" role="dialog" aria-modal="true" aria-labelledby="intro-title">
        <button class="modal-x v28-close" data-action="close-modal" aria-label="Close introduction">×</button>
        <h2 id="intro-title">Connection first. Photos later.</h2>
        <p class="intro-premise">A little like <i>Love Is Blind</i>. Would you wanna meet someone who might be a great match before seeing their photo?</p>
        <ol class="v28-steps">
          <li><span class="v28-symbol" aria-hidden="true">✦</span><div><strong>Meet your Twin</strong><p>Your Twin is an AI you can talk to. Share as much or as little as you like, in your own words.</p></div></li>
          <li><span class="v28-symbol" aria-hidden="true">♡</span><div><strong>Explore connections</strong><p>In a virtual date, your Twin shares selected details only with the other Twin to explore compatibility and attraction.</p></div></li>
          <li><span class="v28-symbol" aria-hidden="true">◈</span><div><strong>Swipe the vibe</strong><p>When two Twins seem to click, we pick five human-made artworks and one song to capture the vibe. Would you meet?</p></div></li>
          <li><span class="v28-symbol" aria-hidden="true">✧</span><div><strong>Chat and meet</strong><p>Match, chat, plan a date and share photos when you’re ready.</p></div></li>
        </ol>
        <button class="btn v28-meet" data-action="intro-maja">Meet Maja · See an example →</button>
        <button class="small-link v28-more" data-action="intro-meet">Skip to my Twin</button>
      </section></div>`;
  }
  const majaPanels = [
    {
      title: 'Meet Maja',
      copy: 'Maja starts with one thing she loves.',
      turns: [['Her Twin', 'What should I call you?'], ['Maja', 'Maja!'], ['Her Twin', 'Hi Maja. What’s your idea of a good night out?'], ['Maja', 'A tiny jazz club. Somewhere we can stay for one more song.']],
      next: 'See the virtual date'
    },
    {
      title: 'The Twins go on a virtual date',
      copy: 'Maja’s Twin meets Alex’s Twin. Here’s a moment from their simulated conversation.',
      turns: [['Maja’s Twin', 'The band starts in five. Front row or tucked away in the back?'], ['Alex’s Twin', 'Back table. Close enough to hear the bass and still talk.']],
      next: 'See what Maja gets'
    },
    {
      title: 'Would she meet Alex?',
      copy: 'Five human-made artworks and a song give Maja a feel for the connection. An evening walk and a jazz track catch her attention.',
      image: 'assets/vibes/human/warm-twilight-walk.webp',
      match: 'Maja taps Interested. Alex does too. Now they can chat.',
      turns: [['Maja', 'Know a place with a good back table?'], ['Alex', 'I do! Friday at eight?']]
    }
  ];
  function showMajaExample(index = 0){
    const panel = majaPanels[index];
    if (!panel) return;
    const turns = panel.turns.map(([who, words], i) =>
      `<div class="maja-example-turn ${i % 2 ? 'mine' : ''}"><b>${e(who)}</b><span>${e(words)}</span></div>`
    ).join('');
    document.getElementById('modal-root').innerHTML = `<div class="modal-scrim"><section class="v28-intro maja-example" role="dialog" aria-modal="true" aria-labelledby="maja-title" aria-describedby="maja-progress">
      <button class="modal-x v28-close" data-action="close-modal" aria-label="Close example">×</button>
      <p class="maja-caption" id="maja-progress">Fictional example · ${index + 1} of ${majaPanels.length}</p>
      <h2 tabindex="-1" id="maja-title">${e(panel.title)}</h2>
      <p class="maja-example-caption">${e(panel.copy)}</p>
      ${panel.image ? `<img class="maja-example-image" src="${panel.image}" alt="A photograph from the evening walk collection"><p class="maja-example-caption">${e(panel.match)}</p>` : ''}
      ${turns}
      <button class="btn v28-meet" data-action="${panel.next ? 'intro-maja' : 'intro-meet'}" data-index="${index + 1}">${e(panel.next || 'Meet my Twin')} →</button>
      <button class="small-link v28-more" data-action="${index ? 'intro-maja' : 'intro'}" data-index="${index - 1}">${index ? 'Back' : 'Back to overview'}</button>
    </section></div>`;
    document.getElementById('maja-title').focus();
  }
  function renderIntro(){
    const s=originalSlides[introIndex];
    const isOverview=introIndex===0;
    const isFinal=introIndex===originalSlides.length-1;
    const heading=isOverview?'':`<span class="heritage-slide-number">${introIndex}.</span><span class="heritage-slide-label">${e(s.label.replace(/^\d+\s*[·.:-]\s*/,''))}</span>`;
    const body=isOverview?`<ol class="be-you-step00-text">
      <li><span class="step00-number">1</span><span>Talk to your Twin</span></li>
      <li><span class="step00-number">2</span><span>Virtual twin dates</span></li>
      <li><span class="step00-number">3</span><span>Swipe the vibe</span></li>
      <li><span class="step00-number">4</span><span>Chat and meet</span></li>
    </ol>`:'';
    const footerActions=isFinal?`<div class="intro-end-actions"><button class="btn" data-action="intro-meet">Meet your twin</button></div>`:'';
    const arrowControls=`<button type="button" class="intro-footer-arrow intro-footer-prev" data-action="intro-back" aria-label="Previous introduction page" ${isOverview?'disabled':''}>‹</button>`;
    const nextArrow=`<button type="button" class="intro-footer-arrow intro-footer-next" data-action="intro-next" aria-label="Next introduction page" ${isFinal?'disabled':''}>›</button>`;
    const introDots=`<div class="dots intro-clickable-dots" role="group" aria-label="Introduction pages">${originalSlides.map((_,i)=>`<button type="button" class="intro-step-dot ${i===introIndex?'active':''}" data-action="intro-go" data-index="${i}" aria-label="Go to introduction page ${i+1} of ${originalSlides.length}" ${i===introIndex?'aria-current="step"':''}></button>`).join('')}</div>`;
    document.getElementById('modal-root').innerHTML=`<div class="modal-scrim heritage-modal-scrim" data-dismiss="intro">
      <section class="intro-modal heritage-intro" role="dialog" aria-modal="true" aria-labelledby="intro-title" aria-roledescription="carousel">
        <div class="modal-header intro-v9-header"><button class="modal-x" data-action="close-modal" aria-label="Close introduction">×</button></div>
        <div class="heritage-slide-layout ${isOverview?'step00-text-only':'intro-compact-step'}" data-intro-swipe tabindex="0" aria-label="Introduction, page ${introIndex+1} of ${originalSlides.length}. Tap left or right to navigate.">
          <div class="intro-tap-zone left" data-action="intro-back" aria-hidden="true"></div><div class="intro-tap-zone right" data-action="intro-next" aria-hidden="true"></div>
          <div class="heritage-slide-content">
            ${isOverview?`<h2 id="intro-title" class="heritage-slide-title">${e(s.title)}</h2>`:`<h2 id="intro-title" class="heritage-slide-heading">${heading}</h2>`}
            <p class="heritage-slide-copy">${e(s.copy)}</p>${body}
          </div>
          ${isOverview?'':`<div class="slide-visual intro-storyboard" aria-label="Illustration of the app experience">${originalSlideVisual(introIndex)}</div>`}
        </div>
        <div class="modal-footer intro-minimal-footer"><div class="intro-progress">${arrowControls}${introDots}${nextArrow}</div>${footerActions}</div>
      </section></div>`;
  }
  function goMeetTwin(){document.getElementById('modal-root').innerHTML='';store.stage=0;store.onboardComplete=true;selectedInbox='twin';save();if(!store.twinPrivacyAcknowledged){showTwinPrivacyGate();return;}setRoute('twin');}
  const fields=(group,key,label,type='text',opts={},full=false)=>{const val=store[group]?.[key]??'';let input;if(type==='select'){input=`<select data-group="${group}" name="${key}">${Object.entries(opts).map(([v,n])=>`<option value="${e(v)}" ${String(val)===v?'selected':''}>${e(n)}</option>`).join('')}</select>`}else if(type==='textarea'){input=`<textarea data-group="${group}" name="${key}" placeholder="${e(opts.placeholder||'')}" rows="3">${e(val)}</textarea>`}else input=`<input data-group="${group}" name="${key}" type="${type}" value="${e(val)}" placeholder="${e(opts.placeholder||'')}" ${opts.min?`min="${opts.min}"`:''} ${opts.max?`max="${opts.max}"`:''}>`;return `<label class="form-field ${full?'full':''}"><span>${e(label)}</span>${input}${opts.note?`<small>${e(opts.note)}</small>`:''}</label>`};
  const stepTitles=[['A little about you.','The basics help us understand who might be relevant. Nothing needs to sound impressive.'],['Tell me who you are.','Five starting points, not a personality test. Answer in your own words. Skip anything you don’t want to share.'],['Your type. Your terms.','Attraction matters too. Describe your preferences, non-negotiables, and where you’re flexible.'],['Explore what catches your eye.',''],['The ways you love.','What feels natural when you give and receive affection? Choose as many as you like.'],['Add photos','Optional photos for twin-assisted attraction matching. You can change them any time.']];
  function renderOnboard(){const n=Math.min(5,store.stage||0),meta=stepTitles[n];app.innerHTML=`<div class="wrap-narrow onboard-layout page-enter"><div class="eyebrow">YOUR FIRST CHAPTER · ${n+1} OF 6</div><div class="stepper">${Array.from({length:6},(_,i)=>`<i class="${i<=n?'done':''}"></i>`).join('')}</div><div class="onboard-title"><h2>${meta[0]}</h2>${meta[1]?`<p>${meta[1]}</p>`:''}</div><div class="onboard-form">${n===0?basicForm():n===1?deeperForm():n===2?physicalForm():n===3?calibrationForm():n===4?affectionOnboardForm():photoUploadForm()}${n!==3?`<div class="onboard-actions"><button class="btn outline" data-action="step-back" ${n===0?'disabled':''}>← Back</button><button class="btn" data-action="${n===5?'complete-onboard':'step-next'}">${n===5?(editingPhotosFromTwin?'Save & return to My Twin →':'Explore chemistry →'):'Continue →'}</button></div>`:`<div class="onboard-actions"><button class="btn outline" data-action="step-back">← Back</button><button class="btn soft" data-action="skip-calib">Continue to affection →</button></div>`}</div></div>`}
  function affectionOnboardForm(){return `<div class="affection-onboard"><p class="note">You can revisit these answers in My Twin.</p>${affectionControls('give','How I show affection','What do you naturally do to show someone you care?')}${affectionControls('receive','How I like to receive affection','What makes you feel appreciated or loved?')}</div>`}
  function photoUploadForm(){return `<section class="private-photo-upload"><p>These pictures are intended to be viewed by AI twins for attraction matching, not shown publicly to other users. You can change them any time. <strong>For now, this frontend saves previews only in this browser; it does not yet send photos to a matching model.</strong></p><label class="photo-upload-button">Add photos <input id="private-photo-input" type="file" accept="image/png,image/jpeg,image/webp" multiple></label><div class="private-photo-grid">${store.privatePhotos.map((src,i)=>`<div class="private-photo-item"><img src="${src}" alt="Private photo ${i+1}"><button type="button" data-action="remove-private-photo" data-index="${i}" aria-label="Remove private photo ${i+1}">×</button></div>`).join('')}</div><p class="tiny">Optional · up to 5 photos · saved locally in this browser, not encrypted.</p></section>`}
  function basicForm(){return `<div class="form-grid">${fields('basic','name','What should I call you?','text',{placeholder:'First name or nickname'})}${fields('basic','age','Age (18+)','number',{min:18,max:100,placeholder:'30'})}${fields('basic','city','City / area','text',{placeholder:'Lund'})}${fields('basic','gender','I identify as','select',{'':'Prefer not to say','woman':'Woman','man':'Man','nonbinary':'Non-binary','other':'Another description'})}${fields('basic','seeking','Interested in meeting','select',{'':'Still exploring','women':'Women','men':'Men','all':'People of any gender','other':'Other / prefer to describe'})}${fields('basic','intent','What are you looking for?','select',{'':'Still figuring it out','long-term':'A long-term relationship','relationship':'A relationship, open to seeing where it goes','casual':'Something casual','friends':'Friendship first'})}<div class="form-field full"><div class="note">Your answers stay in this browser unless you choose to share them with your local twin.</div></div></div>`}
  function deeperForm(){return `<div class="question-cards">${questionFields.map((q,i)=>`<div class="question-card"><span class="qnum">0${i+1}</span><label class="form-field"><span>${e(q.label)}</span><p>${e(q.help)}</p><textarea data-group="deep" name="${q.key}" id="deep-${q.key}" placeholder="${e(q.hint)}">${e(store.deep[q.key]||'')}</textarea><button type="button" class="voice-answer-btn" data-action="dictate" data-target="deep-${q.key}" aria-label="Speak your answer to ${e(q.label)}">🎙 Speak my answer</button></label></div>`).join('')}</div>`}
  function physicalForm(){return `<div class="stack"><div class="form-grid">${fields('physical','appearance','What do you find physically attractive?','textarea',{placeholder:'A smile, eyes, facial characteristics, hair, presentation, body type, style…'},true)}${fields('physical','limits','Any absolute dealbreakers or hard limits?','textarea',{placeholder:'Optional: a preference you know is essential'},true)}${fields('physical','flex','What are you flexible about?','textarea',{placeholder:'What matters less than the connection itself?'},true)}${fields('physical','expression','What makes attraction grow for you?','textarea',{placeholder:'Voice, gestures, confidence, how somebody carries themselves…'},true)}</div><section class="consent-acknowledgement" aria-labelledby="consent-basics-heading">
    <div class="section-label">REQUIRED FOR EVERYONE · CONSENT</div>
    <h3 id="consent-basics-heading">Consent makes connection possible.</h3>
    <p>Sexual consent must be <strong>freely given, informed, specific, ongoing, and reversible</strong>. No one owes another person intimacy. Silence, pressure, or being too impaired to choose are not consent. Check in, respect boundaries, and stop when someone withdraws consent.</p>
    <label class="inline-check consent-confirm"><input type="checkbox" id="consent-ack" ${store.consentAcknowledged?'checked':''} required><span>I understand these principles of consent and agree to respect other people's boundaries. <strong>Required to continue.</strong></span></label>
    </section><details class="details-block" ${store.adultOpen?'open':''} id="adult-details"><summary>Optional: intimacy & sexual compatibility <span class="tiny">Private choice</span></summary><div class="details-copy stack"><p class="tiny">For adults only. Skip any question. Intimate preferences can be highly personal. In this prototype, only answers you consent to save are kept in this browser (not encrypted); these answers are not automatically shared with other people. You can clear them at any time.</p><label class="inline-check"><input type="checkbox" id="adult-consent" ${store.adultConsent?'checked':''}>I choose to store optional intimate preferences in this browser for this prototype.</label><div class="form-grid" id="adult-fields" ${!store.adultConsent?'hidden':''}>${fields('adult','desire','How would you describe your sex drive?','select',{'':'Prefer not to say','low':'Lower','medium':'Medium / varies','high':'Higher','unsure':'Unsure / depends'})}${fields('adult','pace','What pace of intimacy feels comfortable?','select',{'':'Prefer not to say','slow':'Slow, with growing trust','context':'Depends on chemistry and trust','open':'Open to exploring earlier'})}${fields('adult','style','What kind of sexual dynamic do you enjoy or want to explore?','textarea',{placeholder:'Optional: tender, playful, rougher, dominant/submissive, sensual, adventurous…'},true)}${fields('adult','interests','Any consensual fantasies, kinks, or desires that matter to compatibility?','textarea',{placeholder:'Optional: BDSM, role play, restraint, impact play, specific dynamics, or none.'},true)}${fields('adult','boundaries','Any boundaries or absolute hard no’s?','textarea',{placeholder:'Optional. Consent and boundaries always come first.'},true)}${fields('adult','communication','What helps you feel safe and comfortable?','textarea',{placeholder:'Optional: communicating desires, check-ins, aftercare, STI discussions…'},true)}</div><button class="btn small outline" data-action="clear-adult" type="button">Clear intimate answers</button></div></details><div class="note">Physical preferences will ultimately be a separate part of the matching model; not a psychological diagnosis or a deduction from someone's photographs.</div></div>`}
  function calibrationToday(){return store.ratings.filter(r=>r.date===today()&&r.source==='synthetic-photo')}
  function renderAvatar(a,focus){const hairNum=a.hair%6, shape=a.face%6, skin=a.skin,coat=a.coat,bg=a.bg;
    const outlines=['M140 112 C140 74 160 54 200 54 C245 54 262 75 260 112 L250 185 C240 228 221 243 200 245 C179 243 160 228 151 185 Z','M142 120 Q143 57 202 51 Q260 58 259 122 L247 198 Q231 250 199 247 Q162 248 153 199 Z','M148 119 Q145 60 200 51 Q257 60 253 119 L248 183 Q230 242 201 254 Q166 242 152 181 Z','M139 120 Q143 56 200 52 Q257 56 261 120 Q259 205 217 240 Q183 254 155 218 Q143 198 139 120 Z','M130 126 Q135 59 200 52 Q267 59 270 126 L260 191 Q236 232 200 248 Q164 233 139 191 Z','M157 118 Q165 59 200 52 Q235 59 245 118 Q263 187 229 230 Q207 251 197 250 Q165 235 145 191 Z'];
    const hairPath=[`M140 125 Q125 69 161 48 Q202 25 249 51 Q270 73 262 128 Q250 93 231 85 Q199 101 167 86 Q153 96 140 125 Z`,`M143 123 Q120 57 174 38 Q250 20 261 102 L269 245 Q254 257 248 225 L249 113 Q231 78 205 90 Q171 100 143 123 L144 234 Q126 236 125 219 Z`,`M139 126 Q115 64 161 42 Q221 20 256 60 Q283 94 270 148 L264 273 L248 270 L255 120 Q246 93 228 87 Q178 93 147 120 L139 280 L121 268 Z`,`M138 122 Q111 105 127 74 Q117 37 151 42 Q169 17 192 33 Q221 17 238 40 Q276 39 269 84 Q296 107 259 130 Q245 86 222 91 Q190 101 162 88 Z`,`M142 120 Q139 78 177 62 Q211 49 239 68 Q260 85 258 118 Q236 88 201 92 Q168 91 142 120 Z`,`M132 128 Q115 69 153 40 Q180 25 208 38 Q241 23 265 61 Q278 105 261 136 Q232 94 204 101 L193 123 Q163 87 132 128 Z`][hairNum];
    const w=[116,137,160,148,170,125][a.build%6];const tattoo=a.tattoos?`<path d="M${90-(a.tattoos*2)} 343 q20 -22 26 0 q-16 15 -24 -3 M296 344 q18 -20 25 0" stroke="#70685f" stroke-width="3" fill="none" opacity=".7"/>`:'';
    return `<svg viewBox="0 0 400 480" role="img" aria-label="Illustrated, fictional adult appearance example" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="480" fill="${bg}"/><circle cx="307" cy="116" r="114" fill="#fff" opacity=".18"/><path d="M0 444 Q155 355 400 446 V480 H0Z" fill="#fff" opacity=".3"/><path d="M${200-w} 450 Q${200-w} 342 145 336 L170 304 H230 L255 336 Q${200+w} 345 ${200+w} 450Z" fill="${coat}"/><rect x="178" y="253" width="44" height="75" rx="22" fill="${skin}"/><path d="${outlines[shape]}" fill="${skin}"/><path d="${hairPath}" fill="#40382f"/><path d="M170 155 q12 -8 25 0 M211 155 q12 -8 25 0" stroke="#5a4439" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="183" cy="166" r="3.4" fill="#3c3936"/><circle cx="220" cy="166" r="3.4" fill="#3c3936"/><path d="M202 174 q-8 20 0 25" stroke="#a17762" stroke-width="3" fill="none"/><path d="M187 213 Q200 223 215 211" stroke="#ad685d" stroke-width="3" fill="none" stroke-linecap="round"/>${tattoo}${focus==='style'?`<circle cx="165" cy="340" r="7" fill="#dac3a8"/>`:''}<rect x="11" y="11" width="140" height="29" rx="15" fill="#fff" opacity=".86"/><text x="22" y="30" fill="#53675b" font-family="sans-serif" font-size="12">Illustrated example</text></svg>`
  }
  function calibrationForm(){
    const plan=(route==='messages'&&selectedInbox==='twin'?dailyVisualPlan().slice(0,10):dailyVisualPlan()),done=calibrationToday().length;
    if(done>=plan.length)return `<div class="calibration-finished"><h3>That’s all ten.</h3><p>You can revisit your choices later.</p><button class="btn" data-action="calibration-continue">Continue</button></div>`;
    const candidate=activeVisualCandidate();if(!candidate)return `<p>Could not load your image set.</p>`;
    const draft=store.photoDrafts[candidate.id]||{tags:[],note:'',optOut:false};
    return `<div class="visual-swiper visual-feedback-first simple-attraction">
      <div class="calibration-compact-head"><strong>What catches your eye?</strong></div>
      <div class="small-progress"><i style="width:${done/plan.length*100}%"></i></div>
      <div class="visual-swipe-card" data-swipe-photo="${e(candidate.id)}" tabindex="0" aria-label="Illustrative appearance photo. Swipe right if appealing, left if not.">
        <img src="${e(candidate.src)}" alt="Appearance example ${done+1}" draggable="false"><div class="photo-asset-error" role="alert" hidden>Photo unavailable.</div>
        <div class="synthetic-label">${done+1} / ${plan.length}</div></div>
      <div class="photo-feedback simple-tags"><div class="photo-feedback-head"><strong>Anything you like?</strong></div>
        <div class="photo-feedback-tags">${PHOTO_FEEDBACK_TAGS.map(([key,label])=>`<button type="button" class="photo-tag ${draft.tags?.includes(key)?'selected':''}" data-action="toggle-photo-tag" data-tag="${key}" aria-pressed="${draft.tags?.includes(key)?'true':'false'}">${e(label)}</button>`).join('')}</div>
        <input type="text" maxlength="240" data-photo-note="${e(candidate.id)}" aria-label="Optional note about what attracts you" placeholder="Write a short note (optional)" value="${e(draft.note||'')}">
      </div>
      <div class="visual-swipe-actions"><button type="button" class="swipe-circle swipe-no" data-action="rate" data-rating="pass" aria-label="No, swipe left">×</button><button type="button" class="swipe-circle swipe-maybe" data-action="rate" data-rating="unsure" aria-label="Not sure">?</button><button type="button" class="swipe-circle swipe-yes" data-action="rate" data-rating="like" aria-label="Yes, swipe right">♥</button></div>
    </div>`;
  }
  function inlineAttractionCard(){
    const plan=dailyVisualPlan().slice(0,10),done=calibrationToday().length;
    if(done>=plan.length)return `<div class="chat-attraction-finish">Thanks, that gives me a little more to go on. <button data-action="twin-close-calibration">Back to our conversation</button></div>`;
    const candidate=activeVisualCandidate();if(!candidate)return '<div class="twin-turn other"><div class="twin-bubble">I couldn’t load the next photo. We can keep talking.</div></div>';
    const draft=store.photoDrafts[candidate.id]||{tags:[],note:''};
    return `<section class="chat-attraction" aria-label="Attraction preferences, inside the conversation">
      <div class="chat-attraction-top"><strong>What catches your eye?</strong><span>${done+1} / ${plan.length}</span></div>
      <div class="chat-attraction-progress"><span style="width:${100*done/plan.length}%"></span></div>
      <div class="visual-swipe-card chat-attraction-photo" data-swipe-photo="${e(candidate.id)}" tabindex="0" aria-label="Swipe right if attracted, left if not">
        <img src="${e(candidate.src)}" alt="Person shown to explore attraction" draggable="false"><div class="photo-asset-error" role="alert" hidden>Photo unavailable</div>
      </div>
      <div class="chat-attraction-feedback"><span>Anything you like?</span><div class="chat-attraction-features">${PHOTO_FEEDBACK_TAGS.map(([key,label])=>`<button type="button" class="photo-tag ${draft.tags?.includes(key)?'selected':''}" data-action="toggle-photo-tag" data-tag="${key}" aria-pressed="${draft.tags?.includes(key)?'true':'false'}">${e(label)}</button>`).join('')}</div></div>
      <div class="chat-attraction-actions"><button class="swipe-circle swipe-no" data-action="rate" data-rating="pass" aria-label="No">×</button><button class="swipe-circle swipe-maybe" data-action="rate" data-rating="unsure" aria-label="Not sure">?</button><button class="swipe-circle swipe-yes" data-action="rate" data-rating="like" aria-label="Yes">♥</button></div>
      <button type="button" class="chat-attraction-stop" data-action="twin-close-calibration">Stop here and keep chatting</button>
    </section>`;
  }
  function validateStep(){if(store.stage===0){const age=Number(store.basic.age);if(!normalize(store.basic.name)){notice('Please enter a name or nickname.');return false}if(!Number.isFinite(age)||age<18||age>100){notice('This 18+ prototype requires a valid age.');return false}}if(store.stage===1&&!Object.values(store.deep).some(v=>normalize(v))){notice('Please share at least one answer so your twin has somewhere to begin.');return false}if(store.stage===2&&!store.consentAcknowledged){notice('Please acknowledge the consent principles to continue.');document.getElementById('consent-ack')?.focus();return false}return true}
  function advanceStep(){if(!validateStep())return;store.stage=Math.min(5,(store.stage||0)+1);save();render();window.scrollTo(0,0)}
  function completeOnboard(){store.onboardComplete=true;store.stage=5;save();if(editingPhotosFromTwin){editingPhotosFromTwin=false;setRoute('twin');return}setRoute('studio');if(LOCAL)startTwinBackground()}
  async function startTwinBackground(){if(!LOCAL||waiting)return;waiting=true;backendError='';const display=document.getElementById('studio-ai-status');if(display)display.textContent='Connecting your local twin…';try{const health=await api('/api/health');if(!health.ollama)throw Error('Open Ollama first.');if(!health.installed)throw Error(`Model ${health.model} not installed. Run ollama pull ${health.model}`);const state=await api('/api/state');if(!state.started){const d=store.deep;const meaning=[d.motives&&`Decisions: ${d.motives}`,d.closeness&&`Relationships: ${d.closeness}`,d.change&&`Personal change: ${d.change}`,d.worldview&&`Worldview: ${d.worldview}`].filter(Boolean).join('\n');await api('/api/start',{fields:{name:store.basic.name||'',interests:d.interests||'',meaning:meaning||'Learning about interests and personality',moment:d.story||'',connection:store.basic.intent||''}})}else await api('/api/start',{fields:{}});backendState=await api('/api/state');if(route==='twin')renderTwin();else if(route==='messages'&&selectedInbox==='twin')renderMessages();const live=document.getElementById('studio-ai-status');if(live)live.textContent='My Twin is ready.';}catch(err){backendError=err.message;const live=document.getElementById('studio-ai-status');if(live)live.textContent='Connection unavailable: '+backendError;}finally{waiting=false}}
  function studioDemoTick(){
    if(route!=='studio'){clearInterval(studioInterval);studioInterval=null;return;}
    const cta=document.getElementById('studio-demo-cta');
    const countdown=document.getElementById('studio-release-status');
    const open=releaseIsOpen();
    if(cta){cta.disabled=!canExploreVibes();cta.textContent='Explore matches';}
    if(countdown){
      countdown.innerHTML=open?"<strong>Today's connection release: 18:00</strong><span>Open now</span>":`<strong>Next release: Today 18:00</strong><span>${timeUntilRelease()}</span>`;
    }
    const message=document.getElementById('studio-brand-message');
    if(message){
      const idx=Math.floor((Date.now()-Number(store.studioStartedAt||Date.now()))/5100)%STUDIO_MESSAGES.length;
      const msg=STUDIO_MESSAGES[Math.max(0,idx)];
      if(message.dataset.headline!==String(idx)){
        message.classList.remove('studio-quote-in');
        message.innerHTML=`${e(msg[0])}<span class="serif">${e(msg[1])}</span>`;
        message.dataset.headline=String(idx);
        void message.offsetWidth;message.classList.add('studio-quote-in');
      }
    }
  }
  function renderStudio(){
    if(!store.studioStartedAt){store.studioStartedAt=Date.now();save();}
    const scene=SCENARIOS[studioIndex];
    const previewStatus=store.previewJudgments[studioIndex];
    // Five paired exchanges: all fictional, never drawn from a real user's private Twin conversation.
    const smallMoments=[
      {question:'Which city is overrated?',reply:'Depends. What are the criteria?',date:0},
      {question:'Can we get lost on purpose?',reply:'With a backup train ticket, yes.',date:1},
      {question:'Do you enjoy a good debate?',reply:'Only if we can laugh too.',date:2},
      {question:'Do you plan every journey?',reply:'I keep a little room for surprises.',date:1},
      {question:'Does disagreeing worry you?',reply:'Not if we stay curious.',date:2}
    ];
    const floating=smallMoments.map((moment,i)=>`<button type="button" class="studio-float studio-float-${i+1} ${store.previewJudgments[moment.date]?'studio-float-visited':''}" data-action="studio-open" data-index="${moment.date}" aria-label="Open virtual date conversation: ${e(SCENARIOS[moment.date].label)}">
        <span class="studio-float-label">Virtual Date</span>
        <span class="studio-float-dialogue"><span class="studio-float-bubble other">${e(moment.question)}</span><span class="studio-float-bubble mine">${e(moment.reply)}</span></span>
      </button>`).join('');
    const review=studioReviewOpen?`<div class="studio-overlay modal-scrim" data-dismiss="studio">
        <section class="studio-review-dialog studio-review-dialog-clean" role="dialog" aria-modal="true" aria-labelledby="studio-review-title">
          <div class="studio-review-dialog-head"><div><h2 id="studio-review-title">${e(scene.label)}</h2></div><button type="button" class="modal-x" data-action="studio-close" aria-label="Close this conversation">×</button></div>
          <div class="studio-review-scroll"><div class="studio-thread">${STUDIO_CONTEXTS[studioIndex].map(m=>`<div class="studio-turn ${m.side}"><span>${m.side==='mine'?'Your Twin':'Other Twin'}</span><div class="studio-message">${e(m.text)}</div></div>`).join('')}<div class="studio-turn other"><span>Other Twin</span><div class="studio-message">${e(scene.other)}</div></div><div class="studio-turn mine latest"><span>Your Twin</span><div class="studio-message">${e(store.previewNotes[studioIndex]&&previewStatus==='edit'?store.previewNotes[studioIndex]:scene.you)}</div></div></div>
          <div class="studio-check"><strong>Would your Twin say this?</strong></div>
          <div class="studio-response-actions"><button class="studio-edit" data-action="studio-no" aria-label="No, swipe left">× No</button><button class="studio-skip" data-action="studio-edit">✎ Edit</button><button class="studio-yes" data-action="studio-yes" aria-label="Yes, swipe right">♥ Yes</button></div>
          <div class="studio-editor" ${studioEditing?'':'hidden'}><label for="studio-editor-text">How would you actually reply?</label><textarea id="studio-editor-text" data-preview="${studioIndex}" placeholder="I'd probably say…">${e(store.previewNotes[studioIndex]||'')}</textarea><div class="studio-editor-buttons"><button class="btn small" data-action="studio-save">Save reply</button><button class="btn outline small" data-action="studio-cancel">Cancel</button></div></div>
          ${previewStatus?`<p class="studio-review-status">${previewStatus==='edit'?'Your version was saved in this browser.':previewStatus==='yes'?'Previously marked as representing you.':'Previously marked as not representing you.'}</p>`:''}
          </div>
        </section>
      </div>`:'';
    const headerHeight=Math.round(document.getElementById('topbar')?.getBoundingClientRect().height||110);
    app.innerHTML=`<div class="wrap processing-shell page-enter chemistry-v2 chemistry-v3 studio-v7 studio-v9" style="--studio-header-height:${headerHeight}px">
      <section class="studio-vibe-stage" aria-label="Explore illustrative virtual dates">
        ${floating}
        <div class="studio-vibe-center">
          <h1 class="studio-vibe-title">Swipe the Vibe.</h1>
          <div class="chemistry-art"><img src="assets/art/be-you-discovery-v10.svg" width="600" height="420" alt="Abstract Be-You artwork"></div>
          <h2 id="studio-brand-message" data-headline="0" class="chemistry-main-headline studio-quote-in">${e(STUDIO_MESSAGES[0][0])}<span class="serif">${e(STUDIO_MESSAGES[0][1])}</span></h2>
          <span class="studio-vibe-subtitle">Tap a virtual date.</span>
        </div>
      </section>
      <div class="chemistry-cta studio-v7-cta"><p id="studio-release-status" class="studio-release-status" role="status" aria-live="off"></p><button class="btn studio-main-cta" data-action="open-released-vibes" id="studio-demo-cta">Explore matches</button></div>
    </div>`;
    const modalRoot=document.getElementById('modal-root');
    if(modalRoot)modalRoot.innerHTML=review;
    clearInterval(studioInterval);studioDemoTick();
    if(route==='studio')studioInterval=setInterval(studioDemoTick,1000);
  }
  // Preview-only conversational onboarding. No fabricated AI model on the public static site.
  const TWIN_QUESTIONS=[
    {group:'basic',key:'name',prompt:'What would you like me to call you?',hint:'A first name or nickname',required:true},
    {group:'basic',key:'age',prompt:'And how old are you? Be-You is for adults only.',hint:'18 or older',required:true},
    {group:'basic',key:'city',prompt:'Where would you like to meet people? A town or general area is fine.',hint:'e.g. Lund'},
    {group:'basic',key:'gender',prompt:'How do you describe your gender? You can skip this.',choices:['Woman','Man','Non-binary','Another description','Prefer not to say']},
    {group:'basic',key:'seeking',prompt:'Who are you open to meeting?',choices:['Women','Men','People of any gender','Still exploring','Prefer to describe']},
    {group:'basic',key:'intent',prompt:'What kind of connection are you looking for right now?',choices:['Long-term relationship','Romance / seeing where it goes','Casual dating','Friendship','Still figuring it out']},
    {group:'deep',key:'interests',prompt:'What are your interests, and do you feel like you lose yourself in them?',hint:'Music, hobbies, passions, anything'},
    {group:'deep',key:'story',prompt:'What makes you laugh? Any kind of humour, little absurdities or funny stories?',hint:'A sense of humour, or a favourite example'},
    {group:'deep',key:'closeness',prompt:'When do you feel really understood or close to someone?',hint:'A few words is fine'},
    {group:'deep',key:'worldview',prompt:'What values or qualities do you look for in someone?',hint:'The things that matter to you'},
    {group:'affection',key:'receiveOther',prompt:'What makes you feel cared for? Some people love quality time, thoughtful words, touch, acts of kindness or little surprises.',choices:['Quality time','Words of affirmation','Physical affection','Acts of service','Thoughtful gifts','It depends']},
    {group:'physical',key:'appearance',prompt:'Attraction matters too. What kinds of looks, expressions or style tend to catch your eye?',hint:'Describe freely, or ask to try the appearance cards'},
    {group:'physical',key:'limits',prompt:'Any firm preferences or boundaries in who you would date? You can skip this.',hint:'Optional — what is essential for you?'},
    {group:'physical',key:'flex',prompt:'And what could you be flexible about if you really connected with someone?',hint:'Optional — what matters less?'},
  ];
  function nextTwinQuestion(){return TWIN_QUESTIONS[Math.min(store.guidedIndex||0,TWIN_QUESTIONS.length)]||null;}
  function guidedIntro(){if(!store.guidedMessages.length){store.guidedMessages=[{mine:false,text:'Hey, I’m your Twin. You can tell me about yourself, ask me anything, or just talk. I’ll help you explore what matters to you and the kind of connection you’re looking for. What would you like to start with?'}];save();}}
  function showTwinPrivacyGate(){
    document.getElementById('modal-root').innerHTML=`<div class="modal-scrim"><section class="privacy-modal" role="dialog" aria-modal="true" aria-labelledby="twin-gate-heading"><div class="row spread"><span class="eyebrow">MY TWIN</span><button class="modal-x" data-action="close-modal" aria-label="Close">×</button></div><h2 id="twin-gate-heading">A quick note before you start.</h2><p>This chat saves messages and answers in this browser. Avoid very sensitive information on a shared device.</p><p>${LOCAL?'On your computer, messages can also be sent to your local AI setup.':'On this hosted site, replies stay in lightweight example mode.'}</p><label class="inline-check consent-confirm"><input id="twin-gate-agree" type="checkbox"><span>I understand.</span></label><button class="btn" data-action="begin-twin" id="begin-twin-button" disabled>Talk to my twin →</button></section></div>`;
  }
  function saveGuidedAnswer(q,text){
    if(q.key==='age'){
      const age=Number(text);if(!Number.isInteger(age)||age<18||age>110){notice('Be-You is for adults 18+. Enter a valid age to continue.');return false;}
    }
    if(q.group==='basic' && q.key==='name' && !text.trim()){notice('Please enter a name or nickname.');return false;}
    if(q.group==='basic' && q.key==='gender'){
      const mapping={'Woman':'woman','Man':'man','Non-binary':'nonbinary','Another description':'other','Prefer not to say':''};store.basic.gender=mapping[text]??text;
    } else if(q.group==='basic' && q.key==='seeking'){
      const mapping={'Women':'women','Men':'men','People of any gender':'all','Still exploring':'','Prefer to describe':'other'};store.basic.seeking=mapping[text]??text;
    } else if(q.group==='basic' && q.key==='intent'){
      const mapping={'Long-term relationship':'long-term','Romance / seeing where it goes':'relationship','Casual dating':'casual','Friendship':'friends','Still figuring it out':''};store.basic.intent=mapping[text]??text;
    } else store[q.group][q.key]=text;
    store.guidedIndex=Math.min(TWIN_QUESTIONS.length,(store.guidedIndex||0)+1);
    if(store.guidedIndex===TWIN_QUESTIONS.length){store.onboardComplete=true;store.guidedMessages.push({mine:false,text:'That gives us a good starting picture. You can keep talking, edit any answer, try attraction cards or explore fictional virtual dates. These notes are a starting point, not a final assessment.'});}
    save();return true;
  }
  // Every free-text message goes to the local LLM. No rule-based help replies.
  // Structured answers remain a user-confirmed browser draft, not an AI diagnosis.
  // Conversational twin: a separate local Ollama service on port 8766.
  const TWIN_API='http://127.0.0.1:8766';
  const TWIN_FIELDS=[['name','Name'],['age','Age'],['city','Location'],['gender','Gender'],['seeking','Who to meet'],['intent','Relationship goals'],['interests','Interests'],['humour','Humour'],['values','Values'],['affection','Affection'],['attraction','Attraction']];
  let twinConnection='checking',twinBusy=false,twinMessageError='';
  async function twinRequest(path, body){
    const response=await fetch(TWIN_API+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
    const data=await response.json();if(!response.ok)throw Error(data.error||'Twin unavailable');return data;
  }
  async function twinConnect(){
    if(!LOCAL)return;
    try{
      const state=await twinRequest('/state');
      twinConnection=state.model?'ready':'no-model';
      store.twinProfile=state.profile||{};
      if(Array.isArray(state.messages)&&state.messages.length){store.guidedMessages=state.messages.map(m=>({mine:m.role==='user',text:m.content}));}
      else {store.guidedMessages=[{mine:false,text:"Hey, I’m your Twin. If you’re curious, ask me how Be-You works or what Be Safe does. First, what should I call you?"}];}
      save();if(route==='twin')renderTwin();else if(route==='messages'&&selectedInbox==='twin')renderMessages();
    }catch(err){twinConnection='offline';twinMessageError=err.message;if(route==='twin')renderTwin()}
  }
  function demoTwinReply(text){
    const t=(text||'').toLowerCase();
    if(/be safe|safety|check.in/.test(t))return 'Be Safe helps you plan a check-in and draft a message for someone you trust. You send it yourself. Automatic alerts are off in this demo. You can find Be Safe in Messages.';
    if(/how .*work|explain|process|features|tutorial/.test(t))return 'First we chat. Then you can preview a virtual date and explore the connection through five artworks and a song. You decide whether you’d like to meet. Want to hear about Be Safe?';
    if(/interest|interests|lose yourself|lose track/.test(t))return 'What are your interests, and do you ever lose yourself in them?';
    if(/name|call me/.test(t))return 'Nice to meet you. What would you like your Twin to understand about you first?';
    if(/attract|type|eye|style|tattoo|smile|eyes/.test(t))return 'That helps. What usually catches your eye first: face, style, body language, humour, or the overall vibe?';
    if(/relationship|looking for|want/.test(t))return 'What kind of connection are you hoping for right now: something serious, something open-ended, or still figuring it out?';
    if(/sex|intim|touch|affection|physical/.test(t))return 'What helps you feel safe and connected physically: slow pace, chemistry, clear communication, affection, or something else?';
    if(/music|art|book|read|film|movie/.test(t))return 'Tell me one thing you genuinely love and what it does for you.';
    if(/hello|hi|hey/.test(t))return 'Hey. Tell me a little about yourself, or ask me a question and we can build your Twin together.';
    return 'I want to understand you more than a checklist could. What makes you feel most like yourself around someone?';
  }
  const INTIMACY_QUESTIONS=[
    ['pace','What pace of physical intimacy feels comfortable to you? For example, taking things slowly, checking in verbally, or waiting until there’s trust.'],
    ['communication','What makes closeness feel safe and respectful? For example, clear communication, gentle affection, humour, or time to relax.'],
    ['boundaries','Are there any boundaries or clear no’s you want your Twin to understand? You can skip this.'],
    ['love','What are your love languages? For example, quality time, kind words, physical affection, acts of care, thoughtful gifts, or shared adventures. How do you show love and how do you like to receive it?'],
    ['style','Anything about affection or closeness you would like to explore, or something you’d rather keep private? (Optional)']
  ];
  function askNextIntimacy(){
    const i=Number(store.twinIntimacyIndex||0);
    if(i>=INTIMACY_QUESTIONS.length){store.twinIntimacyStage='';store.guidedMessages.push({mine:false,text:'Thank you. You can review or delete those browser-only answers from Preferences at any time.'});}
    else{store.twinIntimacyStage='asking';store.guidedMessages.push({mine:false,text:INTIMACY_QUESTIONS[i][1]});}
    save();redrawTwin();
  }
  async function sendGuidedMessage(message){
    const text=normalize(message);if(!text||twinBusy)return;
    twinBusy=true;twinMessageError='';
    store.guidedMessages.push({mine:true,text});save();if(route==='messages'&&selectedInbox==='twin')renderMessages();else renderTwin();
    if(!LOCAL){
      const reply=demoTwinReply(text);
      window.setTimeout(()=>{
        store.guidedMessages.push({mine:false,text:reply});
        twinBusy=false;save();if(route==='messages'&&selectedInbox==='twin')renderMessages();else renderTwin();
      },320);
      return;
    }
    try{
      const result=await twinRequest('/chat',{message:text});
      twinConnection='ready';
      const previousProfile=store.twinProfile||{};
      const incomingProfile=result.profile&&typeof result.profile==='object'?result.profile:null;
      if(incomingProfile){
        store.twinProfile=incomingProfile;
        const changed=Object.keys(incomingProfile).filter(key=>normalize(incomingProfile[key])&&String(incomingProfile[key])!==String(previousProfile[key]||''));
        store.twinLastProfileUpdate=changed.length?`Twin draft updated: ${changed.map(key=>TWIN_FIELDS.find(x=>x[0]===key)?.[1]||key).slice(0,3).join(', ')}${changed.length>3?' + more':''}`:'No new profile details confirmed from this reply.';
      }else store.twinLastProfileUpdate='Conversation received. No profile update was confirmed.';
      store.guidedMessages.push({mine:false,text:result.reply||'Could you tell me a bit more?'});
      if(store.twinVoiceReplies)readTwinAloud(result.reply||'');
      save();
    }catch(err){twinMessageError=err.message;store.guidedMessages.push({mine:false,text:'I couldn’t reach Qwen just now. Check the local Twin AI window, then try again.'});save();}
    finally{twinBusy=false;if(route==='messages'&&selectedInbox==='twin')renderMessages();else renderTwin();}
  }
  function readTwinAloud(message){
    if(!message||!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return;
    try{window.speechSynthesis.cancel();const utt=new SpeechSynthesisUtterance(String(message).slice(0,3500));utt.rate=1;utt.lang=navigator.language||'en-US';window.speechSynthesis.speak(utt);}catch(_){notice('Spoken replies are not available in this browser.');}
  }
  function twinMessages(){
    if(!store.guidedMessages.length){store.guidedMessages=[{mine:false,text:"Hey, I’m your Twin. If you’re curious, ask me how Be-You works or what Be Safe does. First, what should I call you?"}];save();}
    return store.guidedMessages;
  }
  function redrawTwin(){if(route==='messages'&&selectedInbox==='twin')renderMessages();else renderTwin();}
  const PROFILE_LABELS={name:'What should I call you?',age:'Age',city:'Where you want to meet people',gender:'Gender (optional)',seeking:'Who you want to meet',intent:'What you are looking for',interests:'Interests & passions',humour:'Sense of humour',values:'Values',affection:'Affection & closeness',attraction:'Attraction preferences'};
  function twinCompletedProfile(){
    const result={};for(const [key] of TWIN_FIELDS){
      const val=(store.twinProfileEdits||{})[key] ?? (store.twinProfile||{})[key] ?? '';
      result[key]=String(val||'');
    }return result;
  }
  function twinProfileSheet(){
    const profile=twinCompletedProfile();
    return `<section class="twin-below-card" id="twin-answers"><div class="section-label">YOUR STORY SO FAR</div><h3>Manual questionnaire</h3><p>Complete anything your Twin hasn't learned yet. Nothing here is shared with another person or sent to Qwen automatically.</p><form id="twin-answers-form" class="twin-answers-form">${TWIN_FIELDS.map(([key,label])=>`<label class="form-field ${normalize(profile[key])?'':'profile-missing'}"><span>${e(PROFILE_LABELS[key]||label)}${normalize(profile[key])?'':' <small>Not covered yet</small>'}</span><input name="${e(key)}" maxlength="240" value="${e(profile[key])}" placeholder="Add your answer"></label>`).join('')}<div class="twin-answer-actions"><button class="btn small" type="submit">Save my draft</button><button type="button" class="btn soft small" data-action="twin-share-draft">Tell my Twin about these answers ↗</button></div><p class="tiny">Saving edits updates your browser draft only. Use “Tell my Twin” to explicitly send them to your local AI. On the public site, that service is unavailable.</p></form></section>`;
  }
  function openManualQuestionnaire(profileMode=false){
    const modal=document.getElementById('modal-root');
    modal.innerHTML=`<div class="modal-scrim" data-dismiss="manual"><section class="v11-sheet" role="dialog" aria-modal="true" aria-labelledby="manual-title"><header><h2 id="manual-title">${profileMode?"My profile":"Manual questionnaire"}</h2><button class="modal-x" data-action="close-modal" aria-label="Close questionnaire">×</button></header><p>${profileMode?"Review the information entered or inferred in this prototype. Check and correct anything inaccurate.":"Fill in what your Twin has not asked yet."} Browser edits are not automatically sent to the local AI.</p>${twinProfileSheet()}</section></div>`;
  }
  let attachmentDraft=null;
  function chooseLocalAttachment(owner){
    const file=document.createElement('input');file.type='file';file.accept='image/*,.pdf,.txt';
    file.onchange=()=>{
      const chosen=file.files?.[0];if(!chosen)return;
      if(chosen.size>10*1024*1024){notice('Choose a file under 10 MB.');return;}
      attachmentDraft={owner,name:chosen.name,size:chosen.size,file:chosen};
      notice(`${chosen.name} selected locally. This prototype does NOT upload or send attachments.`);
      if(owner==='twin'){store.guidedMessages.push({mine:false,text:`Attachment selected: ${chosen.name}. It has not been sent to me. Please describe what you'd like to discuss.`});save();redrawTwin();}
      else{safeConversation.push({mine:false,text:`Selected on this device: ${chosen.name}. It has not been sent or included in a report.`});if(route==='messages')renderMessages();else renderBeSafe();}
    };file.click();
  }
  function twinBelowChat(){
    return `<div class="twin-below"><section class="twin-below-card twin-explore"><div class="section-label">YOUR NEXT CHAPTER</div><h3>Explore your connections.</h3><p>Preview virtual conversations, help your Twin represent you more accurately, and discover today's vibes at the daily release.</p><button class="btn" data-action="open-studio">Explore connections →</button></section><div class="twin-info-cards"><section class="twin-below-card"><div class="section-label">ABOUT YOUR TWIN</div><h3>AI &amp; your data</h3><p>See how the local AI works, where information is stored, and how to review or delete it.</p><button class="btn outline small" data-route="preferences">AI &amp; data controls →</button></section><section class="twin-below-card"><div class="section-label">WHAT YOU'VE SHARED</div><h3>Your evolving profile</h3><p>See the answers your Twin has drafted from conversations, and fill in any gaps yourself.</p><button class="btn outline small" data-action="twin-show-answers">${store.twinAnswersOpen?'Hide profile':'View & edit profile'} →</button></section></div>${store.twinAnswersOpen?twinProfileSheet():''}</div>`;
  }
  function renderTwin(){
    const msgs=twinMessages(), profile=store.twinProfile||{};
    const complete=TWIN_FIELDS.filter(([key])=>normalize(profile[key])).length;
    const showCards=!!store.twinInlineAttraction && !!store.twinAttractionTalked;
    const suggestions=(complete>=5||store.twinAttractionOffer) && !store.ratings.length && !store.twinAttractionDismissed;
    const inMessenger = route==='messages' && selectedInbox==='twin' && inboxOpen;
    const messages=msgs.map(m=>`<div class="twin-turn ${m.mine?'mine':'other'}"><div class="twin-bubble">${e(m.text)}</div></div>`).join('');
    const focusMarkup=showCards?inlineAttractionCard():'';
    const profileHtml=TWIN_FIELDS.filter(([key])=>normalize(profile[key])).map(([key,title])=>`<div class="twin-profile-item"><span>${e(title)}</span><strong>${e(profile[key])}</strong><div class="twin-profile-actions"><button type="button" class="twin-profile-small" data-action="twin-confirm-field" data-field="${e(key)}">${store.twinConfirmedFields?.[key]===String(profile[key])?'✓ Confirmed':'✓ That’s right'}</button><button type="button" class="twin-profile-small" data-action="twin-correct-field" data-field="${e(key)}">✎ Correct</button></div></div>`).join('') || '<p class="tiny">Your twin will build a draft from what you choose to share.</p>';
    const twinStatus = LOCAL ? (twinConnection==='ready'?'Private local conversation':twinConnection==='offline'?'Local AI not connected':'Connecting…') : '';
    app.innerHTML=`<div class="twin-full-page ${inMessenger?'twin-popup-view':''}"><div class="twin-main-shell">
      ${inMessenger?'':`<header class="twin-main-header"><div class="twin-symbol">✦</div><div><h2>My Twin</h2>${twinStatus?`<p>${e(twinStatus)}</p>`:''}</div><button class="twin-icon-button" data-action="twin-profile-toggle" title="Your profile" aria-label="View your profile">☷</button></header>`}
      <div class="twin-main-thread twin-conversation-thread ${showCards?'has-inline-attraction':''}" id="chat-thread" aria-live="polite">${messages}${twinBusy?'<div class="twin-turn other"><div class="twin-bubble thinking">Thinking…</div></div>':''}
      ${store.twinAttractionConversation&&store.twinAttractionStage==='offer'?`<div class="twin-chat-choice" role="group" aria-label="Would you like to review ten fictional appearance examples?"><button class="twin-pill primary" data-action="attraction-cards-ready">Yes, show me 10 examples</button><button class="twin-pill" data-action="attraction-decline-cards">Not now</button></div>`:''}
      ${store.twinIntimacyStage==='offer'?`<div class="twin-chat-choice" role="group" aria-label="Optional intimacy questions"><button class="twin-pill primary" data-action="intimacy-start">Yes, privately</button><button class="twin-pill" data-action="intimacy-decline">Not now</button></div>`:''}
      ${store.twinIntimacyStage==='asking'?`<div class="twin-chat-choice"><button class="twin-pill" data-action="intimacy-skip">Skip this question</button><button class="twin-pill" data-action="intimacy-stop">Stop</button></div>`:''}${focusMarkup}
      </div>
      ${store.twinProfileOpen?`<section class="twin-profile-drawer"><div class="row spread"><strong>What I've learned so far</strong><button class="twin-icon-button" data-action="twin-profile-toggle">×</button></div><p class="tiny">Draft notes, not a psychological assessment. Tell your twin to correct anything inaccurate.</p>${profileHtml}<div class="twin-card-actions"><button class="twin-pill" data-action="twin-clear-profile">Start fresh</button></div></section>`:''}

      <footer class="twin-main-footer ${showCards?'inline-attraction-footer':''}"><div class="twin-chat-quick v11-chat-actions">
        <button type="button" class="twin-pill" data-action="twin-ask-question">Ask me a question</button>
        <button type="button" class="twin-pill" data-action="attraction-conversation">♡ Attraction & intimacy</button>
        <button type="button" class="twin-pill explore-pill" data-action="open-studio">Explore Discovery</button>
        <button type="button" class="twin-pill v11-more-trigger" data-action="twin-more" aria-label="More Twin options" aria-expanded="${!!store.twinMoreOpen}">⋮</button>
      </div>
      ${store.twinMoreOpen?`<div class="v11-more-menu" role="group" aria-label="More Twin actions">
        <button type="button" data-action="open-manual-questionnaire">Manual questionnaire</button>
        <button type="button" data-route="preferences">Preferences</button>
        <button type="button" data-action="attach-twin-file">Attach file</button>
      </div>`:''}
      <form id="twin-form" class="twin-composer"><textarea id="twin-text" rows="1" placeholder="Say whatever's on your mind…" aria-label="Message your Twin" maxlength="6500"></textarea><button class="twin-mic" type="button" data-action="dictate" data-target="twin-text" aria-label="Speak to type a message" title="Browser speech recognition may process audio externally. Review before sending.">🎙</button><button class="twin-voice-toggle ${store.twinVoiceReplies?'on':''}" type="button" data-action="twin-voice-toggle" aria-pressed="${!!store.twinVoiceReplies}" aria-label="${store.twinVoiceReplies?'Disable':'Enable'} spoken Twin replies" title="${store.twinVoiceReplies?'Disable':'Enable'} spoken Twin replies">${store.twinVoiceReplies?'🔊':'🔈'}</button><button type="submit" ${twinBusy?'disabled':''} aria-label="Send message">➜</button></form>${twinMessageError?`<div class="twin-connection-error" role="alert">${e(twinMessageError)}</div>`:''}</footer>
      </div></div>`;
    const thread=document.getElementById('chat-thread');if(thread)thread.scrollTop=thread.scrollHeight;
    if(LOCAL && twinConnection==='checking')twinConnect();
  }
  function confirmLastAsProfileAnswer(){
    const q=nextTwinQuestion();
    if(!q)return;
    const last=[...store.guidedMessages].reverse().find(m=>m.mine && normalize(m.text));
    if(!last){notice('Tell your Twin something first, then save it to this topic.');return;}
    if(saveGuidedAnswer(q,last.text)){
      store.guidedMessages.push({mine:false,text:'Saved that to your '+q.key+' notes. You can change it later. What else would you like to talk about?'});
      save();renderTwin();
    }
  }
  const activeVibes=()=>VIBES.filter(x=>!store.likes[x.id]);
  function activeVibe(){const remaining=activeVibes();let selected=VIBES.find(x=>x.id===String(store.vibeIndex))||remaining[0]||VIBES[0];return store.likes[selected.id] ? (remaining[0]||VIBES[0]) : selected}
  function vibeMoment(vibe,index){return mediaFor(vibe)[((index%mediaFor(vibe).length)+mediaFor(vibe).length)%mediaFor(vibe).length]}
  function sceneSurface(moment,large=false){
    if(moment.kind==='moodboard'){
      const four=(VIBE_MEDIA[moment.vibeId]||[]).slice(0,4);
      return `<div class="v22-moodboard v22-mood-${e(moment.vibeId)}" role="img" aria-label="Four photographs and artworks expressing a possible connection">${four.map((m,i)=>`<div class="v22-mood-tile tile-${i+1}"><img src="${e(m.src)}" data-fallback="${e(m.fallback||'')}" onerror="if(this.dataset.fallback){this.onerror=null;this.src=this.dataset.fallback}else this.style.opacity='0'" alt="${e(m.caption||m.role)}" loading="eager"></div>`).join('')}</div>`;
    }
    if(moment.kind==='sound'||moment.kind==='poem'||moment.kind==='activity'||moment.kind==='exchange'||moment.kind==='quote'){
      const header={sound:'THE SOUNDSCAPE',poem:'WORDS',activity:'SOMETHING YOU COULD DO',exchange:'A MOMENT FROM YOUR TWINS’ CONVERSATION',quote:'WORDS BY A HUMAN'}[moment.kind];
      return `<div class="vibe-text-slide vibe-text-${moment.kind}"><span class="eyebrow">${header}</span><div class="vibe-text-content">${e(moment.text).replace(/\n/g,'<br>')}</div>${moment.kind==='quote'?`<small>${e(moment.author)} · ${e(moment.work)}</small>`:''}${moment.kind==='sound'&&moment.audio?`<small>${e(moment.audio.title)} · ${e(moment.audio.artist)} · ${e(moment.audio.license)}</small>${large?`<button class="vibe-audio-control" type="button" data-action="play-vibe-audio" data-vibe="${e(activeVibe().id)}" aria-label="Listen to ${e(moment.audio.title)}"><span aria-hidden="true">🔊</span> <span>Listen to track</span></button>`:`<button type="button" class="vibe-audio-control" data-action="play-vibe-audio" data-vibe="${e(activeVibe().id)}">♫ Listen here</button>`}`:''}${moment.kind==='exchange'?'<small>Illustrative twin exchange</small>':''}</div>`;
    }
    const img=`<img src="${e(moment.src)}" alt="${e(moment.caption)}" loading="${large?'eager':'lazy'}" onerror="if(this.dataset.fallback){this.onerror=null;this.src=this.dataset.fallback}else this.style.opacity='0'" data-fallback="${e(moment.fallback||'')}">`;
    const titleText=moment.title||moment.role||''; const caption=`<span class="vibe-photo-caption">${titleText?`<strong>${e(titleText)}</strong>`:''}<small>${e(moment.caption)}</small></span>`;
    if(moment.kind==='meme')return `<div class="vibe-meme-slide">${img}<div class="vibe-meme-overlay"><span>THE SHARED HUMOUR</span><strong>${e(moment.meme||'A little laugh')}</strong></div>${caption}</div>`;
    return `<div class="vibe-photo-slide ${moment.kind==='motion'?'vibe-motion':''}">${img}${moment.kind==='motion'?'<span class="vibe-motion-label">Animated photo preview · not video</span>':''}${caption}</div>`;
  }
  function openVibeAudioPanel(id){
    const track=VIBE_AUDIO[id];if(!track)return;
    document.getElementById('modal-root').innerHTML=`<div class="modal-scrim vibe-audio-scrim" data-dismiss="audio"><section class="vibe-audio-panel" role="dialog" aria-modal="true" aria-label="Listen to ${e(track.title)}"><div class="row spread"><strong>♫ ${e(track.title)}</strong><button type="button" class="modal-x" data-action="close-modal" aria-label="Close player">×</button></div><p>${e(track.artist)} · ${e(track.license)}</p><audio controls autoplay preload="metadata" src="${e(track.stream)}" style="width:100%;margin:12px 0" aria-label="Play ${e(track.title)}"></audio><p class="tiny">A freely licensed recording by a human musician. Streaming requires internet access.</p><a class="vibe-audio-control" href="${e(track.url)}" target="_blank" rel="noopener noreferrer">Open track and credits ↗</a></section></div>`;
  }
  function renderDiscover(){
    if(!canExploreVibes()){setRoute('studio');return;}
    prepareDailyDemo();
    const remaining=activeVibes();
    if(!remaining.length){app.innerHTML=`<div class="wrap app-page"><div class="empty-state"><h2>That's your three for now.</h2><button class="btn" data-action="reset-vibes">Explore the vibes again</button><button class="btn soft" data-route="messages">Messages</button></div></div>`;return;}
    if(!Object.keys(store.likes).length && (store.vibeIndex===0 || String(store.vibeIndex)==='1'))store.vibeIndex='2';
    const chosen=activeVibe();store.vibeIndex=chosen.id;
    const scenes=mediaFor(chosen);
    const media=(store.mediaIndex||0)%scenes.length,moment=vibeMoment(chosen,media);
    const person=vibePerson(chosen);
    app.innerHTML=`<section class="discover-stage vibe-discover-refresh v26-discover page-enter" style="--wash:${chosen.colors[0]};--wash2:${chosen.colors[1]}">
      <div class="wrap discover-inner"><div class="vibe-shell">
      <div class="vibe-media"><div class="vibe-photo-open" aria-label="Tap left or right for the next image; tap in the middle to read the full profile">
        <div class="vibe-photo-backdrop">${sceneSurface(moment)}</div>
        <div class="vibe-photo-touchzones"><button type="button" class="vibe-tap-prev" data-action="media-prev" aria-label="Previous photo">‹</button><button type="button" class="vibe-tap-center" data-action="open-vibe-gallery" aria-label="Open ${e(chosen.title)} full profile">Open full profile</button><button type="button" class="vibe-tap-next" data-action="media-next" aria-label="Next photo">›</button></div>
        <span class="vibe-photo-counter">${media+1} / ${scenes.length}</span>
        <div class="v26-photo-dots" aria-label="Photo ${media+1} of ${scenes.length}">${scenes.map((_,i)=>`<span class="${i===media?'active':''}"></span>`).join('')}</div>
      </div></div>
      <div class="vibe-info"><div class="vibe-person-line"><strong>${e(person)}</strong><span>${e(chosen.tags.join(' · '))}</span></div>
        <h2 class="vibe-theme-title">${e(chosen.title)}</h2>
        <div class="v26-vibe-links"><button class="v26-profile-link" type="button" data-action="open-vibe-gallery">Read the connection</button><button class="v26-audio-link" type="button" data-action="play-vibe-audio" data-vibe="${e(chosen.id)}">♫ ${e(VIBE_AUDIO[chosen.id].title)}</button></div>
        <div class="swipe-actions"><button class="btn white" data-action="vibe-pass">Not my vibe</button><button class="btn" data-action="vibe-like">Connect ♥</button></div>
      </div></div></div></section>`;
  }
  function renderVibeGallery(){
    const chosen=activeVibe();const scenes=mediaFor(chosen);const index=(store.mediaIndex||0)%scenes.length;
    document.getElementById('modal-root').innerHTML=`<div class="modal-scrim vibe-gallery-scrim" data-dismiss="gallery"><section class="vibe-gallery" role="dialog" aria-modal="true" aria-labelledby="vibe-gallery-title"><div class="vibe-gallery-header"><div><span class="eyebrow">${e(vibePerson(chosen))}</span><h2 id="vibe-gallery-title">${e(chosen.title)}</h2><p class="vibe-gallery-subtitle">${e(chosen.subtitle)}</p></div><button class="modal-x" data-action="close-vibe-gallery" aria-label="Close gallery">×</button></div><div class="vibe-gallery-stage" data-gallery-swipe="1"><div class="vibe-gallery-tapzones"><button type="button" data-action="gallery-prev" aria-label="Previous image"></button><button type="button" data-action="gallery-next" aria-label="Next image"></button></div><button class="vibe-gallery-arrow prev" data-action="gallery-prev" aria-label="Previous scene">‹</button>${sceneSurface(vibeMoment(chosen,index),true)}<button class="vibe-gallery-arrow next" data-action="gallery-next" aria-label="Next scene">›</button><span class="vibe-gallery-count">${index+1} / ${scenes.length}</span></div><div class="vibe-gallery-thumbs">${scenes.map((m,i)=>`<button class="${i===index?'active':''}" data-action="gallery-jump" data-index="${i}" aria-label="View vibe moment ${i+1}">${m.src?`<img src="${e(m.src)}" data-fallback="${e(m.fallback||'')}" onerror="if(this.dataset.fallback){this.onerror=null;this.src=this.dataset.fallback}" alt="">`:`<span class="vibe-word-thumb">${e({sound:'♫',poem:'✦',activity:'↗',exchange:'❝',quote:'❞'}[m.kind]||'✦')}</span>`}<span>${i+1}</span></button>`).join('')}</div><div class="vibe-gallery-profile" aria-label="Expanded connection story">
      <div class="v26-gallery-mood"><span>THE FEELING</span><p>${e(chosen.subtitle)}</p></div>
      <blockquote class="v26-literary-quote">“${e(VIBE_LITERATURE[chosen.id].quote)}”<cite>${e(VIBE_LITERATURE[chosen.id].author)} · ${e(VIBE_LITERATURE[chosen.id].work)}</cite></blockquote>
      <div class="v26-gallery-why"><h3>Why this might feel right</h3><p>${e(chosen.why)}</p></div>
      <div class="v26-gallery-activity"><h3>A moment together</h3><p>${e((VIBE_EXTRAS[chosen.id]||[]).find(x=>x.kind==='activity')?.text||'')}</p></div>
      <div class="v26-gallery-sound"><span class="eyebrow">A HUMAN-MADE SOUNDTRACK</span><strong>♫ ${e(VIBE_AUDIO[chosen.id].title)}</strong><small>${e(VIBE_AUDIO[chosen.id].artist)} · ${e(VIBE_AUDIO[chosen.id].license)}</small><audio controls preload="none" src="${e(VIBE_AUDIO[chosen.id].stream)}" aria-label="Play ${e(VIBE_AUDIO[chosen.id].title)}"></audio><a href="${e(VIBE_AUDIO[chosen.id].url)}" target="_blank" rel="noopener noreferrer">Source and artist credit ↗</a></div>
      <div class="v26-gallery-exchange"><h3>From the virtual date</h3>${twinDateBubbles(chosen.id)}</div>
      <details class="v26-credits"><summary>The photographers and artists</summary>${scenes.map(m=>`<div><span>${e(m.role)}: ${e(m.creator)}</span>${m.sourceUrl?` <a href="${e(m.sourceUrl)}" target="_blank" rel="noopener noreferrer">View source ↗</a>`:''}<small>${e(m.license||'Creator-supplied')}</small></div>`).join('')}</details>
    </div><div class="vibe-gallery-actions"><button class="btn outline small" data-action="vibe-artists-info">ⓘ About the artists</button><button class="btn outline small" data-action="close-vibe-gallery">Back to vibe</button><button class="btn small" data-action="gallery-discuss">Ask My Twin</button></div></section></div>`;
    galleryOpen=true;
  }
  function shiftGallery(step){store.mediaIndex=((Number(store.mediaIndex)||0)+step+mediaFor(activeVibe()).length)%mediaFor(activeVibe()).length;save();renderDiscover();if(galleryOpen)renderVibeGallery();}
  function discussVibe(){
    const chosen=activeVibe();
    const prompt=`I want to talk about the human-created artwork in Be-You Connection ${VIBES.indexOf(chosen)+1}. Can we explore what I felt looking at it, and what that might tell me about a connection I'd be interested in?`;
    galleryOpen=false;document.getElementById('modal-root').innerHTML='';
    setRoute('twin');
    const input=document.getElementById('twin-text');if(input){input.value=prompt;input.focus();}
  }

  function renderTwinSettings(){
    return `<section class="surface twin-settings" id="twin-settings" aria-label="Edit your answers and preferences">
      <div class="section-label">YOUR ANSWERS · IN YOUR CONTROL</div><h3>Edit what matters to you.</h3>
      <p>Update your answers below or discuss changes in the chat above. Browser edits do not automatically update your local AI twin; explicitly share relevant changes in conversation.</p>
      <div class="twin-settings-grid">
      ${[['interests','Interests'],['motives','How you make decisions'],['closeness','Relationships and connection'],['change','How you have changed'],['worldview','Worldview'],['story','A story about you']].map(([k,l])=>fields('deep',k,l,'textarea',{placeholder:'Your own words…'},true)).join('')}
      ${[['appearance','What catches your eye?'],['limits','Attraction deal-breakers'],['flex','Where are you flexible?'],['expression','What makes attraction grow?']].map(([k,l])=>fields('physical',k,l,'textarea',{placeholder:'Optional…'},true)).join('')}
      </div><div class="row" style="flex-wrap:wrap;gap:12px"><button class="btn small" data-action="save-preferences">Save my answers</button><button class="btn outline small" data-action="share-looks" ${!LOCAL||!backendState?.started?'disabled':''}>Share attraction preferences with local twin</button></div>
      <p class="tiny" style="margin-top:12px">Browser answers and local AI memory are not automatically synchronized. Private and intimate answers are never sent by this button.</p>
    </section>`;
  }
  const VIBE_INTRO_DEFAULT={
    intro:"Our algorithms and virtual dates do their best to find connections and attraction on many levels. From the way you think and communicate to the people who might spark your love language.",
    handoff:"And that's where you come in.",
    lead:"Now you swipe the vibe!",
    definition:"A vibe is the feeling you get when something simply resonates. A conversation, a moment, a piece of music. We can look for what might bring two people together, but the experience of that connection is intrinsically human.",
    profile:"A vibe profile brings together paintings, photographs, music, poetry and ideas for experiences chosen to reflect something about a possible connection.",
    artists:"The artists behind these works have shared their own interpretations, including the feelings, moods and experiences they wanted to express. We use those interpretations to find works that might resonate with your connection.",
    interpretation:"But what you see in them, how you interpret them, and how they make you feel? That's entirely yours.",
    signoff:"Be-You. And feel."
  };
  function showVibeIntro(){
    const root=document.getElementById('modal-root'),copy=VIBE_INTRO_DEFAULT;
    root.innerHTML=`<div class="modal-scrim vibe-intro-scrim"><section class="vibe-intro-modal" role="dialog" aria-modal="true" aria-labelledby="vibe-intro-title">
      <div class="row spread vibe-intro-top"><span class="eyebrow">HOW DISCOVERY WORKS</span><button class="modal-x" data-action="dismiss-vibe-intro" aria-label="Close introduction">×</button></div>
      <div class="vibe-intro-scroll"><h2 id="vibe-intro-title">Swipe the vibe.</h2>
      <p>Be-You can help surface possibilities, but it cannot feel chemistry for you.</p>
      <p class="vibe-intro-lead">So instead of a simple photo gallery, you get small glimpses of a possible connection.</p><h3>What is a vibe?</h3><p>${e(copy.definition)}</p><h3>What is a vibe profile?</h3>
      <p>${e(copy.profile)}</p><p>${e(copy.artists)}</p><p>${e(copy.interpretation)}</p><p class="vibe-no-training"><strong>No art in the Be-You Collection is used in AI models or for AI training.</strong> These works are here to help people connect and feel something human.</p></div>
      <div class="vibe-intro-footer"><button class="btn" data-action="dismiss-vibe-intro">Got it</button></div>
    </section></div>`;
    root.querySelector('.modal-x')?.focus();
  }
  function showVibeArtistInfo(){
    const vibe=activeVibe(),scenes=mediaFor(vibe),audio=VIBE_AUDIO[vibe.id];
    document.getElementById('modal-root').innerHTML=`<div class="modal-scrim"><section class="privacy-modal" role="dialog" aria-modal="true"><div class="row spread"><span class="eyebrow">THE BE-YOU COLLECTION</span><button class="modal-x" data-action="close-artist-info" aria-label="Close artist information">×</button></div><h2>Meet the photographers and artists</h2><p>Real photographs, hand-painted art and music made by people.</p>${scenes.map(m=>`<p><b>${e(m.role)}:</b> ${e(m.creator)} · ${e(m.license||'Contributor-supplied')}${m.sourceUrl?` · <a href="${e(m.sourceUrl)}" target="_blank" rel="noopener noreferrer">Original work ↗</a>`:''}</p>`).join('')}<p><b>Music:</b> ${e(audio.artist)} — <a href="${e(audio.url)}" target="_blank" rel="noopener noreferrer">${e(audio.title)}</a> (${e(audio.license)})</p><p class="tiny">Some licensed photographs, paintings and recordings are hosted by their original providers and need internet access. Local image fallbacks are included.</p><button class="btn" data-action="close-artist-info">Back to the connection</button></section></div>`;
  }
  // Be Safe is an opt-in frontend demonstration. NO network monitoring,
  // automatic outgoing alerts, background delivery, or inference is implemented.
  const SAFE_KEY='beyou-safety-draft-v1';
  const safeDefaults=()=>({contacts:[{name:'',phone:''},{name:'',phone:''},{name:'',phone:''}],place:'',when:'',notes:'',checkinAt:0,checkinContact:null,checkedIn:false});
  let safeDraft;
  try {safeDraft={...safeDefaults(),...JSON.parse(localStorage.getItem(SAFE_KEY)||'{}')};}
  catch {safeDraft=safeDefaults();}
  if(!Array.isArray(safeDraft.contacts))safeDraft.contacts=safeDefaults().contacts;
  safeDraft.contacts=[...safeDraft.contacts.slice(0,3),...safeDefaults().contacts].slice(0,3);
  function safeSave(){try{localStorage.setItem(SAFE_KEY,JSON.stringify(safeDraft));return true;}catch{return false;}}
  function safetyMessage(){
    const when=safeDraft.when?new Date(safeDraft.when):null;
    const date=when&&!isNaN(when.getTime())?when.toLocaleString():safeDraft.when||'Not specified';
    return 'My date safety plan (shared by me):\nFor: '+(safeDraft.contacts[safeDraft.checkinContact||0]?.name||'My trusted contact')+'\nWhere: '+(safeDraft.place||'Not specified')+'\nWhen: '+date+'\nPlanned check-in: '+(safeDraft.checkinAt?new Date(safeDraft.checkinAt).toLocaleString():'Not set')+'\nNotes: '+(safeDraft.notes||'None')+'\nPlease contact me if you have concerns. This message does not register you for automatic alerts.';
  }
  let safeFlow={kind:'',step:'',contactIndex:-1,name:'',phone:'',place:'',when:''};
  function safeAsk(text){safeConversation.push({mine:false,text});}
  function safeHuman(text){safeConversation.push({mine:true,text});}
  function safeStartTopic(topic){
    safeFlow={kind:'',step:'',contactIndex:-1,name:'',phone:'',place:'',when:''};
    if(topic==='contacts'){
      safeFlow.kind='contacts';safeFlow.step='name';
      safeFlow.contactIndex=Math.max(0,safeDraft.contacts.findIndex(c=>!c.name));
      safeAsk('Let’s add a trusted contact. What’s their name?');
    }else if(topic==='checkin'||topic==='planning'){
      const available=safeDraft.contacts.findIndex(c=>c.name&&c.phone);
      if(available<0){safeFlow.kind='contacts';safeFlow.step='name';safeFlow.contactIndex=0;safeFlow.then='checkin';safeAsk('First, let’s save a trusted contact. What’s their name?');}
      else{safeFlow.kind='checkin';safeFlow.step='place';safeFlow.contactIndex=available;safeAsk(`Let’s plan a check-in with ${safeDraft.contacts[available].name}. Where are you meeting?`);}
    }else if(topic==='unsafe')safeAsk('If you are in danger, call 112 now and move toward other people or staff if you can. Police (non-emergency): 114 14. For health advice: 1177. This chat is not monitored, and I cannot send help.');
    else if(topic==='code')safeAsk('You can quietly ask venue staff: I feel unsafe, can you help me get home or call someone? Some venues know “Ask for Angela”, but that is not universal. Asking directly is more reliable.');
    else if(topic==='report'){safeFlow.kind='report';safeFlow.step='text';safeAsk('What happened? Tell me in your own words. I can help organize a report you can copy, but cannot file it for you.');}
  }
  function safeAdvance(text){
    const msg=normalize(text);if(!msg)return;
    safeHuman(msg);
    if(safeFlow.kind==='contacts'){
      if(safeFlow.step==='name'){safeFlow.name=msg.slice(0,80);safeFlow.step='phone';safeAsk(`What number should I save for ${safeFlow.name}?`);}
      else if(safeFlow.step==='phone'){
        const digits=msg.replace(/[^0-9+]/g,'');if(digits.replace(/\D/g,'').length<6){safeAsk('That number looks short. Could you enter the full phone number, including the country code if needed?');return;}
        const i=safeFlow.contactIndex;safeDraft.contacts[i]={...safeDraft.contacts[i],name:safeFlow.name,phone:digits};safeSave();
        const next=safeFlow.then;
        safeAsk(`Saved trusted contact ${i+1}: ${safeFlow.name}. This is stored on your device. They have not been notified.`);
        if(next){safeFlow={kind:'checkin',step:'place',contactIndex:i};safeAsk('Where are you meeting?');}else safeFlow={kind:'',step:''};
      }
    }else if(safeFlow.kind==='checkin'){
      if(safeFlow.step==='place'){safeFlow.place=msg.slice(0,150);safeFlow.step='when';safeAsk('What date and time is the date? For example: 2026-12-07 19:00.');}
      else if(safeFlow.step==='when'){
        const date=new Date(msg.replace(' ','T'));if(!Number.isFinite(date.getTime())){safeAsk('I couldn’t read that time. Please enter it as YYYY-MM-DD HH:MM.');return;}
        safeFlow.when=date.toISOString();safeFlow.step='checkTime';safeAsk('And when should your contact check in? For example: 2026-12-07 23:00.');
      }else if(safeFlow.step==='checkTime'){
        const date=new Date(msg.replace(' ','T'));if(!Number.isFinite(date.getTime())||date.getTime()<=new Date(safeFlow.when).getTime()){safeAsk('Please enter a check-in time after the date starts, as YYYY-MM-DD HH:MM.');return;}
        safeDraft.place=safeFlow.place;safeDraft.when=safeFlow.when;safeDraft.checkinAt=date.getTime();safeDraft.checkinContact=safeFlow.contactIndex;safeDraft.checkedIn=false;safeSave();
        const contact=safeDraft.contacts[safeFlow.contactIndex];safeAsk(`Saved your plan: ${safeDraft.place}, ${new Date(safeDraft.when).toLocaleString()}. Check-in: ${date.toLocaleString()} with ${contact.name}. To keep you safe, please message ${contact.name} directly and set a phone reminder. I cannot automatically notify them.`);
        safeFlow={kind:'',step:''};
      }
    }else if(safeFlow.kind==='report'){
      safeAsk('I’m sorry that happened. You can copy what you wrote and contact the appropriate service. If anyone is in danger, call 112. Nothing has been filed or sent from here.');safeFlow={kind:'',step:''};
    }else{
      const answer=safeAnswer(msg);safeAsk(answer.reply);
    }
    if(safeConversation.length>38)safeConversation=safeConversation.slice(-38);
  }
  let safeGuideTopic='welcome';
  let safeConversation=[]; // Session only, never sent to matching or Qwen.

  const safeGuideAnswers={
    welcome:'Hi, I’m Be Safe. I can help you make a simple date safety plan and find the right kind of support. What would be helpful right now?',
    planning:'Consider a public meeting place, your own route home, a charged phone and a friend who knows where you plan to be. If plans change, tell that person directly.',
    unsafe:'If you feel in danger, leave if you can and ask staff or bystanders for immediate help. In Sweden call 112 for an emergency. You do not owe anyone an explanation for leaving.',
    code:'Some bars participate in discreet help schemes, but there is no universal safe word. If you feel uncomfortable, ask staff directly for help finding a safe exit or contacting emergency services.',
    checkin:'Choose a realistic time for your check-in, share your plan with someone you trust and set a phone alarm. I cannot alert people when you miss a check-in.',
    contacts:'Register a trusted contact here. This saves the name and number on your device only.',
    report:'I can help you prepare a report to copy, but this prototype cannot submit it or preserve evidence securely.'
  };
  let safeMoreOpen=false;
  function safeChatMarkup(){
    const messages=[{mine:false,text:'Hi, I’m Be Safe. I can help you with trusted contacts, check-ins and safety planning. This chat is not monitored.\n\nEmergency: 112\nPolice: 114 14\nHealth advice: 1177'},...safeConversation];
    const primary=`<div class="safe-guide-options v11-safe-actions"><button class="twin-pill" data-action="safe-guide-contacts">Trusted contacts</button><button class="twin-pill" data-action="safe-guide-checkin">Check-in</button><button class="twin-pill" data-action="safe-guide-unsafe">I feel unsafe</button><button class="twin-pill v11-more-trigger" data-action="safe-more" aria-label="More safety choices">⋮</button></div>`;
    const more=safeMoreOpen?`<div class="v11-more-menu safe-more-menu"><button data-action="safe-guide-code">Ask bar staff for help</button><button data-action="safe-guide-report">Report abuse</button><button data-action="safe-attach">Attach file</button><button data-action="safe-share">Copy my check-in plan</button></div>`:'';
    return `<section class="safe-conversation safe-popup-view"><div class="safe-chat-thread" id="safe-chat-thread" aria-live="polite">${messages.map(m=>`<div class="bubble ${m.mine?'mine':''}">${e(m.text)}</div>`).join('')}</div><div class="safe-chat-tools">${primary}${more}</div><form class="safe-compose" id="safe-chat-form"><label for="safe-chat-text" class="sr-only">Ask Be Safe</label><textarea id="safe-chat-text" rows="1" maxlength="700" placeholder="Message Be Safe…" required></textarea><button type="submit" class="btn small">Send</button></form></section>`;
  }
  function renderBeSafe(){app.innerHTML=`<div class="wrap app-page page-enter safe-standalone">${safeChatMarkup()}</div>`;}
  function safeAnswer(text){
    const q=text.toLowerCase();
    if(/(emergency|attack|assault|danger|threat|following me|stalking|help now|scared|afraid|unsafe|trapped)/.test(q))return {topic:'unsafe',reply:'If you are in immediate danger, call 112 in Sweden, move toward a staffed or public place if possible, and ask someone nearby to help. This chat is not monitored and cannot call for help.'};
    if(/(report abuse|report harassment|report assault|file a report)/.test(q))return {topic:'report',reply:safeGuideAnswers.report};
    if(/(code word|safe word|bartender|bar staff|angel shot|drink spike|spiked)/.test(q))return {topic:'code',reply:'There is no universal safe phrase in bars. Tell a member of staff directly or discreetly that you need help. If you think a drink was tampered with or you feel suddenly unwell, seek urgent medical help and do not leave alone with someone you do not trust.'};
    if(/(check.?in|remind|missed|hour|timer|notify|alert)/.test(q))return {topic:'checkin',reply:'You can make a check-in plan using the fields above. Tell your trusted contact directly and set a phone alarm. I cannot detect a missed check-in or send an automatic alert.'};
    if(/(friend|contact|phone number|share my location|send my plan)/.test(q))return {topic:'contacts',reply:'You can prepare a date plan and choose up to three trusted contacts in the form above. Share it directly with someone you trust. No contact is notified automatically.'};
    if(/(date|meet|venue|transport|home|first time|safety tip|plan)/.test(q))return {topic:'planning',reply:'For an initial meeting, consider a public place, independent transport, a charged phone and a friend who knows your plan. You can leave whenever you feel uncomfortable.'};
    return {topic:'welcome',reply:'I can help with planning a safer date, trusted contacts, check-ins, getting help from venue staff and emergency information. Could you tell me which of those you need? I am a guided information tool, not a live safety professional.'};
  }
  function safeReadFields(){
    const get=id=>document.getElementById(id);
    if(get('safe-place'))safeDraft.place=get('safe-place').value.trim().slice(0,200);
    if(get('safe-when'))safeDraft.when=get('safe-when').value;
    const contactPicker=get('safe-contact-choice');if(contactPicker&&contactPicker.value!=='')safeDraft.checkinContact=Number(contactPicker.value);
    for(let i=0;i<safeDraft.contacts.length;i++){
      if(get('safe-name-'+i))safeDraft.contacts[i].name=get('safe-name-'+i).value.trim().slice(0,100);
      if(get('safe-phone-'+i))safeDraft.contacts[i].phone=get('safe-phone-'+i).value.trim().slice(0,40);
    }
  }
  function safeHandle(action){
    safeReadFields();
    if(action==='safe-more'){safeMoreOpen=!safeMoreOpen;if(route==='messages')renderMessages();else renderBeSafe();return;}
    if(action==='safe-attach'){chooseLocalAttachment('safe');return;}
    if(action==='safe-copy-report'){const note=document.getElementById('safe-report-text')?.value.trim();if(!note){notice('Write a few notes first.');return;}if(navigator.clipboard?.writeText){navigator.clipboard.writeText(note).then(()=>notice('Copied. Nothing was submitted.')).catch(()=>window.prompt('Copy your report draft:',note));}else window.prompt('Copy your report draft:',note);return;}
    if(action.startsWith('safe-guide-')){safeStartTopic(action.slice('safe-guide-'.length));safeMoreOpen=false;if(route==='messages')renderMessages();else renderBeSafe();return;}
    if(action==='safe-start'){
      const choice=document.getElementById('safe-contact-choice')?.value;
      if(choice===undefined||choice===''){notice('Choose a trusted contact first.');return;}
      const contact=safeDraft.contacts[Number(choice)];
      if(!contact?.name||!contact?.phone){notice('Register this contact first.');return;}
      if(!safeDraft.when){notice('Set the date and time of your meeting.');return;}
      const input=document.getElementById('safe-check-time')?.value;
      const when=Date.parse(input||'');
      if(!Number.isFinite(when)||when<=Date.now()){notice('Choose a future check-in date and time.');return;}if(Number.isFinite(Date.parse(safeDraft.when))&&when<=Date.parse(safeDraft.when)){notice('Check-in must be after the meeting starts.');return;}
      safeDraft.checkinAt=when;safeDraft.checkinContact=Number(choice);safeDraft.checkedIn=false;
      safeSave();if(route==='messages')renderMessages();else renderBeSafe();notice('Check-in planned here. Set an independent phone alarm and tell your trusted contact — no automatic alerts.');return;
    }
    if(action==='safe-done'){safeDraft.checkedIn=true;safeDraft.checkinAt=0;safeSave();if(route==='messages')renderMessages();else renderBeSafe();notice('Marked safe on this device. No message was sent.');return;}
    if(action==='safe-cancel'){safeDraft.checkinAt=0;safeDraft.checkedIn=false;safeSave();if(route==='messages')renderMessages();else renderBeSafe();notice('Check-in plan cancelled on this device.');return;}
    if(action==='safe-save'){safeSave();notice('Saved in this browser only. Not encrypted or synced.');return;}
    if(action==='safe-share'){
      const msg=safetyMessage();safeSave();
      if(navigator.clipboard?.writeText)navigator.clipboard.writeText(msg).then(()=>notice('Copied. Send it directly to someone you trust.')).catch(()=>window.prompt('Copy this plan:',msg));
      else window.prompt('Copy this plan:',msg);
      return;
    }
    if(action==='safe-sms'){
      safeSave();window.location.href='sms:?body='+encodeURIComponent(safetyMessage());
      notice('If your messaging app opens, choose a recipient and send manually.');return;
    }
  }
  function ensureMatchStory(id){
    if(!VIBES.some(v=>v.id===id))return null;
    if(!store.matchStories[id])store.matchStories[id]={photosUnlocked:false,dateIdea:false,dateSent:false};
    if(!Array.isArray(store.demoMessages[id]))store.demoMessages[id]=[];
    if(!store.demoMessages[id].length){
      const open={'1':'I think our Twins found a shared love of quiet places. Where would you escape for an afternoon?',
                  '2':'So... would you actually take a train for a good live set? I might.',
                  '3':'Okay, serious question: scenic route or the fastest way there?'}[id];
      store.demoMessages[id].push({mine:false,text:open});
    }
    return store.matchStories[id];
  }
  function renderMessages(){
    const incoming=VIBES.filter(v=>store.likes[v.id]==='like');
    const selected=VIBES.find(v=>v.id===selectedInbox)||incoming[0]||VIBES[0];
    const pinned=`<section class="inbox-group" aria-label="Pinned chats"><div class="section-label">PINNED</div>
      <button class="inbox-thread" data-action="inbox" data-id="twin"><span class="inbox-avatar">✦</span><span class="inbox-thread-copy"><strong>My Twin</strong><small>Let us get to know you</small></span><span class="inbox-chevron">›</span></button>
      <button class="inbox-thread" data-action="inbox" data-id="safe"><span class="inbox-avatar safe">♡</span><span class="inbox-thread-copy"><strong>Be Safe</strong><small>Plans and check-ins</small></span><span class="inbox-chevron">›</span></button></section>`;
    const matches=`<section class="inbox-group" aria-label="Matches"><div class="section-label">MATCHES</div>
      ${incoming.length?incoming.map(v=>`<button class="inbox-thread ${store.newMatchId===v.id?'v26-new-match':''}" data-action="inbox" data-id="${e(v.id)}"><span class="inbox-avatar match">✧</span><span class="inbox-thread-copy"><strong>${e(vibePerson(v))}</strong><small>${store.newMatchId===v.id?'New connection · Say hello':'Your conversation'}</small></span><span class="inbox-chevron">›</span></button>`).join(''):'<p class="inbox-placeholder">No matches yet.</p>'}</section>`;
    const shortcuts=`<div class="inbox-shortcuts" aria-label="Explore Be-You"><button type="button" data-action="open-studio">Explore Discovery</button><button type="button" data-action="open-privacy">AI &amp; data</button><button type="button" data-route="preferences">Preferences</button><button type="button" data-action="open-questionnaire">Manual questionnaire</button></div>`;
    if(!inboxOpen){
      app.innerHTML=`<div class="wrap app-page page-enter chats-page inbox-home"><p class="inbox-nudge">Psst! Talk to your Twin!</p><div class="inbox-quick-actions" aria-label="Choose where to start"><button type="button" class="btn inbox-quick-twin" data-action="inbox" data-id="twin">Open My Twin</button><button type="button" class="btn outline inbox-quick-discover" data-action="open-studio">Explore Discovery</button></div><div class="inbox-home-card">${pinned}${matches}${shortcuts}</div></div>`;
      return;
    }
    let content='';
    if(selectedInbox==='twin'){
      renderTwin();content=app.innerHTML;
    } else if(selectedInbox==='safe')content=safeChatMarkup();
    else{
      const story=ensureMatchStory(selected.id), history=store.demoMessages[selected.id]||[];
      content=`<div class="surface chat-shell v22-match-shell">
        <div class="chat-thread v22-match-thread" id="chat-thread">
          ${history.map(m=>`<div class="bubble ${m.mine?'mine':m.private?'v22-private':''}">${m.private?'<small>✦ My Twin · only you can see this</small>':''}${e(m.text)}</div>`).join('')}
          ${story.photosUnlocked?`<div class="v22-unlocked-photos"><div>📷 Photos shared</div><img src="assets/people/portrait-06.webp" alt="Fictional user photo" loading="lazy"><img src="assets/people/portrait-03.webp" alt="Fictional match photo" loading="lazy"></div>`:''}
          ${story.dateIdea&&!story.dateSent?`<div class="v22-twin-suggestion"><strong>✦ My Twin · private</strong><p>You both mentioned Italian food. How about Monday at 19:00? This is a suggestion, not a booking.</p><button class="btn small" type="button" data-action="match-send-date">Send the idea</button></div>`:''}
        </div>
        <div class="v22-match-controls"><button type="button" class="twin-pill" data-action="match-share-photos" ${story.photosUnlocked?'disabled':''}>${story.photosUnlocked?'✓ Photos unlocked':'📷 Unlock photos'}</button><button type="button" class="twin-pill" data-action="match-date-idea">✦ Date idea</button></div>
        <form id="demo-message-form" class="compose"><textarea id="demo-message" rows="1" maxlength="2000" placeholder="Message ${e(VIBE_PEOPLE[selected.id].name)}…" aria-label="Your message"></textarea><button class="btn" type="submit">Send</button></form></div>`;
    }
    const chatTitle=selectedInbox==='twin'?'My Twin':selectedInbox==='safe'?'Be Safe':vibePerson(selected);const switcher=`<strong class="chat-title">${e(chatTitle)}</strong>`;
    app.innerHTML=`<div class="wrap page-enter chats-page chats-conversation immersive-messenger chat-open-${["twin","safe"].includes(selectedInbox)?selectedInbox:"match"}"><div class="chat-screen-header"><button class="chat-back" data-action="chat-close" aria-label="Back to Messages"><span aria-hidden="true">‹</span> <span>Messages</span></button>${switcher}</div>${content}</div>`;
    const thread=document.getElementById('chat-thread');if(thread)thread.scrollTop=thread.scrollHeight;
    if(selectedInbox==='twin'&&LOCAL&&twinConnection==='checking')twinConnect();
  }
  function renderPreferences(){
    app.innerHTML=`<div class="wrap app-page page-enter preferences-v11">
      <div class="page-head"><h2>Preferences<span class="serif">.</span></h2></div>
      <div class="settings-simple">
        <section class="pref-block"><h3>Be-You art collection</h3><p>Human-created art, photography and music that help tell the feeling of a possible connection. Explore the artists and their work.</p><button class="btn outline small" data-action="artist-submissions-info">About the artists</button></section>
        <section class="pref-block"><h3>Discovery guide</h3><p>A short explanation of how “Swipe the vibe” works and why the app uses art, photos, music and Twin Date snippets instead of only profile photos.</p><button class="btn outline small" data-action="preview-intro">How discovery works</button></section>
        <section class="pref-block"><h3>Consent guidelines</h3><p>Respect matters online and offline. Be clear, kind and mutual. For sexual behavior, consent must be active, ongoing and reversible.</p><button class="btn outline small" data-action="open-consent-guide">View consent guide</button></section>
        <section class="pref-block"><h3>About AI and your data</h3><p>Understand what the Twin learns, what stays on your device and how to review what you share.</p><div class="safe-actions"><button class="btn outline small" data-action="open-privacy">AI and privacy</button><button class="btn outline small" data-action="open-safe-from-preferences">Be Safe</button></div></section>
        <section class="pref-block"><h3>Start fresh</h3><p>Clear browser drafts or remove your local Twin data. These are separate actions; this prototype cannot verify deletion from services it does not control.</p><div class="safe-actions"><button class="danger-btn" data-action="clear-browser">Clear browser data</button>${LOCAL?'<button class="danger-btn" data-action="twin-clear-profile">Delete local Twin chat</button><button class="danger-btn" data-action="reset-backend">Delete older local backend data</button>':''}</div></section>
        <section class="pref-block"><h3>My profile</h3><p>Review and correct everything your Twin currently knows or has inferred about you. Add missing details in the manual questionnaire.</p><button class="btn outline small" data-action="open-my-profile">View my profile</button><button class="btn soft small" data-action="open-manual-questionnaire">Manual questionnaire</button></section>
      </div>
    </div>`;
  }

  function rateCalibration(rating){
    if(!['like','pass','unsure'].includes(rating))return;
    const candidate=activeVisualCandidate();if(!candidate)return;
    const draft=store.photoDrafts[candidate.id]||{tags:[],note:'',optOut:false};
    store.ratings.push({source:'synthetic-photo',date:today(),candidate:candidate.id,rating,feedbackSkipped:!!draft.optOut,tags:(draft.tags||[]).slice(0,10),note:first(normalize(draft.note),240),attributes:{hair:candidate.hair,face:candidate.face,style:candidate.style,presentation:candidate.presentation}});
    delete store.photoDrafts[candidate.id];
    const isChat=(route==='messages'||route==='twin'||store.twinInlineAttraction);
    if(isChat){
      if(calibrationToday().length>=10){
        store.twinInlineAttraction=false;store.twinAttractionStage='';store.twinIntimacyStage='offer';
        store.guidedMessages.push({mine:false,text:'That helps me understand your taste a little better. Attraction is personal, and pictures are only hints. Want to talk about what makes intimacy feel comfortable, or would you rather tell me about something else?'});
      }
      save();if(route==='messages')renderMessages();else renderTwin();return;
    }
    save();renderOnboard();
  }
  function flagVibe(status){
    const chosen=VIBES.find(v=>v.id===String(store.vibeIndex))||activeVibes()[0];if(!chosen)return;
    store.likes[chosen.id]=status;
    const next=activeVibes()[0];store.vibeIndex=next?.id||chosen.id;store.mediaIndex=0;
    if(status==='like'){
      ensureMatchStory(chosen.id);selectedInbox=chosen.id;inboxOpen=false;store.newMatchId=chosen.id;galleryOpen=false;
      document.getElementById('modal-root').innerHTML='';save();
      route='messages';render();window.scrollTo(0,0);notice('You connected with '+vibePerson(chosen)+'. Say hello when you’re ready.');return;
    }
    save();renderDiscover();notice('Not your vibe.');
  }
  // Feedback animations: a visible drag/slide before changing the next screen.
  let swipeAnimating=false;
  let shiftAnimating=false;
  function animateOnShift(element,direction,done){
    if(shiftAnimating)return;
    shiftAnimating=true;
    if(element&&element.isConnected){
      element.style.transition='transform 150ms ease-in, opacity 150ms ease-in';
      element.style.transform=`translateX(${direction==='left'?'-24px':'24px'})`;
      element.style.opacity='.32';
    }
    window.setTimeout(()=>{shiftAnimating=false;done();},160);
  }
  function animateThen(element,direction,done){
    if(swipeAnimating)return;
    swipeAnimating=true;
    const offset=direction==='right'?'115%':direction==='left'?'-115%':'0';
    if(element&&element.isConnected){
      element.style.transition='transform 220ms cubic-bezier(.22,.7,.25,1), opacity 220ms ease';
      element.style.transform=direction==='center'?'scale(.97)':`translateX(${offset}) rotate(${direction==='right'?9:-9}deg)`;
      element.style.opacity=direction==='center'?'.65':'0.28';
    }
    window.setTimeout(()=>{swipeAnimating=false;done();},225);
  }
  function judgeStudio(choice){
    const card=document.querySelector('#modal-root .studio-review-dialog');
    animateThen(card,choice==='yes'?'right':'left',async()=>{
      store.previewDone[studioIndex]=true;store.previewJudgments[studioIndex]=choice;save();
      if(choice==='yes')await savePreview(studioIndex,true);
      studioReviewOpen=false;studioEditing=false;if(route==='studio')renderStudio();
    });
  }
  async function savePreview(i,approve=false){const s=SCENARIOS[i];if(!s)return;const correction=normalize(store.previewNotes[i]);if(!approve&&!correction){notice('Write what you would say, or choose Close enough.');return}store.previewDone[i]=true;save();renderStudio();if(LOCAL&&backendState?.started&&!approve){if(!confirm('Send this correction to your private local My Twin, so it can learn from it?'))return;try{const context=`In a fictional virtual-date scenario, another person says ${s.other}. I would actually respond: ${correction}. This is my own preferred response to that situation, not an AI-generated suggestion.`;await api('/api/chat',{mode:'twin',message:context});backendState=await api('/api/state');notice('Your correction was sent to the local twin.')}catch(err){notice('Saved in browser; local AI update failed: '+err.message)}}else notice('Feedback saved in this browser. No real matching was performed.')}
  function showConsentGuide(){document.getElementById('modal-root').innerHTML=`<div class="modal-scrim"><section class="privacy-modal" role="dialog" aria-modal="true" aria-labelledby="consent-guide-title"><div class="row spread"><span class="eyebrow">CONSENT GUIDELINES</span><button class="modal-x" data-action="close-modal" aria-label="Close">×</button></div><h2 id="consent-guide-title">Respect online. Respect in person.</h2><ul><li>Be honest about your intentions.</li><li>Do not pressure, manipulate or guilt someone into a reply, a meeting or intimacy.</li><li>Read boundaries carefully and respect a no, a maybe, or silence.</li><li>Sexual consent must be clear, mutual and ongoing.</li><li>Anyone can change their mind at any moment.</li><li>Check in, communicate, and stop if something is not clearly wanted.</li></ul><button class="btn" data-action="close-modal">Understood</button></section></div>`}
  function showPrivacyModal(){document.getElementById('modal-root').innerHTML=`<div class="modal-scrim" data-dismiss="privacy"><section class="privacy-modal" role="dialog" aria-modal="true" aria-labelledby="privacy-title"><div class="row spread"><span class="eyebrow">YOUR DATA</span><button class="modal-x" data-action="close-modal" aria-label="Close">×</button></div><h2 id="privacy-title">Private by design starts with honesty.</h2><p>You can inspect and erase your saved information.</p><ul><li>On this website, drafts and selections are stored in <strong>your browser's localStorage</strong>.</li><li>The conversational Twin service stores messages and draft profile information in an <strong>unencrypted JSON file</strong> under private_data. The older v3 service may keep separate data in its own local database.</li><li>Optional intimate answers require consent before browser storage. Uploaded photos stay in this browser and are not used by a matching service in this version.</li><li>Optional Be Safe date plans and emergency-contact numbers are also saved in unencrypted browser storage. No automatic check-in alerts are sent.</li><li>These data are <strong>not anonymous</strong>. Do not use a shared browser for sensitive data.</li><li>Do not upload private images on a shared device. Clear data erases the photos and answers stored by this website, but does not erase a separately connected local database.</li></ul><button class="btn" data-action="close-modal">Understood</button></section></div>`}
  async function deleteBackend(){if(!LOCAL)return;if(!confirm('Permanently delete your local twin database and its portrait? This cannot be undone.'))return;try{const r=await api('/api/reset',{confirm:'DELETE'});backendState=r.state;notice('Local twin data deleted.');render()}catch(err){notice('Could not reset: '+err.message)}}
  function clearBrowser(){
    if(!confirm('Clear all Be-You data saved in this browser, including your answers, messages, swipe choices, safety contacts and date plans?\n\nThis does not delete a separate connected local AI database.'))return;
    localStorage.removeItem(KEY);
    localStorage.removeItem(SAFE_KEY);safeDraft=safeDefaults();
    store=makeDefaults();route='home';backendError='';selectedInbox='twin';galleryOpen=false;
    document.getElementById('modal-root').innerHTML='';
    render();
  }
  async function refreshPortrait(){if(!LOCAL){notice('A connected local twin is required to build a portrait.');return}if(!backendState?.started){await startTwinBackground();return}if(waiting)return;waiting=true;notice('Updating your local personal model…');try{const r=await api('/api/refresh',{});backendState=r.state;showPortrait=true;renderTwin()}catch(err){notice('Model update error: '+err.message)}finally{waiting=false}}
  async function loadBackend(){if(!LOCAL)return;try{backendState=await api('/api/state');backendError='';if(route==='twin')renderTwin();else if(route==='messages'&&selectedInbox==='twin')renderMessages();else if(route==='home')renderHome()}catch(err){backendError=err.message;}}
  document.addEventListener('click',async ev=>{
    const dismiss=ev.target.closest('[data-dismiss]');if(dismiss&&ev.target===dismiss){if(dismiss.dataset.dismiss==='studio'){studioReviewOpen=false;studioEditing=false;renderStudio();return;}galleryOpen=false;document.getElementById('modal-root').innerHTML='';return}
    const btn=ev.target.closest('[data-action],[data-route]');if(!btn||btn.disabled)return;
    const action=btn.dataset.action;const target=btn.dataset.route;
    if(target){setRoute(target);return}
    if(action==='chat-close'){inboxOpen=false;renderMessages();return;}
    if(action==='chat-switch'){const id=btn.dataset.id;if(!['twin','safe'].includes(id))return;selectedInbox=id;inboxOpen=true;if(id==='twin'&&!store.twinPrivacyAcknowledged){showTwinPrivacyGate();return;}renderMessages();return;}
    if(action==='open-questionnaire'||action==='open-manual-questionnaire'){openManualQuestionnaire();return;}
    if(action==='twin-show-answers'){openManualQuestionnaire();return;}
    if(action==='twin-share-draft'){
      const values=twinCompletedProfile();const filled=Object.entries(values).filter(([,v])=>normalize(v));
      if(!filled.length){notice('Add an answer to your draft first.');return;}
      if(!LOCAL){notice('Your browser draft is saved. To send it to Qwen, open the local Twin.');return;}
      await sendGuidedMessage('Please use these corrections to understand me more accurately (these are details I chose to share):\n'+filled.map(([k,v])=>`${PROFILE_LABELS[k]||k}: ${v}`).join('\n'));
      return;
    }
    if(action && action.startsWith('safe-')){safeHandle(action);return;}
    if(action==='begin-twin'){if(!document.getElementById('twin-gate-agree')?.checked)return;store.twinPrivacyAcknowledged=true;store.onboardComplete=true;selectedInbox='twin';save();document.getElementById('modal-root').innerHTML='';setRoute('twin');return;}
    if(action==='twin-confirm-field'){
      const key=btn.dataset.field, value=store.twinProfile?.[key];
      if(!TWIN_FIELDS.some(x=>x[0]===key)||!normalize(value))return;
      store.twinConfirmedFields={...(store.twinConfirmedFields||{}),[key]:String(value)};
      save();redrawTwin();notice('Confirmed in your browser draft.');return;
    }
    if(action==='twin-correct-field'){
      const key=btn.dataset.field;
      if(!TWIN_FIELDS.some(x=>x[0]===key))return;
      store.twinProfileOpen=false;redrawTwin();
      const input=document.getElementById('twin-text');
      if(input){input.value=`Please correct what you know about my ${key}. The accurate information is: `;input.focus();}
      return;
    }
    if(action==='twin-voice-toggle'){
      if(!('speechSynthesis' in window)){notice('This browser does not support spoken replies.');return;}
      store.twinVoiceReplies=!store.twinVoiceReplies;save();
      if(!store.twinVoiceReplies)window.speechSynthesis.cancel();
      redrawTwin();notice(store.twinVoiceReplies?'Spoken replies enabled.':'Spoken replies disabled.');return;
    }
    if(action==='twin-profile-toggle'){store.twinProfileOpen=!store.twinProfileOpen;save();redrawTwin();return;}
    if(action==='open-my-profile'){openManualQuestionnaire(true);return;}
    if(action==='open-safe-from-preferences'){selectedInbox='safe';inboxOpen=true;setRoute('messages');return;}
    if(action==='twin-more'){store.twinMoreOpen=!store.twinMoreOpen;save();redrawTwin();return;}
    if(action==='attach-twin-file'){chooseLocalAttachment('twin');return;}
    if(action==='twin-dismiss-attraction'){store.twinAttractionDismissed=true;save();redrawTwin();return;}
    if(action==='twin-prompt'){await sendGuidedMessage(btn.dataset.prompt||'What would you like to know about me?');return;}
    if(action==='twin-clear-profile'){if(!LOCAL){notice('Local Twin deletion is available only on your computer.');return;}if(!confirm('Delete your local twin conversation and draft profile?'))return;try{await twinRequest('/reset',{});store.guidedMessages=[];store.twinProfile={};store.twinProfileOpen=false;store.twinAttractionDismissed=false;save();if(route==='messages')renderMessages();else if(route==='preferences')renderPreferences();else redrawTwin();notice('Local Twin chat reset. Other backend stores are separate.')}catch(err){notice(err.message)}return;}
    if(action==='guided-choice'){const answer=btn.dataset.answer||'';const q=nextTwinQuestion();if(q&&!saveGuidedAnswer(q,answer))return;await sendGuidedMessage(answer,'chat');return;}
    if(action==='guided-skip'){const q=nextTwinQuestion();if(q&&!q.required){store.guidedIndex++;save();redrawTwin();}else notice('This field is required.');return;}
    if(action==='guided-help'){const input=document.getElementById('twin-text');if(input){input.placeholder='Ask about privacy, matching, attraction or Be-You…';input.focus();input.dataset.helpMode='1';}return;}
    if(action==='guided-restart'){store.guidedIndex=0;save();redrawTwin();return;}
    if(action==='guided-save-last'){confirmLastAsProfileAnswer();return;}
    if(action==='share-photo-summary'){await sendGuidedMessage('I just explored some appearance examples. Here is my feedback: '+visualSummary()+' Please help me reflect on what I find attractive, without assuming these choices predict real chemistry.');return;}
    if(action==='twin-toggle-tools'){store.twinToolsOpen=!store.twinToolsOpen;save();redrawTwin();return;}
    if(action==='attraction-conversation'){
      if(store.twinAttractionStage==='describe'||store.twinAttractionStage==='offer'){document.getElementById('twin-text')?.focus();return;}
      store.twinAttractionConversation=true;store.twinAttractionStage='describe';store.twinAttractionDismissed=true;store.twinInlineAttraction=false;
      if(!store.guidedMessages)store.guidedMessages=[];
      store.guidedMessages.push({mine:false,text:'What are you drawn to? Tell me what tends to catch your eye first — features, expressions, style, the overall feeling, or even closeness and intimacy.'});
      save();redrawTwin();document.getElementById('twin-text')?.focus();return;
    }
    if(action==='attraction-skip-description'){store.twinAttractionStage='offer';store.guidedMessages.push({mine:false,text:'Want to swipe through 10 fictional appearance examples next?'});save();redrawTwin();return;}
    if(action==='attraction-decline-cards'){store.twinAttractionConversation=false;store.twinAttractionStage='';store.guidedMessages.push({mine:true,text:'Not now, thanks.'},{mine:false,text:'No problem. We can come back to this whenever you want.'});save();redrawTwin();return;}
    if(action==='twin-close-calibration'){store.twinInlineAttraction=false;store.twinAttractionStage='';store.guidedMessages.push({mine:false,text:'Of course. We can come back to this whenever you want. What else would you like to tell me?'});save();redrawTwin();return;}
    if(action==='attraction-cards-ready'){
      store.twinAttractionTalked=true;store.twinAttractionStage='cards';store.twinAttractionConversation=false;store.twinInlineAttraction=true;store.guidedMessages.push({mine:true,text:'Yes, let’s try it.'},{mine:false,text:'Great. Swipe left or right. If you want, choose a feature or add a few words. After that we can also talk about intimacy, pace, boundaries and what helps you feel safe.'});save();redrawTwin();return;
    }
    if(action==='twin-ask-question'){
      if(LOCAL){await sendGuidedMessage('Could you ask me one interesting, friendly question about myself? Ask only one question and keep it conversational.');}
      else{
        const prompts=['What are your interests, and do you feel like you lose yourself in them?','When do you feel most like yourself?','What do you hope somebody notices about you beyond a photo?','What kind of evening makes you feel truly connected?'];
        const index=(store.localQuestionCount||0)%prompts.length;store.localQuestionCount=index+1;
        store.guidedMessages.push({mine:false,text:prompts[index]});save();redrawTwin();
      }
      return;
    }
    if(action==='inline-attraction'){
      if(!store.twinAttractionTalked){store.twinAttractionConversation=true;store.twinAttractionStage='describe';save();redrawTwin();return;}
      store.twinInlineAttraction=!store.twinInlineAttraction;save();redrawTwin();return;
    }
    if(action==='intimacy-start'){
      store.adultConsent=true;store.twinIntimacyIndex=0;store.twinIntimacyStage='asking';
      store.guidedMessages.push({mine:true,text:'Yes, I choose to save optional intimacy answers in this browser (not encrypted).'});
      askNextIntimacy();return;
    }
    if(action==='intimacy-decline'){
      store.twinIntimacyStage='';store.guidedMessages.push({mine:true,text:'Not now.'},{mine:false,text:'Of course. You decide what to share.'});save();redrawTwin();return;
    }
    if(action==='intimacy-skip'){
      store.twinIntimacyIndex=Number(store.twinIntimacyIndex||0)+1;askNextIntimacy();return;
    }
    if(action==='intimacy-stop'){
      store.twinIntimacyStage='';store.guidedMessages.push({mine:false,text:'Okay, we can leave that there.'});save();redrawTwin();return;
    }
    if(action==='preview-intro'){showVibeIntro();return;}
    if(action==='open-consent-guide'){showConsentGuide();return;}
    if(action==='open-privacy'){showPrivacyModal();return;}
    if(action==='intro'){showIntro();return}if(action==='resume-twin'){setRoute('twin');return}if(action==='preview-discover'){store.onboardComplete=true;save();setRoute('discover');return}
    if(action==='accept-consent'){if(!document.getElementById('consent-gate-check')?.checked)return;store.consentAcknowledged=true;save();const intended=consentTarget||'twin';consentTarget=null;document.getElementById('modal-root').innerHTML='';setRoute(intended);return;}
    if(action==='play-vibe-audio'){openVibeAudioPanel(btn.dataset.vibe||activeVibe().id);return;}
    if(action==='vibe-artists-info'){showVibeArtistInfo();return;}
    if(action==='close-artist-info'){galleryOpen=false;document.getElementById('modal-root').innerHTML='';return;}
    if(action==='close-vibe-gallery'){galleryOpen=false;document.getElementById('modal-root').innerHTML='';return;}
    if(action==='open-vibe-gallery'){renderVibeGallery();return;}
    if(action==='gallery-prev'||action==='gallery-next'){shiftGallery(action==='gallery-next'?1:-1);return;}
    if(action==='gallery-jump'){store.mediaIndex=Math.max(0,Math.min(mediaFor(activeVibe()).length-1,Number(btn.dataset.index)||0));save();renderDiscover();renderVibeGallery();return;}
    if(action==='discuss-vibe'||action==='gallery-discuss'){discussVibe();return;}
    if(action==='dismiss-vibe-intro'){store.vibeIntroSeen=true;store.vibeIntroVersion='human-art-short-definition-v6';save();document.getElementById('modal-root').innerHTML='';return}
    if(action==='artist-submissions-info'){notice('Artist submissions are planned, but not open in this prototype. A submission form and rights agreement will be added later.');return}
    if(action==='close-modal'){document.getElementById('modal-root').innerHTML='';return}
    if(action==='intro-go'){const target=Number(btn.dataset.index);if(Number.isInteger(target)&&target>=0&&target<originalSlides.length){introIndex=target;renderIntro();}return}
    if(action==='intro-next'){if(introIndex<originalSlides.length-1){introIndex++;renderIntro()}else goMeetTwin();return}
    if(action==='intro-maja'){showMajaExample(Number(btn.dataset.index || 0));return;}
    if(action==='intro-details'){introIndex=0;renderIntro();return}
    if(action==='intro-meet'){goMeetTwin();return}
    if(action==='intro-back'){introIndex=Math.max(0,introIndex-1);renderIntro();return}
    if(action==='edit-private-photos'){editingPhotosFromTwin=true;store.stage=5;save();setRoute('onboard');return}
    if(action==='step-next'){advanceStep();return}if(action==='step-back'){store.stage=Math.max(0,store.stage-1);save();renderOnboard();return}
    if(action==='rate'){rateCalibration(btn.dataset.rating);return}if(action==='skip-calib'||action==='calibration-continue'){if(route!=='onboard'||calibrationFromTwin||store.twinInlineAttraction){store.twinInlineAttraction=false;calibrationFromTwin=false;save();selectedInbox='twin';inboxOpen=true;setRoute('twin');return;}store.stage=4;save();renderOnboard();window.scrollTo(0,0);return}if(action==='complete-onboard'){completeOnboard();return}
    if(action==='daily-calibration'){store.twinInlineAttraction=true;save();setRoute('twin');return}
    if(action==='clear-adult'){store.adult={};store.adultConsent=false;save();renderOnboard();notice('Optional intimate answers cleared.');return}
    if(action==='dictate'){
      const target=document.getElementById(btn.dataset.target);
      if(!target)return;
      const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
      if(!Recognition){notice('Speech-to-text is not supported in this browser. Try Chrome with microphone permission, or type your answer.');return;}
      if(window.__beYouSpeech){try{window.__beYouSpeech.stop()}catch(_){}window.__beYouSpeech=null;return;}
      const recognition=new Recognition();window.__beYouSpeech=recognition;
      recognition.lang=document.documentElement.lang==='sv'?'sv-SE':(navigator.language||'en-US');
      recognition.interimResults=false;recognition.continuous=true;
            recognition.onresult=event=>{const words=Array.from(event.results).slice(event.resultIndex).filter(r=>r.isFinal).map(r=>r[0]?.transcript||'').join(' ').trim();if(!words)return;target.value=[target.value.trim(),words].filter(Boolean).join(' ');target.dispatchEvent(new Event('input',{bubbles:true}));};
      recognition.onerror=event=>{if(event.error!=='aborted')notice('Voice input unavailable: '+event.error+'. You can type your answer instead.');};
      recognition.onend=()=>{if(window.__beYouSpeech===recognition)window.__beYouSpeech=null;btn.classList.remove('recording');btn.textContent=btn.dataset.target==='twin-text'?'🎙':'🎙 Speak my answer';};
      try{recognition.start();btn.classList.add('recording');btn.textContent=btn.dataset.target==='twin-text'?'■':'■ Stop speaking';}catch(err){window.__beYouSpeech=null;notice('Could not start voice input: '+err.message)}
      return;
    }
    if(action==='affection-toggle'){
      const side=btn.dataset.side,tag=btn.dataset.tag;
      if(!['give','receive'].includes(side)||!AFFECTION_STYLES.some(([id])=>id===tag))return;
      const values=new Set(store.affection[side]||[]);
      values.has(tag)?values.delete(tag):values.add(tag);
      store.affection[side]=[...values];save();
      btn.classList.toggle('selected',values.has(tag));
      btn.setAttribute('aria-pressed',String(values.has(tag)));
      return;
    }
    if(action==='toggle-photo-tag'){const photo=activeVisualCandidate();if(!photo)return;const tag=btn.dataset.tag;if(!PHOTO_FEEDBACK_TAGS.some(([id])=>id===tag))return;const draft=store.photoDrafts[photo.id]||{tags:[],note:''};const tags=new Set(draft.tags||[]);tags.has(tag)?tags.delete(tag):tags.add(tag);draft.tags=[...tags];draft.optOut=false;store.photoDrafts[photo.id]=draft;save();btn.classList.toggle('selected',tags.has(tag));btn.setAttribute('aria-pressed',String(tags.has(tag)));updatePhotoGuard();return}if(action==='skip-photo-feedback'){const photo=activeVisualCandidate();if(!photo)return;const draft=store.photoDrafts[photo.id]||{tags:[],note:''};draft.optOut=!draft.optOut;if(draft.optOut){draft.tags=[];draft.note='';document.querySelector('[data-photo-note]')?.setAttribute('value','');document.querySelectorAll('.photo-tag.selected').forEach(x=>{x.classList.remove('selected');x.setAttribute('aria-pressed','false')});}store.photoDrafts[photo.id]=draft;save();if(route==='twin')redrawTwin();else if(route==='messages'&&selectedInbox==='twin')renderMessages();else renderOnboard();return}

    if(action==='studio-open'){studioIndex=Math.max(0,Math.min(2,Number(btn.dataset.index)||0));studioReviewOpen=true;studioEditing=false;renderStudio();document.querySelector('[data-action="studio-close"]')?.focus();return}
    if(action==='studio-close'){studioReviewOpen=false;studioEditing=false;renderStudio();return}
    if(action==='studio-no'){judgeStudio('no');return}
    if(action==='studio-next'||action==='studio-prev'||action==='studio-jump'){studioIndex=action==='studio-jump'?Math.min(2,Math.max(0,Number(btn.dataset.index)||0)):(studioIndex+(action==='studio-next'?1:2))%3;studioEditing=false;renderStudio();return}
    if(action==='studio-edit'){studioEditing=true;renderStudio();document.getElementById('studio-editor-text')?.focus();return}
    if(action==='studio-cancel'){studioEditing=false;renderStudio();return}
    if(action==='studio-yes'){judgeStudio('yes');return}
    if(action==='studio-save'){if(!normalize(store.previewNotes[studioIndex])){notice('Write your reply first, or choose Yes.');document.getElementById('studio-editor-text')?.focus();return}store.previewDone[studioIndex]=true;store.previewJudgments[studioIndex]='edit';save();await savePreview(studioIndex,false);studioReviewOpen=false;studioEditing=false;renderStudio();return}
    if(action==='preview-approve'){savePreview(Number(btn.dataset.previewId),true);return}
    if(action==='preview-save'){await savePreview(Number(btn.dataset.previewId),false);return}
    if(action==='open-released-vibes'){if(!canExploreVibes()){studioDemoTick();return;}setRoute('vibes');return;}
    if(action==='open-studio'){setRoute('studio');return}
    if(action==='daily'){if(!LOCAL){notice('Daily AI questions are available on your local v3 backend.');return}if(!backendState?.started){startTwinBackground();return}if(waiting)return;waiting=true;try{const r=await api('/api/daily',{});backendState=r.state;renderTwin()}catch(err){notice('Could not load daily questions: '+err.message)}finally{waiting=false}return}
    if(action==='ask-pattern'){if(backendState?.started){const t=document.getElementById('twin-text');if(t){t.value='What have you started to understand about me, and what are you still unsure about?';t.focus()}}else notice('Connect your local twin to inspect its real understanding.');return}
    if(action==='suggest-date'){const t=document.getElementById('twin-text');if(t){t.value='I want to talk about someone I met or a dating experience. Can we discuss it?';t.focus()}return}
    if(action==='edit-looks'){showTwinSettings=!showTwinSettings;store.twinToolsOpen=false;redrawTwin();if(showTwinSettings)document.getElementById('twin-settings')?.scrollIntoView({behavior:'smooth',block:'nearest'});return}
    if(action==='toggle-portrait'){showPortrait=!showPortrait;redrawTwin();return}
    if(action==='refresh-portrait'){await refreshPortrait();return}
    if(action==='media-prev'||action==='media-next'){shiftGallery(action==='media-next'?1:-1);return}
    if(action==='vibe-pass'||action==='vibe-like'){galleryOpen=false;const choice=action==='vibe-like'?'like':'pass';animateThen(document.querySelector('.vibe-shell'),choice==='like'?'right':'left',()=>flagVibe(choice));return}
    if(action==='match-share-photos'){
      if(!VIBES.some(v=>v.id===selectedInbox))return;
      const story=ensureMatchStory(selectedInbox);if(story.photosUnlocked)return;
      story.photosUnlocked=true;
      store.demoMessages[selectedInbox].push({mine:true,text:'I’d be happy to share photos.'},{mine:false,text:'Me too. Okay, let’s see! 😊'});
      save();renderMessages();return;
    }
    if(action==='match-date-idea'){
      if(!VIBES.some(v=>v.id===selectedInbox))return;
      const story=ensureMatchStory(selectedInbox);story.dateIdea=true;
      save();renderMessages();return;
    }
    if(action==='match-send-date'){
      if(!VIBES.some(v=>v.id===selectedInbox))return;
      const story=ensureMatchStory(selectedInbox);story.dateIdea=true;story.dateSent=true;
      store.demoMessages[selectedInbox].push({mine:true,text:'Would you like to get Italian food on Monday around 19:00?'},{mine:false,text:'Monday works for me. Somewhere with really good tiramisu?'});
      save();renderMessages();return;
    }
    if(action==='reset-vibes'){store.likes={};store.matchStories={};store.demoMessages={};store.mediaIndex=0;store.vibeIndex='2';save();renderDiscover();return}
    if(action==='inbox'){selectedInbox=btn.dataset.id;inboxOpen=true;if(selectedInbox==='twin'&&!store.twinPrivacyAcknowledged){showTwinPrivacyGate();return;}renderMessages();return}
    if(action==='save-preferences'){save();notice('Your answers are saved in this browser. To update the local twin, share changes in chat.');return}
    if(action==='share-looks'){if(!LOCAL||!backendState?.started)return;const p=store.physical;const lines=[['Attraction',p.appearance],['Hard limits',p.limits],['Flexibility',p.flex],['What grows attraction',p.expression]].filter(x=>normalize(x[1])).map(x=>`${x[0]}: ${x[1]}`);if(!lines.length){notice('Describe some preferences first.');return}if(!confirm('Send these NON-INTIMATE preferences to your private local AI twin for modelling?'))return;try{await api('/api/chat',{mode:'twin',message:'I want you to remember these voluntarily shared attraction preferences as preferences, NOT personality diagnoses:\n'+lines.join('\n')});backendState=await api('/api/state');notice('Sent explicitly to your local Twin.')}catch(err){notice(err.message)}return}
    if(action==='remove-private-photo'){store.privatePhotos.splice(Number(btn.dataset.index),1);save();renderOnboard();return}
    if(action==='clear-browser'){clearBrowser();return}if(action==='reset-backend'){await deleteBackend();return}
  });
  function updatePhotoGuard(){const p=activeVisualCandidate();if(!p)return;const d=store.photoDrafts[p.id]||{};const guard=document.getElementById('photo-feedback-guard');if(guard)guard.textContent='';}
  document.addEventListener('input',ev=>{const el=ev.target;if(el.matches('[data-group][name]')){const group=el.dataset.group,key=el.name;if(group==='adult'&&!store.adultConsent)return;store[group][key]=el.value;save()}if(el.matches('[data-preview]')){store.previewNotes[el.dataset.preview]=el.value;save()}if(el.matches('[data-photo-note]')){const key=el.dataset.photoNote;const draft=store.photoDrafts[key]||{tags:[],note:''};draft.note=el.value.slice(0,240);if(normalize(draft.note))draft.optOut=false;store.photoDrafts[key]=draft;save();updatePhotoGuard()}});
  async function addPrivatePhotos(files){
    const list=[...files].filter(f=>['image/jpeg','image/png','image/webp'].includes(f.type));
    for(const file of list.slice(0,Math.max(0,5-store.privatePhotos.length))){
      try{
        const bitmap=await createImageBitmap(file);const scale=Math.min(1,640/Math.max(bitmap.width,bitmap.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close?.();store.privatePhotos.push(canvas.toDataURL('image/jpeg',.68));save();
      }catch(err){notice('Could not add photo: '+err.message)}
    }
    if(route==='onboard')renderOnboard();
  }
  document.addEventListener('change',ev=>{if(ev.target.id==='private-photo-input'){addPrivatePhotos(ev.target.files);return;}
const el=ev.target;if(el.matches('[data-group][name]')){if(el.dataset.group==='adult'&&!store.adultConsent)return;store[el.dataset.group][el.name]=el.value;if(el.dataset.group==='basic'&&['seeking','intent'].includes(el.name)){delete store.visualPlans[today()];}save()}if(el.id==='focus-select'){store.focus=el.value;save();renderOnboard()}    if(el.id==='consent-ack'){store.consentAcknowledged=el.checked;save();}
    if(el.id==='twin-gate-agree'){const b=document.getElementById('begin-twin-button');if(b)b.disabled=!el.checked;}
    if(el.id==='consent-gate-check'){const b=document.getElementById('consent-gate-continue');if(b)b.disabled=!el.checked;}
if(el.id==='adult-consent'){store.adultConsent=el.checked;store.adultOpen=true;if(!el.checked)store.adult={};save();renderOnboard()}if(el.id==='adult-details'){store.adultOpen=el.open;save()}});
  document.addEventListener('submit',async ev=>{
    if(ev.target.id==='safe-chat-form'){
      ev.preventDefault();const field=ev.target.querySelector('#safe-chat-text');const msg=normalize(field?.value).slice(0,700);if(!msg)return;
      safeAdvance(msg);
      if(safeConversation.length>24)safeConversation=safeConversation.slice(-24);
      if(route==='messages')renderMessages();else renderBeSafe();
      const thread=document.querySelector('.safe-chat-thread');if(thread)thread.scrollTop=thread.scrollHeight;return;
    }
    if(ev.target.id==='twin-attraction-description-form'){
      ev.preventDefault();
      const value=String(ev.target.querySelector('#twin-attraction-description')?.value||'').trim();
      if(!value){notice('Describe your preferences, or choose Skip for now.');return;}
      store.physical.appearance=value.slice(0,1200);
      store.twinAttractionStage='offer';save();redrawTwin();
      notice('Saved in this browser. You can review or change it in your profile.');
      return;
    }
    if(ev.target.id==='twin-answers-form'){
      ev.preventDefault();const fd=new FormData(ev.target);const edits={...(store.twinProfileEdits||{})};
      for(const [key] of TWIN_FIELDS){edits[key]=String(fd.get(key)||'').trim().slice(0,240);}
      store.twinProfileEdits=edits;save();notice('Saved to your browser draft. Not yet sent to Qwen.');return;
    }
    if(ev.target.id==='twin-form'){
      ev.preventDefault();const input=document.getElementById('twin-text');const msg=String(input?.value||'').trim();if(!msg)return;
      if(input)input.value='';if(input)delete input.dataset.helpMode;
      if(store.twinInlineAttraction && store.twinAttractionStage==='cards'){
        const candidate=activeVisualCandidate();
        if(candidate){
          const draft=store.photoDrafts[candidate.id]||{tags:[],note:''};
          draft.note=[draft.note,msg].filter(Boolean).join(' · ').slice(0,240);
          store.photoDrafts[candidate.id]=draft;
        }
        store.guidedMessages.push({mine:true,text:msg.slice(0,700)},{mine:false,text:'Got it. Does this look appeal to you overall? You can swipe left, right, or choose not sure.'});
        save();redrawTwin();return;
      }
      if(store.twinIntimacyStage==='asking'&&store.adultConsent){
        const [key]=INTIMACY_QUESTIONS[Math.min(INTIMACY_QUESTIONS.length-1,Number(store.twinIntimacyIndex||0))];
        store.adult[key]=msg.slice(0,800);
        store.guidedMessages.push({mine:true,text:msg.slice(0,800)});
        store.twinIntimacyIndex=Number(store.twinIntimacyIndex||0)+1;
        askNextIntimacy();return;
      }
      if(store.twinAttractionConversation&&store.twinAttractionStage==='describe'){
        store.physical.appearance=msg.slice(0,1200);
        store.guidedMessages.push({mine:true,text:msg.slice(0,1200)}, {mine:false,text:'Thank you. Want to look at 10 fictional appearance examples next? You can skip them if you prefer.'});
        store.twinAttractionStage='offer';save();redrawTwin();return;
      }
      await sendGuidedMessage(msg,'chat');
    }if(ev.target.id==='demo-message-form'){ev.preventDefault();const input=document.getElementById('demo-message');const text=normalize(input?.value);if(!text)return;if(selectedInbox==='twin'){setRoute('twin');return}const arr=store.demoMessages[selectedInbox]||[];arr.push({mine:true,text:first(text,2000)});const reply=/italian|dinner|restaurant|monday|19:00/i.test(text)?'That sounds good. Let’s pick somewhere we can actually hear each other talk.':/photo|picture/i.test(text)?'We can share pictures when we are both ready.':/jazz|music|concert/i.test(text)?'A good live set and a long conversation? I’m in.':/walk|hike|outdoor/i.test(text)?'I like the sound of that. Do you have a favourite place?':'That’s interesting. Tell me more — I want to hear it from you.';arr.push({mine:false,text:reply});store.demoMessages[selectedInbox]=arr;save();renderMessages()}});
  document.addEventListener('keydown',ev=>{
    if(document.querySelector('.heritage-intro') && ['ArrowLeft','ArrowRight'].includes(ev.key) && !ev.target.closest('input,textarea,button')){ev.preventDefault();const next=introIndex+(ev.key==='ArrowRight'?1:-1);if(next>=0&&next<originalSlides.length){introIndex=next;renderIntro();}return;}
    if(studioReviewOpen&&['ArrowLeft','ArrowRight'].includes(ev.key)&&!ev.target.closest('textarea,input,button')){ev.preventDefault();judgeStudio(ev.key==='ArrowRight'?'yes':'no');return;}
    if(studioReviewOpen&&ev.key==='Escape'){ev.preventDefault();studioReviewOpen=false;studioEditing=false;renderStudio();return;}if(galleryOpen){if(ev.key==='Escape'){ev.preventDefault();galleryOpen=false;document.getElementById('modal-root').innerHTML='';return;}if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){ev.preventDefault();shiftGallery(ev.key==='ArrowRight'?1:-1);return;}}if(ev.key==='Escape'&&document.querySelector('.modal-scrim')){if(document.querySelector('.vibe-intro-scrim')){store.vibeIntroSeen=true;store.vibeIntroVersion='human-art-short-definition-v6';save()}document.getElementById('modal-root').innerHTML='';return}if(ev.key==='Enter'&&!ev.shiftKey&&ev.target.id==='twin-text'){ev.preventDefault();ev.target.closest('form')?.requestSubmit()}});
  // Image failures are visible instead of appearing as a blank swipe card.
  document.addEventListener('error',ev=>{
    const img=ev.target;if(!img.matches?.('.visual-swipe-card img'))return;
    img.closest('.visual-swipe-card')?.querySelector('.photo-asset-error')?.removeAttribute('hidden');
  },true);
  // Swipe the introduction by native touch gestures (reliable despite pointercancel
  // when Chromium/Samsung browsers take over page panning); mouse drag also works.
  let introGesture=null,introTouch=null;
  function advanceIntroSwipe(dx,dy){
    if(!document.querySelector('.heritage-intro')||Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.25)return;
    const next=introIndex+(dx<0?1:-1);
    if(next>=0&&next<originalSlides.length){
      const slide=document.querySelector('[data-intro-swipe]');
      animateOnShift(slide,dx<0?'left':'right',()=>{introIndex=next;renderIntro()});
    }
  }
  document.addEventListener('pointerdown',ev=>{
    const slide=ev.target.closest('[data-intro-swipe]');
    if(ev.pointerType!=='mouse'||!slide||ev.target.closest('button,a,input,textarea'))return;
    introGesture={id:ev.pointerId,x:ev.clientX,y:ev.clientY};
  });
  document.addEventListener('pointerup',ev=>{
    if(!introGesture||introGesture.id!==ev.pointerId)return;
    const gesture=introGesture;introGesture=null;
    advanceIntroSwipe(ev.clientX-gesture.x,ev.clientY-gesture.y);
  });
  document.addEventListener('pointercancel',()=>{introGesture=null});
  document.addEventListener('touchstart',ev=>{
    const t=ev.touches[0];
    if(ev.touches.length!==1||!t||!ev.target.closest('[data-intro-swipe]')||ev.target.closest('button,a,input,textarea')){introTouch=null;return;}
    introTouch={id:t.identifier,x:t.clientX,y:t.clientY};
  },{passive:true,capture:true});
  document.addEventListener('touchend',ev=>{
    if(!introTouch)return;
    const touch=Array.from(ev.changedTouches).find(t=>t.identifier===introTouch.id);if(!touch)return;
    const gesture=introTouch;introTouch=null;
    advanceIntroSwipe(touch.clientX-gesture.x,touch.clientY-gesture.y);
  },{passive:true,capture:true});
  document.addEventListener('touchcancel',()=>{introTouch=null},{passive:true,capture:true});
  // Robust native TOUCH gesture navigation; pointercancel on mobile should NOT cancel the swipe.
  // Ordering: Messages -> Discover -> Preferences. Desktop mouse dragging is also supported.
  // Avoid hijacking swipes inside actual Vibe cards, intro modal and input widgets.
  const MAIN_AREAS=['messages','studio','preferences'];
  const swipeArea=()=>route==='messages'&&inboxOpen?null:(route==='discover'?'studio':route);
  const mainSwipeBlocked=(target)=>!!target.closest('input,textarea,select,[contenteditable],.vibe-shell,.vibe-gallery-stage,.vibe-photo-open,.vibe-gallery-thumbs,.visual-swipe-card,.studio-review-dialog,.studio-overlay,.twin-composer,.twin-attraction-form,[data-intro-swipe]');
  let mainTouch=null,mainMouse=null;
  function mainSwipeNavigate(gesture,dx,dy){
    if(!gesture||swipeArea()!==gesture.area||document.querySelector('.modal-scrim'))return;
    if(Math.abs(dx)<64||Math.abs(dx)<Math.abs(dy)*1.3)return;
    const idx=MAIN_AREAS.indexOf(gesture.area),next=MAIN_AREAS[idx+(dx<0?1:-1)];
    if(next)setRoute(next);
  }
  document.addEventListener('touchstart',ev=>{
    const t=ev.touches[0],area=swipeArea();
    if(!t||ev.touches.length!==1||!MAIN_AREAS.includes(area)||!ev.target.closest('main#app')||document.querySelector('.modal-scrim')||mainSwipeBlocked(ev.target)){mainTouch=null;return;}
    mainTouch={id:t.identifier,x:t.clientX,y:t.clientY,area};
  },{passive:true,capture:true});
  document.addEventListener('touchend',ev=>{
    if(!mainTouch)return;
    const t=Array.from(ev.changedTouches).find(t=>t.identifier===mainTouch.id);if(!t)return;
    const gesture=mainTouch;mainTouch=null;
    mainSwipeNavigate(gesture,t.clientX-gesture.x,t.clientY-gesture.y);
  },{passive:true,capture:true});
  document.addEventListener('touchcancel',()=>{mainTouch=null;},{passive:true,capture:true});
  document.addEventListener('pointerdown',ev=>{
    if(ev.pointerType!=='mouse'||ev.button!==0)return;
    const area=swipeArea();
    if(!MAIN_AREAS.includes(area)||!ev.target.closest('main#app')||document.querySelector('.modal-scrim')||mainSwipeBlocked(ev.target))return;
    mainMouse={id:ev.pointerId,x:ev.clientX,y:ev.clientY,area};
  });
  document.addEventListener('pointerup',ev=>{
    if(!mainMouse||mainMouse.id!==ev.pointerId)return;
    const gesture=mainMouse;mainMouse=null;
    mainSwipeNavigate(gesture,ev.clientX-gesture.x,ev.clientY-gesture.y);
  });
  document.addEventListener('pointercancel',()=>{mainMouse=null;});
  // Review the fictional chat log with swipe gestures; no AI guesses become source evidence.
  let studioGesture=null,studioTouch=null;
  function moveStudioReview(dx){const card=document.querySelector('#modal-root .studio-review-dialog');if(!card||swipeAnimating)return;let x=Math.max(-140,Math.min(140,dx));card.style.transition='none';card.style.transform=`translateX(${x}px) rotate(${x/26}deg)`;card.style.opacity=String(1-Math.abs(x)/550);}
  function finishStudioReview(dx,dy){if(!studioReviewOpen||swipeAnimating)return;const card=document.querySelector('#modal-root .studio-review-dialog');if(Math.abs(dx)>76&&Math.abs(dx)>Math.abs(dy)*1.25){judgeStudio(dx>0?'yes':'no');return;}if(card){card.style.transition='transform 220ms ease, opacity 220ms ease';card.style.transform='';card.style.opacity='';}}
  document.addEventListener('pointerdown',ev=>{const card=ev.target.closest('.studio-review-dialog');if(ev.pointerType!=='mouse'||!card||route!=='studio'||!studioReviewOpen||ev.target.closest('button,textarea,input'))return;studioGesture={id:ev.pointerId,x:ev.clientX,y:ev.clientY};});
  document.addEventListener('pointermove',ev=>{if(studioGesture?.id===ev.pointerId)moveStudioReview(ev.clientX-studioGesture.x);});
  document.addEventListener('pointerup',ev=>{if(studioGesture?.id!==ev.pointerId)return;const g=studioGesture;studioGesture=null;finishStudioReview(ev.clientX-g.x,ev.clientY-g.y);});
  document.addEventListener('pointercancel',()=>{studioGesture=null;});
  document.addEventListener('touchstart',ev=>{if(ev.touches.length!==1||!ev.target.closest('.studio-review-dialog')||ev.target.closest('button,textarea,input'))return;const t=ev.touches[0];studioTouch={id:t.identifier,x:t.clientX,y:t.clientY};},{passive:true,capture:true});
  document.addEventListener('touchmove',ev=>{if(!studioTouch)return;const t=[...ev.changedTouches].find(t=>t.identifier===studioTouch.id);if(!t)return;const dx=t.clientX-studioTouch.x,dy=t.clientY-studioTouch.y;if(Math.abs(dx)>15&&Math.abs(dx)>Math.abs(dy)*1.2)moveStudioReview(dx);},{passive:true,capture:true});
  document.addEventListener('touchend',ev=>{if(!studioTouch)return;const t=[...ev.changedTouches].find(t=>t.identifier===studioTouch.id);if(!t)return;const g=studioTouch;studioTouch=null;finishStudioReview(t.clientX-g.x,t.clientY-g.y);},{passive:true,capture:true});
  document.addEventListener('touchcancel',()=>{studioTouch=null;},{passive:true,capture:true});
  // Horizontal touch/mouse gestures only on the calibration portrait; vertical page scroll still works.
  let gesture=null;
  document.addEventListener('pointerdown',ev=>{
    const card=ev.target.closest('.visual-swipe-card');if(ev.pointerType!=='mouse'||!card||route!=='onboard'||store.stage!==3)return;
    gesture={id:ev.pointerId,startX:ev.clientX,startY:ev.clientY,card};
  });
  document.addEventListener('pointermove',ev=>{
    if(!gesture||gesture.id!==ev.pointerId||!gesture.card.isConnected)return;
    const dx=ev.clientX-gesture.startX,dy=ev.clientY-gesture.startY;
    if(Math.abs(dx)>Math.abs(dy)*1.3){const move=Math.max(-110,Math.min(110,dx));gesture.card.style.transform=`translateX(${move}px) rotate(${move/22}deg)`;}
  });
  document.addEventListener('pointerup',ev=>{
    if(!gesture||gesture.id!==ev.pointerId)return;
    const dx=ev.clientX-gesture.startX,dy=ev.clientY-gesture.startY;
    const portrait=gesture.card;gesture=null;
    if(Math.abs(dx)>75&&Math.abs(dx)>Math.abs(dy)*1.3){animateThen(portrait,dx>0?'right':'left',()=>rateCalibration(dx>0?'like':'pass'));}else if(portrait.isConnected){portrait.style.transition='transform 180ms ease';portrait.style.transform='';}
  });
  document.addEventListener('pointercancel',()=>{if(gesture?.card?.isConnected)gesture.card.style.transform='';gesture=null;});
  document.addEventListener('keydown',ev=>{
    if(!ev.target.matches('.visual-swipe-card'))return;
    if(ev.key==='ArrowLeft'){ev.preventDefault();animateThen(ev.target,'left',()=>rateCalibration('pass'))}
    if(ev.key==='ArrowRight'){ev.preventDefault();animateThen(ev.target,'right',()=>rateCalibration('like'))}
  });
  // Swipe the Discover card itself left/right to pass or save a fictional vibe.
  let discoverGesture=null;
  document.addEventListener('pointerdown',ev=>{const card=ev.target.closest('.v26-discover .vibe-info');if(ev.pointerType!=='mouse'||route!=='discover'||galleryOpen||!card||ev.target.closest('button,input,textarea,a'))return;discoverGesture={id:ev.pointerId,x:ev.clientX,y:ev.clientY,card:card.closest('.vibe-shell')};});
  document.addEventListener('pointerup',ev=>{if(!discoverGesture||discoverGesture.id!==ev.pointerId)return;const dx=ev.clientX-discoverGesture.x,dy=ev.clientY-discoverGesture.y;discoverGesture=null;if(route==='discover'&&!galleryOpen&&Math.abs(dx)>85&&Math.abs(dx)>Math.abs(dy)*1.25){const choice=dx>0?'like':'pass';animateThen(document.querySelector('.vibe-shell'),choice==='like'?'right':'left',()=>flagVibe(choice));}});
  document.addEventListener('pointercancel',()=>{discoverGesture=null;});
  // Native mobile touch support for swiping actual vibe cards and appearance examples.
  // Pointer events are often cancelled when a phone takes over vertical scrolling.
  let vibeTouch=null,portraitTouch=null;
  document.addEventListener('touchstart',ev=>{
    const t=ev.touches[0];if(!t||ev.touches.length!==1)return;
    const portrait=ev.target.closest('.visual-swipe-card');
    if(portrait&&route==='onboard'&&store.stage===3){portraitTouch={id:t.identifier,x:t.clientX,y:t.clientY,element:portrait};return;}
    const vibe=ev.target.closest('.v26-discover .vibe-info');
    if(route==='discover'&&vibe&&!galleryOpen&&!ev.target.closest('button,a,input,textarea')){vibeTouch={id:t.identifier,x:t.clientX,y:t.clientY,element:vibe.closest('.vibe-shell')};}
  },{passive:true,capture:true});
  document.addEventListener('touchmove',ev=>{
    const t=ev.touches[0];if(!t)return;
    for(const g of [portraitTouch,vibeTouch]){
      if(!g||g.id!==t.identifier||!g.element?.isConnected)continue;
      const dx=t.clientX-g.x,dy=t.clientY-g.y;
      if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.3){
        const x=Math.max(-120,Math.min(120,dx));
        g.element.style.transition='none';
        g.element.style.transform=`translateX(${x}px) rotate(${x/24}deg)`;
        g.element.style.opacity=String(1-Math.abs(x)/550);
      }
    }
  },{passive:true,capture:true});
  document.addEventListener('touchend',ev=>{
    for(const prop of ['portraitTouch','vibeTouch']){
      const g=prop==='portraitTouch'?portraitTouch:vibeTouch;if(!g)continue;
      const t=[...ev.changedTouches].find(x=>x.identifier===g.id);if(!t)continue;
      if(prop==='portraitTouch')portraitTouch=null;else vibeTouch=null;
      const dx=t.clientX-g.x,dy=t.clientY-g.y,passed=Math.abs(dx)>80&&Math.abs(dx)>Math.abs(dy)*1.3;
      if(passed){
        if(prop==='portraitTouch')animateThen(g.element,dx>0?'right':'left',()=>rateCalibration(dx>0?'like':'pass'));
        else{const choice=dx>0?'like':'pass';animateThen(g.element,dx>0?'right':'left',()=>flagVibe(choice));}
      }else if(g.element.isConnected){g.element.style.transition='transform 190ms ease, opacity 190ms ease';g.element.style.transform='';g.element.style.opacity='';}
    }
  },{passive:true,capture:true});
  document.addEventListener('touchcancel',()=>{portraitTouch=null;vibeTouch=null;},{passive:true,capture:true});
  let galleryGesture=null;
  document.addEventListener('pointerdown',ev=>{const surface=ev.target.closest('[data-gallery-swipe]');if(!surface)return;galleryGesture={x:ev.clientX,y:ev.clientY,at:Date.now()};});
  document.addEventListener('pointerup',ev=>{if(!galleryGesture||!galleryOpen)return;const dx=ev.clientX-galleryGesture.x,dy=ev.clientY-galleryGesture.y;galleryGesture=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.2){shiftGallery(dx<0?1:-1);}});
  // Swipe left/right on the main Discover photograph to view adjacent vibe moments.
  let photoMomentGesture=null,photoMomentTouch=null;
  document.addEventListener('pointerdown',ev=>{const el=ev.target.closest('.vibe-photo-open');if(ev.pointerType==='mouse'&&route==='discover'&&!galleryOpen&&el)photoMomentGesture={id:ev.pointerId,x:ev.clientX,y:ev.clientY};});
  document.addEventListener('pointerup',ev=>{if(!photoMomentGesture||photoMomentGesture.id!==ev.pointerId)return;const dx=ev.clientX-photoMomentGesture.x,dy=ev.clientY-photoMomentGesture.y;photoMomentGesture=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25){shiftGallery(dx<0?1:-1);}});
  document.addEventListener('pointercancel',()=>{photoMomentGesture=null;});
  document.addEventListener('touchstart',ev=>{if(ev.touches.length!==1||route!=='discover'||galleryOpen||!ev.target.closest('.v26-discover .vibe-photo-open'))return;const t=ev.touches[0];photoMomentTouch={id:t.identifier,x:t.clientX,y:t.clientY};},{passive:true,capture:true});
  document.addEventListener('touchend',ev=>{if(!photoMomentTouch||route!=='discover'||galleryOpen)return;const t=[...ev.changedTouches].find(x=>x.identifier===photoMomentTouch.id);if(!t)return;const dx=t.clientX-photoMomentTouch.x,dy=t.clientY-photoMomentTouch.y;photoMomentTouch=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.3){shiftGallery(dx<0?1:-1);}}, {passive:true,capture:true});
  document.addEventListener('touchcancel',()=>{photoMomentTouch=null;},{passive:true,capture:true});
  document.getElementById('privacy-button')?.addEventListener('click',showPrivacyModal);
  document.getElementById('clear-data-button')?.addEventListener('click',clearBrowser);
  render();if(!PREVIEW_MODE)loadBackend();
})();
