/* MFC Coaching — fiches « Comment faire » des exercices + lexique.
   Pour ajouter un exercice : copier un bloc, adapter « re » (mots du nom de l'exercice) et le texte.
   k:'x' = mouvement (technique), k:'m' = méthode (EMOM, rest-pause…). L'appli affiche le premier mouvement
   et la première méthode qui correspondent au nom. Les mots du lexique trouvés dans le nom ou la consigne
   sont expliqués en bas de la fiche. Un programme peut aussi donner son propre texte avec "howto". */
var GUIDE=[
/* ——— Méthodes ——— */
{k:'m',re:/emom/i,t:'EMOM',
 what:'EMOM = « Every Minute On the Minute » : chaque minute, au top du chrono, tu fais le nombre de répétitions prévu. Le temps qui reste dans la minute, c’est ton repos.',
 exec:['Lance le minuteur EMOM de l’appli (bouton bleu) ou un chrono.','Au « top » : fais tes répétitions, proprement et sans traîner.','Tu as fini en 20 sec ? Tu as 40 sec de repos. En 40 sec ? 20 sec de repos.','Au top suivant, tu repars. Et ainsi de suite jusqu’à la fin des minutes prévues (ex. EMOM 10 min = 10 tours).'],
 err:['Partir trop vite les premières minutes et ne plus tenir les reps à la fin.','Faire des reps « à moitié » pour tenir le rythme : l’amplitude complète compte plus que le chrono.'],
 tip:'Si tu n’arrives plus à finir tes reps avant la fin de la minute, enlève 1 à 2 reps pour les tours suivants et note-le.'},
{k:'m',re:/rest[ -]?pause/i,t:'Rest-pause',
 what:'Une série coupée par une très courte pause, pour faire plus de répétitions de qualité qu’en une seule série.',
 exec:['Fais le nombre de reps prévu (ex. 10 tractions), proprement.','Lâche la barre et repose-toi exactement 15 secondes (debout, secoue les bras, respire).','Reprends la barre et fais le maximum de reps propres.','Si c’est prévu, refais une pause de 15 sec et un dernier max.','Note le TOTAL des reps (ex. 10 + 4 = 14).'],
 err:['Prendre 30 sec ou 1 min de pause au lieu de 15 : ça devient une deuxième série classique.','Finir avec des reps incomplètes (menton sous la barre, bras pas tendus en bas).']},
{k:'m',re:/(s[ée]rie|test)\s*max|au max/i,t:'Série max',
 what:'Une seule série, le plus de répétitions possible, toutes valides.',
 exec:['Échauffe-toi bien avant (quelques reps faciles, mobilité des épaules).','Fais le plus de reps possible avec une technique parfaite.','Tu t’arrêtes quand une rep n’est plus complète : elle ne compte pas.','Note ton nombre de reps dans l’appli : il sert pour la suite de la séance.']},
{k:'m',re:/60\s*%/i,t:'Séries à 60 % du max',
 what:'Des séries faciles calculées sur ta série max du jour, pour accumuler beaucoup de reps propres sans aller à l’échec.',
 exec:['Prends ton résultat de la série max du jour.','Multiplie par 0,6 et arrondis (ex. max 15 → 9 reps ; max 32 → 19 reps).','Fais toutes les séries avec ce nombre, repos indiqué entre les séries.','Les reps doivent rester rapides et propres jusqu’à la dernière série.']},
{k:'m',re:/n[ée]gativ/i,t:'Négatives',
 what:'Tu ne fais que la descente du mouvement, très lentement. C’est la phase où le muscle est le plus fort : ça construit la force pour la montée.',
 exec:['Monte en haut sans forcer : saute ou aide-toi d’un banc pour avoir le menton au-dessus de la barre.','Bloque 1 seconde en haut.','Descends en comptant 5 secondes, de façon régulière, jusqu’aux bras complètement tendus.','Pose les pieds, remonte avec le saut, recommence.'],
 err:['Lâcher d’un coup à mi-descente.','Descendre vite au début et lentement à la fin : la vitesse doit être la même du début à la fin.']},

/* ——— Musculation / poids de corps ——— */
{k:'x',re:/chin[ -]?up/i,t:'Chin-ups (tractions en supination)',
 what:'Ce sont des tractions avec les mains en supination : paumes tournées vers toi quand tu tiens la barre (paume vers le ciel si tu tends la main devant toi). Les biceps travaillent plus qu’en prise classique.',
 setup:['Mains en supination, écartées à la largeur des épaules.','Pouces autour de la barre.','Bras tendus, épaules tirées vers le bas (pas collées aux oreilles), abdos et fessiers serrés, jambes tendues ou croisées.'],
 exec:['Tire en amenant les coudes vers les hanches, poitrine vers la barre.','Le menton passe au-dessus de la barre.','Redescends contrôlé jusqu’aux bras complètement tendus.'],
 err:['Se balancer ou donner des coups de jambes.','Ne pas tendre les bras en bas.']},
{k:'x',re:/australien|rowing invers/i,t:'Tractions australiennes',
 what:'Une traction à l’horizontale, pieds au sol. On travaille le dos et les biceps avec moins de charge qu’une traction classique.',
 setup:['Une barre à hauteur de hanches (barre basse, barre guidée, anneaux ou TRX).','Allonge-toi dessous, attrape la barre en pronation (paumes vers tes pieds), mains un peu plus larges que les épaules.','Talons au sol, corps droit comme une planche des épaules aux chevilles, fessiers et abdos serrés.'],
 exec:['Tire la poitrine vers la barre, coudes à environ 45° du corps.','Serre les omoplates en haut, 1 seconde.','Redescends contrôlé jusqu’aux bras tendus.'],
 err:['Bassin qui tombe ou qui monte en premier.','Tirer avec le cou (menton en avant).'],
 tip:'Plus facile : genoux pliés, pieds plus proches. Plus dur : barre plus basse ou pieds surélevés.'},
{k:'x',re:/traction/i,t:'Tractions',
 what:'Traction à la barre fixe en prise pronation : paumes tournées vers l’avant, dos de la main vers toi.',
 setup:['Mains en pronation, un peu plus larges que les épaules, pouces autour de la barre.','Départ bras complètement tendus, épaules tirées vers le bas.','Abdos et fessiers serrés, jambes tendues ou croisées, sans balancer.'],
 exec:['Tire les coudes vers le bas et vers les hanches, comme si tu voulais mettre la barre dans ta poitrine.','Le menton passe au-dessus de la barre : la rep est validée.','Redescends en 1 à 2 secondes jusqu’aux bras complètement tendus.'],
 breath:'Expire en montant, inspire en descendant.',
 err:['S’arrêter à mi-hauteur en bas (bras pas tendus) : la rep ne compte pas au concours.','Le menton qui « cherche » la barre en tendant le cou.','Le balancement (kipping) : on veut des tractions strictes.'],
 tip:'Lestées : ceinture de lest avec un disque, ou haltère serré entre les pieds ou les genoux. Le chiffre en kg = le lest ajouté.'},
{k:'x',re:/pompe/i,t:'Pompes',
 what:'Pompes classiques au sol : pectoraux, épaules et triceps, avec le corps gainé.',
 setup:['Mains au sol un peu plus larges que les épaules, doigts vers l’avant.','Bras tendus, épaules au-dessus des mains.','Corps aligné de la tête aux talons : fessiers et abdos serrés, pieds serrés ou légèrement écartés.'],
 exec:['Descends en pliant les coudes à environ 45° du corps (pas en croix).','La poitrine arrive à un poing du sol (ou le touche, selon le règlement du concours).','Pousse fort jusqu’aux bras complètement tendus.'],
 breath:'Inspire en descendant, expire en poussant.',
 err:['Bassin qui s’affaisse ou fesses en l’air.','Descente incomplète.','Coudes écartés à 90°, qui fatiguent les épaules.'],
 tip:'Lestées : gilet lesté, sac à dos chargé, ou disque posé entre les omoplates par un partenaire. Le chiffre en kg = le lest ajouté.'},
{k:'x',re:/relev[ée]s? de jambes/i,t:'Relevés de jambes',
 what:'Travail des abdominaux (surtout le bas) et des fléchisseurs de hanche.',
 setup:['Suspendu à la barre fixe, bras tendus, épaules tirées vers le bas.','À défaut : allongé sur le dos, mains sous les fesses, bas du dos plaqué au sol.'],
 exec:['Monte les jambes tendues jusqu’à l’horizontale (ou plus haut), sans élan.','Redescends lentement sans te balancer.'],
 err:['Se balancer pour remonter.','Cambrer le bas du dos.'],
 tip:'Trop dur jambes tendues ? Monte les genoux pliés vers la poitrine.'},
{k:'x',re:/gainage(?! lat)|planche(?! lat)/i,t:'Gainage (planche)',
 what:'Exercice statique : tu tiens la position sans bouger. Il renforce tout le tronc (abdos, lombaires, fessiers).',
 setup:['Sur les avant-bras, coudes juste sous les épaules.','Sur la pointe des pieds, pieds écartés à la largeur des hanches.','Corps aligné de la tête aux talons, regard vers le sol.'],
 exec:['Serre les fessiers et rentre légèrement le nombril.','Tiens le temps indiqué en respirant normalement.','Arrête la série si le bas du dos se creuse.'],
 err:['Fesses trop hautes ou bassin qui tombe.','Bloquer sa respiration.'],
 tip:'Lesté : un disque posé à plat sur le haut du dos, par un partenaire.'},

/* ——— Course ——— */
{k:'x',re:/fractionn[ée]/i,t:'Fractionné',
 what:'Des efforts rapides séparés par des récupérations. C’est ce qui fait monter ta VMA et ta vitesse.',
 setup:['Toujours après l’échauffement de la séance.','Idéalement sur une piste ou un terrain plat et mesuré (montre GPS ok).'],
 exec:['30/30 : 30 sec vite à l’allure indiquée, puis 30 sec de trot très lent (on ne s’arrête pas). Un « bloc » = la série de répétitions.','400 m / 800 m : tu cours la distance à l’allure indiquée, puis tu trottines le temps de récup prévu.','Vise le temps cible de chaque répétition (ex. 1:28 au 400 m) : régulier du début à la fin.'],
 err:['Partir trop vite sur les premières reps et exploser à la fin.','S’arrêter ou marcher pendant les récups (sauf entre les blocs).'],
 tip:'Les dernières reps doivent être dures mais tenables. Si tu perds plus de 3 sec sur ton temps cible, arrête la séance.'},
{k:'x',re:/acc[ée]l[ée]ration/i,t:'Accélérations progressives',
 what:'Des lignes droites courtes où tu montes en vitesse petit à petit. Elles préparent les jambes et le cœur à courir vite.',
 exec:['Sur environ 60 m, pars en trottinant et accélère progressivement.','Finis à ta vitesse de fractionné, jamais en sprint.','Retour en marchant au point de départ, puis la suivante.'],
 err:['Sprinter à fond dès le départ.']},
{k:'x',re:/footing|retour au calme|activation/i,t:'Footing',
 what:'Course lente et facile. Elle sert à s’échauffer, à récupérer ou à développer l’endurance de base.',
 exec:['Allure indiquée ou plus lente : tu dois pouvoir parler en phrases complètes.','Foulée relâchée, épaules basses, petits pas rapides.','Échauffement : finis un peu plus vite qu’au départ. Retour au calme : de plus en plus lent.'],
 err:['Courir trop vite les jours de récup : ça fatigue sans faire progresser.']},
{k:'x',re:/sortie longue/i,t:'Sortie longue',
 what:'La plus longue course de la semaine, sur route, avec une partie à un rythme soutenu.',
 exec:['Commence par au moins 15 à 20 min en EF.','Seuil : des blocs (ex. 3 × 3 km) à l’allure indiquée, récup en trottinant entre les blocs.','Tempo : une portion continue au milieu de la sortie, à l’allure indiquée.','Progressif : tu accélères petit à petit pour finir à l’allure indiquée.','Termine toujours par quelques minutes au calme.'],
 err:['Courir les parties en EF trop vite.','Partir trop fort sur le premier bloc.'],
 tip:'Prends de l’eau si tu dépasses 1 h, surtout s’il fait chaud.'}
];

/* Lexique : mot recherché → explication */
var GLOSS=[
 [/supination/i,'Supination','Paumes tournées vers toi quand tu tiens la barre (paume vers le ciel, main tendue devant toi).'],
 [/pronation/i,'Pronation','Paumes tournées vers l’avant quand tu tiens la barre (paume vers le sol, main tendue devant toi).'],
 [/\bvma\b/i,'VMA','Vitesse Maximale Aérobie : la vitesse que tu peux tenir environ 4 à 7 minutes. On calcule toutes tes allures en % de ta VMA.'],
 [/\bef\b|endurance fondamentale/i,'EF','Endurance fondamentale : allure facile, environ 60–70 % de ta VMA. Tu peux parler en courant.'],
 [/zone\s*2/i,'Zone 2','Intensité facile, la même que l’EF : respiration tranquille.'],
 [/seuil/i,'Seuil','Allure soutenue mais contrôlée, environ 80–85 % de ta VMA : tu peux dire quelques mots, pas tenir une conversation.'],
 [/tempo(?!\s*\d)/i,'Tempo','Allure soutenue continue, proche du seuil, que tu pourrais tenir environ 1 h en course.'],
 [/\/km/i,'Allure (min/km)','Le temps pour courir 1 km. 3:40/km = 3 min 40 s par km. Plus le chiffre est petit, plus tu vas vite.'],
 [/\brpe\b/i,'RPE','Note de difficulté sur 10. RPE 8 = il te resterait encore 2 reps possibles.'],
 [/lest/i,'Lest','Poids ajouté à ton poids de corps (ceinture de lest, gilet, sac, disque). Le chiffre en kg dans l’appli = le lest.'],
 [/[ée]chec/i,'Échec','Le moment où tu ne peux plus faire une rep de plus. « Pas d’échec » = arrête-toi 1 à 2 reps avant.'],
 [/trot/i,'Trot / récup trottinée','Course très lente pendant la récupération : on ne s’arrête pas, on ne marche pas.'],
 [/stricte/i,'Strict','Sans élan ni balancement : seuls les bras et le dos travaillent.']
];

function gEsc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function guideOf(e){var n=String(e&&e.name||''),c=String(e&&e.cue||'');var mv=null,me=null;
 for(var i=0;i<GUIDE.length;i++){var g=GUIDE[i];if(!g.re.test(n))continue;if(g.k==='m'&&!me)me=g;if(g.k==='x'&&!mv)mv=g}
 var txt=n+' '+c+' '+[mv,me].filter(Boolean).map(function(g){return (g.what||'')+' '+(g.setup||[]).join(' ')+' '+(g.exec||[]).join(' ')}).join(' ');
 var gl=GLOSS.filter(function(x){return x[0].test(txt)});
 return {mv:mv,me:me,gl:gl,howto:e&&e.howto?String(e.howto):''}}
function hasGuide(e){var g=guideOf(e);return !!(g.mv||g.me||g.howto)}
function guideHTML(e){var g=guideOf(e),E=gEsc;var h='';
 var list=function(t,a,ol){return a&&a.length?'<div class="gd-s"><span class="gd-h">'+t+'</span><'+(ol?'ol':'ul')+' class="gd-l">'+a.map(function(x){return '<li>'+E(x)+'</li>'}).join('')+'</'+(ol?'ol':'ul')+'></div>':''};
 var block=function(b){if(!b)return '';var r='<div class="gd-b"><h3 class="gd-t">'+E(b.t)+'</h3>';if(b.what)r+='<p class="gd-p">'+E(b.what)+'</p>';
  r+=list('📍 Placement',b.setup);r+=list('▶️ Exécution',b.exec,true);if(b.breath)r+='<div class="gd-s"><span class="gd-h">🌬️ Respiration</span><p class="gd-p">'+E(b.breath)+'</p></div>';
  r+=list('⚠️ Erreurs à éviter',b.err);if(b.tip)r+='<div class="gd-tip">💡 '+E(b.tip)+'</div>';return r+'</div>'};
 if(g.howto)h+='<div class="gd-b"><h3 class="gd-t">Consigne du coach</h3><p class="gd-p">'+E(g.howto)+'</p></div>';
 h+=block(g.me);h+=block(g.mv);
 if(g.gl.length)h+='<div class="gd-b"><h3 class="gd-t">📖 Lexique</h3>'+g.gl.map(function(x){return '<p class="gd-p"><b>'+E(x[1])+'</b> : '+E(x[2])+'</p>'}).join('')+'</div>';
 return h}
