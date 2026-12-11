// Galerie des partages des fiches /modeles (élément personnalisé <galerie-partages>).
// Remplace l'ancienne intégration HTML à hauteur fixe : l'élément est dans la page, il grandit
// au fil des images et charge la suite quand son bas approche de l'écran (défilement de la page).
// Échanges avec le code de la page (ynzc9.js) : attribut data-msg = file JSON [{n, m}, …] -> élément
// (la page garde les messages tant que l'élément n'a pas répondu « ack », car Wix peut fusionner des
// changements d'attribut rapprochés) ; événement « msg » (detail = message) -> page. Messages : partages,
// jaimes, ouvrir / pret, plus, jaime, vue, ack.
const CSS = "\n*{box-sizing:border-box}\n:host{display:block;position:relative;font-family:Arial,sans-serif;color:#e8e8f0;text-align:left;line-height:normal}\n#wrap{position:relative;width:100%}\n#note{font-size:12px;color:#9aa0b8;text-align:center;margin:2px 0 10px}\n#g{position:relative;width:100%}\n/* vignettes : comme la galerie de l'appli (colonnes en maçonnerie, coins arrondis 14 px, 8 px d'écart) */\n.t{position:absolute;overflow:hidden;border-radius:14px;background:#141a2e;cursor:zoom-in;outline:none}\n.t:focus-visible{box-shadow:0 0 0 2px #6c3df4}\n.t img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .3s,filter .2s}\n.t img.ok{opacity:1}.t:hover img{filter:brightness(1.08)}\n/* prompt et réglages : en haut de la vignette, au survol */\n.t .c{position:absolute;left:0;right:0;top:0;padding:10px 12px 26px;font-size:11px;line-height:1.35;color:#fff;background:linear-gradient(rgba(5,8,20,.82),rgba(5,8,20,.55) 60%,rgba(5,8,20,0));opacity:0;transition:opacity .2s;pointer-events:none}\n.t:hover .c,.t:focus-within .c{opacity:1}\n.c b{font-weight:400;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#eef1fa}\n.c .m{display:block;margin-top:4px;font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.c i{font-style:normal;color:#9fc2ff}.c u{text-decoration:none;color:#c9b8ff}\n/* boutons ronds en bas à droite, comme dans l'appli */\n.t .bar{position:absolute;right:8px;bottom:8px;display:flex;gap:6px;pointer-events:none}\n.t .bar>*,.t .lk{pointer-events:auto}\n.t .ib{display:grid;place-items:center;width:32px;height:32px;padding:0;border-radius:50%;border:0;background:rgba(0,0,0,.62);color:#fff;cursor:pointer;text-decoration:none;opacity:.85;transition:opacity .15s,background .15s}\n.t .ib svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n.t .ib:hover,.t .ib:focus-visible{background:#6c3df4;opacity:1;outline:none}\n/* J'aime : en bas à gauche, visible s'il y en a ou au survol */\n.t .lk{position:absolute;left:8px;bottom:8px;width:auto;min-width:32px;padding:0 9px;display:inline-flex;gap:5px;align-items:center;justify-content:center;border-radius:999px;font:700 12px Arial,sans-serif;opacity:0}\n.t:hover .lk,.t:focus-within .lk,.t .lk.on{opacity:.95}\n.t .lk.moi{color:#ff6b8a}.t .lk.moi svg{fill:currentColor}.t .lk.moi:hover{color:#fff}\n@media (hover:none){.t .lk{opacity:.95}}\n.t .ty{position:absolute;left:8px;top:8px;height:24px;padding:0 9px;border-radius:999px;background:rgba(0,0,0,.62);color:#fff;font:700 12px Arial,sans-serif;display:flex;align-items:center;gap:4px;pointer-events:none}\n.t:hover .ty{opacity:0}\n#g.n .t .fs{display:none}\n#pm{position:absolute;z-index:8;display:none;width:250px;padding:10px;border-radius:12px;border:1px solid #3a3f5c;background:#0e1326;box-shadow:0 10px 30px rgba(0,0,0,.5)}\n#pm.on{display:block}#pm b{display:block;font-size:12px;color:#aab0c8;margin-bottom:8px;font-weight:400}\n#pm .row{display:flex;flex-wrap:wrap;gap:6px}\n#pm .b{display:inline-flex;align-items:center;padding:6px 10px;border-radius:9px;border:1px solid #3a3f5c;background:rgba(20,26,46,.8);color:#e8e8f0;font-size:12px;cursor:pointer;text-decoration:none;font-family:inherit}\n#pm .b:hover{border-color:#6c3df4}\n#pm input{width:100%;margin-top:8px;padding:6px 8px;border-radius:8px;border:1px solid #3a3f5c;background:#0b1020;color:#e8e8f0;font-size:11px}\n#toast{position:fixed;left:50%;top:34px;transform:translateX(-50%);max-width:90vw;padding:9px 14px;border-radius:10px;background:#1b2140;border:1px solid #3a3f5c;color:#ffd27a;font-size:12px;z-index:2147483001;display:none}\n#toast.on{display:block}\n#e{display:none;max-width:520px;margin:28px auto 0;padding:22px 24px;border:1px dashed #3a3f5c;border-radius:14px;text-align:center;background:rgba(20,26,46,.55)}\n#e.on{display:block}#e b{display:block;font-size:15px;color:#fff;margin-bottom:6px}#e span{font-size:13px;line-height:1.5;color:#aab0c8}\n#s{min-height:40px;text-align:center;font-size:12px;color:#7f86a3;padding-top:14px}\n#s .sp{display:inline-block;width:22px;height:22px;border-radius:50%;border:3px solid #2a3050;border-top-color:#6c3df4;animation:tr .8s linear infinite}\n@keyframes tr{to{transform:rotate(360deg)}}\n#lb{position:fixed;inset:0;background:rgba(3,5,14,.96);display:none;flex-direction:column;align-items:center;justify-content:center;padding:12px;z-index:2147483000;overflow:auto}\n#lb.on{display:flex}#lb img{max-width:100%;max-height:62vh;border-radius:14px}\n#lb video{max-width:100%;max-height:62vh;border-radius:14px;background:#000;display:none}#lb audio{width:min(560px,100%);margin-top:10px;display:none}\n#lb.vid img{display:none}#lb.vid video,#lb.aud audio{display:block}#lb.aud img{max-height:34vh}\n#lb:fullscreen img{max-height:78vh}\n#lb p{max-width:760px;font-size:13px;line-height:1.45;margin:10px 0 2px;text-align:center}\n#lb small{color:#9fc2ff;font-size:12px;text-align:center}\n#lb .au{color:#c9b8ff;font-size:12px;margin-top:4px}\n#lb a{color:#c9b8ff;font-size:12px}\n#lb .acts{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;margin-top:10px}\n#lb .b{display:inline-flex;align-items:center;gap:6px;padding:8px 13px;border-radius:999px;border:1px solid #3a3f5c;background:rgba(20,26,46,.8);color:#e8e8f0;font-size:13px;cursor:pointer;text-decoration:none;font-family:inherit}\n#lb .b:hover{border-color:#6c3df4}\n#lb .b.moi{border-color:#ff6b8a;color:#ff6b8a}\n#lb a.rc{display:none;background:#6c3df4;border-color:#6c3df4;color:#fff;font-weight:700}\n#lb a.rc.on{display:inline-flex}#lb a.rc:hover{background:#7d55f6}\n#sh{display:none;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:8px}#sh.on{display:flex}\n#sh input{width:min(420px,80vw);padding:7px 9px;border-radius:8px;border:1px solid #3a3f5c;background:#0b1020;color:#e8e8f0;font-size:12px}\n#lb .hl{font-size:11px;color:#8a90aa;margin-top:8px;text-align:center}#lb .hl a{font-size:11px}\n#lb .msg{font-size:12px;color:#ffd27a;margin-top:6px;min-height:14px;text-align:center}\n#x{position:absolute;top:8px;right:12px;font-size:26px;background:none;border:0;color:#fff;cursor:pointer}\n";
const HTML = "<div id=\"note\">Images générées par IA sur un PC, avec les réglages réels. Chaque fichier porte le marquage IA de Studio.</div>\n<div id=\"g\"></div><div id=\"e\"><b></b><span></span></div><div id=\"s\"></div>\n<div id=\"pm\" role=\"dialog\" aria-label=\"Partager cette image\"><b>Partager cette image</b><div class=\"row\"><a class=\"b\" data-r=\"fb\" target=\"_blank\" rel=\"noopener\">Facebook</a><a class=\"b\" data-r=\"x\" target=\"_blank\" rel=\"noopener\">X</a><a class=\"b\" data-r=\"pin\" target=\"_blank\" rel=\"noopener\">Pinterest</a><a class=\"b\" data-r=\"wa\" target=\"_blank\" rel=\"noopener\">WhatsApp</a><button class=\"b cp\" type=\"button\">Copier le lien</button></div><input readonly=\"\" aria-label=\"Lien de l'image\"></div>\n<div id=\"toast\" aria-live=\"polite\"></div>\n<div id=\"lb\" role=\"dialog\" aria-modal=\"true\"><button id=\"x\" aria-label=\"Fermer\">×</button><img alt=\"\"><video controls=\"\" playsinline=\"\" preload=\"metadata\"></video><audio controls=\"\" preload=\"metadata\"></audio><p></p><small></small><div class=\"au\"></div>\n<div class=\"acts\">\n<button class=\"b lk\" type=\"button\" title=\"J'aime (membres du site)\">♡ <span>J'aime</span></button>\n<button class=\"b sp\" type=\"button\" title=\"Partager cette image\">↗ Partager</button>\n<button class=\"b fs\" type=\"button\" title=\"Afficher en plein écran\">⛶ Plein écran</button>\n<a class=\"b rc\" target=\"_top\" title=\"Ouvre IA Locale Facile Studio avec le prompt et les réglages de cette image\">Recréer dans Studio</a>\n<a class=\"b og\" target=\"_blank\" rel=\"noopener\">Image d'origine</a>\n</div>\n<div id=\"sh\"><a class=\"b\" data-r=\"fb\" target=\"_blank\" rel=\"noopener\">Facebook</a><a class=\"b\" data-r=\"x\" target=\"_blank\" rel=\"noopener\">X</a><a class=\"b\" data-r=\"pin\" target=\"_blank\" rel=\"noopener\">Pinterest</a><a class=\"b\" data-r=\"wa\" target=\"_blank\" rel=\"noopener\">WhatsApp</a><button class=\"b cp\" type=\"button\">Copier le lien</button><input readonly=\"\" aria-label=\"Lien de l'image\"></div>\n<div class=\"msg\" aria-live=\"polite\"></div>\n<div class=\"hl\">« Recréer dans Studio » reprend le prompt et les réglages dans ton appli, rien ne se lance sans ton clic. <a href=\"https://www.ia-locale-facile.fr/studio\" target=\"_top\">Pas encore Studio ?</a></div></div>";

class GaleriePartages extends HTMLElement {
  static get observedAttributes() { return ['data-msg']; }
  constructor() {
    super();
    this.root = this.attachShadow({ mode: 'open' });
    this.root.innerHTML = '<style>' + CSS + '</style><div id="wrap">' + HTML + '</div>';
    this.vu = 0;
    this.init();
  }
  connectedCallback() {
    // « pret » répété tant que rien n'est arrivé : le code de la page peut s'abonner après nous
    let essais = 0;
    const appel = () => { if (this.vu || essais++ > 20) { clearInterval(this.tPret); return; } this.envoyer({ type: 'pret' }); };
    clearInterval(this.tPret); appel(); this.tPret = setInterval(appel, 600);
    this.verifier && this.verifier();
  }
  disconnectedCallback() { clearInterval(this.tPret); }
  attributeChangedCallback(nom, ancien, val) {
    if (nom !== 'data-msg' || !val || val === ancien) return;
    let file; try { file = JSON.parse(val); } catch (e) { return; }
    if (!Array.isArray(file)) file = [file];
    let fait = false;
    file.forEach((x) => {
      if (!x || !x.m || !(x.n > this.vu)) return;
      this.vu = x.n; fait = true;
      try { this.recevoir && this.recevoir(x.m); } catch (e) { console.error('galerie', e); }
    });
    if (fait) this.envoyer({ type: 'ack', n: this.vu });
  }
  envoyer(m) { this.dispatchEvent(new CustomEvent('msg', { detail: m })); }
  init() {
    const self = this, R = this.root, $ = (q) => R.querySelector(q), $$ = (q) => R.querySelectorAll(q);
    var items=[],byId={},more=false,wait=false,MINW=220,GAP=8,pageUrl='',cur=null;
    var g=$('#g'),s=$('#s'),lb=$('#lb');
    var RE_ID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
    var IC={
    rc:'<path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5"/>',
    sp:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/>',
    fs:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
    dl:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    lk:'<path d="M12 20s-7-4.4-8.8-8.8C2 8 3.9 4.8 7.1 4.8c2 0 3.5 1.1 4.9 2.9 1.4-1.8 2.9-2.9 4.9-2.9 3.2 0 5.1 3.2 3.9 6.4C19 15.6 12 20 12 20z"/>'};
    function svg(k){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>'}
    function esc(v){return String(v==null?'':v).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    function fr(v){return String(v).replace('.',',')}
    function dur(it){var s=Math.round(+it.dureeMedia||0);return s?' '+(s>=60?Math.floor(s/60)+' min '+(s%60?s%60+' s':''):s+' s'):''}
    function ratio(it){if(it.typeMedia==='audio')return 2.2;var m=/(\d+)\s*[x×]\s*(\d+)/.exec(String(it.resolution||''));var r=m?(+m[1])/(+m[2]):1;return r>0.3&&r<4?r:1}
    function meta(it){var a=[];if(it.carteGraphique)a.push(esc(it.carteGraphique));if(it.vramGo)a.push(fr(it.vramGo)+' Go VRAM');if(it.resolution)a.push(esc(it.resolution));
    if(it.dureeSecondes)a.push(fr(it.dureeSecondes)+' s');if(it.etapes)a.push(esc(it.etapes)+' étapes');if(it.seed)a.push('graine '+esc(it.seed));return a.join(' · ')}
    var toastT=0;
    function say(t){lb.querySelector('.msg').textContent=lb.classList.contains('on')?(t||''):'';if(lb.classList.contains('on')||!t)return;
    var e=$('#toast');e.textContent=t;e.className='on';clearTimeout(toastT);toastT=setTimeout(function(){e.className=''},4000)}
    function lien(it){return pageUrl&&RE_ID.test(String(it.id||''))?pageUrl+'?image='+it.id:''}
    function shareLinks(it){var l=lien(it),u=encodeURIComponent(l),t=encodeURIComponent('Image générée en local avec IA Locale Facile Studio');
    return {l:l,fb:'https://www.facebook.com/sharer/sharer.php?u='+u,x:'https://twitter.com/intent/tweet?url='+u+'&text='+t,
    pin:'https://pinterest.com/pin/create/button/?url='+u+'&media='+encodeURIComponent(it.url||it.thumb)+'&description='+t,wa:'https://wa.me/?text='+t+'%20'+u}}
    function fillShare(box,it){var m=shareLinks(it);box.querySelectorAll('a[data-r]').forEach(function(a){a.href=m[a.getAttribute('data-r')]});box.querySelector('input').value=m.l}
    function copier(i){i.focus();i.select();var done=function(){say('Lien copié.')},bad=function(){say('Copie le lien affiché (Ctrl+C).')};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(i.value).then(done,function(){try{document.execCommand('copy');done()}catch(e){bad()}})}
    else{try{document.execCommand('copy');done()}catch(e){bad()}}}
    /* menu de partage d'une vignette (positionné dans l'élément) */
    var pm=$('#pm'),pmFor=null;
    function closeMenu(){pm.className='';pmFor=null}
    function openMenu(it,btn){if(pmFor===it){closeMenu();return}pmFor=it;fillShare(pm,it);pm.className='on';
    var r=btn.getBoundingClientRect(),h0=self.getBoundingClientRect(),w=pm.offsetWidth,h=pm.offsetHeight;
    var left=Math.max(6,Math.min(r.right-h0.left-w,h0.width-w-6)),top=r.bottom-h0.top+6;
    if(r.bottom+6+h>window.innerHeight&&r.top-h-6>0)top=r.top-h0.top-h-6;pm.style.left=left+'px';pm.style.top=top+'px'}
    pm.querySelector('.cp').onclick=function(){copier(pm.querySelector('input'))};
    document.addEventListener('click',function(e){if(!pm.className)return;var p=e.composedPath?e.composedPath():[];
    if(p.indexOf(pm)>=0)return;for(var i=0;i<p.length;i++){var n=p[i];if(n.classList&&n.classList.contains('sp')&&n.closest&&n.closest('.t'))return}closeMenu()});
    /* maçonnerie comme dans l'appli : colonnes d'au moins 220 px, chaque image va dans la colonne la plus courte */
    var lastW=0;
    function layout(){var W=g.clientWidth;if(!W)return;lastW=W;var gap=W<560?6:GAP;
    var n=Math.max(2,Math.floor((W+gap)/(MINW+gap)));var cw=(W-gap*(n-1))/n,hs=[];g.classList.toggle('n',cw<230);for(var i=0;i<n;i++)hs.push(0);
    items.forEach(function(o){var c=0;for(var i=1;i<n;i++)if(hs[i]<hs[c]-1)c=i;var h=cw/o.r;
    o.el.style.cssText='left:'+(c*(cw+gap))+'px;top:'+hs[c]+'px;width:'+cw+'px;height:'+h+'px';hs[c]+=h+gap});
    g.style.height=Math.max(0,Math.max.apply(null,hs)-gap)+'px'}
    function badge(it){var o=byId[it.id];if(!o)return;var k=o.el.querySelector('.lk');if(!k)return;var n=+it.jaimes||0;
    k.innerHTML=svg('lk')+(n?'<span>'+n+'</span>':'');k.className='ib lk'+(n>0?' on':'')+(it.moi?' moi':'');
    k.title=it.moi?'Retirer mon J\'aime':'J\'aime (membres du site)'}
    function add(list){list.forEach(function(it){if(!it||!it.thumb)return;if(it.id&&byId[it.id])return;var el=document.createElement('div');el.className='t';el.tabIndex=0;
    var ok=RE_ID.test(String(it.id||''));
    var bar='<div class="bar">'+(ok?'<a class="ib rc" href="ialf://recreer/'+it.id+'" title="Recréer dans Studio : ouvre l\'appli avec le prompt et les réglages de cette image" aria-label="Recréer dans Studio">'+svg('rc')+'</a>':'')
    +(lien(it)?'<button class="ib sp" type="button" title="Partager sur les réseaux ou copier le lien" aria-label="Partager">'+svg('sp')+'</button>':'')
    +'<button class="ib fs" type="button" title="Agrandir" aria-label="Agrandir">'+svg('fs')+'</button>'
    +'<a class="ib dl" target="_blank" rel="noopener" href="'+esc(it.fichier||it.url||it.thumb)+'" title="'+(it.typeMedia==='video'?'Vidéo':it.typeMedia==='audio'?'Musique':'Image')+' d’origine" aria-label="Fichier d’origine">'+svg('dl')+'</a></div>';
    el.innerHTML='<img alt="'+esc(it.prompt).slice(0,180)+'" loading="lazy" decoding="async" src="'+esc(it.thumb)+'">'+(it.typeMedia==='video'?'<span class="ty">▶'+dur(it)+'</span>':it.typeMedia==='audio'?'<span class="ty">♪'+dur(it)+'</span>':'')
    +'<div class="c"><b>'+esc(it.prompt)+'</b><span class="m">'+(it.auteur?'<u>par '+esc(it.auteur)+'</u> · ':'')+'<i>'+meta(it)+'</i></span></div>'
    +(ok?'<button class="ib lk" type="button"></button>':'')+bar;
    var im=el.querySelector('img');im.onload=function(){this.classList.add('ok')};if(im.complete&&im.naturalWidth)im.classList.add('ok');
    el.onclick=el.onkeydown=function(e){if(e.type==='keydown'&&e.key!=='Enter')return;if(e.target.closest&&e.target.closest('.ib'))return;open(it)};
    el.querySelector('.fs').onclick=function(e){e.stopPropagation();closeMenu();open(it)};
    el.querySelector('.dl').onclick=function(e){e.stopPropagation();closeMenu()};
    if(ok){el.querySelector('.lk').onclick=function(e){e.stopPropagation();closeMenu();self.envoyer({type:'jaime',id:it.id})};
    el.querySelector('.rc').onclick=function(e){e.stopPropagation();closeMenu()}}
    var sp=el.querySelector('.sp');if(sp)sp.onclick=function(e){e.stopPropagation();openMenu(it,sp)};
    g.appendChild(el);var o={el:el,r:ratio(it),it:it};items.push(o);if(it.id)byId[it.id]=o;badge(it)});layout()}
    function drawLike(){if(!cur)return;var b=lb.querySelector('.lk'),n=+cur.jaimes||0;
    b.className='b lk'+(cur.moi?' moi':'');b.innerHTML=(cur.moi?'♥':'♡')+' <span>'+(n?n+' ':'')+'J\'aime</span>'}
    function stopMedia(){['video','audio'].forEach(function(k){var m=lb.querySelector(k);try{m.pause()}catch(e){}m.removeAttribute('src');m.removeAttribute('poster');try{m.load()}catch(e){}})}
    /* visionneuse ouverte : la molette et le doigt ne font pas défiler la page derrière (sans toucher au défilement de Wix) */
    var bloque=function(e){if(lb.scrollHeight<=lb.clientHeight+1)e.preventDefault()};
    lb.addEventListener('wheel',bloque,{passive:false});lb.addEventListener('touchmove',bloque,{passive:false});
    function open(it){cur=it;stopMedia();var im=lb.querySelector('img');im.src=it.url||it.thumb;im.alt=String(it.prompt||'').slice(0,180);
    var t=it.fichier?it.typeMedia:'';lb.classList.toggle('vid',t==='video');lb.classList.toggle('aud',t==='audio');
    if(t==='video'){var v=lb.querySelector('video');v.poster=it.url||it.thumb;v.src=it.fichier}else if(t==='audio'){lb.querySelector('audio').src=it.fichier}
    lb.querySelector('p').textContent=it.prompt||'';lb.querySelector('small').innerHTML=meta(it);
    lb.querySelector('.au').textContent=it.auteur?'Partagée par '+it.auteur:'';lb.querySelector('a.og').href=it.fichier||it.url||it.thumb;lb.querySelector('a.og').textContent=t==='video'?'Vidéo d’origine':t==='audio'?'Musique d’origine':'Image d’origine';
    var rc=lb.querySelector('a.rc'),ok=RE_ID.test(String(it.id||''));
    rc.className='b rc'+(ok?' on':'');if(ok)rc.href='ialf://recreer/'+it.id;else rc.removeAttribute('href');
    lb.querySelector('.lk').style.display=ok?'':'none';
    var l=lien(it);lb.querySelector('.sp').style.display=l?'':'none';$('#sh').className='';say('');drawLike();
    lb.classList.add('on');self.envoyer({type:'vue'})}
    function close(){lb.classList.remove('on');stopMedia();cur=null;if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(function(){})}
    $('#x').onclick=close;lb.onclick=function(e){if(e.target===lb)close()};
    document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(pm.className){closeMenu();return}if(!document.fullscreenElement&&lb.classList.contains('on'))close()});
    lb.querySelector('.lk').onclick=function(){if(!cur)return;say('');self.envoyer({type:'jaime',id:cur.id})};
    lb.querySelector('.sp').onclick=function(){if(!cur)return;var sh=$('#sh');fillShare(sh,cur);sh.className=sh.className==='on'?'':'on'};
    lb.querySelector('.cp').onclick=function(){copier(R.querySelector('#sh input'))};
    lb.querySelector('.fs').onclick=function(){if(!cur)return;var f=lb.requestFullscreen||lb.webkitRequestFullscreen;
    if(document.fullscreenElement){document.exitFullscreen();return}
    if(!f){window.open(cur.url||cur.thumb,'_blank','noopener');return}
    try{var p=f.call(lb);if(p&&p.catch)p.catch(function(){window.open(cur.url||cur.thumb,'_blank','noopener')})}catch(e){window.open(cur.url||cur.thumb,'_blank','noopener')}};
    /* défilement infini, comme un moteur d'images : la suite se charge quand le bas de la galerie
       arrive à moins de 1 200 px de l'écran, pendant le défilement de la page */
    var AVANCE=1200,ready=false,en=$('#e');
    function etat(){if(wait){s.innerHTML='<span class="sp" aria-label="Chargement"></span>';return}
    s.textContent=ready&&!more&&items.length>8?'Tu as tout vu. La galerie grandit à chaque image partagée avec ce modèle.':''}
    function verifier(){etat();if(!more||wait||!ready)return;var r=s.getBoundingClientRect();if(!r.width&&!r.height)return;
    if(r.top<window.innerHeight+AVANCE){wait=true;etat();self.envoyer({type:'plus',n:items.length})}}
    this.verifier=verifier;
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){if(en.some(function(x){return x.isIntersecting}))verifier()},{rootMargin:'0px 0px '+AVANCE+'px 0px'}).observe(s)}
    window.addEventListener('scroll',verifier,{passive:true});
    function hint(){if(!ready||items.length){en.className='';return}
    en.querySelector('b').textContent='Premières images à venir';en.querySelector('span').textContent='Les images générées avec ce modèle dans Studio apparaîtront ici, avec leurs réglages réels.';en.className='on'}
    if('ResizeObserver' in window){new ResizeObserver(function(){if(g.clientWidth!==lastW)layout()}).observe(g)}
    else{var rzT=0;window.addEventListener('resize',function(){clearTimeout(rzT);rzT=setTimeout(layout,60)})}
    function maj(r){if(!r||!RE_ID.test(String(r.id||'')))return;var o=byId[r.id],it=o?o.it:(cur&&cur.id===r.id?cur:null);if(!it)return;
    if(r.n!=null)it.jaimes=+r.n||0;if(r.moi!=null)it.moi=!!r.moi;badge(it);if(cur===it)drawLike()}
    this.recevoir=function(d){if(!d||typeof d!=='object')return;
    if(d.pageUrl&&/^https:\/\/www\.ia-locale-facile\.fr\//.test(d.pageUrl))pageUrl=String(d.pageUrl).split('?')[0];
    if(d.type==='partages'&&Array.isArray(d.items)){if(d.reset){g.innerHTML='';items=[];byId={}}add(d.items);more=!!d.more;wait=false;ready=true;hint();
    /* on laisse le temps à la page de recaler sa hauteur avant de regarder si la suite doit venir */
    requestAnimationFrame(function(){setTimeout(verifier,120)});return}
    if(d.type==='jaimes'){if(Array.isArray(d.moi))d.moi.forEach(function(id){maj({id:id,moi:true})});if(Array.isArray(d.maj))d.maj.forEach(maj);if(d.erreur)say(String(d.erreur).slice(0,160));return}
    if(d.type==='ouvrir'&&d.item&&d.item.thumb){var o=byId[d.item.id];open(o?o.it:d.item)}};
  }
}
if (!customElements.get('galerie-partages')) customElements.define('galerie-partages', GaleriePartages);
