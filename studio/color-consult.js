import {consultChecks} from './color-reference.js';
import {el,p,button,heading,field,select} from './color-ui.js';

const prompts = [
 ['goal','What result does the client want?','Desired level and tone, how bright, which features in the reference matter.','textarea'],
 ['roots','Regrowth','Natural or artificial level, inches of regrowth, old coverage near the scalp.'],
 ['band','Previously colored bands','Location, level, undertone or write none observed.'],
 ['mids','Midlengths','Current level, visible warmth, artificial pigment.'],
 ['ends','Ends and lightest pieces','Current level, visible warmth, porosity or fragility.'],
 ['history','Color & chemical history','Box or salon color, bleach, direct dye, henna or unknown products, smoothing, relaxer and dates.','textarea'],
 ['condition','Integrity & sensitivities','Stylist-assessed porosity, elasticity, breakage, irritated scalp or previous reaction.','textarea'],
 ['white','White hair and extensions','Percent and distribution of white hair. Extensions, hairpieces and leave-out.'],
 ['strand','Strand-test results','Product tested, lift/undertone reached, dry deposit, elasticity and any failures.','textarea'],
 ['placement','Placement & service preferences','Face frame, block, foil, balayage, roots/mids/ends; prefer Redken or Schwarzkopf.'],
 ['constraints','Maintenance & boundaries','Budget, number of sessions, upkeep, priority, limits the client has agreed to.'],
 ['post','Measured after lightening','Record level and undertone per zone, remaining bands, condition and whether the photo is wet or dry.','textarea']
];

const choices = {
  goal:[
    ['Desired result','Icy / platinum blonde','Ash blonde','Beige / vanilla blonde','Warm / golden blonde','Bronde','Dark brunette','Copper / red','Vivid / pastel','Match inspiration'],
    ['Service goal','Gray coverage','Root touch-up','Gloss refresh','Going lighter','Going darker','Color correction','Color blocking']
  ],
  history:[['Past services','Virgin hair','Salon color','Box color','Lightener / highlights','Direct dye / vivid','Henna / metallic salts','Relaxer / perm','Keratin / smoothing','Unknown history']],
  condition:[
    ['Porosity','Low porosity','Normal porosity','High porosity','Uneven porosity','Not checked'],
    ['Integrity and scalp','Elasticity normal','Weak / gummy','Breakage','Sensitive or irritated scalp','Prior color reaction','No concerns observed']
  ],
  white:[
    ['White hair','None','Under 25%','25–50%','50–75%','Over 75%','Resistant hairline'],
    ['Extensions','None present','Extensions present','Leave-out present','Attachment boundaries checked','Unknown']
  ],
  strand:[['Strand result','Not tested yet','Reached target','Lift stayed warmer than target','Lift stayed darker than target','Deposited darker than expected','Even deposit','Weak / stretchy','Breakage']],
  placement:[
    ['Placement','All-over','Root retouch','Root melt','Face frame','Full highlight','Partial highlight','Balayage','Color block','Lowlights'],
    ['Preferred color line','Redken','IGORA ROYAL','IGORA VIBRANCE','BLONDME','No preference']
  ],
  constraints:[
    ['Appointment plan','One session if feasible','Open to multiple sessions','Keep as much length as possible','Protect current integrity','Budget sensitive'],
    ['Upkeep','Low maintenance','Regular gloss visits','Regular root visits','Undecided']
  ],
  post:[
    ['Photo and lift','Photo taken on dry hair','Photo taken on damp hair','Even lift','Uneven lift / banding','Different levels by zone'],
    ['Post-lightening integrity','Intact in person','Porous ends','Weak / gummy','Breakage','Not checked']
  ]
};
const zones=new Set(['roots','band','mids','ends']);
const tones=['Pale yellow','Yellow','Yellow-orange','Orange','Red-orange','Red','Neutral / cool','Unknown'];
const levelOptions=[['Choose level',''],...Array.from({length:10},(_,i)=>['Level '+(i+1),String(i+1)]),['Mixed','Mixed'],['Unknown','Unknown'],['Not present','Not present']];

function choiceGroup(title, options) {
  const group=el('fieldset',null,'color-choice-group');
  group.append(el('legend',title));
  const selected=new Set();
  const chips=el('div',null,'color-choice-chips');
  for (const option of options) {
    const chip=button(option,()=>{
      if (selected.has(option)) selected.delete(option);
      else selected.add(option);
      chip.setAttribute('aria-pressed',String(selected.has(option)));
    });
    chip.setAttribute('aria-pressed','false');
    chips.append(chip);
  }
  group.append(chips);
  return {group,value:()=>selected.size?title+': '+[...selected].join(', '):''};
}
function levelGroup(title) {
  const group=el('div',null,'color-zone-pickers');
  const level=select(levelOptions,title+' level');
  const tone=select([['Choose tone',''],...tones.map(t=>[t,t])],title+' tone');
  group.append(field('Level',level),field('Visible tone',tone));
  return {group,value:()=>[level.value?(level.value.match(/^\d+$/)?'level '+level.value:level.value):'',tone.value].filter(Boolean).join(', ')};
}
function quickQuestion([key,title,hint,tag]) {
  const question=el('section',null,'color-question');
  question.append(el('h4',title));
  const values=[];
  if (zones.has(key)) {
    const zone=levelGroup(title);
    question.append(zone.group);
    values.push(zone.value);
  }
  if (key==='post') {
    for (const zoneName of ['Lifted roots / hairline','Lifted mids / band','Lifted ends']) {
      const zone=levelGroup(zoneName);
      question.append(el('h5',zoneName),zone.group);
      values.push(()=>zone.value()?zoneName+': '+zone.value():'');
    }
  }
  for (const [label,...options] of choices[key]||[]) {
    const group=choiceGroup(label,options);
    question.append(group.group);
    values.push(group.value);
  }
  const control=Object.assign(el(tag||'input'),{maxLength:1000});
  if (tag) control.rows=3;
  else control.type='text';
  const details=el('details',null,'color-question-note');
  details.append(el('summary','Add a note'),field(title,control,hint));
  question.append(details);
  return {question,value:()=>[...values.map(read=>read()),control.value.trim()].filter(Boolean).join('; ').slice(0,1600)};
}

async function preparePhoto(file) {
  if (!file || file.size>24*1024*1024 || !file.type.startsWith('image/')) throw Error('Choose a supported image under 24 MB.');
  const objectUrl=URL.createObjectURL(file);
  try {
    const photo=new Image();
    photo.src=objectUrl;
    await photo.decode();
    const factor=Math.min(1,1100/Math.max(photo.naturalWidth,photo.naturalHeight));
    const canvas=document.createElement('canvas');
    canvas.width=Math.max(1,Math.round(photo.naturalWidth*factor));
    canvas.height=Math.max(1,Math.round(photo.naturalHeight*factor));
    const ctx=canvas.getContext('2d');
    if (!ctx) throw Error('Unable to prepare this photo.');
    ctx.fillStyle='#fff';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(photo,0,0,canvas.width,canvas.height);
    let jpeg=canvas.toDataURL('image/jpeg',.77);
    if (jpeg.length>650000) jpeg=canvas.toDataURL('image/jpeg',.55);
    if (jpeg.length>650000) throw Error('Choose a smaller or cropped photo.');
    return jpeg;
  } finally { URL.revokeObjectURL(objectUrl); }
}

export function setupColorConsult(db,root) {
  let owner, cancel, epoch=0;
  function clear() {
    epoch++;
    owner=null;
    cancel?.abort();
    root.replaceChildren();
  }
  function activate(userId) {
    if (owner===userId) return;
    clear();
    owner=userId;
    const version=epoch;
    const form=el('form',null,'color-consult-form');
    const observations={};
    const checks={};
    const photos={};
    const drafts={};
    const status=el('p',null,'color-status');
    status.setAttribute('role','status');
    const output=el('section',null,'color-plan-output');
    output.hidden=true;
    const steps=el('nav',null,'color-tabs');
    steps.setAttribute('aria-label','Consultation stages');
    const sections={};
    let stage='consult';
    let busy=false;
    let photoJobs=0;
    function panel(id,title,sub) {
      const main=el('section',null,'color-consult-panel');
      main.append(heading(title,sub));
      sections[id]=main;
      return main;
    }
    const initial=panel('consult','Client intake','Tap the answers that apply. Add a note only when you need to.');
    const checklist=panel('check','Chair-side checklist','Check each item only after you’ve verified it in person. Lola uses open items to ask follow-up questions.');
    const post=panel('post','After lightening','Add a fresh photo after the lightener is removed and before toner. Keep the original intake for comparison.');
    const postInput=el('div');
    const startGrid=el('div',null,'color-photo-grid');

    function slot(key,title,detail) {
      const wrapper=el('div',null,'color-photo');
      const img=el('img');
      img.alt=title;
      img.hidden=true;
      const caption=el('p',detail);
      const picker=Object.assign(el('input'),{type:'file',accept:'image/*'});
      const message=el('p',null,'color-status');
      message.setAttribute('role','status');
      const remove=button('Remove photo',()=>{
        delete photos[key];
        img.removeAttribute('src');
        img.hidden=true;
        picker.value='';
        remove.hidden=true;
      });
      remove.hidden=true;
      picker.onchange=async()=>{
        const file=picker.files?.[0];
        if (!file) return;
        message.textContent='Preparing photo…';
        photoJobs++;
        picker.disabled=true;
        try {
          const converted=await preparePhoto(file);
          if (version!==epoch) return;
          photos[key]=converted;
          img.src=converted;
          img.hidden=false;
          remove.hidden=false;
          message.textContent='Photo ready.';
        } catch { message.textContent='This image could not be opened. Try a JPEG, PNG, or an iPhone screenshot.'; }
        finally {picker.disabled=false;photoJobs--;picker.value='';}
      };
      wrapper.append(el('h4',title),caption,img,field('Choose photo',picker),remove,message);
      return wrapper;
    }
    startGrid.append(slot('start','Starting hair','Neutral light, hair only. Include the roots and ends.'),
      slot('inspo','Inspiration','Use the client’s preferred color or placement reference.'));
    initial.append(startGrid);
    const moreQuestions=el('details',null,'color-question-note color-more-questions');
    moreQuestions.append(el('summary','Placement, upkeep and other details'));
    for (const prompt of prompts) {
      const [key]=prompt;
      const answer=quickQuestion(prompt);
      observations[key]=answer;
      const target=key==='post'?postInput:['white','placement','constraints'].includes(key)?moreQuestions:initial;
      target.append(answer.question);
    }
    initial.append(moreQuestions);
    post.append(slot('post','Post-lightening photo','Photograph the lifted zones in neutral light and avoid including the client’s face.'),postInput);
    for (const [id,label] of consultChecks) {
      const box=Object.assign(el('input'),{type:'checkbox'});
      checks[id]=box;
      const line=el('label',null,'color-check');
      line.append(box,el('span',label));
      checklist.append(line);
    }
    const consent=Object.assign(el('input'),{type:'checkbox'});
    const consentLine=el('label',null,'color-check');
    consentLine.append(consent,el('span','I have permission to submit these hair photos for AI analysis.'));
    const requestControls=el('section',null,'color-send');
    const send=Object.assign(el('button','Ask Lola for a plan','color-primary'),{type:'submit'});
    const copy=button('Copy plan',async()=>{
      try {await navigator.clipboard.writeText(drafts[stage==='post'?'post':'consult']||'');status.textContent='Plan copied.';}
      catch {status.textContent='Select the plan text to copy it.';}
    });
    const body=el('div',null,'color-plan-copy');
    output.append(el('h4','Lola’s plan draft'),body,copy);
    const tabLabels={consult:'Client intake',check:'Checklist',post:'After lightening'};
    const tabs={};
    for (const id of Object.keys(tabLabels)) {
      tabs[id]=button(tabLabels[id],()=>show(id));
      steps.append(tabs[id]);
    }
    function renderReply(reply) {
      body.replaceChildren();
      if (!reply) return;
      const parts=reply.split(/\n(?=(?:#+\s*)?(?:\*\*)?[A-Z][A-Z /-]{5,}(?:\*\*)?:?\s*\n)/);
      parts.forEach(part=>{
        const lines=part.trim().split('\n');
        if (lines.length>1) {
          const title=lines.shift().replace(/^[#*\s]+|[*:\s]+$/g,'');
          body.append(el('h5',title),p(lines.join('\n').trim()));
        } else body.append(p(part));
      });
    }
    function show(id) {
      stage=id;
      status.textContent='';
      for (const [key,node] of Object.entries(sections)) {
        node.hidden=key!==id;
        tabs[key].setAttribute('aria-pressed',String(key===id));
      }
      requestControls.hidden=id==='check';
      const reply=drafts[id];
      output.hidden=!reply;
      renderReply(reply);
      send.textContent=id==='post'?'Ask Lola to reassess the toner plan':'Ask Lola for a plan';
    }
    initial.append(button('Review the checklist →',()=>show('check')));
    checklist.append(button('Return to intake and send →',()=>show('consult')));
    form.onsubmit=async event=>{
      event.preventDefault();
      if (busy || stage==='check') return;
      const mode=stage;
      if (photoJobs) {status.textContent='Wait for the photo to finish loading.';return;}
      if (!consent.checked) {status.textContent='Confirm permission to share the photos first.';consent.focus();return;}
      const details=Object.fromEntries(Object.entries(observations).map(([key,control])=>[key,control.value()]));
      if (!details.goal) {show('consult');status.textContent='Add the client’s goal first.';observations.goal.question.querySelector('button')?.focus();return;}
      if (mode==='post' && (!photos.post || !details.post)) {
        status.textContent='Add the lifted hair photo and your recorded level, undertone and condition.';return;
      }
      if (mode==='consult' && !photos.start) {status.textContent='Add a starting-hair photo first.';return;}
      status.textContent='Lola is comparing the photos and your notes…';
      busy=true;
      send.disabled=true;
      const request=new AbortController();
      cancel=request;
      try {
        const {data:{session}}=await db.auth.getSession();
        if (epoch!==version || session?.user.id!==owner) throw Error('Sign in to Studio HQ.');
        const images=Object.fromEntries(Object.entries(photos).filter(([key])=>mode==='post'||key!=='post'));
        const result=await fetch('/api/color-plan',{
          method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},
          body:JSON.stringify({phase:mode,observations:details, photos:images,
            checks:Object.keys(checks).filter(key=>checks[key].checked)}),signal:request.signal
        });
        const data=await result.json();
        if (!result.ok || typeof data.reply!=='string') throw Error(data.error||'The review could not be completed.');
        if (epoch!==version) return;
        drafts[mode]=data.reply;
        if (stage===mode) {output.hidden=false;renderReply(data.reply);status.textContent='Plan ready for your review.';}
      } catch(error) {
        if (version===epoch) status.textContent=error.message||'Lola could not complete the review.';
      } finally {busy=false;send.disabled=false;}
    };
    requestControls.append(consentLine,send,button('Clear this case',()=>{if (window.confirm('Clear photos, notes and plans for this case?')) {clear();activate(userId);}}),status);
    form.append(steps,initial,checklist,post,requestControls,output);
    root.append(form);
    show('consult');
  }
  return {activate,clear};
}
