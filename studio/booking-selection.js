import {limitedBooking} from './service-window.js';

const catalog=[{"name":"Full-Head Color — Long/Thick","category":"All-Over Color","price_cents":18000,"pricing_unit":"$180"},{"name":"Full-Head Color — Medium/Thick to Long","category":"All-Over Color","price_cents":14500,"pricing_unit":"$145"},{"name":"Full-Head Color — Short/Medium","category":"All-Over Color","price_cents":11500,"pricing_unit":"$115"},{"name":"Full-Head Color — Very Short","category":"All-Over Color","price_cents":6500,"pricing_unit":"$65"},{"name":"Root Touch-Up","category":"All-Over Color","price_cents":7500,"pricing_unit":"From $75"},{"name":"Solid Bleach","category":"All-Over Color","price_cents":15000,"pricing_unit":"From $150"},{"name":"Balayage — Long/Thick","category":"Balayage & Specialty Color","price_cents":29000,"pricing_unit":"$290"},{"name":"Balayage — Medium/Thick to Long","category":"Balayage & Specialty Color","price_cents":23000,"pricing_unit":"$230"},{"name":"Balayage — Short/Medium","category":"Balayage & Specialty Color","price_cents":20000,"pricing_unit":"$200"},{"name":"Balayage — Very Short","category":"Balayage & Specialty Color","price_cents":17000,"pricing_unit":"$170"},{"name":"Color Correction","category":"Balayage & Specialty Color","price_cents":15000,"pricing_unit":"From $150"},{"name":"Full Balayage","category":"Balayage & Specialty Color","price_cents":27500,"pricing_unit":"$275–$350"},{"name":"Highlights & Lowlights","category":"Balayage & Specialty Color","price_cents":18500,"pricing_unit":"From $185"},{"name":"Partial Balayage","category":"Balayage & Specialty Color","price_cents":22500,"pricing_unit":"$225–$275"},{"name":"Reverse Balayage","category":"Balayage & Specialty Color","price_cents":19500,"pricing_unit":"From $195"},{"name":"Bridal Hair & Makeup","category":"Bridal & Special Events","price_cents":null,"pricing_unit":"Consultation required"},{"name":"Bridal Party Styling","category":"Bridal & Special Events","price_cents":null,"pricing_unit":"Consultation required"},{"name":"Event Styling","category":"Bridal & Special Events","price_cents":null,"pricing_unit":"Consultation required"},{"name":"Wedding Packages","category":"Bridal & Special Events","price_cents":null,"pricing_unit":"Custom quote"},{"name":"Formula 18 Additive","category":"Color Add-Ons","price_cents":4000,"pricing_unit":"$40–$50"},{"name":"Glossing & Glaze","category":"Color Add-Ons","price_cents":null,"pricing_unit":"Consultation required"},{"name":"Root Smudge","category":"Color Add-Ons","price_cents":5500,"pricing_unit":"$55"},{"name":"Toner","category":"Color Add-Ons","price_cents":4000,"pricing_unit":"$40"},{"name":"Formula 18 Conditioning Treatment","category":"Conditioning & Scalp Treatments","price_cents":3800,"pricing_unit":"$38"},{"name":"Formula 18 Deep Conditioning Masque","category":"Conditioning & Scalp Treatments","price_cents":4000,"pricing_unit":"$40"},{"name":"L’Oréal Metal Detox","category":"Conditioning & Scalp Treatments","price_cents":2500,"pricing_unit":"$25"},{"name":"Milbon Enhancing Vivacity Scalp Treatment","category":"Conditioning & Scalp Treatments","price_cents":10000,"pricing_unit":"$100"},{"name":"Milbon Reawaken 4-Step Treatment","category":"Conditioning & Scalp Treatments","price_cents":7500,"pricing_unit":"$75"},{"name":"Milbon Scalp-to-Ends Combo","category":"Conditioning & Scalp Treatments","price_cents":15000,"pricing_unit":"$150"},{"name":"Custom Extension Color Matching","category":"Extension Maintenance & Removal","price_cents":null,"pricing_unit":"Quote if additional color needed"},{"name":"Extension Consultation","category":"Extension Maintenance & Removal","price_cents":0,"pricing_unit":"Free"},{"name":"Extension Maintenance","category":"Extension Maintenance & Removal","price_cents":15000,"pricing_unit":"From $150"},{"name":"Extension Removal","category":"Extension Maintenance & Removal","price_cents":9500,"pricing_unit":"$95 / hour"},{"name":"Extension Repair","category":"Extension Maintenance & Removal","price_cents":null,"pricing_unit":"Consultation required"},{"name":"Butterfly Weft","category":"Hair Extension Installation","price_cents":12500,"pricing_unit":"$125 / row"},{"name":"I-Tip Installation","category":"Hair Extension Installation","price_cents":10000,"pricing_unit":"$100 / 25 strands"},{"name":"K-Tip Installation","category":"Hair Extension Installation","price_cents":12500,"pricing_unit":"$125 / 25 strands"},{"name":"Mini/Genius Weft — Beaded","category":"Hair Extension Installation","price_cents":10500,"pricing_unit":"$105 / row"},{"name":"Tape-In — 10 pieces","category":"Hair Extension Installation","price_cents":9000,"pricing_unit":"$90"},{"name":"Tape-In — 20 pieces","category":"Hair Extension Installation","price_cents":17500,"pricing_unit":"$175"},{"name":"Tape-In — 30 pieces","category":"Hair Extension Installation","price_cents":26500,"pricing_unit":"$265"},{"name":"Tape-In — 40 pieces","category":"Hair Extension Installation","price_cents":35000,"pricing_unit":"$350"},{"name":"Tape-In — 50–60 pieces","category":"Hair Extension Installation","price_cents":40000,"pricing_unit":"$400"},{"name":"Tape-In — 70–80 pieces","category":"Hair Extension Installation","price_cents":45000,"pricing_unit":"$450"},{"name":"Volume Weft — Beaded","category":"Hair Extension Installation","price_cents":10500,"pricing_unit":"$105 / row"},{"name":"Volume Weft — Hand-Tied","category":"Hair Extension Installation","price_cents":16500,"pricing_unit":"$165 / row"},{"name":"Butterfly weft — Standard 50g","category":"Hair only — Butterfly weft","price_cents":45000,"pricing_unit":"Published example hair-only price $450.00"},{"name":"Clip-in — 18-inch Indian Remy 120g","category":"Hair only — Clip-in","price_cents":18000,"pricing_unit":"Published starting hair-only price $180.00"},{"name":"Clip-in — 18-inch Russian Remy 120g","category":"Hair only — Clip-in","price_cents":25000,"pricing_unit":"Published starting hair-only price $250.00"},{"name":"Clip-in — 20-inch Russian Remy 160g","category":"Hair only — Clip-in","price_cents":35000,"pricing_unit":"Published starting hair-only price $350.00"},{"name":"Clip-in — 22-inch Brazilian body wave 140g","category":"Hair only — Clip-in","price_cents":29500,"pricing_unit":"Published starting hair-only price $295.00"},{"name":"Clip-in — 22-inch Indian Remy 160g","category":"Hair only — Clip-in","price_cents":29500,"pricing_unit":"Published starting hair-only price $295.00"},{"name":"Clip-in — 24-inch Indian Remy 160g","category":"Hair only — Clip-in","price_cents":35000,"pricing_unit":"Published starting hair-only price $350.00"},{"name":"Halo — 16-inch Clipo hybrid 120g","category":"Hair only — Halo","price_cents":25000,"pricing_unit":"Published starting hair-only price $250.00"},{"name":"Halo — 16-inch human hair 100g","category":"Hair only — Halo","price_cents":16000,"pricing_unit":"Published starting hair-only price $160.00"},{"name":"Halo — 20-inch Clipo hybrid 150g","category":"Hair only — Halo","price_cents":35000,"pricing_unit":"Published starting hair-only price $350.00"},{"name":"Halo — 20-inch human hair 120g","category":"Hair only — Halo","price_cents":20000,"pricing_unit":"Published starting hair-only price $200.00"},{"name":"Halo — 24-inch instant 150g","category":"Hair only — Halo","price_cents":29999,"pricing_unit":"Published starting hair-only price $299.99"},{"name":"Hand-tied — 20-inch Russian Virgin","category":"Hair only — Hand-tied","price_cents":27500,"pricing_unit":"Published starting hair-only price $275.00"},{"name":"Hand-tied — 24-inch Russian Remy","category":"Hair only — Hand-tied","price_cents":60000,"pricing_unit":"Published starting hair-only price $600.00"},{"name":"I-tip — 22-inch Russian Virgin 25 strands","category":"Hair only — I-tip","price_cents":30000,"pricing_unit":"Published starting hair-only price $300.00"},{"name":"K-tip — 20-inch Russian Remy 25 strands","category":"Hair only — K-tip","price_cents":12500,"pricing_unit":"Published starting hair-only price $125.00"},{"name":"Mini/Genius weft — Standard platinum example","category":"Hair only — Mini/Genius weft","price_cents":60000,"pricing_unit":"Published example hair-only price $600.00"},{"name":"Tape-in — 18-inch Russian Virgin 10 pieces 20g","category":"Hair only — Tape-in","price_cents":20000,"pricing_unit":"Published starting hair-only price $200.00"},{"name":"Tape-in — 20-inch Russian Remy 10 pieces 25g","category":"Hair only — Tape-in","price_cents":12500,"pricing_unit":"Published starting hair-only price $125.00"},{"name":"Tape-in — 22-inch Russian Virgin 10 pieces","category":"Hair only — Tape-in","price_cents":30000,"pricing_unit":"Published starting hair-only price $300.00"},{"name":"Tape-in — 26-inch Russian Remy 10 pieces 25g","category":"Hair only — Tape-in","price_cents":17500,"pricing_unit":"Published starting hair-only price $175.00"},{"name":"Topper — 10-inch curly human hair","category":"Hair only — Topper","price_cents":20000,"pricing_unit":"Published starting hair-only price $200.00"},{"name":"Topper — 12–14-inch Indian Remy","category":"Hair only — Topper","price_cents":18000,"pricing_unit":"Published starting hair-only price $180.00"},{"name":"Topper — 14-inch Russian Remy","category":"Hair only — Topper","price_cents":70000,"pricing_unit":"Published starting hair-only price $700.00"},{"name":"Weft — 20-inch Russian Remy 100g","category":"Hair only — Weft","price_cents":40000,"pricing_unit":"Published starting hair-only price $400.00"},{"name":"Weft — 26-inch Russian Remy 100g","category":"Hair only — Weft","price_cents":60000,"pricing_unit":"Published starting hair-only price $600.00"},{"name":"Dry Styling — Curls","category":"Haircuts & Styling","price_cents":4500,"pricing_unit":"$45"},{"name":"Dry Styling — Flat Iron","category":"Haircuts & Styling","price_cents":4500,"pricing_unit":"$45"},{"name":"Quick Dry Trim","category":"Haircuts & Styling","price_cents":4800,"pricing_unit":"$48"},{"name":"Shampoo, Blow Dry & Style","category":"Haircuts & Styling","price_cents":4500,"pricing_unit":"$45"},{"name":"Signature Haircut, Shampoo & Style","category":"Haircuts & Styling","price_cents":6800,"pricing_unit":"From $68"},{"name":"Baby Lights","category":"Highlights & Blonding","price_cents":19500,"pricing_unit":"From $195"},{"name":"Foiled Highlights","category":"Highlights & Blonding","price_cents":16500,"pricing_unit":"From $165"},{"name":"Full Highlights/Lowlights — Long/Thick","category":"Highlights & Blonding","price_cents":29000,"pricing_unit":"$290"},{"name":"Full Highlights/Lowlights — Medium/Long","category":"Highlights & Blonding","price_cents":23000,"pricing_unit":"$230"},{"name":"Full Highlights/Lowlights — Short/Medium","category":"Highlights & Blonding","price_cents":20000,"pricing_unit":"$200"},{"name":"Full Highlights/Lowlights — Very Short","category":"Highlights & Blonding","price_cents":17000,"pricing_unit":"$170"},{"name":"Partial Highlights — Long/Thick","category":"Highlights & Blonding","price_cents":20500,"pricing_unit":"$205"},{"name":"Partial Highlights — Medium/Long","category":"Highlights & Blonding","price_cents":17500,"pricing_unit":"$175"},{"name":"Partial Highlights — Short/Medium","category":"Highlights & Blonding","price_cents":15500,"pricing_unit":"$155"},{"name":"Partial Highlights — Very Short","category":"Highlights & Blonding","price_cents":12500,"pricing_unit":"$125"},{"name":"Platinum Card","category":"Highlights & Blonding","price_cents":25000,"pricing_unit":"From $250"},{"name":"Brazilian Blowout — Long","category":"Smoothing & Texture","price_cents":31000,"pricing_unit":"$310"},{"name":"Brazilian Blowout — Long/Thick","category":"Smoothing & Texture","price_cents":34000,"pricing_unit":"$340"},{"name":"Brazilian Blowout — Regular","category":"Smoothing & Texture","price_cents":28000,"pricing_unit":"$280"},{"name":"Japanese Thermal Straightening","category":"Smoothing & Texture","price_cents":40000,"pricing_unit":"From $400"},{"name":"Keratin Treatment","category":"Smoothing & Texture","price_cents":null,"pricing_unit":"Consultation required"},{"name":"Chemical Damage Correction","category":"Specialty Services","price_cents":null,"pricing_unit":"Custom quote"},{"name":"Express Extension Services","category":"Specialty Services","price_cents":null,"pricing_unit":"Custom quote"},{"name":"Hair Loss Consultation","category":"Specialty Services","price_cents":0,"pricing_unit":"Free"},{"name":"Hair Topper Consultation","category":"Specialty Services","price_cents":null,"pricing_unit":"Custom quote"},{"name":"Heat Damage Recovery","category":"Specialty Services","price_cents":null,"pricing_unit":"Custom quote"},{"name":"Mesh Integration","category":"Specialty Services","price_cents":null,"pricing_unit":"Custom quote"},{"name":"Thick, Long or Specialty Cut","category":"Haircuts & Styling","price_cents":10300,"pricing_unit":"$103 · 75 min"},{"name":"Clip-in Extension Consultation / Fitting","category":"Temporary Extensions","price_cents":null,"pricing_unit":"Service quote required"},{"name":"Clip-in Hair — 18–26 inch","category":"Temporary Extensions","price_cents":18000,"pricing_unit":"Hair from $180; up to $350"},{"name":"Halo Extension Consultation / Fitting","category":"Temporary Extensions","price_cents":null,"pricing_unit":"Service quote required"},{"name":"16-inch Halo Hair — 100g","category":"Temporary Extensions","price_cents":16000,"pricing_unit":"Hair from $160"},{"name":"Women’s Very Short Haircut","category":"Haircuts & Styling","price_cents":5300,"pricing_unit":"$53 · 30 min"},{"name":"Short to Medium Haircut","category":"Haircuts & Styling","price_cents":7300,"pricing_unit":"$73 · 45 min"},{"name":"Wash, Blow Dry & Style — Short to Medium","category":"Haircuts & Styling","price_cents":5500,"pricing_unit":"$55 · 45 min"},{"name":"Wash, Blow Dry & Style — Medium to Long","category":"Haircuts & Styling","price_cents":7000,"pricing_unit":"$70 · 60 min"},{"name":"Wash, Blow Dry & Style — Long and/or Thick","category":"Haircuts & Styling","price_cents":9500,"pricing_unit":"$95 · 75 min"},{"name":"Wash, Blow Dry & Style — Long, Thick and/or Extensions","category":"Haircuts & Styling","price_cents":11500,"pricing_unit":"$115 · 90 min"}];export const picks = new Map();
const fullServices = document.getElementById('full-booking-services');
if (!limitedBooking()) {
  document.getElementById('services').replaceChildren(fullServices.content.cloneNode(true));
}
const serviceButtons = [...document.querySelectorAll('[data-add]')];
const bag = document.getElementById('bag');
const bagUpdate = document.getElementById('bag-update');

function showBag() {
  document.getElementById('bag-heading').focus({preventScroll:true});
  document.getElementById('beauty-bag').scrollIntoView({
    behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    block:'start'
  });
}

function changeQuantity(item, count) {
  if (count === 0) picks.delete(item);
  else picks.set(item, count);
  render();
  document.dispatchEvent(new Event('studio:selection'));
}

for (const button of serviceButtons) {
  button.onclick = () => {
    const item = catalog[Number(button.dataset.add)];
    if (picks.has(item)) {
      bagUpdate.textContent = item.name + ' is already in your bag.';
      showBag();
      return;
    }
    if (item.category.startsWith('Hair only') &&
        ![...picks.keys()].some(entry => entry.category === 'Hair Extension Installation')) {
      alert('Please add your installation first.');
      return;
    }
    changeQuantity(item, 1);
    bagUpdate.textContent = item.name + ' added to your bag.';
    showBag();
  };
}

function render() {
  const focused = document.activeElement;
  const focusedAction = focused?.dataset.bagAction;
  for (const button of serviceButtons) {
    const added = picks.has(catalog[Number(button.dataset.add)]);
    button.textContent = added ? 'View in bag' : '+ Add';
  }
  bag.replaceChildren();
  let total = 0;
  let unknown = false;
  for (const [item,count] of picks) {
    const row = document.createElement('div');
    row.className = 'item';
    const label = document.createElement('span');
    label.textContent = count + ' × ' + item.name;
    const actions = document.createElement('div');
    actions.className = 'bag-actions';
    for (const [step,text,verb] of [[-1,'−','Remove one'],[1,'+','Add one']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = text;
      button.setAttribute('aria-label', verb + ' ' + item.name);
      button.dataset.bagAction = step + ':' + item.name;
      button.disabled = step > 0 && count >= 12;
      button.onclick = () => {
        changeQuantity(item,count + step);
        bagUpdate.textContent = count + step === 0
          ? item.name + ' removed from your bag.'
          : item.name + ' quantity updated to ' + (count + step) + '.';
      };
      actions.append(button);
    }
    row.append(label,actions);
    bag.append(row);
    if (item.price_cents == null) unknown = true;
    else total += item.price_cents * count;
  }
  if (!picks.size) bag.textContent = 'Nothing selected yet.';
  document.getElementById('total').textContent = picks.size
    ? 'Estimated subtotal: $' + (total / 100).toFixed(2) + (unknown ? ' + consultation-priced items' : '')
    : '';
  if (focusedAction) {
    const replacement = [...bag.querySelectorAll('button:not(:disabled)')]
      .find(button => button.dataset.bagAction === focusedAction);
    (replacement || document.getElementById('bag-heading')).focus({preventScroll:true});
  }
}
render();
