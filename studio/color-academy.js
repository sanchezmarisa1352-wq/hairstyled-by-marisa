import {officialHairPhotos} from './color-photos.js';
import {lessonReader,stopLessonReading} from './lesson-reader.js';
import {colorModules} from './color-lessons.js';
import {levels,systems,recipes,sources,milbonBackbar,mixCalculation} from './color-reference.js';
import {el,p,button,heading,field,anchor,select} from './color-ui.js';

const lessons=colorModules.flatMap(([module,items])=>items.map(item=>({module,item})));
const systemById=Object.fromEntries(systems.map(system=>[system.id,system]));
const sourceLink=key=>anchor(sources[key][0]+' ↗',sources[key][1]);
const number=value=>new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(value);

function read(key) {
  try { return JSON.parse(localStorage.getItem(key))||{}; }
  catch { return {}; }
}
function list(items) {
  const node=el('ul');
  for (const item of items) node.append(el('li',item));
  return node;
}
function table(headers,rows) {
  const outer=el('div',null,'color-table-scroll');
  const grid=el('table');
  const head=el('tr');
  headers.forEach(text=>{const cell=el('th',text);cell.scope='col';head.append(cell);});
  grid.createTHead().append(head);
  const body=grid.createTBody();
  rows.forEach(row=>{
    const tr=el('tr');
    row.forEach((text,i)=>{
      const cell=el(i?'td':'th',String(text));
      if (!i) cell.scope='row';
      tr.append(cell);
    });
    body.append(tr);
  });
  outer.append(grid);
  return outer;
}
export function setupColorAcademy(root) {
  let current, key, state;
  const nav=el('nav',null,'color-tabs');
  nav.setAttribute('aria-label','Color Academy classroom');
  const view=el('div',null,'color-view');
  view.tabIndex=-1;
  const status=el('p',null,'color-status');
  status.setAttribute('role','status');
  const pages={'Classroom':classroom,'Color wheel':wheel,'Hair Bible':bible,'Mixing desk':mixing,'Milbon backbar':milbon};
  const tabs=Object.keys(pages).map(name=>button(name,()=>show(name,true)));
  nav.append(...tabs);
  function save() {
    try {localStorage.setItem(key,JSON.stringify(state));}
    catch {status.textContent='This browser could not save your changes.';}
  }
  function clear() {
    stopLessonReading();
    current=null;
    state=null;
    root.replaceChildren();
  }
  function activate(userId) {
    if (current===userId) return;
    current=userId;
    key='color-academy-v1:'+userId;
    state={passed:[],bookmark:0,wheelBest:0,bookmarks:[],formulas:[],shelf:'',...read(key)};
    root.replaceChildren(nav,view,status);
    show('Classroom',false);
  }
  function show(name,focus) {
    stopLessonReading();
    view.replaceChildren();
    status.textContent='';
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(tab.textContent===name)));
    pages[name]();
    if (focus) moveToView();
  }
  function moveToView() {view.focus({preventScroll:true});view.scrollIntoView({block:'start'});}
  function classroom() {
    const hero=heading('Your classroom','Master the canvas first. Then study the lines, build measured swatches and map your results.');
    const meter=Object.assign(el('progress'),{value:state.passed.length,max:lessons.length});
    meter.setAttribute('aria-label','Chapters passed');
    const resume=el('div',null,'color-feature');
    resume.append(el('h4',lessons[state.bookmark].item[0]),p(state.passed.length+' of '+lessons.length+' chapter checks passed'),meter,
      button(state.bookmark||state.passed.length?'Continue lesson':'Start Chapter 1',()=>lesson(state.bookmark)));
    const grid=el('div',null,'color-grid');
    let index=0;
    for (const [title,items] of colorModules) {
      const group=el('details',null,'color-card color-course');
      group.append(el('summary',title));
      items.forEach(([title])=>{
        const i=index++;
        group.append(button((i+1)+'. '+title+(state.passed.includes(i)?' ✓':''),()=>lesson(i)));
      });
      grid.append(group);
    }
    view.append(hero,resume,el('h4','Course modules'),grid);
  }
  function lesson(index) {
    stopLessonReading();
    const {module,item:[title,parts,lab,prompt,correct,distractors,refs]}=lessons[index];
    state.bookmark=index;
    save();
    const article=el('article',null,'color-reading');
    const top=el('header',null,'color-reading-header');
    top.append(p(module+' · Chapter '+(index+1)),el('h3',title),lessonReader([title,...parts.flat(),'At the mixing desk',lab]));
    article.append(top);
    for (const [sub,body] of parts) {
      const section=el('section',null,'color-prose');
      section.append(el('h4',sub),p(body));
      article.append(section);
    }
    const practice=el('section',null,'color-lab');
    practice.append(el('h4','At the mixing desk'),p(lab));
    article.append(practice);
    const quiz=el('section',null,'color-prose');
    quiz.append(el('h4','Chapter check'),p(prompt));
    const result=el('p',null,'color-status');
    result.setAttribute('role','status');
    const choices=[...distractors];
    choices.splice(index%3,0,correct);
    choices.forEach(choice=>quiz.append(button(choice,()=>{
      if (choice!==correct) {result.textContent='Try again. Review the matching product rules or the canvas before you choose.';return;}
      if (!state.passed.includes(index)) state.passed.push(index);
      save();
      result.textContent='Correct. '+correct+' Chapter check saved.';
    })));
    quiz.append(result);
    article.append(quiz);
    const refsBox=el('section',null,'color-prose color-source-list');
    refsBox.append(el('h4','Manufacturer resources'));
    refs.forEach(ref=>refsBox.append(sourceLink(ref)));
    article.append(refsBox);
    const controls=el('div',null,'color-controls');
    controls.append(button('All chapters',()=>show('Classroom',true)));
    if (index>0) controls.append(button('Previous chapter',()=>lesson(index-1)));
    if (index<lessons.length-1) controls.append(button('Next chapter →',()=>lesson(index+1)));
    view.replaceChildren(article,controls);
    moveToView();
  }
  function wheel() {
    const panel=el('div',null,'color-wheel-layout');
    const graphic=el('div',null,'color-wheel');
    graphic.setAttribute('role','img');
    graphic.setAttribute('aria-label','Traditional hair color wheel. Red opposite green, orange opposite blue, yellow opposite violet.');
    ['Red','Orange','Yellow','Green','Blue','Violet'].forEach((name,i)=>{
      const word=el('span',name);
      word.style.setProperty('--angle',(i*60)+'deg');
      graphic.append(word);
    });
    const pairs=el('div',null,'color-card');
    pairs.append(el('h4','Opposites on the wheel'),list(['Violet ↔ Yellow','Blue ↔ Orange','Green ↔ Red']),
      p('For intermediate warmth, select the corresponding direction. Strength and shade depth depend on the actual canvas and desired finish.'));
    panel.append(graphic,pairs);
    const stage=el('div',null,'color-card');
    const bank=[
      ['What opposes yellow?','Violet','Green','Blue'],['What opposes orange?','Blue','Violet','Red'],
      ['What opposes red?','Green','Blue','Violet'],['What opposes blue?','Orange','Red','Yellow'],
      ['What opposes violet?','Yellow','Orange','Red'],['What opposes green?','Red','Yellow','Orange'],
      ['Level 8 looks yellow-orange. What direction could you swatch?','Blue-violet','Green','Gold only'],
      ['Which can change a level 8 canvas to level 10?','An eligible lift service after assessment','A level 10 gloss','More processing time with gloss'],
      ['Tiny cool ends look dull while mids are warm. What do you do?','Assess and swatch by zone','Add stronger cool everywhere','Read the photo alone'],
      ['Which describe the dye background in Shades EQ?','Black-to-gray, brown-to-tan, or no background','Three strengths of developer','Natural root, mids and ends']
    ];
    let i=0,score=0,deck;
    function start() {i=0;score=0;deck=shuffle(bank);draw();}
    function shuffle(values) {
      const copy=[...values];
      for(let j=copy.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[copy[j],copy[k]]=[copy[k],copy[j]];}
      return copy;
    }
    function draw() {
      stage.replaceChildren(el('h4','Color wheel memory drill'));
      if (i===deck.length) {
        state.wheelBest=Math.max(state.wheelBest,score);
        save();
        stage.append(p('Score '+score+'/'+bank.length+' · Best '+state.wheelBest+'/'+bank.length),
          button('Practice again',start));
        return;
      }
      const [prompt,correct,...wrong]=deck[i];
      const answers=shuffle([correct,...wrong]).map(text=>button(text,()=>{
        answers.forEach(b=>b.disabled=true);
        if (text===correct) score++;
        stage.append(p(text===correct?'Correct.':'Correct answer: '+correct),button('Next card',()=>{i++;draw();}));
      }));
      stage.append(p((i+1)+' of '+bank.length),p(prompt),...answers);
    }
    stage.append(el('h4','Color wheel memory drill'),p('Practice the complementary tones in both directions, then apply them to a canvas.'),button('Start memory drill',start));
    view.append(heading('Color wheel studio','Study the opposites, then practice without looking.'),stage,panel,
      el('h4','Redken traditional undertone chart'),
      p('Redken’s training map for underlying pigment. Previously colored hair can behave differently. Check the real canvas and the shade chart.'),
      table(['Level','Charted undertone','Corrective direction'],levels),sourceLink('gels'),p(' '),sourceLink('eq'),p(' '),sourceLink('royal'));
  }
  function bible() {
    const filters=el('div',null,'color-filter');
    const search=Object.assign(el('input'),{type:'search',placeholder:'Icy, bronde, 09P, IGORA…'});
    const category=select([['All color families',''],...[...new Set(recipes.map(recipe=>recipe.category))].map(x=>[x,x])]);
    const savedOnly=Object.assign(el('input'),{type:'checkbox'});
    const savedLabel=el('label',null,'color-check');
    savedLabel.append(savedOnly,el('span','Saved recipes only'));
    filters.append(field('Search formulas',search),field('Color family',category),savedLabel);
    const grid=el('div',null,'color-grid');
    function render() {
      grid.replaceChildren();
      const query=search.value.trim().toLowerCase();
      const visible=recipes.filter(recipe=>(!category.value || recipe.category===category.value) &&
        (!savedOnly.checked || state.bookmarks.includes(recipe.id)) && JSON.stringify(recipe).toLowerCase().includes(query));
      if (!visible.length) grid.append(p('No matching recipe. Try another shade or color family.'));
      for (const recipe of visible) {
        const {id,title,type,canvas,bowls,notes,url}=recipe;
        const card=el('details',null,'color-card color-recipe color-recipe-photo');
        const top=el('summary');
        const photo=officialHairPhotos[id];
        const visuals=el('span',null,'color-recipe-images');
        if (photo) {
          for (const src of photo.images) {
            const image=Object.assign(el('img'),{
              src,alt:'',width:400,height:400,loading:'lazy',decoding:'async',referrerPolicy:'no-referrer'
            });
            image.onerror=()=>{image.hidden=true;};
            visuals.append(image);
          }
        }
        const label=el('span',null,'color-recipe-label');
        label.append(el('span',type,'color-label'),el('strong',title));
        top.append(visuals,label);
        const saveButton=button(state.bookmarks.includes(id)?'Saved ✓':'Save recipe',()=>{
          const has=state.bookmarks.includes(id);
          state.bookmarks=has?state.bookmarks.filter(x=>x!==id):[...state.bookmarks,id];
          save();
          if (savedOnly.checked && has) render();
          else saveButton.textContent=has?'Save recipe':'Saved ✓';
        });
        card.append(top,el('h4','Starting canvas'),p(canvas));
        bowls.forEach(([zone,system,formula])=>{
          const rule=systemById[system];
          const section=el('div',null,'color-bowl');
          section.append(el('h4',zone),p(formula),el('small',rule.line+' · '+rule.partner+' · Color to activator 1:'+rule.mix));
          card.append(section);
        });
        card.append(p(notes));
        if (photo) card.append(anchor(photo.brand+' · '+photo.kind+' ↗',photo.page));
        if (!photo || photo.page!==url) card.append(anchor('Recipe or swatch source ↗',url));
        card.append(saveButton);
        grid.append(card);
      }
    }
    search.oninput=render;category.onchange=render;savedOnly.onchange=render;
    const own=el('div',null,'color-card color-own-bible');
    const log=el('div');
    const form=el('form');
    const name=Object.assign(el('input'),{required:true,maxLength:80});
    const note=Object.assign(el('textarea'),{required:true,maxLength:2500,rows:5});
    form.append(field('Formula name',name),field('Starting canvas, formula and result',note,
      'Record zone levels, swatch, shade measurements, exact developer and ratio, processing, final tone and next adjustment.'),
      Object.assign(el('button','Save to my bible','color-primary'),{type:'submit'}));
    function showOwn() {
      log.replaceChildren();
      for(const formula of state.formulas) {
        const row=el('details',null,'color-note');
        row.append(el('summary',formula.title),el('p',formula.note,'color-wrap'),button('Remove my entry',()=>{
          if (!window.confirm('Remove this saved formula from your bible?')) return;
          state.formulas=state.formulas.filter(f=>f.id!==formula.id);
          save();showOwn();
        }));
        log.append(row);
      }
    }
    form.onsubmit=event=>{
      event.preventDefault();
      if (!name.value.trim() || !note.value.trim()) return;
      state.formulas.unshift({id:crypto.randomUUID(),title:name.value.trim(),note:note.value.trim()});
      save();form.reset();showOwn();
    };
    own.append(el('h4','My tested formulas'),p('This log saves in this browser. Leave client names out.'),form,log);
    view.append(heading('Marisa’s Hair Bible','Browse by look, starting canvas or color line. Photos and swatches come from the color brands. Look references are labeled where the photo uses a different formula.'),
      filters,grid,own,el('h4','Reference libraries'),sourceLink('lookbook'),p(' '),sourceLink('tonerBible'));
    render();showOwn();
  }
  function mixing() {
    const picker=select(systems.map(s=>[s.line,s.id]));
    const total=Object.assign(el('input'),{type:'number',min:1,max:1000,step:'any',value:30});
    const ratio=Object.assign(el('input'),{type:'text',value:'2:1'});
    const output=el('div',null,'color-result');
    output.setAttribute('role','status');
    function calc() {
      const system=systemById[picker.value];
      const allowed=Array.isArray(system.mix)?system.mix:[system.mix];
      const parts=ratio.value.split(':').map(value=>value.trim());
      const checks=allowed.map(n=>mixCalculation(parts,n,total.valueAsNumber));
      output.replaceChildren(el('h4',system.line),p(system.partner),p(system.time),p(system.purpose));
      if (!checks[0] || parts.length>8 || total.valueAsNumber>1000) {
        output.append(p('Enter positive shade parts such as 2:1 and a color or powder amount from 1 to 1000.'));
      } else {
        output.append(p(checks[0].shades.map((shade,i)=>'Part '+(i+1)+': '+number(shade)).join(' · ')+' color/powder units'),
          p('Matching activator units: '+checks.map(entry=>number(entry.activator)).join(' to ')+' · Ratio '+allowed.map(n=>'1:'+n).join(' to ')));
      }
      output.append(sourceLink(system.source));
    }
    [picker,total,ratio].forEach(input=>input.oninput=calc);
    view.append(heading('Mixing desk','Calculate quantities from a formula you’ve already selected. Use compatible units and follow the exact package.'),
      field('Color or lightener line',picker),field('Total color or powder units before developer',total),field('Shade proportions',ratio,'Use 1 for a single shade or one powder.'),output,
      table(['System','Color : activator','Matching partner'],systems.map(s=>[s.line,
        (Array.isArray(s.mix)?s.mix:[s.mix]).map(n=>'1:'+n).join(' to '),s.partner])));
    calc();
  }
  function milbon() {
    const cards=el('div',null,'color-grid');
    for (const [name,use,home,pro,links] of milbonBackbar) {
      const card=el('details',null,'color-card color-recipe');
      card.append(el('summary',name),el('h4','When to reach for it'),p(use),
        el('h4','Shampoo and conditioner pair'),p(home),el('h4','Treatment workflow'),p(pro));
      links.forEach(([title,url])=>card.append(anchor(title+' ↗',url)));
      cards.append(card);
    }
    const notes=Object.assign(el('textarea'),{rows:8,maxLength:8000,value:state.shelf});
    notes.oninput=()=>{state.shelf=notes.value;save();};
    view.append(heading('West Charleston Milbon backbar','The clearly visible families from your shelf reference. Use the exact salon kit protocol and record the numbered bottles here.'),
      cards,field('My numbered products and salon protocol notes',notes,'Saved in this browser.'),sourceLink('hottie'),p(' '),sourceLink('milbon'));
  }
  return {activate,clear};
}
