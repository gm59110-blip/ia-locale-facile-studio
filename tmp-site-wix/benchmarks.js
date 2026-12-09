// backend/benchmarks.js : recalcule la collection Benchmarks et les champs bench* de Modeles à partir de Partages.
import wixData from 'wix-data';
const OPT = { suppressAuth: true };
const CLASSES = [
  { max: 0.45, code: 'sd15', label: 'SD 1.5 natif (≈0,4 Mpx)', ordre: 0 },
  { max: 0.8, code: 'rapide', label: 'rapide (≈0,6 Mpx)', ordre: 1 },
  { max: 1.4, code: 'standard', label: 'standard (≈1 Mpx)', ordre: 2 },
  { max: 2.4, code: 'haute', label: 'haute (≈2 Mpx)', ordre: 3 },
  { max: 99, code: 'tres-haute', label: 'très haute (plus de 2,4 Mpx)', ordre: 4 }
];
const med = a => { const s = [...a].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
const fr = (x, d = 1) => x.toFixed(d).replace('.', ',');
const carteCourte = g => String(g).replace('NVIDIA ', '').replace('GeForce ', '').replace(' GPU', '').replace(' Generation', '').trim();
const fiab = (n, pc) => n >= 5 && pc >= 2 ? 'confirmé' : n >= 5 ? 'fiable' : n >= 2 ? 'à confirmer' : 'indicatif';
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function tout(col) {
  let res = await wixData.query(col).limit(1000).find(OPT), items = res.items;
  while (res.hasNext()) { res = await res.next(); items = items.concat(res.items); }
  return items;
}

let enCours = null, encore = false;
// Appelé par les crochets de Partages (data.js) et chaque nuit (jobs.config). Un seul calcul à la fois : un appel pendant
// un calcul en relance un seul autre à la fin.
export function recalculerBenchmarks() {
  if (enCours) { encore = true; return enCours; }
  enCours = calculer().finally(() => { enCours = null; if (encore) { encore = false; recalculerBenchmarks(); } });
  return enCours;
}

async function calculer() {
  const [partages, modeles] = await Promise.all([tout('Partages'), tout('Modeles')]);
  const parId = {}; modeles.forEach(m => parId[m._id] = m);
  const groupes = {};
  for (const p of partages) {
    if (p.statut !== 'publie' || !p.dureeSecondes || !p.carteGraphique || !p.resolution) continue;
    if (p.typeMedia && p.typeMedia !== 'image') continue; // vidéo/audio : à normaliser plus tard
    if (p.premiereGeneration === true) continue; // champ envoyé par l'appli à partir de la prochaine version
    let id = p.modeleId; if (!parId[id]) id = String(id).split('__')[0]; if (!parId[id]) continue;
    const [w, h] = String(p.resolution).split('x').map(Number); if (!w || !h) continue;
    const mp = w * h / 1e6, cl = CLASSES.find(c => mp < c.max);
    const carte = carteCourte(p.carteGraphique), variante = p.variante || '';
    const k = [id, carte, variante, cl.code].join('|');
    const g = groupes[k] || (groupes[k] = { id, carte, variante, cl, t: [], mp: [], st: [], vram: p.vramGo || null, pc: new Set() });
    g.t.push(p.dureeSecondes); g.mp.push(mp); if (p.etapes) g.st.push(p.etapes);
    g.pc.add(p.pcId || p.auteur || '?');
  }
  const maintenant = new Date(), lignes = [];
  for (const k in groupes) {
    const g = groupes[k], m = parId[g.id];
    const m0 = med(g.t), keep = g.t.filter(x => x <= m0 * 1.5), md = med(keep);
    const st = g.st.length ? med(g.st) : null, n = keep.length, pc = g.pc.size;
    lignes.push({
      _id: slug(k).slice(0, 120), title: `${m.title} · ${g.carte} · ${g.cl.code}${g.variante ? ' · ' + g.variante : ''}`,
      modeleId: g.id, modeleNom: m.title, typeModele: m.type, edition: String(m.edition || '').startsWith('Premium') ? 'Premium' : 'Gratuit',
      carte: g.carte, vramGo: g.vram, variante: g.variante, classe: g.cl.code, classeOrdre: g.cl.ordre, mpx: r2(med(g.mp)),
      etapes: st, medianeS: r1(md), minS: r1(Math.min(...keep)), maxS: r1(Math.max(...keep)), sParEtape: st ? r2(md / st) : null,
      imagesParMinute: r1(60 / md), nbMesures: n, nbExclues: g.t.length - n, nbPc: pc, fiabilite: fiab(n, pc), majLe: maintenant
    });
  }
  if (lignes.length) await wixData.bulkSave('Benchmarks', lignes, OPT);
  const ids = new Set(lignes.map(l => l._id));
  const anciens = (await tout('Benchmarks')).filter(b => !ids.has(b._id)).map(b => b._id);
  if (anciens.length) await wixData.bulkRemove('Benchmarks', anciens, OPT);

  const jour = maintenant.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });
  const maj = [];
  for (const m of modeles) {
    const ls = lignes.filter(l => l.modeleId === m._id).sort((a, b) => a.classeOrdre - b.classeOrdre || b.nbMesures - a.nbMesures);
    if (!ls.length) continue;
    const ph = ls.slice(0, 8).map(l => {
      const lab = CLASSES.find(c => c.code === l.classe).label, ipm = Math.round(l.imagesParMinute);
      return `Sur une ${l.carte}${l.vramGo ? ` (${Math.round(l.vramGo)} Go)` : ''}, ${m.title}${l.variante ? ' en ' + l.variante : ''} sort une image en qualité ${lab} en ${fr(l.medianeS)} s`
        + (l.nbMesures > 1 ? ` (médiane de ${l.nbMesures} générations${l.etapes ? ', ' + l.etapes + ' étapes' : ''}), soit environ ${ipm} image${ipm > 1 ? 's' : ''} par minute.` : ` (1 seule mesure${l.etapes ? ', ' + l.etapes + ' étapes' : ''}, à confirmer).`);
    });
    const std = ls.filter(l => l.classe === 'standard').sort((a, b) => b.nbMesures - a.nbMesures || a.medianeS - b.medianeS)[0], ref = std || ls[0];
    const texte = ph.join(' ') + (m.vramMin ? ` Il demande au minimum ${m.vramMin} Go de VRAM et ${m.ramMin} Go de RAM.` : '')
      + ` Temps mesurés automatiquement par IA Locale Facile Studio quand une image est partagée, première génération (chargement du modèle) exclue. Mis à jour le ${jour}.`;
    const resume = `${fr(ref.medianeS)} s · ${ref.classe} · ${ref.carte}`, meilleur = std ? std.medianeS : null;
    if (m.benchTexte !== texte || m.benchResume !== resume || m.benchMeilleurS !== meilleur) maj.push({ _id: m._id, texte, resume, meilleur });
  }
  // On relit chaque fiche juste avant de l'écrire pour ne pas écraser un champ modifié entre-temps (avis perso, etc.).
  for (const x of maj) {
    const it = await wixData.get('Modeles', x._id, OPT);
    it.benchTexte = x.texte; it.benchResume = x.resume; it.benchMeilleurS = x.meilleur;
    await wixData.update('Modeles', it, OPT);
  }
  return { lignes: lignes.length, supprimees: anciens.length, fichesMaj: maj.length };
}
