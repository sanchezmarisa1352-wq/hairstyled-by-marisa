import {lessonReader, stopLessonReading} from './lesson-reader.js';
import {chapters, units, unit, exams, chapterQuestions, examQuestions, videos, kits, practicals, clients} from './academy-materials.js';

const make = (tag, value, className) => {
  const el = document.createElement(tag);
  if (value) el.textContent = value;
  if (className) el.className = className;
  return el;
};
const p = text => make('p',text);
const heading = text => make('h3',text);
const action = (label, callback) => Object.assign(make('button',label), {type:'button',onclick:callback});
function link(label,url) {
  return Object.assign(make('a',label),{href:url,target:'_blank',rel:'noopener noreferrer'});
}
function read(key) {
  try { return JSON.parse(localStorage.getItem(key)) || {}; }
  catch { return {}; }
}
function openPhotos() {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open('wig-academy-portfolio',1);
    request.onupgradeneeded = () => request.result.createObjectStore('photos');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function photoRecord(key, action, value) {
  const db = await openPhotos();
  try {
    return await new Promise((resolve,reject) => {
      const tx = db.transaction('photos',action === 'get' ? 'readonly' : 'readwrite');
      const store = tx.objectStore('photos');
      const request = action === 'put' ? store.put(value,key) : store[action](key);
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  } finally { db.close(); }
}
const percent = score => score ? Math.round(100*score.correct/score.total) : 0;
const eligible = score => !!score && score.correct / score.total >= .8;

export function setupAcademy(db) {
  const root = document.getElementById('academy-app');
  const progress = make('p');
  progress.setAttribute('role','status');
  const bar = Object.assign(make('progress'),{max:30,value:0});
  bar.setAttribute('aria-label','Textbook progress');
  const nav = make('nav',null,'academy-nav');
  nav.setAttribute('aria-label','Wig Academy');
  const panel = make('div',null,'academy-workspace');
  const status = make('p',null,'academy-muted');
  status.setAttribute('role','status');
  let key, state, account, epoch = 0, activeChapter = 0, chat = [];
  const views = {'Classroom':classroom,'Textbook':textbook,'Video studio':videoStudio,'Exams':assessments,
    'Study games':study,'Client simulator':simulator,'Practical labs':labs,'Ask Lola':instructor,
    'Notebook':notebook,'Gradebook':gradebook,'Student kit':supplies};
  const primary = ['Classroom','Textbook','Practical labs','Ask Lola'];
  const menu=make('details',null,'academy-menu');
  const more=make('summary','Study tools');
  const menuButtons=make('div',null,'academy-menu-options');
  menu.append(more,menuButtons);
  const tabs = Object.keys(views).map(name => {
    const tab=action(name,() => {menu.open=false;show(name,true);});
    (primary.includes(name) ? nav : menuButtons).append(tab);
    return tab;
  });
  nav.append(menu);
  root.append(nav,panel,status);
  panel.tabIndex=-1;

  function updateProgress() {
    const passed = chapters.filter((_,i) => eligible(state.scores['ch-'+i])).length;
    progress.textContent = state.read.length+' of 30 chapters read · '+passed+(passed===1?' test passed':' tests passed');
    bar.value = state.read.length;
  }
  function save() {
    try { localStorage.setItem(key,JSON.stringify(state)); status.textContent = ''; }
    catch { status.textContent = 'This browser could not save your progress. Check device storage or privacy settings.'; }
    updateProgress();
  }
  function show(name, focus = false) {
    if (!account) return;
    stopLessonReading();
    epoch++;
    photoCleanups.splice(0).forEach(clean => clean());
    panel.replaceChildren();
    tabs.forEach(tab => tab.setAttribute('aria-pressed',String(tab.textContent === name)));
    views[name]();
    if (focus) { panel.focus({preventScroll:true}); panel.scrollIntoView({block:'start'}); }
  }
  function activate(userId) {
    if (account === userId) return;
    account = userId;
    key = 'wig-academy-v2:'+userId;
    const starter = read('wig-academy-starter-v1');
    state = {read:[],scores:{},notes:starter.notes || '',kit:[],starterCount:starter.done?.length || 0,
      clients:[],labs:{},bench:{},mastered:[],bestRun:0,bookmark:0,starterKit:starter.kit?.length || 0,...read(key)};
    activeChapter = state.bookmark;
    chat = [];
    updateProgress();
    show('Classroom');
  }
  function clear() {
    stopLessonReading();
    epoch++;
    photoCleanups.splice(0).forEach(clean => clean());
    account = null;
    chat = [];
    state = null;
    panel.replaceChildren();
    progress.textContent = '';
    bar.value = 0;
    status.textContent = '';
  }
  function classroom() {
    const overview=make('section',null,'academy-overview');
    const current=chapters[activeChapter];
    const title=make('div');
    title.append(heading('Student classroom'),p('Study the technique, practice it at the bench, then test what you can explain.'));
    const meter=make('div',null,'academy-meter');
    meter.append(progress,bar);
    overview.append(title,meter);
    const resume=make('div',null,'academy-resume');
    const summary=make('div');
    summary.append(make('p','Chapter '+(activeChapter+1),'academy-kicker'),make('h4',current.title),p(current.reading[1]));
    resume.append(summary,action(state.read.length || activeChapter ? 'Continue reading' : 'Start Chapter 1',() => show('Textbook',true)));
    const modules=make('div',null,'academy-modules');
    const descriptions=[
      'Wig history, cap types, fiber, lace, quality control and consultations.',
      'Natural-hair prep, cornrows, braid-downs, cap mapping and lace customization.',
      'Sewing, ventilation, retention, installation, removal and troubleshooting.',
      'Color chemistry, creative design, cutting, repairs, hair replacement and the capstone.'
    ];
    units.forEach((title,group)=>{
      const list=chapters.map((chapter,index)=>({chapter,index})).filter(({index})=>unit(index)===group);
      const card=make('details',null,'academy-module');
      const summary=make('summary');
      const complete=list.filter(({index})=>state.read.includes(index)).length;
      summary.append(make('span','Module '+(group+1)+' · '+complete+'/'+list.length+' read','academy-kicker'),
        make('strong',title),make('span',descriptions[group],'academy-module-description'));
      const chapterList=make('div',null,'academy-module-list');
      list.forEach(({chapter,index})=> {
        const button=action((index+1)+'. '+chapter.title+(state.read.includes(index)?' ✓':''),()=>{
          activeChapter=index;
          state.bookmark=index;
          save();
          show('Textbook',true);
        });
        chapterList.append(button);
      });
      card.append(summary,chapterList);
      modules.append(card);
    });
    panel.append(overview,resume,make('h4','Course modules','academy-module-heading'),modules);
  }

  function videoCard([,title,id,task]) {
    const card = make('article',null,'academy-card');
    const open = action('Play lesson',() => {
      const iframe = Object.assign(make('iframe'),{
        src:'https://www.youtube-nocookie.com/embed/'+id,
        title,referrerPolicy:'strict-origin-when-cross-origin',allowFullscreen:true
      });
      iframe.allow='encrypted-media; picture-in-picture; fullscreen';
      open.replaceWith(iframe);
    });
    card.append(make('h4',title),p(task),open,link('Watch on YouTube ↗','https://www.youtube.com/watch?v='+id));
    return card;
  }
  function videoStudio() {
    const grid = make('div',null,'academy-grid');
    grid.append(...videos.map(videoCard));
    panel.append(heading('Video studio'),p('Pause where indicated and practice the observation on your own mannequin or swatch.'),grid);
  }
  function textbook() {
    const layout = make('div',null,'academy-layout');
    const index = make('div',null,'academy-index');
    const lesson = make('article',null,'academy-lesson');
    lesson.tabIndex = -1;
    panel.append(layout);
    layout.append(index,lesson);
    const select = make('select');
    select.setAttribute('aria-label','Choose a textbook chapter');
    for (const [group,title] of units.entries()) {
      const options = make('optgroup');
      options.label = title;
      chapters.forEach((chapter,i) => {
        if (unit(i) === group) options.append(new Option((i+1)+'. '+chapter.title,i));
      });
      select.append(options);
    }
    const picker=make('label','Jump to a chapter','academy-chapter-picker');
    picker.append(select);
    index.append(picker);
    units.forEach((title, group) => {
      const details = make('details');
      details.open = unit(activeChapter) === group;
      details.dataset.group=String(group);
      details.append(make('summary',title));
      chapters.forEach((chapter,i) => {
        if (unit(i) === group) {
          const button=action((i+1)+'. '+chapter.title,() => open(i,true));
          button.dataset.chapter=String(i);
          details.append(button);
        }
      });
      index.append(details);
    });
    select.onchange = () => open(Number(select.value),true);
    function open(i,focus) {
      stopLessonReading();
      activeChapter = i;
      state.bookmark = i;
      select.value = String(i);
      index.querySelectorAll('[data-chapter]').forEach(button=>{
        if (Number(button.dataset.chapter)===i) button.setAttribute('aria-current','true');
        else button.removeAttribute('aria-current');
      });
      index.querySelectorAll('details').forEach(details=>{
        if (Number(details.dataset.group)===unit(i)) details.open=true;
      });
      const {title,topics,sources,caseStudy,reading,readingHeads,comparison} = chapters[i];
      const [feature,objective,first,second,third,steps,standard]=reading;
      const banner=make('header',null,'academy-chapter-header');
      const label='Module '+(unit(i)+1)+' · Chapter '+(i+1)+' of '+chapters.length;
      banner.append(make('p',label,'academy-kicker'),heading(title),p(objective));
      const jump=make('div',null,'academy-chapter-links');
      const destinations = [['Lesson','lesson'],['Bench lab','lab'],['Techniques','techniques']];
      const lessonVideos=videos.filter(([chapter]) => chapter===i);
      if (lessonVideos.length) destinations.push(['Video','video']);
      const test=()=>quiz('ch-'+i,title,chapterQuestions(i),() => show('Textbook',true));
      destinations.forEach(([label,section])=>jump.append(action(label,()=>{
        const destination=lesson.querySelector('[data-section="'+section+'"]');
        destination.focus({preventScroll:true});
        destination.scrollIntoView({block:'start'});
      })));
      jump.append(action('Chapter test',test));
      banner.append(lessonReader([title,objective,feature,...[first,second,third].flatMap((body,index)=>[readingHeads[index],body]),'At the workbench',...steps.split('\n'), 'How to assess your work',standard]),jump);
      lesson.replaceChildren(banner);

      const section=(label,name,style)=>{
        const item=make('section',null,style || 'academy-reader-section');
        item.tabIndex=-1;
        item.dataset.section=name;
        item.append(make('h4',label));
        return item;
      };
      const read=section(feature,'lesson','academy-reading');
      [first,second,third].forEach((body,index)=>read.append(make('h5',readingHeads[index]),p(body)));
      if (i===0) {
        read.append(link('See the original wig and the reconstructed mesh foundation ↗','https://intarch.ac.uk/journal/issue42/6/3.cfm'),
          link('Explore eighteenth-century wigmaking ↗','https://www.colonialwilliamsburg.org/events/wigmaker/'));
      }
      lesson.append(read);

      if (comparison) {
        const [caption,secondColumn,thirdColumn,rows]=comparison;
        const block=section(caption,'comparison');
        const grid=make('div',null,'academy-table-scroll');
        const table=make('table');
        table.setAttribute('aria-label',caption);
        const tr=make('tr');
        ['Type or sign',secondColumn,thirdColumn].forEach(text=>{
          const th=make('th',text);
          th.scope='col';
          tr.append(th);
        });
        table.createTHead().append(tr);
        const body=table.createTBody();
        rows.forEach(row=>{
          const line=make('tr');
          row.forEach((text,col)=>{
            const cell=make(col===0?'th':'td',text);
            if (col===0) cell.scope='row';
            line.append(cell);
          });
          body.append(line);
        });
        grid.append(table);
        block.append(grid);
        lesson.append(block);
      }
      const lab=section('At the workbench','lab','academy-reader-section academy-bench');
      const stepsList=make('ol');
      steps.split('\n').forEach((step,index)=>{
        const item=make('li');
        const label=make('label');
        const check=Object.assign(make('input'),{type:'checkbox',checked:!!state.bench[i]?.[index]});
        check.onchange=()=>{
          state.bench[i] ??= [];
          state.bench[i][index]=check.checked;
          save();
        };
        label.append(check,make('span',step));
        item.append(label);
        stepsList.append(item);
      });
      lab.append(stepsList,make('h5','How to assess your work'),p(standard),action('Open study notebook',() => show('Notebook',true)));
      lesson.append(lab);

      const techniques=section('Technique reference','techniques');
      for (const [term, explanation, practice] of topics) {
        const detail = make('details',null,'academy-topic');
        detail.append(make('summary',term),p(explanation),make('p',practice,'academy-practice'));
        techniques.append(detail);
      }
      lesson.append(techniques);
      const [situation,decision,,explanation] = caseStudy;
      const example = section('Client case','case');
      const answer=make('details',null,'academy-topic');
      answer.append(make('summary','Reveal the studio decision'),p(decision),p(explanation));
      example.append(p(situation),answer);
      lesson.append(example);
      if (sources.length) {
        const references = make('ul');
        sources.forEach((url,i) => {
          const item = make('li');
          item.append(link('Reading '+(i+1)+' · '+new URL(url).hostname,url));
          references.append(item);
        });
        const referencesSection=section('References','references');
        referencesSection.append(references);
        lesson.append(referencesSection);
      }
      if (lessonVideos.length) {
        const videoSection=section('Watch the technique','video');
        videoSection.append(...lessonVideos.map(videoCard));
        lesson.append(videoSection);
      }
      const controls = make('div',null,'academy-actions');
      const mark = action(state.read.includes(i) ? 'Read ✓' : 'Mark chapter read',() => {
        if (!state.read.includes(i)) state.read.push(i);
        mark.textContent='Read ✓';
        save();
      });
      controls.append(mark,action('Take 20-question test',test));
      if (i > 0) controls.append(action('Previous chapter',() => open(i-1,true)));
      if (i < 29) controls.append(action('Next chapter',() => open(i+1,true)));
      lesson.append(controls);
      if (focus) { save(); lesson.focus({preventScroll:true}); lesson.scrollIntoView({block:'start'}); }
    }
    open(activeChapter,false);
  }

  function assessments() {
    panel.append(heading('Examination room'),p('You pass at 80%. Retakes use a reordered or resampled bank. Your best score counts toward graduation.'));
    exams.forEach(([id,title,start,end,total]) => {
      const card = make('section',null,'academy-card');
      const best = state.scores[id];
      card.append(make('h4',title),p(`${total} questions · Chapters ${start+1}–${end}`+
        (best ? ` · Best ${percent(best)}%` : '')),
        action(best ? 'Retake examination' : 'Start examination',() => quiz(id,title,examQuestions(start,end,total),() => show('Exams'))));
      panel.append(card);
    });
  }
  function quiz(id,title,questions,exit) {
    stopLessonReading();
    const answers = Array(questions.length).fill(null);
    let step = 0;
    function draw() {
      panel.replaceChildren(heading(title),p(`Question ${step+1} of ${questions.length} · ${answers.filter(a => a !== null).length} answered`));
      const q = questions[step];
      const fieldset = make('fieldset',null,'academy-question');
      const legend = make('legend',q.prompt);
      legend.tabIndex = -1;
      fieldset.append(legend);
      for (const choice of q.choices) {
        const control = make('label',null,'academy-option');
        const radio = Object.assign(make('input'),{type:'radio',name:'academy-answer',value:choice,
          checked:answers[step] === choice,onchange:() => { answers[step]=choice; next.disabled=false; }});
        control.append(radio,make('span',choice));
        fieldset.append(control);
      }
      const controls = make('div',null,'academy-actions');
      const next = action(step === questions.length-1 ? 'Submit test' : 'Next question',() => {
        if (step === questions.length-1) finish();
        else { step++; draw(); }
      });
      next.disabled=answers[step] === null;
      if (step > 0) controls.append(action('Previous question',() => { step--; draw(); }));
      controls.append(next,action('Exit test',exit));
      panel.append(fieldset,controls);
      legend.focus({preventScroll:true});
      panel.scrollIntoView({block:'start'});
    }
    function finish() {
      const correct = questions.filter((q,i) => q.answer === answers[i]).length;
      const score = {correct,total:questions.length,at:new Date().toISOString()};
      const previous = state.scores[id];
      if (!previous || correct >= previous.correct) state.scores[id] = score;
      save();
      panel.replaceChildren(heading(title),make('p',`${correct}/${questions.length} · ${percent(score)}% · ${eligible(score) ? 'Passed' : 'Review and retake'}`,'academy-result'));
      questions.forEach((q,i) => {
        if (q.answer === answers[i]) return;
        const correction = make('div',null,'academy-card');
        correction.append(make('h4',q.prompt),p('Your answer: '+answers[i]),p('Correct answer: '+q.answer),p(q.feedback));
        panel.append(correction);
      });
      panel.append(action('Return',exit));
      panel.scrollIntoView({block:'start'});
    }
    draw();
  }

  function study() {
    const stage = make('div',null,'academy-card');
    const select = make('select');
    select.setAttribute('aria-label','Choose a flashcard chapter');
    chapters.forEach((c,i) => select.append(new Option((i+1)+'. '+c.title,i)));
    select.value = String(activeChapter);
    let card = 0;
    function flash(revealed=false) {
      const chapter = Number(select.value);
      const [term,answer] = chapters[chapter].topics[card];
      const id = chapter+'-'+card;
      stage.replaceChildren(p('Card '+(card+1)+' of 5'),heading(term));
      if (revealed) {
        stage.append(p(answer),action(state.mastered.includes(id) ? 'Mastered ✓' : 'Mark mastered',() => {
          if (!state.mastered.includes(id)) state.mastered.push(id);
          save();
          flash(true);
        }));
      } else stage.append(action('Flip card',() => flash(true)));
      stage.append(action('Next card',() => { card=(card+1)%5; flash(); }));
    }
    select.onchange=() => {card=0;flash();};
    const game = make('div',null,'academy-card');
    function play() {
      const chapter = Number(select.value);
      const bank = chapterQuestions(chapter).filter(q => q.id.endsWith('-0'));
      let step = 0, points = 0;
      function round() {
        game.replaceChildren(heading('The five-question challenge'));
        if (step === bank.length) {
          state.bestRun=Math.max(state.bestRun,points);
          save();
          game.append(p(points+' of 5 correct · Personal best '+state.bestRun),action('Play again',play));
          return;
        }
        const q=bank[step];
        const moves = q.choices.map(choice => action(choice,() => {
          moves.forEach(button => {button.disabled=true;});
          if (choice === q.answer) points++;
          game.append(p(choice===q.answer ? 'Correct.' : 'Correct answer: '+q.answer),
            action('Next',() => {step++;round();}));
        }));
        game.append(p(q.prompt),...moves);
      }
      round();
    }
    game.append(heading('The five-question challenge'),p('Match the description to a wig technique or material.'),action('Play this chapter',play));
    const sequence = make('div',null,'academy-card');
    const sequences = [
      ['Glueless fitting',['Prepare the dry foundation','Dry fit with lace intact','Confirm comfort and alignment','Trim spare lace','Check retention while moving']],
      ['Color service',['Identify the fiber and history','Test hair and mesh samples','Evaluate the dry swatch','Apply the approved placement plan','Rinse, dry and document']],
      ['Wig construction',['Measure over the intended base','Select and fit the pattern','Map the panel and tracks','Sew and inspect the interior','Check fit and stretch']]
    ];
    let scenario = -1;
    function orderGame() {
      scenario=(scenario+1)%sequences.length;
      const [title, steps]=sequences[scenario];
      let position=0;
      const list=make('ol');
      const feedback=p('Choose the first step.');
      feedback.setAttribute('role','status');
      sequence.replaceChildren(heading('Put the service in order'),p(title),list,feedback);
      for (const step of [steps[2],steps[4],steps[1],steps[0],steps[3]]) {
        const move=action(step,() => {
          if (step!==steps[position]) {feedback.textContent='Try the step that must happen before this one.';return;}
          list.append(make('li',step));
          move.hidden=true;
          position++;
          feedback.textContent=position===steps.length?'Sequence complete.':'Choose the next step.';
          if (position===steps.length) sequence.append(action('Next service',orderGame));
        });
        sequence.append(move);
      }
    }
    sequence.append(heading('Put the service in order'),action('Play sequencing game',orderGame));
    panel.append(heading('Flashcards & study games'),select,stage,game,sequence);
    flash();
  }

  function simulator() {
    panel.append(heading('Virtual client consultations'),p('Practice diagnosing the need, choosing a service and explaining your decision.'));
    clients.forEach(([name,brief,options,feedback],i) => {
      const card = make('section',null,'academy-card');
      const response = p(state.clients.includes(i) ? 'Case mastered ✓' : '');
      response.setAttribute('role','status');
      const rotation = (i+1)%options.length;
      const actions = [...options.slice(rotation),...options.slice(0,rotation)].map(choice => action(choice,() => {
        if (choice === options[0]) {
          if (!state.clients.includes(i)) state.clients.push(i);
          response.textContent = 'Good decision. '+feedback;
          save();
        } else response.textContent = 'Reconsider the client’s main constraint. '+feedback;
      }));
      card.append(make('h4',name),p(brief),...actions,response);
      panel.append(card);
    });
  }

  function labs() {
    panel.append(heading('Practical labs'),p('Keep mannequin photos and your self-assessment here. Photos stay in this browser. Each lab accepts up to three JPEG, PNG or WebP images, 8 MB each.'));
    practicals.forEach(([title,chapter,prompt,rubric],i) => {
      const card = make('section',null,'academy-card');
      const preview = make('div',null,'academy-photos');
      const feedback = make('p',null,'academy-muted');
      feedback.setAttribute('role','status');
      const photoKey = key+':lab-'+i;
      let urls = [];
      let hasPhotos = false;
      const current = epoch;
      const media = Object.assign(make('input'),{type:'file',accept:'image/jpeg,image/png,image/webp',multiple:true});
      const remove = action('Remove saved photos',async () => {
        try {
          await photoRecord(photoKey,'delete');
          if (epoch !== current) return;
          const previous = state.labs[i] || {checked:[],reflection:''};
          state.labs[i] = {...previous,complete:false};
          complete.disabled=true;
          renderPhotos([]);
          save();
        } catch { feedback.textContent = 'Could not remove photos.'; }
      });
      remove.hidden = true;
      function renderPhotos(photos) {
        urls.forEach(url => URL.revokeObjectURL(url));
        urls = photos.map(photo => URL.createObjectURL(photo));
        preview.replaceChildren(...urls.map((url,index) => Object.assign(make('img'),{
          src:url,alt:`${title} evidence photo ${index+1}`,loading:'lazy'
        })));
        hasPhotos=urls.length>0;
        remove.hidden=!hasPhotos;
        complete.disabled=!hasPhotos;
        complete.textContent=state.labs[i]?.complete && hasPhotos ? 'Self-assessed ✓' : 'Save self-assessment';
      }
      const mediaLabel = make('label','Work photos ');
      mediaLabel.append(media);
      const form = make('form');
      const saved = state.labs[i];
      const fields = rubric.map((label,index) => {
        const el=make('label',null,'academy-option');
        const cb=Object.assign(make('input'),{type:'checkbox',checked:!!saved?.checked?.[index]});
        el.append(cb,make('span',label));
        form.append(el);
        return cb;
      });
      const reflection=Object.assign(make('textarea'),{rows:3,required:true,maxLength:3000,value:saved?.reflection||''});
      const reflectionLabel=make('label','What worked, and what would you change?');
      reflectionLabel.append(reflection);
      const complete=Object.assign(make('button','Save self-assessment'),{type:'submit',disabled:true});
      form.append(reflectionLabel,complete);
      form.onsubmit=event => {
        event.preventDefault();
        if (!hasPhotos || !reflection.value.trim()) { feedback.textContent='Add evidence and a reflection.'; return; }
        const checked=fields.map(cb => cb.checked);
        state.labs[i]={checked,reflection:reflection.value.trim(),complete:checked.every(Boolean)};
        save();
        complete.textContent=state.labs[i].complete?'Self-assessed ✓':'Save self-assessment';
        feedback.textContent=state.labs[i].complete?'Self-assessment saved.':'Reflection saved. Revisit the unchecked rubric items.';
      };
      media.onchange=async () => {
        const photos=Array.from(media.files);
        if (!photos.length) return;
        if (photos.length>3 || photos.some(file => !['image/jpeg','image/png','image/webp'].includes(file.type) || file.size>8*1024*1024)) {
          feedback.textContent='Choose up to three supported images, 8 MB each.';
          media.value='';
          return;
        }
        media.disabled=true;
        remove.disabled=true;
        try {
          await photoRecord(photoKey,'put',photos);
          if (epoch !== current) return;
          if (state.labs[i]) state.labs[i].complete=false;
          renderPhotos(photos);
          save();
          feedback.textContent='Photos saved. Recheck your work using the rubric.';
        } catch { feedback.textContent='Could not save photos on this device.'; }
        finally {media.disabled=false;remove.disabled=false;}
      };
      card.append(make('h4',title),p('Companion lesson: '+chapters[chapter].title),p(prompt),
        mediaLabel,preview,remove,form,feedback);
      panel.append(card);
      photoRecord(photoKey,'get').then(photos => { if (epoch===current) renderPhotos(photos||[]); })
        .catch(() => {if (epoch===current) feedback.textContent='Photo storage is unavailable in this browser.'; });
      photoCleanups.push(() => urls.forEach(url => URL.revokeObjectURL(url)));
    });
  }
  const photoCleanups = [];
  function instructor() {
    const chapter = make('select');
    chapter.setAttribute('aria-label','Lola lesson context');
    chapters.forEach((c,i) => chapter.append(new Option((i+1)+'. '+c.title,i)));
    chapter.value=String(activeChapter);
    const log = make('div',null,'academy-chat');
    log.setAttribute('role','log');
    const form=make('form');
    const ask=Object.assign(make('textarea'),{maxLength:1600,rows:3,required:true});
    const field=make('label','Ask a question about the lesson');
    field.append(ask);
    const send=Object.assign(make('button','Ask Lola'),{type:'submit'});
    const feedback=p('');
    feedback.setAttribute('role','status');
    const quick=action('Give me a practice case',() => {
      ask.value='Give me a realistic practice case from this chapter. Ask me what I would do before giving the solution.';
      form.requestSubmit();
    });
    const refresh=() => {
      log.replaceChildren(...chat.map(({role,content}) =>
        make('p',(role==='assistant'?'Lola · ':'You · ')+content,role==='assistant'?'academy-lola':'academy-you')));
    };
    form.onsubmit=async event => {
      event.preventDefault();
      const content=ask.value.trim();
      if (!content || send.disabled) return;
      const current=epoch;
      const user=account;
      send.disabled=true;
      quick.disabled=true;
      feedback.textContent='Lola is thinking…';
      try {
        const {data:{session}}=await db.auth.getSession();
        if (!session?.access_token || session.user.id !== user) throw new Error();
        const messages=[...chat,{role:'user',content}].slice(-11);
        const response=await fetch('/api/academy-lola',{method:'POST',headers:{
          'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},
          body:JSON.stringify({chapter:Number(chapter.value),messages}),signal:AbortSignal.timeout(30000)});
        const result=await response.json();
        if (!response.ok || typeof result.reply!=='string') throw new Error();
        if (epoch===current) { chat=[...messages,{role:'assistant',content:result.reply}]; refresh(); ask.value=''; feedback.textContent=''; }
      } catch { if (epoch===current) feedback.textContent='Lola is unavailable right now. Your draft is still here. Try again in a moment.'; }
      finally { send.disabled=false;quick.disabled=false; }
    };
    form.append(field,send,quick);
    panel.append(heading('Lola · AI instructor'),p('Ask for a walkthrough, troubleshooting practice or a mock oral exam. Use fictional examples and leave out client details.'),chapter,log,form,feedback);
    refresh();
  }

  function notebook() {
    const textarea = Object.assign(make('textarea'),{rows:13,value:state.notes});
    textarea.setAttribute('aria-label','Study notes');
    textarea.oninput=() => {state.notes=textarea.value;save();};
    panel.append(heading('Study notebook'),p('Notes, grades and progress save in this browser on this device.'),textarea);
    if (state.starterCount || state.starterKit) panel.append(p(`Starter edition: ${state.starterCount} outlines reviewed and ${state.starterKit} supplies checked off. Your original notes carried over.`));
  }

  function gradebook() {
    const records=[...chapters.map(({title},i)=>['ch-'+i,(i+1)+'. '+title]),...exams.map(([id,title])=>[id,title])];
    const passing=records.every(([id])=>eligible(state.scores[id]));
    const labsDone=practicals.every((_,i)=>state.labs[i]?.complete);
    const complete=passing && labsDone && state.read.length===30;
    const list=make('ul');
    const badges=[
      ['First chapter',state.read.length>0],
      ['Lace scholar',eligible(state.scores['ch-11']) && eligible(state.scores['ch-12']) && eligible(state.scores['ch-13'])],
      ['Consultation pro',state.clients.length===clients.length],
      ['Flashcard streak',state.mastered.length>=25 && state.bestRun===5],
      ['Portfolio ready',labsDone],
      ['Wig Academy graduate',complete]
    ];
    badges.forEach(([label,earned]) => list.append(make('li',label+' · '+(earned?'Earned':'In progress'))));
    const table=make('table');
    const header=make('tr');
    ['Assessment','Best score','Status'].forEach(label => {const cell=make('th',label);cell.scope='col';header.append(cell);});
    table.createTHead().append(header);
    const body=table.createTBody();
    records.forEach(([id,title]) => {
      const score=state.scores[id];
      const row=make('tr');
      [title,score?percent(score)+'%':'—',score?(eligible(score)?'Passed':'Review'):'Open']
        .forEach(text=>row.append(make('td',text)));
      body.append(row);
    });
    panel.append(heading('Gradebook & achievements'),list,table,heading('Graduation certificate'),
      p('Read all 30 chapters, earn at least 80% on all chapter tests and four exams, and complete all five photo lab self-assessments.'));
    if (!complete) return;
    const name=Object.assign(make('input'),{type:'text',value:'Marisa Sanchez',maxLength:80,required:true});
    const label=make('label','Name on certificate ');
    label.append(name);
    const form=make('form');
    const certificate=make('section',null,'academy-certificate');
    const print=Object.assign(make('button','Print or save PDF'),{type:'submit'});
    form.append(label,print,certificate);
    form.onsubmit=event=>{
      event.preventDefault();
      if (!name.value.trim()) return;
      certificate.replaceChildren(p('HAIRSTYLED BY MARISA'),heading('Certificate of Completion'),
        make('h4',name.value.trim()),p('The Wig Academy · Professional Wig Mastery'),
        p(new Date().toLocaleDateString('en-US',{dateStyle:'long',timeZone:'America/Los_Angeles'})),
        p('Independent course completion'));
      document.body.classList.add('academy-print');
      try {window.print();} finally {document.body.classList.remove('academy-print');}
    };
    panel.append(form);
  }

  function supplies() {
    const grid=make('div',null,'academy-grid');
    kits.forEach(([id,label,search]) => {
      const card=make('div',null,'academy-card');
      const control=make('label',null,'academy-option');
      const check=Object.assign(make('input'),{type:'checkbox',checked:state.kit.includes(id)});
      check.onchange=() => { state.kit=check.checked?[...state.kit,id]:state.kit.filter(owned=>owned!==id);save(); };
      control.append(check,make('span',label));
      card.append(control,link('Shop on Amazon ↗','https://www.amazon.com/s?k='+encodeURIComponent(search)));
      grid.append(card);
    });
    panel.append(heading('Student kit'),p('Check off what you already own. Compare sizes and material compatibility before ordering.'),
      link('Browse full-kit supplies on Amazon ↗','https://www.amazon.com/s?k=wig+making+starter+kit+lace+ventilation+sewing+canvas+wig+block'),grid);
  }
  return {activate,clear};
}
