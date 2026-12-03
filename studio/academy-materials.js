import {lessons, comparisons, readingHeads} from './academy-lessons.js';
import {manuscript, casebook} from './academy-textbook.js';

export const chapters = manuscript.map(([text], index) => {
  const [title, ...lines] = text.trim().split('\n');
  return {title, reading:lessons[index], readingHeads:readingHeads[index], comparison:comparisons[index], caseStudy:casebook[index], topics: lines.filter(line => !line.startsWith('Sources:')).map(line => line.split('|')),
    sources: lines.find(line => line.startsWith('Sources:'))?.slice(9).split(' ') ?? []};
});

export const units = ['Foundations & fiber', 'Natural hair & lace', 'Construction & installation', 'Color, finishing & client work'];
export const unit = i => i < 7 ? 0 : i < 14 ? 1 : i < 22 ? 2 : 3;
export const exams = [
  ['semester-1', 'Semester 1 exam', 0, 14, 30],
  ['midterm', 'Practical theory midterm', 0, 15, 40],
  ['semester-2', 'Semester 2 exam', 14, 30, 30],
  ['final', 'Final examination', 0, 30, 60]
];

export const videos = [
  [2,'Compare basic, lace-front and monofilament caps','DzYZnMYUUVU','Identify the construction beneath each intended part and compare coverage.'],
  [8,'Beginner cornrow braid-down','5xjWpmxu8i8','Watch how the hands trade strands and pick up hair. Repeat on a mannequin with even, comfortable tension.'],
  [9,'Straight-back foundation demonstration','5xjWpmxu8i8','Sketch where the tails go under the cap, then compare to a curved map.'],
  [11,'Plucking, knot lightening and lace tint','4sNF7DDs4uU','Observe the hairline gradient. Use the course’s mannequin and product-label guidance.'],
  [13,'Knot lightening demonstration','4sNF7DDs4uU','Compare the underside and root side before and after. Follow your own product instructions and swatch results.'],
  [14,'Sewing a closure and bundles by hand','2Gupnm0Zt_4','Pause to note how the closure is anchored and how each row is positioned.'],
  [15,'Machine sewing a pixie wig','3y8dCeyqh4w','Notice how the fabric travels under the presser foot. Reproduce a small seam on scrap.'],
  [16,'Ventilating and building a braided wig','g4UcoJegu9A','Watch the hook move through the mesh and sketch the direction of the knots.'],
  [18,'Putting on a glueless lace-front wig','e1IHfFI0W5g','Watch how the fitting is oriented and what changes as the cap is seated.'],
  [19,'Lace customization and bonding demonstration','ZmWEazCkxRc','Observe placement on an already fitted unit. Use the label for product and skin-contact instructions.'],
  [20,'Removing wig adhesive residue','tGSBJq2y-E0','Observe residue handling and use only a remover compatible with your adhesive and materials.'],
  [23,'Applying pink color to a human-hair wig','X05Hpn9DO-g','Observe sectioning and saturation. Test the specific fiber and mesh before coloring your own sample.'],
  [24,'Leopard print from design to finish','DYHqgRMesTs','Track spot scale, placement and contrast. Recreate the motif on one swatch first.'],
  [25,'Cutting face-framing butterfly layers on a wig','omDx_DvqREM','Watch guide placement. Check the cap in wearing position before replicating the face frame.'],
  [26,'Finishing a layered wig','iU3jCxHFI9U','Track styling direction and see how it affects the visible layers.'],
  [27,'Wig washing demonstration','2keZ0eJP5ho','Write your own wash procedure using the instructions for your unit.'],
  [27,'Repairing torn lace','eoopOgll4Js','Inspect the damage location and compare the finish to sound mesh.']
];

export const kits = [
  ['mannequin','Textured human-hair practice mannequin','textured human hair mannequin head for braiding'],
  ['block','Canvas wig blocks and tripod','canvas wig block head stand 22 23 inch'],
  ['measure','Soft tape, marking pencil, blocking pins','wig making T pins measuring tape canvas block'],
  ['prep','Section clips, tail comb and detangling brush','hair section clips metal tail comb detangling brush'],
  ['caps','Stretch caps, lace and sample mesh','wig making mesh dome cap Swiss lace practice'],
  ['bundles','Human-hair bundles and closure','human hair bundles lace closure beginner wig making'],
  ['swatch','Light human-hair color swatches','613 human hair swatches color practice'],
  ['sew','Curved needles and durable thread','wig making curved needles weaving thread'],
  ['machine','Sewing machine with zigzag capability','beginner sewing machine adjustable zigzag'],
  ['vent','Ventilation hooks and practice bulk hair','wig ventilating needle holder Swiss lace bulk human hair'],
  ['customize','Fine tweezers and small scissors','wig lace cutting scissors plucking tweezers'],
  ['retention','Wig grips, adjustable bands, elastic and liners','glueless wig grip adjustable elastic band wig cap'],
  ['adhesive','Compatible adhesive and remover for mannequin practice','lace wig adhesive matching remover kit'],
  ['ppe','Gloves, eye protection and apron','nitrile gloves splash goggles salon chemical apron'],
  ['color','Color brushes, bowls, scale and foils','professional hair color brush bowl scale foil kit'],
  ['design','Stencils and direct pigment for human-hair swatches','leopard stencil semi permanent direct dye hair'],
  ['cut','Shears, clips and cutting comb','professional hair cutting shears comb section clips'],
  ['care','Wig wash supplies and ventilated stand','wig shampoo conditioner ventilated drying stand'],
  ['sanitize','Tool cleaning supplies and labeled storage','salon implements cleaning brush disinfectant container'],
  ['photos','Phone stand and neutral lighting','phone tripod daylight adjustable lighting']
];

export const practicals = [
  ['Foundation lab',8,'Submit a top and profile view of a dry, low-bulk mannequin braid-down.', ['Even pickups and parting','Gentle perimeter and no distortion','Tails lie flat and profile is smooth']],
  ['Hairline lab',12,'Compare before and after views of a mannequin lace part or perimeter.', ['Graduated density','Intact mesh and clean knots','Coverage holds in intended styling direction']],
  ['Construction lab',16,'Submit the interior and exterior of a sewn section or graded ventilation swatch.', ['Even stitch or knot spacing','Preserved stretch and clean interior','Secure finish with controlled density']],
  ['Color lab',24,'Show your starting canvas, control swatch and a dry pink leopard or creative motif swatch.', ['Documented compatible strand test','Clear motif and controlled bleed','Repeatable formula and placement notes']],
  ['Portfolio capstone',29,'Show the interior, dry-fit profile and final finish of your mannequin wig. Include a care handoff in your notebook.', ['Documented consultation and material choice','Comfort-conscious fit and secure construction','Consistent finish and clear removal and care plan']]
];

export const clients = [
  ['Jade','I want a deep side part and a wig I can remove every night. I exercise most days and glue made me itchy before.',
    ['Fit a glueless deep-part cap and test movement before trimming.','Bond the perimeter to maximize hold.','Order the smallest cap to prevent shifting.'],
    'Prioritize a removable, comfortable setup and confirm the part is inside the lace window. Ask how she prefers to manage sweat and cleansing.'],
  ['Rae','I want magenta leopard over blonde. I bought this wig online and have no idea what the fiber is.',
    ['Identify the fiber, test an offcut and approve a design swatch.','Assume any blonde wig can accept oxidative color.','Apply the motif directly to the top to judge the shade.'],
    'Identify the canvas and test both fiber and mesh. Show a dry swatch before promising the result.'],
  ['Dani','The nape comes up when I turn and the crown feels bulky when I wear my new wig.',
    ['Dry fit over a flatter foundation and compare depth and nape shape.','Tighten the band as far as it goes.','Thin the horse-shoe area first.'],
    'Separate foundation bulk from cap depth. Shift one variable at a time and check for pressure.'],
  ['Morgan','My scalp is irritated today. I need full coverage and a natural part for an event.',
    ['Defer adhesives and discuss a gentle removable option or postponing.','Apply a stronger bond so it lasts through the event.','Conceal irritation with tinted adhesive.'],
    'Protect the scalp and scope the service to comfort and appearance. Refer persistent or concerning symptoms appropriately.'],
  ['Sasha','The temple lace has a tear that gets longer every time I put the unit on.',
    ['Remove load and inspect whether the panel needs replacement or referral.','Pull the torn edges together using a tighter band.','Pluck the area to camouflage it.'],
    'An expanding tear signals structural failure. Diagnose the load path before agreeing to a cosmetic repair.']
];

function randomize(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i],list[j]] = [list[j],list[i]];
  }
  return list;
}

export function chapterQuestions(index) {
  const items = chapters[index].topics;
  const bank = items.flatMap(([term, explanation, practice], i) => {
    const distractors = [1,2,3].map(offset => items[(i + offset) % items.length]);
    const item = (type, prompt, answer, col) => ({
      id: `${index}-${i}-${type}`, prompt, answer,
      choices: randomize([answer, ...distractors.map(row => row[col])]),
      feedback: explanation
    });
    const clue = value => value.replaceAll(new RegExp(
      term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),'gi'),'[…]');
    return [
      item(0, `Which concept matches this observation? ${clue(explanation)}`, term, 0),
      item(1, `Which workbench check best develops the “${term}” skill?`, practice, 2),
      item(2, `Which principle belongs in your notes on “${term}”?`, explanation, 1),
      item(3, `Your practical log says “${clue(practice)}” Which competency does that document?`, term, 0)
    ];
  });
  const [situation,answer,distractor,feedback] = chapters[index].caseStudy;
  bank[3] = {id:index+'-case',prompt:situation+' What is your best next step?',answer,
    choices:randomize([answer,distractor,'Continue the service and assess only once the unit is fully modified.',
      'Choose the quickest change before recording any baseline.']),feedback};
  return bank;
}

export function examQuestions(start, end, total) {
  const pool = Array.from({length:end-start}, (_,i) => randomize(chapterQuestions(start+i)));
  const selected = [];
  for (let round = 0; selected.length < total; round++) {
    for (const questions of randomize(pool)) {
      if (selected.length < total) selected.push(questions[round]);
    }
  }
  return randomize(selected);
}
