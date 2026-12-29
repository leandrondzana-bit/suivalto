// Démo à deux écrans et calculateur. Rien n'est envoyé, rien n'est enregistré.
document.querySelectorAll('.calcul').forEach(f => {
  const euros = v => new Intl.NumberFormat('fr-FR', {style: 'currency', currency: 'EUR', maximumFractionDigits: 0}).format(v);
  const maj = () => {
    const n = +f.elements.n.value, p = +f.elements.p.value;
    f.querySelector('[data-v=n]').textContent = n; f.querySelector('[data-v=p]').textContent = euros(p); f.querySelector('output').textContent = euros(n * p);
    f.querySelectorAll('input').forEach(i => i.style.setProperty('--rempli', (i.value - i.min) / (i.max - i.min) * 100 + '%'));
  };
  f.addEventListener('input', maj); f.addEventListener('submit', e => e.preventDefault()); maj();
});

// métier : nom de l'entreprise, premier message, besoin, devis, facture, montant, couleur
const DEMO = {
  ongles: ['Studio Exemple', 'Bonjour, vous faites des poses en gel ?', 'Pose en gel, modèle French', 'ongles pour six invitées', 'facture F-101', '240 €', '#b3245f'],
  coiffure: ['Salon Exemple', 'Bonjour, vous coiffez pour les mariages ?', 'Coiffure de mariage', 'coiffure de mariage', 'facture F-102', '180 €', '#22252e'],
  gateau: ['Pâtisserie Exemple', 'Bonjour, vous faites des gâteaux de mariage ?', 'Gâteau pour 60 personnes', 'gâteau de mariage', 'facture F-103', '420 €', '#b4470f'],
  fleuriste: ['Fleurs Exemple', 'Bonjour, vous livrez des bouquets ?', 'Fleurs pour un baptême', 'décor floral de baptême', 'facture F-104', '310 €', '#6b3fa0'],
  jardin: ['Jardins Exemple', 'Bonjour, vous taillez les haies ?', 'Haie de 20 mètres à tailler', 'taille de haie', 'facture F-105', '260 €', '#1b6641'],
  plombier: ['Exemple Plomberie', "Bonjour, j'ai une fuite sous l'évier !", "Fuite sous l'évier", 'remplacement du siphon', 'facture F-106', '190 €', '#1c3fa8'],
  menuisier: ['Atelier Exemple', 'Bonjour, vous faites des portails en bois ?', 'Portail en bois de 3 mètres', 'portail en bois', 'facture F-107', '1 240 €', '#b4470f'],
  peintre: ['Exemple Peinture', 'Bonjour, vous peignez les façades ?', 'Façade à repeindre', 'peinture de façade', 'facture F-108', '2 100 €', '#1c3fa8'],
  electricien: ['Exemple Électricité', 'Bonjour, mon disjoncteur saute sans arrêt.', 'Disjoncteur qui saute', 'mise en sécurité du tableau', 'facture F-111', '580 €', '#1c3fa8'],
  menage: ['Exemple Services', 'Bonjour, vous faites les fins de bail ?', 'Ménage de fin de bail', 'ménage de fin de bail', 'facture F-109', '140 €', '#1b6641'],
  photo: ['Images Exemple', 'Bonjour, vous êtes libre pour un mariage ?', 'Photos de mariage', 'reportage de mariage', 'facture F-110', '650 €', '#22252e']
};
const QUESTIONS = [['besoin', 'De quoi avez-vous besoin ?'], ['ville', 'Dans quelle ville, ou quel code postal ?'], ['quand', "C'est pour quand ?"], ['nom', 'Quel est votre nom ?'], ['tel', 'Comment vous recontacter ?']];
const QUAND = ["C'est urgent", 'Dans les prochaines semaines', 'Plus tard, je me renseigne'];
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`).replace(/ ([?!:;€»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const LOGO = document.querySelector('.marque svg')?.outerHTML || '';
const WA = '<svg class="lg" viewBox="0 0 24 24" aria-hidden="true"><use href="#lg-wa"/></svg>';

document.querySelectorAll('.duo').forEach(duo => {
  const depart = duo.dataset.scene || 'demande', seule = duo.hasAttribute('data-seule');
  const metier = DEMO[duo.dataset.metier] ? duo.dataset.metier : 'ongles';
  const s = {m: metier, c: DEMO[metier][6], sc: depart, et: 0, q: 0, rep: {}, vu: 'client', texte: null};
  const M = () => { const [ent, bonjour, besoin, devis, facture, montant] = DEMO[s.m]; return {ent, bonjour, besoin, devis, facture, montant}; };
  const client = () => s.rep.nom || 'Mme Exemple';
  const signe = () => `Camille Exemple\n${M().ent}`;
  const relance = () => s.texte ?? `Bonjour ${client()},\n\nJe vous ai envoyé un devis le 5 janvier pour : ${M().devis}.\nL'avez-vous bien reçu ? Si vous avez une question, répondez simplement à ce mail.\n\nBonne journée,\n${signe()}`;
  const rappel = () => s.texte ?? `Bonjour ${client()},\n\nSauf erreur de ma part, je n'ai pas encore reçu votre règlement pour : ${M().facture}.\nMontant à régler : ${M().montant}\n\nSi votre paiement est déjà parti, ne tenez pas compte de ce message.\n\nMerci et bonne journée,\n${signe()}`;
  const pret = () => `Bonjour ${client()}, j'ai bien reçu votre demande : ${s.rep.besoin}. Quand puis-je vous appeler ? Camille Exemple, ${M().ent}`;

  // petits morceaux d'écran
  const b = (a, t, cl = '', x = '') => `<button type="button" class="k ${cl}" data-a="${a}" ${x}>${esc(t)}</button>`;
  const bulle = (t, moi, h) => `<p class="wb${moi ? ' moi' : ''}">${esc(t)}<time>${h}${moi ? ' <i class="vu" aria-label="lu">✓✓</i>' : ''}</time></p>`;
  const whats = (qui, bulles, bas) => `<div class="wh"><span class="av" aria-hidden="true">${esc(qui[0])}</span><div><strong>${esc(qui)}</strong><small>${qui === M().ent ? 'Compte professionnel' : 'en ligne'}</small></div>${WA}</div><div class="wf">${bulles}</div>${bas || '<div class="wc" aria-hidden="true"><span>Message</span></div>'}`;
  const note = (titre, detail) => `<div class="nt"><i aria-hidden="true">${LOGO}</i><p><small>Mail de Suivalto</small><strong>${esc(titre)}</strong>${esc(detail)}</p></div>`;
  const app = (titre, corps, on, avant = '') => `<div class="ah"><span class="mot">${LOGO}suivalto</span></div><div class="ac">${avant}<h4>${esc(titre)}</h4>${corps}</div><div class="an" aria-hidden="true">${['Accueil', 'Suivi', 'Ajouter', 'À valider', 'Plus'].map(x => `<span class="${x === on ? 'on' : ''}">${x}</span>`).join('')}</div>`;
  const AUTRES = [['École Exemple', 'Réunion de mardi', '8:52', '#6b3fa0'], ['Boulangerie Exemple', 'Votre commande est prête', '8:15', '#b4470f'], ['Voyages Exemple', 'Vos billets de train', 'Hier', '#1b6641'], ['Assurance Exemple', 'Votre attestation', 'Hier', '#22252e'], ['Club Exemple', 'Le match de samedi', 'Lun.', '#1c3fa8']];
  const autres = () => AUTRES.map(([n, t, h, c]) => `<div class="li au" aria-hidden="true"><i style="background:${c}">${n[0]}</i><p><b>${n}</b><small>${t}</small></p><time>${h}</time></div>`).join('');
  const mail = (corps) => `<div class="mh"><strong>Boîte de réception</strong><small>${esc(client())}</small><span class="mr" aria-hidden="true">Rechercher dans les mails</span></div><div class="mc">${corps}${corps.length < 700 ? autres() : ''}</div>`;
  const lettre = (sujet, t, bas = '') => `<article class="let"><strong>${esc(sujet)}</strong><small>De : ${esc(M().ent)}</small><p>${esc(t)}</p>${bas}</article>`;
  const ligne = (sujet, detail) => `<div class="li au neuf2"><i style="background:var(--m)">${esc(M().ent[0])}</i><p><strong>${esc(sujet)}</strong><small>${esc(detail)}</small></p></div>`;
  const tuiles = () => `<div class="mt4" aria-hidden="true">${[['Demandes', '3 cette semaine'], ['Devis', '5 sans réponse'], ['Factures', '1 en retard'], ['Avis', '2 demandés']].map(([a, z]) => `<p><b>${a}</b>${z}</p>`).join('')}</div>`;
  const etapes = (n, m) => `<ol class="et3">${[3, 7, 15].map((j, i) => `<li class="${m === 'stop' && i >= n ? 'non' : i < n ? 'ok' : ''}"><b>J+${j}</b><span>${i < n ? 'Envoyée' : m === 'stop' ? 'Annulée' : 'Prévue'}</span></li>`).join('')}</ol>`;
  const message = (sujet, t) => s.modif
    ? `<label class="mo">Votre message<textarea rows="8" maxlength="600">${esc(t)}</textarea></label>${b('valider', 'Valider', 'go')}`
    : `<p class="ob">${esc(sujet)}</p><p class="co">${esc(t)}</p>${b('valider', 'Valider', 'go')}${b('modifier', 'Modifier', 'cl')}`;

  // chaque étape : [écran du client, écran du professionnel, où agir, explication]
  const VUES = {
    demande: [
      () => [whats(M().ent, bulle(M().bonjour, true, '9:10') + `<p class="wb">${esc(`Bonjour, merci pour votre message à ${M().ent}. Je travaille en ce moment. Pour votre demande, répondez à cinq questions ici :`)}<button type="button" class="wl go" data-a="ouvrir">Répondre aux cinq questions</button><time>9:10</time></p>`),
        app('Tout est à jour', '<div class="calme"><strong>Vous travaillez</strong><span>Rien à faire pour le moment.</span></div>' + tuiles(), 'Accueil'), 'client', 'Une cliente vous écrit sur WhatsApp pendant que vous travaillez. Elle reçoit une réponse tout de suite.'],
      () => [chat(), app('Tout est à jour', '<div class="calme"><strong>Vous travaillez</strong><span>La chatbox pose les questions à votre place.</span></div>' + tuiles(), 'Accueil'), 'client', `Question ${s.q + 1} sur 5. Répondez comme si vous étiez le client.`],
      () => [chat(true), app('Nouvelle demande', `<div class="fi"><strong>${esc(client())}</strong><p class="be">${esc(s.rep.besoin)}</p><p>${esc(s.rep.ville)}<br>${esc(s.rep.quand)}<br>${esc(s.rep.tel)}</p></div>${b('ecrire', 'WhatsApp', 'go wa')}${b('appeler', s.appel ? 'En vrai, votre téléphone appelle' : 'Appeler', 'cl')}${b('suivre', 'Devis envoyé : le suivre', 'cl')}`, 'Suivi', note('Nouvelle demande de devis', `${client()}, ${s.rep.ville}`)), 'pro', 'Vous êtes prévenu par mail, et la fiche client est déjà remplie. Répondez en un clic.'],
      () => [chat(true), whats(client(), '', `<div class="wc plein"><span>${esc(pret())}</span><button type="button" class="ev go" data-a="partir" aria-label="Envoyer le message"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20.500 21 12 3 3.500l.010 6.600L15 12 3.010 13.900z"/></svg></button></div>`), 'pro', 'Votre WhatsApp s\'ouvre avec le texte déjà écrit. C\'est vous qui appuyez sur envoyer.'],
      () => [whats(M().ent, bulle(M().bonjour, true, '9:10') + bulle('Votre demande est transmise.', false, '9:12') + bulle(pret(), false, '9:14')), app('Demande traitée', `<div class="bravo"><strong>C'est répondu</strong><span>Votre client n'a pas attendu.</span></div>${b('suivre', 'Devis envoyé : le suivre', 'go')}`, 'Suivi'), 'pro', 'Votre client a sa réponse. Vous envoyez votre devis comme d\'habitude, puis Suivalto le suit.']
    ],
    devis: [
      () => [mail(ligne(`Votre devis : ${M().devis}`, 'Reçu il y a 3 jours. Lu, sans réponse.')), app('À valider', message(`Votre devis : ${M().devis}`, relance()), 'À valider'), 'pro', 'Trois jours sans nouvelles. Suivalto a préparé la relance : lisez, changez un mot, validez. En automatique, elle part seule.'],
      () => [mail(lettre(`Votre devis : ${M().devis}`, relance(), b('accord', 'Répondre : je suis d\'accord', 'go') + b('stop', 'Ne plus recevoir de relance', 'li2'))), app('Devis suivi', `<div class="fi"><strong>${esc(client())}</strong><p class="be">${esc(M().devis)}, ${M().montant}</p></div>${etapes(1)}`, 'Suivi'), 'client', 'Votre client reçoit votre message, signé de votre nom. À lui de choisir.'],
      () => [mail(lettre('Envoyé', `Bonjour, c'est d'accord pour le devis !\n${client()}`)), app('Devis suivi', `<div class="fi"><strong>${esc(client())}</strong><p class="be">${esc(M().devis)}, ${M().montant}</p></div>${b('signe', 'Devis signé', 'go ve')}${b('signe', 'Il a répondu', 'cl')}`, 'Suivi'), 'pro', 'La réponse arrive dans votre boîte mail habituelle. Vous le dites à Suivalto en un clic.'],
      () => [mail(lettre('Envoyé', `Bonjour, c'est d'accord pour le devis !\n${client()}`)), app('Bravo, devis signé !', `<div class="bravo"><strong>${M().montant}</strong><span>Les relances sont arrêtées.</span></div>${etapes(1, 'stop')}${b('facture', 'Suivre la facture', 'go')}`, 'Suivi'), 'pro', 'Les autres relances sont annulées automatiquement.'],
      () => [mail(`<div class="bravo"><strong>C'est fait</strong><span>Vous ne recevrez plus de relance de ${esc(M().ent)}.</span></div>`), app('Relances arrêtées', `<div class="fi"><strong>${esc(client())}</strong><p>Ce client ne sera plus relancé.</p></div>${etapes(1, 'stop')}${b('recommencer', 'Recommencer', 'cl')}`, 'Suivi'), 'pro', 'Le client a dit stop. Suivalto le respecte pour de bon.']
    ],
    facture: [
      () => [mail(ligne(`Votre ${M().facture}`, 'À payer avant le 17 janvier. Oubliée.')), app('À valider', message(`Rappel : ${M().facture}`, rappel()), 'À valider'), 'pro', 'La date limite est passée. Le rappel est poli et déjà écrit.'],
      () => [mail(lettre(`Rappel : ${M().facture}`, rappel(), b('paye', 'Je fais le virement', 'go'))), app('Facture en retard', `<div class="fi"><strong>${esc(client())}</strong><p class="be">${M().montant}</p></div>${etapes(1)}`, 'Suivi'), 'client', 'Votre client reçoit un mot correct, sans menace.'],
      () => [mail(lettre('Virement envoyé', `${M().montant} pour ${M().ent}.`)), app('Facture en retard', `<div class="fi"><strong>${esc(client())}</strong><p class="be">${M().montant}</p></div>${b('encaisse', 'Payée', 'go ve')}`, 'Suivi'), 'pro', 'Vous voyez l\'argent sur votre compte en banque. Appuyez sur « Payée ».'],
      () => [mail(lettre('Virement envoyé', `${M().montant} pour ${M().ent}.`)), app('Bravo, facture payée !', `<div class="bravo"><strong>${M().montant}</strong><span>Les rappels sont arrêtés.</span></div>${seule ? b('recommencer', 'Recommencer la démo', 'go') : b('avis', "Voir la demande d'avis", 'go')}`, 'Suivi'), 'pro', 'Un clic, et les rappels suivants sont annulés.']
    ],
    avis: [
      () => [mail(`<article class="let"><strong>Tout s'est bien passé\u00a0?</strong><small>De : ${esc(M().ent)}</small><p>Bonjour,\n\nVotre avis m'aide beaucoup. Il vous prendra une minute.</p><div class="etl" role="group" aria-label="Votre note">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-a="etoile" aria-label="${n} étoile${n > 1 ? 's' : ''}">★</button>`).join('')}</div>${b('etoile', 'Donner mon avis sur Google', 'cl go')}</article>`), app("Demande d'avis", `<div class="fi"><strong>${esc(client())}</strong><p class="be">Facture payée, ${M().montant}</p></div><ol class="et3"><li class="ok"><b>Mail</b><span>Envoyé</span></li><li><b>Prochaine demande</b><span>Dans un an au plus tôt</span></li></ol>`, 'Plus'), 'client', "La facture est payée. Le prochain jour ouvré, votre client reçoit une demande d'avis."],
      () => [`<div class="mh gg"><svg class="lg" viewBox="0 0 24 24" aria-hidden="true"><use href="#lg-go"/></svg><strong>Votre page d'avis Google</strong></div><div class="mc"><div class="calme"><strong>Il choisit sa note ici</strong><span>Et il écrit ce qu'il veut. Toutes les étoiles mènent à la même page.</span></div></div>`, app('Tout est à jour', tuiles() + b('recommencer', 'Recommencer la démo', 'go'), 'Accueil', note('Votre résumé Suivalto', 'Demandes reçues : 1. Devis signés : 1. Factures payées : 1.')), 'pro', "Vous lisez l'avis sur Google. Et chaque lundi, un mail résume votre semaine."]
    ]
  };
  function chat(fini) {
    const n = fini ? 5 : s.q;
    let h = `<p class="cb">${esc(`Bonjour ! Je suis l'assistant automatique de ${M().ent}. Cinq questions rapides, et je transmets votre demande.`)}</p>`;
    QUESTIONS.slice(0, n + 1).forEach(([k, q], i) => { h += `<p class="cb">${esc(q)}</p>`; if (i < n) h += `<p class="cb moi">${esc(s.rep[k])}</p>`; });
    if (fini) h += `<p class="cb">${esc(`Merci, votre demande est transmise à ${M().ent}.`)}</p>`;
    const aide = {besoin: M().besoin, ville: 'Marseille', nom: 'Mme Exemple', tel: '06 00 00 00 00'}[QUESTIONS[Math.min(s.q, 4)][0]];
    const bas = fini ? '' : s.q === 2 ? `<div class="cq">${QUAND.map((t, i) => b('choix', t, i ? 'cl' : 'cl go', `data-i="${i}"`)).join('')}</div>`
      : `<form class="cq ligne"><input aria-label="${esc(QUESTIONS[s.q][1])}" value="${esc(aide)}" maxlength="80" autocomplete="off"><button class="k go">Répondre</button></form>`;
    return `<div class="ch"><strong>${esc(M().ent)}</strong></div><div class="cf">${h}</div>${bas}`;
  }

  // les six étapes de la grande démo
  const PAS = [['demande', 0], ['demande', 1], ['demande', 2], ['devis', 0], ['facture', 0], ['avis', 0]], rail = duo.querySelector('.d6');
  const pas = () => s.sc === 'demande' ? Math.min(s.et, 2) : {devis: 3, facture: 4, avis: 5}[s.sc];
  const allerPas = k => {
    if (k < 2) { debut('demande'); s.et = k; } else { remplir(); s.texte = null; s.appel = false; aller(...PAS[k]); }
    s.vu = k < 2 || k === 5 ? 'client' : 'pro'; dessiner();
  };
  rail?.querySelectorAll('li').forEach(li => { const x = document.createElement('button'), t = li.querySelector('strong'); x.type = 'button'; x.dataset.e = li.dataset.e; x.textContent = t.textContent; t.replaceWith(x); });
  rail?.addEventListener('keydown', e => {
    const k = +e.target.dataset.e + ({ArrowRight: 1, ArrowLeft: -1}[e.key] || 0);
    if (k !== +e.target.dataset.e && PAS[k]) { e.preventDefault(); allerPas(k); rail.querySelectorAll('button')[k].focus(); }
  });

  const zone = duo.querySelector('.d-ecrans'), guide = duo.querySelector('.d-guide');
  const dessiner = (action) => {
    const [gauche, droite, cible, texte] = VUES[s.sc][s.et]();
    duo.style.setProperty('--m', s.c);
    zone.querySelector('.client .ph').innerHTML = gauche; zone.querySelector('.pro .ph').innerHTML = droite;
    zone.querySelectorAll('.scr').forEach(e => { const h = e.querySelector('.ph').firstElementChild; e.style.setProperty('--st', getComputedStyle(h).backgroundColor); e.classList.toggle('sombre', h.classList.contains('mh')); });
    guide.textContent = texte.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
    zone.dataset.vu = s.vu; duo.dataset.cible = cible;
    duo.querySelectorAll('[data-cote]').forEach(x => { x.setAttribute('aria-pressed', x.dataset.cote === s.vu); x.classList.toggle('neuf', x.dataset.cote === cible && cible !== s.vu); });
    if (rail) {
      const k = pas();
      rail.querySelectorAll('button').forEach((x, i) => { i === k ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current'); x.classList.toggle('fait', i < k); });
      duo.querySelector('.d-n').textContent = `Étape ${k + 1} sur 6`;
      duo.querySelector('[data-pas="-1"]').disabled = k === 0; duo.querySelector('[data-pas="1"]').textContent = k === 5 ? 'Recommencer' : 'Étape suivante';
    }
    duo.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x.dataset.m === s.m));
    duo.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x.dataset.c === s.c));
    zone.querySelectorAll('.cf,.wf').forEach(f => f.scrollTop = f.scrollHeight);
    if (action) { // le clavier suit : même écran, sinon l'autre s'il est visible, sinon le bouton pour y aller
      const la = zone.querySelector(`.${s.vu} .${s.sc === 'demande' && s.et === 1 && s.q !== 2 ? 'cq input' : 'go'}`), autre = zone.querySelector(`.${cible} .go`);
      (la || (autre?.offsetParent ? autre : duo.querySelector('.d-cotes .neuf')))?.focus({preventScroll: !!la});
    }
  };
  const aller = (sc, et) => { s.sc = sc; s.et = et; s.modif = false; };
  const remplir = () => { s.rep = {besoin: M().besoin, ville: 'Marseille', quand: QUAND[1], nom: 'Mme Exemple', tel: '06 00 00 00 00', ...s.rep}; };
  const suivante = v => { s.rep[QUESTIONS[s.q][0]] = v; if (++s.q > 4) aller('demande', 2); };
  const debut = sc => { s.q = 0; s.rep = {}; s.texte = null; s.appel = false; aller(sc, 0); if (sc !== 'demande') remplir(); };
  const ACTIONS = {
    ouvrir: () => aller('demande', 1), choix: x => suivante(QUAND[x.dataset.i]), ecrire: () => aller('demande', 3), partir: () => aller('demande', 4), appeler: () => s.appel = true,
    suivre: () => { if (seule) debut('demande'); else { s.texte = null; aller('devis', 0); s.vu = 'pro'; } },
    modifier: () => s.modif = true,
    valider: () => { const t = duo.querySelector('.mo textarea'); if (t) s.texte = t.value.trim() || null; aller(s.sc, 1); },
    accord: () => aller('devis', 2), stop: () => aller('devis', 4), signe: () => aller('devis', 3),
    facture: () => { if (seule) debut('devis'); else { s.texte = null; aller('facture', 0); } },
    paye: () => aller('facture', 2), encaisse: () => aller('facture', 3), avis: () => { s.texte = null; aller('avis', 0); s.vu = 'client'; }, etoile: () => aller('avis', 1), recommencer: () => { debut(depart); s.vu = depart === 'demande' ? 'client' : 'pro'; }
  };
  duo.addEventListener('click', e => {
    const x = e.target.closest('button'); if (!x) return; const d = x.dataset;
    if (d.a) { ACTIONS[d.a](x); dessiner(true); }
    else if (d.cote) { const t = duo.querySelector('.mo textarea'); if (t) s.texte = t.value; s.vu = d.cote; dessiner(); }
    else if (d.e) allerPas(+d.e);
    else if (d.pas) allerPas((pas() + +d.pas) % 6);
    else if (d.m) { s.m = d.m; s.c = DEMO[d.m][6]; debut(s.sc); s.vu = s.sc === 'demande' ? 'client' : 'pro'; dessiner(); }
    else if (d.c) { s.c = d.c; dessiner(); }
  });
  duo.addEventListener('submit', e => { e.preventDefault(); const v = e.target.querySelector('input').value.trim(); if (v) { suivante(v); dessiner(true); } });
  debut(depart); s.vu = depart === 'demande' ? 'client' : 'pro'; dessiner();
});

// Menu du haut : s'ouvre au survol avec une souris, au toucher sinon
const menus = [...document.querySelectorAll('.mm')], fermer = sauf => menus.forEach(m => { if (m !== sauf) m.open = false; });
menus.forEach(m => {
  let attente;
  m.addEventListener('toggle', () => { if (m.open) fermer(m); });
  if (matchMedia('(hover:hover)').matches) {
    m.addEventListener('mouseenter', () => { clearTimeout(attente); fermer(m); m.open = true; });
    m.addEventListener('mouseleave', () => { attente = setTimeout(() => m.open = false, 180); });
    m.querySelector('summary').addEventListener('click', e => { if (e.detail) { e.preventDefault(); m.open = true; } });
  }
});
document.addEventListener('click', e => { if (!e.target.closest('.mm') || e.target.closest('.mp a')) fermer(); if (e.target.closest('.petit a')) document.querySelector('.petit').open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') fermer(); });

// Apparitions en descendant. Sans JavaScript, ou si le téléphone demande moins de mouvement, tout est visible.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const groupes = {monte: '.centre,.centrale li,.bento>article,.cartes>li,.avant>div,.deroule li,.plus>li,.regles>li,.tout>div,.trois>article,.parmetier>article,.legal>article,.faq details,.bande>*,.cable li,.duo,.jour fieldset,.calcul,.gagner li', zoom: '.trio3>li,.fond,.trio .tel,.appel .tel,.deuxmails>*,.gagner>img,.coeur', cote: '.cotea>div:not(.fond),.perso>div:last-child,.nuit .w>div:first-child,.appel>div:not(.grandv):not(.tel)'};
  const vu = new IntersectionObserver(l => {
    l.filter(x => x.isIntersecting).forEach((x, k) => { const e = x.target; e.style.setProperty('--d', Math.min(k, 4) * 50 + 'ms'); e.classList.replace('pasvu', 'la'); vu.unobserve(e); });
  }, {rootMargin: '99999px 99999px 12% 99999px'});
  Object.entries(groupes).forEach(([nom, choix]) => document.querySelectorAll(choix).forEach(e => { e.classList.add('pasvu', 'a-' + nom); vu.observe(e); }));
  document.addEventListener('animationend', e => { if (e.target.classList.contains('la') && e.animationName.startsWith('v-')) e.target.classList.remove('la', 'a-monte', 'a-zoom', 'a-cote'); });
}

// L'aide du site : elle cherche dans les réponses écrites, comme la chatbox. Rien n'est envoyé.
{
  const REPONSES = /*faq*/[["Combien ça coûte ?", "10 jours gratuits, puis 49,99 € d'installation et 14,99 € par mois. Sans engagement. Le pack avec un site internet est à part.", "prix tarif cher payer abonnement mois euros installation", 1], ["Je n'y connais rien en informatique, c'est grave ?", "Non. On l'installe avec vous. Ensuite tout se passe sur votre téléphone, avec de gros boutons.", "difficile compliqué simple", 0], ["Est-ce que ça remplace mon logiciel de devis et factures ?", "Non. Suivalto ne crée ni devis ni facture, et ne remplace pas la plateforme de facture électronique. Il s'occupe du suivi. Vous ajoutez un devis en remplissant quelques cases, ou tous d'un coup avec un fichier CSV.", "facture caisse remplacer", 0], ["Mes clients vont-ils se sentir harcelés ?", "Trois messages courts au plus, jamais deux jours de suite, puis plus rien. Votre client peut tout arrêter en deux clics.", "relance trop spam embêter", 0], ["Suivalto envoie-t-il des SMS ou des WhatsApp ?", "Les mails partent automatiquement. Pour un WhatsApp ou un SMS, le texte est déjà écrit : vous appuyez sur envoyer.", "whatsapp sms", 0], ["Est-ce que ça prend les rendez-vous ?", "Non. La chatbox note ce que veut le client et comment le joindre. C'est vous qui fixez le rendez-vous.", "rdv agenda planning calendrier", 1], ["L'application lit-elle mes mails ?", "Non. Quand un client vous répond, vous appuyez sur « Il a répondu ». C'est la chose à ne pas oublier.", "", 0], ["La chatbox est-elle une intelligence artificielle ?", "Non. Elle redonne vos réponses, mot pour mot, et pose cinq questions. Elle ne peut donc rien inventer, ni promettre un prix à votre place.", "", 0], ["Est-ce que je vais signer plus de devis ?", "Personne ne peut vous le garantir. L'application vous montre le montant signé après relance, et vous jugez sur vos propres chiffres.", "", 0], ["Puis-je mettre mes couleurs et mon logo ?", "Oui. Vous choisissez la couleur, la forme des boutons, le logo, la phrase d'accueil et les cinq questions. Vos clients voient votre nom, pas le nôtre.", "couleur logo personnaliser changer", 0], ["Faites-vous aussi le site internet ?", "Oui, sur devis : un site complet à votre nom, avec la chatbox déjà posée dessus. Si vous avez déjà un site, la chatbox s'ajoute avec une ligne de code.", "site web creer creation", 0], ["Combien coûte la création du site ?", "Le prix dépend de ce que vous voulez : le nombre de pages, les textes, les photos. Vous recevez un devis écrit avant de décider. Suivalto garde ses prix habituels.", "prix tarif cher payer abonnement mois euros installation site web devis prix", 1], ["Où sont mes données ?", "Dans une installation séparée pour votre entreprise, protégée par mot de passe et sauvegardée chaque jour. Vous pouvez exporter ou supprimer un client.", "sécurité rgpd protégé", 0], ["Où Suivalto trouve-t-il les entreprises à contacter ?", "Dans OpenStreetMap, une carte publique du monde. Il garde seulement les entreprises qui y affichent leur mail. Vous choisissez la ville, la distance et le type de commerce.", "prospection trouver clients", 0], ["Puis-je envoyer mes offres à n'importe qui ?", "Non. Seulement à vos clients, ou aux personnes qui ont accepté. Chaque mail contient un lien pour ne plus en recevoir.", "promo promotion", 0], ["Peut-on demander un avis seulement aux clients contents ?", "Non. La même demande part à tous, et toutes les étoiles mènent à votre page d'avis Google. C'est votre client qui choisit sa note.", "étoiles google", 0], ["Avec quelles boîtes mail ça marche ?", "Gmail et Outlook se relient avec un bouton. Orange, Free, SFR, La Poste, Yahoo, iCloud et les autres se relient avec votre adresse et un mot de passe. Suivalto envoie, il ne lit rien.", "gmail outlook orange hotmail connecter email", 1], ["Comment marchent les 10 jours gratuits ?", "On installe Suivalto ensemble et vous l'utilisez vraiment. Au bout de 10 jours, vous choisissez. Si vous arrêtez, vous ne payez rien, même pas l'installation.", "essai essayer gratuit test tester", 1], ["Puis-je choisir quand partent les relances ?", "Oui. Vous choisissez le nombre de jours, pour les devis et pour les factures. Il y a une limite : au moins deux jours entre deux messages, et trois messages au plus.", "relance rythme combien jours automatique", 0], ["L'envoi est-il vraiment automatique ?", "Oui : relances, rappels, prospection et demandes d'avis partent sans vous. Il reste trois gestes : écrire vos offres, indiquer quand un client a répondu et quand il a payé. Vous pouvez aussi choisir de valider chaque message.", "automatique auto seul valider", 0], ["Et si la chatbox ne connaît pas la réponse ?", "Elle le dit et propose de vous transmettre la question. Vous écrivez la réponse une fois, et elle la connaît pour le client suivant.", "", 0], ["Est-ce qu'un robot répond au téléphone ?", "Non. Votre propre répondeur invite le client à vous écrire sur WhatsApp. La réponse automatique de WhatsApp Business lui envoie la chatbox, et le compte rendu arrive dans l'application.", "appel appels manqué répondeur", 0]]/*fin*/, VIDES = 'avec aussi avez avoir bonjour cela cest ces comment dans des elle est estce faire fait les leur mais merci nous par pas peut peux pour pouvez puis quand que quel quelle qui quoi salut sont sur svp une vos votre vous voudrais veux savoir marche suivalto'.split(' ');
  const mots = t => new Set((t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\b(?:[cdjlmnst]|qu)['’]/g, ' ').match(/[a-z0-9]{3,}/g) || []).filter(x => !VIDES.includes(x)).map(x => x.slice(0, 5)));
  const chercher = t => { const a = mots(t); let mieux = 0, r = null; REPONSES.forEach(([q, rep, cles]) => { const b = mots(q + ' ' + cles), n = [...a].filter(x => b.has(x)).length, s = a.size ? n / a.size : 0; if (n && s > mieux) { mieux = s; r = [q, rep]; } }); return mieux >= .5 ? r : null; };
  const boite = document.createElement('div'); boite.className = 'aide';
  const depart = REPONSES.filter(x => x[3]).map(([q]) => `<button type="button" class="aq">${esc(q)}</button>`).join('');
  boite.innerHTML = `<section id="aide" hidden aria-label="Aide"><header><strong>Une question ?</strong><small>Réponses automatiques, rien n'est envoyé</small><button type="button" class="ax" aria-label="Fermer l'aide">×</button></header><div class="af" aria-live="polite"><p class="cb">Bonjour ! Que voulez-vous savoir sur Suivalto ?</p>${depart}</div><form><input aria-label="Votre question" placeholder="Votre question" maxlength="120" autocomplete="off"><button class="k">Demander</button></form></section><button type="button" class="ao" aria-expanded="false" aria-controls="aide">${esc('Une question ?')}</button>`;
  document.body.append(boite);
  const p = boite.querySelector('section'), o = boite.querySelector('.ao'), fil = boite.querySelector('.af'), champ = boite.querySelector('input');
  const ouvrir = v => { p.hidden = !v; o.setAttribute('aria-expanded', v); boite.classList.toggle('ouverte', v); (v ? champ : o).focus({preventScroll: true}); };
  const dire = q => {
    const r = chercher(q), moi = document.createElement('p'); moi.className = 'cb moi'; moi.textContent = q; fil.append(moi);
    fil.insertAdjacentHTML('beforeend', r ? `<p class="cb">${esc(r[1])}</p>` : `<p class="cb">Je n'ai pas la réponse. Posez-nous la question, on vous répond.</p><a class="k" href="${document.querySelector('.haut .dr .b').getAttribute('href')}">Poser ma question</a>`);
    moi.scrollIntoView({block: 'start', behavior: 'smooth'});
  };
  o.addEventListener('click', () => ouvrir(p.hidden)); boite.querySelector('.ax').addEventListener('click', () => ouvrir(false));
  boite.addEventListener('keydown', e => { if (e.key === 'Escape' && !p.hidden) ouvrir(false); });
  fil.addEventListener('click', e => { const b = e.target.closest('.aq'); if (b) dire(b.textContent); if (e.target.closest('a')) ouvrir(false); });
  boite.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const q = champ.value.trim(); if (q) { dire(q); champ.value = ''; } });
}

// Formulaire de contact : il prépare un mail, rien n'est gardé ni envoyé par le site.
document.querySelectorAll('.fc').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); const v = n => f.elements[n].value.trim();
  const corps = `Bonjour,\r\n\r\n${v('besoin') === 'site' ? 'Je voudrais un devis pour un site internet avec Suivalto.' : 'Je voudrais essayer Suivalto gratuitement.'}\r\n\r\nPrénom : ${v('prenom')}\r\nMétier : ${v('metier')}\r\nMe joindre : ${v('joindre')}${v('message') ? `\r\n\r\n${v('message')}` : ''}`;
  const lien = `mailto:${f.dataset.mail}?subject=${encodeURIComponent((v('besoin') === 'site' ? 'Devis site internet : ' : 'Essai gratuit Suivalto : ') + v('metier'))}&body=${encodeURIComponent(corps)}`;
  f.dataset.lien = lien; const i = f.querySelector('.fi'); i.textContent = 'Rien ne s\u2019ouvre ? '; const a = document.createElement('a'); a.href = lien; a.textContent = 'Ouvrir le mail'; i.append(a, ` ou écrivez à ${f.dataset.mail}`);
  a.click();
}));
// Le bouton « Demander un devis » arrive ici avec le bon choix déjà fait.
{
  const choisir = () => { if (/(^#|contact-)site$/.test(location.hash)) document.querySelectorAll('.fc select[name=besoin]').forEach(s => { s.value = 'site'; }); };
  addEventListener('hashchange', choisir); choisir();
}
// Sur téléphone, l'essai gratuit reste à portée de pouce une fois le haut passé.
{
  const modele = document.querySelector('.haut .dr .b'), barre = document.createElement('div');
  barre.className = 'barre'; barre.innerHTML = '<p><strong>14,99\u00a0€</strong> par mois<small>après 10 jours gratuits</small></p>'; const a = document.createElement('a'); a.className = 'b abri'; a.href = modele.getAttribute('href'); a.textContent = 'Essai gratuit'; barre.append(a); document.body.append(barre);
  const voir = () => { const contact = /contact/.test(location.hash) || /contact\.html/.test(location.pathname), v = scrollY > 620 && !contact; document.body.classList.toggle('avecbarre', v); barre.inert = !v; };
  addEventListener('scroll', voir, {passive: true}); addEventListener('hashchange', voir); voir();
}
// Les photos à faire glisser se chargent dès que leur rangée approche, pour ne jamais voir de case blanche.
if ('IntersectionObserver' in window) {
  const pres = new IntersectionObserver(l => l.filter(x => x.isIntersecting).forEach(x => { x.target.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); pres.unobserve(x.target); }), {rootMargin: '900px 0px'});
  document.querySelectorAll('.cartes,.trio3,.bento,.vs').forEach(e => pres.observe(e));
}
