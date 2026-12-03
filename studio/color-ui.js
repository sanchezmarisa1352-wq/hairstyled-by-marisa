export function el(tag,text,css) {
  const node=document.createElement(tag);
  if (text) node.textContent=text;
  if (css) node.className=css;
  return node;
}
export const p=text=>el('p',text);
export const button=(text,handler)=>Object.assign(el('button',text),{type:'button',onclick:handler});
export const anchor=(text,url)=>Object.assign(el('a',text),{href:url,target:'_blank',rel:'noopener noreferrer'});
export function heading(title,sub) {
  const section=el('header',null,'color-page-header');
  section.append(el('h3',title));
  if (sub) section.append(p(sub));
  return section;
}
export function field(title,control,hint) {
  const label=el('label',null,'color-field');
  label.append(el('span',title));
  if (hint) label.append(el('small',hint));
  label.append(control);
  return label;
}
export function select(choices,label) {
  const node=el('select');
  if (label) node.setAttribute('aria-label',label);
  for (const [name,value] of choices) node.append(new Option(name,value));
  return node;
}
