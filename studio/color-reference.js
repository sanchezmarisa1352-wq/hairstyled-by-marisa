export const sources = {
  eq:['Redken Shades EQ chart and processing guide','https://www.redkenpro.com/education/-/media/project/loreal/brand-sites/redken/americas/us_us/education/shade-charts/shades-eq-shade-chart-full-size-2020.pdf'],
  redken:['Redken professional product guide','https://www.redkenpro.com/-/media/project/loreal/brand-sites/redken/americas/us_us/images/media-kit-test/2025-product-guide-avec-compression.pdf'],
  alk:['Redken Shades ALK education guide','https://www.redkenpro.com/-/media/project/loreal/brand-sites/redken/americas/us_us/landing-page/shades-alk/redken-2025-na-shades-alk-education-guide-1787904294.pdf'],
  gels:['Redken Color Gels Oils shade chart','https://www.redkenpro.com/-/media/project/loreal/brand-sites/redken/americas/us_us/shade-chart-pdfs/redken-2022-color-gels-oils-na-mini-shade-chart.pdf'],
  fusion:['Redken Color Fusion and Cover Fusion chart','https://www.redkenpro.com/-/media/project/loreal/brand-sites/redken/americas/us_us/shade-chart-pdfs/colorfusion_minichart_u1149600.pdf'],
  lookbook:['Redken 2026 Shades EQ Lookbook','https://www.redkenpro.com/the-break-room/product/shades-eq-lookbook'],
  recipes:['Redken Recipes collection','https://www.redkenpro.com/redken-recipes'],
  tonerBible:['The Toner Bible Vol. 1 by Abigail Resch','https://www.abigailresch.com/product-page/the-toner-bible-hairstylist-s-go-to-formulas'],
  royal:['IGORA ROYAL technical manual','https://dm.henkel-dam.com/is/content/henkel/IGORA-ROYAL-Technical-Manual_Final'],
  vibrance:['IGORA VIBRANCE technical manual','https://dm.henkel-dam.com/is/content/henkel/IGORA_Vibrance_Technical-Manual-9-2022#page=6'],
  pastel:['Schwarzkopf USA demo on the 9.5 pastel toners','https://www.youtube.com/watch?v=pcEPqzFiJN8'],
  blondme:['BLONDME manufacturer instructions for use','https://windsorbeauty.com/content/2023%20BLONDME%20Digital%20Instructions%20For%20use.pdf'],
  powder:['Schwarzkopf BLONDME Premium Lightener 9+','https://www.schwarzkopf-professional.com/us/en/color/blondme-color/lightening/premium-lightener-9.html'],
  clay:['Schwarzkopf BLONDME Clay Lightener','https://www.schwarzkopf-professional.com/us/en/color/blondme-color/lightening/clay-lightener.html'],
  milbon:['Milbon US professional catalog','https://www.milbon-usa.com/'],
  moisture:['Milbon Moisture Professional Treatment','https://www.milbon-usa.com/product/milbon/moisture/moisture_professional_treatment/milbon_moisture_pro'],
  smooth:['Milbon Smooth Professional Treatment','https://www.milbon-usa.com/product/milbon/smooth/smooth_professional_treatment/milbon_smooth_pro'],
  frizz:['Milbon Anti-Frizz Professional Treatment','https://www.milbon-usa.com/product/milbon/anti-frizz/anti-frizz_professional_treatment/milbon_anti-frizz_pro'],
  hottie:['Hottie Hair’s public Milbon service description','https://hottiehair.com/services/milbon-treatment'],
  fda:['FDA hair dye safety guidance','https://www.fda.gov/cosmetics/resources-consumers-cosmetics/cosmetics-safety-qa-hair-dyes']
};

export const levels = [
  [10,'Pale yellow','Violet at suitable strength if cooling is needed'],
  [9,'Yellow','Violet direction'],
  [8,'Yellow-orange','Blue-violet direction'],
  [7,'Orange','Blue direction'],
  [6,'Red-orange','Blue-green direction'],
  [5,'Red','Green direction'],
  [4,'Red-violet','Yellow-green direction per Redken chart'],
  [3,'Violet','No charted corrective shade'],
  [2,'Blue-violet','No charted corrective shade'],
  [1,'Blue','No charted corrective shade']
];

export const systems = [
  {id:'eq',line:'Redken Shades EQ Gloss',mix:1,partner:'Shades EQ Processing Solution or Precision Application solution',time:'Standard 20 minutes at room temperature. The label controls specialty instructions.',purpose:'Acidic demi gloss for deposit, neutralizing, refreshing and shine. No lift.',source:'eq'},
  {id:'alk',line:'Redken Shades ALK',mix:1.5,partner:'Redken 10-volume Pro-oxide Cream Developer',time:'20 minutes at room temperature on dry hair, no heat per Redken.',purpose:'Alkaline demi with up to one level lift on suitable natural pigment and selected gray coverage. Separate from acidic Shades EQ.',source:'alk'},
  {id:'gels',line:'Redken Color Gels Oils',mix:1,partner:'Redken Pro-oxide Cream Developer, approved 10/20/30/40 vol option for the service',time:'Published room-temperature schedule: 10 vol 20 min, 20 vol 30 min, 30 vol 40 min, 40 vol 45 min. No added heat. Verify the current label.',purpose:'Permanent color. The chart distinguishes minimal, standard/gray coverage, additional and maximum natural-base lift.',source:'gels'},
  {id:'fusion',line:'Redken Color Fusion · standard',mix:1,partner:'Redken Pro-oxide Cream Developer, chosen from the standard chart',time:'Follow the timing row for the exact shade and service.',purpose:'Standard permanent cream color. Extra Lift is a distinct chart row with 1:2 mixing.',source:'fusion'},
  {id:'fusion-extra',line:'Redken Color Fusion Extra Lift',mix:2,partner:'Redken Pro-oxide Cream Developer per Extra Lift shade row',time:'Follow the exact Extra Lift shade table and current package.',purpose:'Specialty high-lift family, with limited intermixing. Choose the approved developer from the shade row.',source:'fusion'},
  {id:'royal',line:'IGORA ROYAL · standard ranges',mix:1,partner:'IGORA ROYAL Oil Developer. Standard Naturals/Fashion chart includes 3%, 6%, 9%; check the exact range.',time:'Standard ranges commonly 30–45 minutes. Pastels and specialty ranges have separate rules.',purpose:'Permanent color for virgin-base lift, deposit or white coverage per shade family.',source:'royal'},
  {id:'royal10',line:'IGORA ROYAL Highlifts 10-series',mix:1,partner:'IGORA ROYAL Oil Developer per Highlifts chart',time:'30–45 minutes in the technical manual.',purpose:'High lift for a suitable natural base 7 or lighter. Check starting base and developer table.',source:'royal'},
  {id:'royal12',line:'IGORA ROYAL Highlifts 12-series',mix:2,partner:'IGORA ROYAL Oil Developer per Highlifts chart',time:'Use the 12-series instructions and confirm the exact package.',purpose:'High lift for a suitable natural base 6 or lighter. Avoid treating previously colored lengths as virgin hair.',source:'royal'},
  {id:'vib19',line:'IGORA VIBRANCE · 1.9%',mix:1,partner:'IGORA VIBRANCE 1.9% (6 vol) Activator Gel or Lotion as directed',time:'5–20 minutes per technique; check manual for exact use.',purpose:'Demi deposit, glossing, pastel toning and selected white blending. Choose gel or lotion for the intended application.',source:'vibrance'},
  {id:'vib4',line:'IGORA VIBRANCE · 4%',mix:1,partner:'IGORA VIBRANCE 4% (13 vol) Activator Lotion',time:'Use the manual row for the technique, shade and application.',purpose:'Selected fashion or white-blending services and soft brightening on eligible light bases. Standard pastel toning uses 1.9%.',source:'vibrance'},
  {id:'blondtone',line:'BLONDME Pastel or Deep Toning',mix:1,partner:'BLONDME Premium Developer 2% (7 vol)',time:'Visually monitor up to 20 minutes, with no added heat in the instructions.',purpose:'Pastel tonal refinement on a suitable light base. Deep Toning adds depth on suitable level 5–8 bases.',source:'blondme'},
  {id:'premium',line:'BLONDME Premium Lightener 9+',mix:[1.5,2.5],partner:'BLONDME Premium Developer selected by scalp/off-scalp application and current label',time:'2023 instructions list 20–45 minutes with visual checks and no added heat. Follow current instructions.',purpose:'Powder lightening. Validate scalp restrictions, sectioning, old lightener boundaries and strand condition before use.',source:'blondme'},
  {id:'clay',line:'BLONDME Clay Lightener',mix:[1.5,2],partner:'BLONDME Premium Developer per Clay Lightener off-scalp instructions',time:'Use the Clay instructions and visually monitor. The 2023 instructions list 20–45 minutes.',purpose:'Freehand open-air placement. The clay shell helps with separation and controlled painting.',source:'blondme'},
  {id:'precision',line:'BLONDME Precision Lightener',mix:1.5,partner:'BLONDME Premium Developer per Precision on-scalp instructions',time:'Follow the Precision time and visual checks on the current label.',purpose:'Designed for precise on-scalp regrowth work under its label. Keep old lightened hair protected from overlap.',source:'blondme'}
];

const red = 'https://www.redkenpro.com/redken-recipes/';
const ig = 'https://dm.henkel-dam.com/is/content/henkel/IGORA_Vibrance_Technical-Manual-9-2022#page=7';
export const recipes = [
 ['icy-ribbons','Icy blonde ribbons','Blonde','Published Redken recipe','Pale, even level 10 ribbons with healthy condition and a separate base-zone plan.',
 [['Root','eq','05NA'],['Global gloss','eq','010T + 010VV · proportions not published']],
 'Read background and tone on the chart. Deep base placement creates the contrast. A yellow-orange ribbon calls for a different target or a different zone plan.',red+'icy-blonde'],
 ['icy-blend','Icy blonde with movement','Blonde','Published Redken recipe','Very light, tested highlights where the reference’s cool direction suits the canvas.',
 [['Gloss','eq','0.5 oz each 09NA, 010GI, 09P and 09VG; 2 oz total color to 2 oz solution']],
 'Compare how the warm-balanced shade and cooler reflect read after drying. Use the published placement context rather than applying the same mix to a darker base.',red+'icy-blonde-5'],
 ['ash-blonde','Cool ash blonde and shadow root','Blonde','Published Redken recipe','A compatible root melt and clean very-light mids and ends.',
 [['Root melt','eq','1 part 07N + 1 part 06NA'],['Mids and ends','eq','1 part 010AG + 1 part 010GI']],
 'Mix each bowl separately with the line’s equal amount of processing solution. On a 30-unit color bowl, each of the equal shades is 15 units and the solution is 30.',red+'cool-ash-blonde'],
 ['beige','Natural beige blonde','Blonde','Published Redken recipe','Clean, lifted blonde with a preference for sandy reflect.',
 [['Global gloss','eq','1 part 09GB + 1 part 010N']],
 'Compare a dry swatch on pale and deeper zones. The level 9 component may deposit more visibly on porous tips.',red+'natural-beige-blonde'],
 ['vanilla','Buttery vanilla blonde','Blonde','Published Redken recipe','Light blonde supporting warm champagne and a softly shaded base.',
 [['Root','eq','1 oz 07N + 0.5 oz 08V'],['Mids and ends','eq','1 oz 010P + 1 oz 010G; artist adds a dash each of 09T and 000']],
 'A dash is unmeasured in the published example. Measure and log any adaptation in your own swatch. Developer must match the total amount of color including clear.',red+'buttery-vanilla-blonde'],
 ['copper','Cowboy copper with rooted depth','Copper and red','Published Redken recipe','An existing canvas appropriate for deposit and a deeper root with copper midlengths.',
 [['Root melt','eq','04NB + 04N · proportions not published'],['Global gloss','eq','07CC + 07AA · proportions not published']],
 'Compare a dry copper swatch near the face. If existing pigment is darker than the target, assess correction before promising brightness.',red+'cowboy-copper-2'],
 ['cherry','Cherry cola red','Copper and red','Published Redken recipe','The artist’s pre-lightened dimension, with condition appropriate for deposit.',
 [['Gloss','eq','1.25 oz 03R + 0.75 oz 06R; 2 oz total color to 2 oz solution']],
 'This is a deep red gloss. Do a small dry swatch on the lightest, most porous section before committing that depth.',red+'cherry-cola-red'],
 ['rose','Peach rose gold blonde','Copper and red','Published Redken recipe','A clean light blonde where a warm pastel is the goal.',
 [['Global gloss','eq','Equal parts 09AA, 010VG and 010NW']],
 'Keep the soft warm reflect intentional. For 30 units total color, use 10 units of each shade with 30 units of matching solution.',red+'rose-gold-blonde'],
 ['bronde','Dimensional bronde with bright face frame','Bronde and brunette','Published Redken recipe','Tested highlight panel with separate darker depth and contrast zones.',
 [['Zone map','eq','For the published lowlight, roots and money-piece bowls, follow the linked recipe.']],
 'Map the bright panel in the intended part. Separate it from the deeper adjacent bowl and record each zone on the tint cart before applying.',red+'dimensional-bronde-2'],
 ['espresso','Espresso with warm dimension','Bronde and brunette','Published Redken recipe','A multi-zone brunette brief with enough space for light and dark reflect.',
 [['Depth bowl','eq','03N + 03G · proportions not published'],['Global highlighted-zone gloss','eq','09GB + 09NW with a cap of 09AA per artist']],
 'Keep the deep espresso bowl away from light ribbons. The published example includes other bowls and an unmeasured cap. Consult the full source.',red+'rich-and-warm-brunette'],
 ['vib-cendre','Sheer cendré-violet IGORA gloss','Blonde','Manufacturer technical case','Pre-lightened depths 8–10 with soft gold in the technical case.',
 [['Sheer gloss','vib19','1 part 0-00 + 1 part 8-19; total color blend 1:1 with 1.9% Activator']],
 'Observe whether the level-8 shade deposits too much on the palest porous section. Record the developer and final appearance.',ig],
 ['ig-copper','IGORA gold-copper refresh','Copper and red','Manufacturer technical case','Natural base 7, no white in the manual example, with previous level 7–8 golden mids.',
 [['Refresh','vib4','7-57 equal to 4% VIBRANCE Activator Lotion']],
 'The manual’s specific case lists 10–20 minutes. Compare the dry roots and lengths before deciding if one bowl is appropriate.',ig],
 ['ig-dual','IGORA dual-system gold and copper','Copper and red','Manufacturer technical case','The manual’s example has base 7, substantial white at regrowth and previously colored golden mids.',
 [['Regrowth','royal','2 parts 7-57 + 1 part 7-0, with 6% Oil Developer equal to total color blend'],['Mids/ends','vib4','7-57 equal to 4% VIBRANCE Activator Lotion']],
 'The two systems use separate bowls and instructions. Verify the ROYAL timing in the current chart and match the relevant application sequence.',ig],
 ['ig-icy','IGORA pale-blonde pastel comparison','Blonde','Swatch lab','A very light, even pre-lightened test canvas appropriate for a 9.5 pastel.',
 [['Test A','vib19','9.5-1 individually with the system’s matched activator'],['Test B','vib19','9.5-21 individually with the system’s matched activator']],
 'These are two comparison swatches. Review the educator’s 9.5 demo and use a dry test to choose which reads better.',sources.pastel[1]],
 ['bm-ice','BLONDME Ice vs. Sand gloss','Blonde','Swatch lab','An even lifted base in the BLONDME Pastel Toning range.',
 [['Test A','blondtone','Ice, in a separate bowl 1:1 with 2% Premium Developer'],['Test B','blondtone','Sand, in a separate bowl 1:1 with 2% Premium Developer']],
 'Ice and Sand represent different tone directions. Check the label for current shade names, dry swatches and compare reflective brightness.',sources.blondme[1]],
 ['scandi','Scandinavian ice blonde','Blonde','Published Redken recipe','An even pale lift where the target is cool brightness with a softly neutral root.',
 [['Root','eq','1 part 07N + 1 part 08N'],['Mids and ends','eq','1 part 09V + 1 part 010NW + 1 part 000 Crystal Clear']],
 'Include the clear in your color subtotal before adding solution. The pale parts and natural warmth should still read luminous on a dry swatch.',red+'scandinavian-ice-blonde'],
 ['mushroom','Mushroom bronde','Bronde and brunette','Published Redken recipe','Compatible dimensional bronde canvas that supports a level-8 cool depth and lighter detail.',
 [['Global gloss','eq','08T + 08V + 09B · proportions not published']],
 'Treat this as an artist’s palette. Swatch the lightest pieces separately to avoid excessive deposit.',red+'mushroom-bronde'],
 ['milky','Milky butter blonde','Blonde','Published Redken recipe','Suitable level-9 blonde reference, with soft golden reflect that should remain in the final color.',
 [['Global gloss','eq','Equal parts 09GB, 09P and 000 Crystal Clear']],
 'Use 10 units of each with 30 units of processing solution for a 30-unit color portion.',red+'milky-butter-blonde-curls'],
 ['scandi-clear','Sheer pearl Scandi gloss','Blonde','Published Redken recipe','Very pale and even blonde, strand-tested for the appearance of a diluted pearl gloss.',
 [['Global gloss','eq','1 oz 010P + 0.25 oz 000 Crystal Clear; pair the 1.25 oz color blend with 1.25 oz solution']],
 'Compare brightness at the same exposure once dry and keep the anchor shade separate.',red+'scandinavian-blonde-2'],
 ['blocks','Bold color block or money piece','Placement','Swatch lab','One verified light panel and a separate, compatible deeper canvas. Design and approved shade choice depend on the client.',
 [['Light block','eq','Test the Natural Beige or Icy Ribbons card only if the panel matches its starting canvas'],['Deep block','eq','Use a separately swatched deposit formula that matches the depth goal and prior pigment']],
 'Draw the part, interior edge and complete section map. Keep bowls, tools and application zones separate. Plan the rinse around transfer and swatch any fill required for a major drop in depth.',red+'dimensional-bronde-2']
].map(([id,title,category,type,canvas,bowls,notes,url])=>({id,title,category,type,canvas,bowls,notes,url}));

export const consultChecks = [
 ['history','Color and chemical history reviewed'],
 ['levels','Starting and target levels recorded in person'],
 ['integrity','Porosity and elasticity checked'],
 ['strand','Strand test performed and documented'],
 ['skin','Scalp and relevant sensitivity history reviewed'],
 ['test','Product-label allergy test requirements satisfied'],
 ['extensions','Extensions, leave-out and boundaries checked'],
 ['maintenance','Maintenance and multi-session expectations discussed']
];

export function mixCalculation(parts, activatorRatio, total) {
  const values=parts.map(Number);
  if (!values.length || values.some(x=>!Number.isFinite(x)||x<=0) ||
    !Number.isFinite(total) || total<=0 || !Number.isFinite(activatorRatio) || activatorRatio<=0) return null;
  const sum=values.reduce((a,b)=>a+b,0);
  return {shades:values.map(value=>value/sum*total),activator:activatorRatio*total};
}

export const milbonBackbar = [
 ['Smooth','Choose for tangling, rough feel and difficult detangling. Match the Fine, Medium or Coarse version to strand thickness and desired weight.',
  'Smoothing Shampoo and Smoothing Treatment. Assess slip after conditioning, then check whether the dry finish feels too heavy or just right.',
  'Smooth Professional Treatment is a separate three-step system. It prepares and smooths the surface, infuses moisture, then finishes the treatment. Use the salon’s exact Fine, Medium or Coarse kit instructions and the matching weekly booster if supplied.',
  [['Smooth family','https://www.milbon-usa.com/landing/smooth/'],sources.smooth]],
 ['Moisture','Choose for dry, dull or porous hair where improved suppleness is the priority. Compare the dry ends against healthy mids before choosing how much conditioning the hair needs.',
  'Replenishing Shampoo and Replenishing Treatment. Weightless Replenishing Mist is a complementary leave-in in the retail family.',
  'Moisture Professional Treatment has five salon steps: prepare, nourish, replenish with the ceramide stage, lock in, then finish with the hyaluronic-acid step. The No.6 Weekly Booster is take-home. Follow the official sequence and local instructions for placement and rinsing.',
  [sources.moisture,['Moisture home care','https://www.milbon-usa.com/landing/moisture']]],
 ['Repair','Reach for Repair when repeated processing and breakage are the dominant cosmetic concerns. Assess integrity separately before scheduling another chemical service.',
  'Restorative Shampoo and Restorative Treatment are the home-care pair. Explain how they support manageability and why the client must still reduce avoidable mechanical or chemical stress.',
  'Repair Professional Treatment uses four numbered salon steps: preparation, keratin-based treatment, targeted reconstructive care, and sealing. Its No.5 Weekly Booster is a separate home-care step.',
  [['Repair family','https://www.milbon-usa.com/landing/repair'],['Repair Professional Treatment','https://www.milbon-usa.com/product/milbon/repair/repair_professional_treatment/milbon_repair_pro']]],
 ['Repair Heat','Choose when recurring blow-drying or hot-tool wear is the main issue. Ask what tool is used, where damage is visible and how often the hair is styled.',
  'Heat Protective Shampoo and Heat Protective Treatment. The Milbon conditioner directions describe working through mids and ends after shampooing and rinsing thoroughly. Follow the bottle.',
  'The Protective Treatment bottle is the rinse-out conditioner. Verify any additional professional steps against the actual kit and local protocol. Use a compatible heat routine and reassess how often the client heat styles.',
  [['Protective Shampoo','https://www.milbon-usa.com/product/milbon/repair_heat/protective_shampoo/800150'],['Protective Treatment','https://www.milbon-usa.com/product/milbon/repair_heat/protective_treatment/754670']]],
 ['Color Preserve','Choose when maintaining fresh reflect and shine is the main goal, particularly after a successful gloss or color service.',
  'Color Preserving Shampoo and Color Preserving Treatment. Confirm the exact bottles on the shelf and pair them with a realistic washing and heat routine.',
  'Color Preserve Professional Treatment uses four salon steps: an alkali-balancing prep, a color-locking protector, a moisturizing calendula stage, and a protective sealer. No.5 is the take-home Weekly Booster. Follow the numbered protocol after the color service.',
  [['Color Preserve Professional Treatment','https://www.milbon-usa.com/product/milbon/color_preserve/color_preserve_professional_treatment/milboncolorpreservepro']]],
 ['Anti-Frizz','Choose when humidity disrupts the finish or waves need more controlled definition. Compare the result on the client’s actual natural texture and usual styling routine.',
  'Defrizzing Shampoo and Defrizzing Treatment. Check whether the client wants a longer blowout finish or consistent definition in worn curls.',
  'Anti-Frizz Professional Treatment uses three distinct stages: prep with ceramides, distribute moisture, then retain that finish with the final treatment. Follow the matching directions and take-home instructions.',
  [sources.frizz,['Defrizzing Shampoo','https://www.milbon-usa.com/product/milbon/anti-frizz/defrizzing_shampoo/402160']]],
 ['Reawaken','Choose when dullness, a dry feel and reduced manageability in mature hair are the main concerns. Discuss desired shine without treating a medical condition.',
  'Renewing Shampoo and Renewing Treatment are the care pair. The retail Renewing Treatment is the rinse-out conditioner for mids and ends.',
  'Reawaken Professional Treatment has four steps: Renewing Accelerator, intensive shine and hydration, smoothing preparation for the final stage, and surface sealing. Use the exact kit instructions.',
  [['Reawaken Professional Treatment','https://www.milbon-usa.com/product/milbon/reawaken/reawaken_professional_treatment/milbonreawakenpro'],
   ['Renewing Treatment','https://www.milbon-usa.com/product/milbon/reawaken/renewing_treatment/754709']]]
];
