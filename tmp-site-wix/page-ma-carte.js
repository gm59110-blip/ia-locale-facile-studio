// Code de la page « Quel modèle pour ma carte ? » (/ma-carte).
// Éléments : #htmlMaCarte (Intégrer HTML, contenu = ma-carte-iframe.html), #txtClassement (texte, rempli côté serveur pour Google).
import wixData from 'wix-data';
import wixLocation from 'wix-location';

async function tout(col, champs) {
  let res = await wixData.query(col).limit(1000).find(), items = res.items;
  while (res.hasNext()) { res = await res.next(); items = items.concat(res.items); }
  return items.map(i => { const o = {}; champs.forEach(c => o[c] = i[c]); return o; });
}
const fr = x => Number(x).toFixed(1).replace('.', ',');
const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

$w.onReady(async function () {
  const [modeles, bench] = await Promise.all([
    tout('Modeles', ['_id', 'title', 'type', 'groupe', 'edition', 'vramMin', 'ramMin']),
    tout('Benchmarks', ['modeleId', 'carte', 'vramGo', 'variante', 'classe', 'medianeS', 'minS', 'maxS', 'etapes', 'sParEtape', 'imagesParMinute', 'nbMesures', 'nbPc', 'fiabilite'])
  ]);
  // Classement en texte réel (indexable) : qualité standard, par carte, du plus rapide au plus lent.
  const noms = {}; modeles.forEach(m => noms[m._id] = m.title);
  const std = bench.filter(b => b.classe === 'standard');
  const cartes = [...new Set(std.map(b => b.carte))].sort((a, b) => std.filter(x => x.carte === b).length - std.filter(x => x.carte === a).length);
  let html = '';
  for (const c of cartes) {
    const ls = std.filter(b => b.carte === c).sort((a, b) => a.medianeS - b.medianeS);
    html += `<h3>Classement en qualité standard (≈1 Mpx) sur ${esc(c)}</h3><ol>` + ls.map(b =>
      `<li><a href="/modeles/${encodeURIComponent(b.modeleId)}">${esc(noms[b.modeleId] || b.modeleId)}</a>${b.variante ? ' (' + esc(b.variante) + ')' : ''} : ${fr(b.medianeS)} s par image, ${b.etapes || '?'} étapes, ${b.nbMesures} mesure${b.nbMesures > 1 ? 's' : ''} (${esc(b.fiabilite)})</li>`).join('') + '</ol>';
  }
  if ($w('#txtClassement').html !== undefined) $w('#txtClassement').html = html || '<p>Pas encore de mesure.</p>';
  const envoyer = () => $w('#htmlMaCarte').postMessage({ type: 'benchData', modeles, bench });
  $w('#htmlMaCarte').onMessage(e => {
    const d = e.data || {};
    if (d.type === 'pret') envoyer();
    if (d.type === 'ouvrir' && d.id) wixLocation.to('/modeles/' + encodeURIComponent(d.id));
  });
  envoyer();
});
