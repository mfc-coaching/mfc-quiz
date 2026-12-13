/* MFC Coaching — fiches « Comment faire » des exercices + lexique.
   Pour ajouter un exercice : copier un bloc, adapter « re » (mots du nom de l'exercice) et le texte.
   k:'x' = mouvement (technique), k:'m' = méthode (EMOM, rest-pause…). L'appli affiche le premier mouvement
   et la première méthode qui correspondent au nom. Les mots du lexique trouvés dans le nom ou la consigne
   sont expliqués en bas de la fiche. Un programme peut aussi donner son propre texte avec "howto". */
var GUIDE=[
/* ——— Échauffements (avant les autres : leurs noms peuvent contenir « footing ») ——— */
{k:'x',re:/[ée]chauffement renfo/i,t:'Échauffement renfo haut du corps',
 what:'À faire à chaque fois avant la séance, environ 9 minutes. D’abord on réveille les articulations, ensuite on monte progressivement en intensité pour que les muscles soient prêts à forcer.',
 sT:'Articulaire · 2 min 30',eT:'Activo-dynamique · 6 min 30',setup:['Poignets : plie et tends les poignets, 10 fois.','Coudes : plie et tends les bras, 10 fois.','Épaules : grands cercles bras tendus, 10 vers l’avant puis 10 vers l’arrière.','Buste : rotations, 10 de chaque côté.','Hanches : cercles, 10 dans chaque sens.'],
 exec:['Jumping jacks, 30 secondes.','Bras en croix : ouvre et ferme les bras, 15 fois.','Pompes scapulaires, 10 : en position de pompe bras tendus, tu rapproches puis tu écartes les omoplates, sans plier les coudes.','Shrugs scapulaires à la barre, 8 : suspendu bras tendus, tu descends et tu remontes les épaules.','Tractions australiennes, 8, montée rapide.','Pompes dynamiques, 8.','2 ou 3 tractions strictes faciles.','Séries d’approche avant le premier exercice : 3 reps au poids du corps, puis 2 reps avec la moitié du lest prévu.'],
 err:['Zapper l’échauffement parce que tu es pressé. C’est là qu’on se blesse.','Aller trop fort tout de suite. L’intensité monte petit à petit.']},
{k:'x',re:/[ée]chauffement course/i,t:'Échauffement course',
 what:'Environ 7 minutes avant une séance avec du rythme. On prépare les chevilles, les genoux et les hanches, puis on fait des gammes pour activer les jambes.',
 sT:'Articulaire · 2 min',eT:'Gammes · sur 20 m, retour en marchant',setup:['Chevilles : monte sur la pointe des pieds puis bascule sur les talons, 10 fois.','Genoux : petites flexions-extensions des jambes, 10 fois.','Hanches : cercles, 10 dans chaque sens et pour chaque jambe.','Fentes avant marchées, 5 par jambe.'],
 exec:['Balancés de jambe avant-arrière puis sur le côté, 10 par jambe.','Talons-fesses.','Montées de genoux.','Pas chassés, un aller de chaque côté.','Jambes tendues (griffé) : tu cours jambes tendues en ramenant le pied sous toi.','Foulées bondissantes.','2 lignes droites en accélérant progressivement.'],
 err:['Faire les gammes à froid sans l’articulaire.','Transformer les lignes droites en sprints.']},
{k:'x',re:/articulaire course/i,t:'Articulaire course',
 what:'2 minutes avant de partir courir.',
 exec:['Chevilles : monte sur la pointe des pieds puis bascule sur les talons, 10 fois.','Genoux : petites flexions-extensions des jambes, 10 fois.','Hanches : cercles, 10 dans chaque sens et pour chaque jambe.','Fentes avant marchées, 5 par jambe.','Ensuite tu pars sur ton footing d’échauffement.']},
{k:'x',re:/gammes/i,t:'Gammes athlétiques',
 what:'À faire après le footing d’échauffement, quand les muscles sont chauds, juste avant les accélérations. Environ 5 minutes.',
 eT:'Sur 20 m, retour en marchant',exec:['Balancés de jambe avant-arrière puis sur le côté, 10 par jambe.','Talons-fesses.','Montées de genoux.','Pas chassés, un aller de chaque côté.','Jambes tendues (griffé) : tu cours jambes tendues en ramenant le pied sous toi.','Foulées bondissantes.'],
 err:['Les faire trop vite. On cherche des appuis propres et toniques, pas la vitesse.']},
{k:'x',re:/[ée]chauffement r[ée]cup/i,t:'Échauffement footing récup',
 what:'5 minutes avant un footing tranquille.',
 exec:['Chevilles : monte sur la pointe des pieds puis bascule sur les talons, 10 fois.','Genoux : petites flexions-extensions des jambes, 10 fois.','Hanches : cercles, 10 dans chaque sens et pour chaque jambe.','Balancés de jambes, 10 par jambe.','Talons-fesses puis montées de genoux, 2 fois 20 m.','Pars très lentement les 5 premières minutes du footing.']},
{k:'x',re:/[ée]chauffement g[ée]n[ée]ral renfo/i,t:'Échauffement général renfo',
 what:'Environ 8 minutes, à faire avant n’importe quelle séance de renfo.',
 sT:'Articulaire · 2 min 30, de haut en bas',eT:'Activo-dynamique · 5 min 30',setup:['Cou : regarde à droite puis à gauche, en haut puis en bas, 5 fois.','Épaules : grands cercles bras tendus, 10 vers l’avant puis 10 vers l’arrière.','Coudes et poignets : plie et tends, 10 fois.','Buste : rotations, 10 de chaque côté.','Hanches : cercles, 10 dans chaque sens.','Genoux : petites flexions-extensions, 10 fois.','Chevilles : pointe puis talons, 10 fois.'],
 exec:['Jumping jacks, 30 secondes.','Squats au poids du corps, 10.','Fentes arrière avec rotation du buste, 6 par côté.','Good morning, 10 : mains sur la tête, jambes presque tendues, tu penches le buste en avant dos droit puis tu remontes.','Pompes inclinées, mains sur un banc, 8.','Planche avec touches d’épaules, 10.','Une série légère du premier exercice de la séance.']},
{k:'x',re:/[ée]chauffement g[ée]n[ée]ral (course|cardio)/i,t:'Échauffement général course / cardio',
 what:'Environ 6 minutes avant une séance de course ou de cardio.',
 sT:'Articulaire · 2 min',eT:'Mise en route · 4 min',setup:['Chevilles : pointe puis talons, 10 fois.','Genoux : petites flexions-extensions, 10 fois.','Hanches : cercles, 10 dans chaque sens et pour chaque jambe.'],
 exec:['2 minutes de marche rapide qui passe en petit trot.','Talons-fesses, 20 m.','Montées de genoux, 20 m.','Pas chassés, 20 m de chaque côté.','2 accélérations progressives sur 50 m.']},

/* ——— Méthodes ——— */
{k:'m',re:/emom/i,t:'EMOM',
 what:'EMOM, ça veut dire « Every Minute On the Minute ». Toutes les minutes, tu fais tes reps, et tu te reposes le temps qu’il reste avant la minute suivante.',
 exec:['Lance le minuteur EMOM de l’appli (le bouton bleu) ou un chrono.','Au top, tu fais tes reps.','Le reste de la minute, tu récupères. Plus tu vas vite, plus tu te reposes, mais sans bâcler.','Au top suivant tu repars, jusqu’à la fin. EMOM 10 min = 10 tours.'],
 err:['Partir trop fort sur les premières minutes.','Raccourcir l’amplitude pour tenir le chrono. Mieux vaut une rep de moins mais propre.'],
 tip:'Si tu n’arrives plus à boucler tes reps dans la minute, enlève 1 ou 2 reps pour la suite et note-le.'},
{k:'m',re:/rest[ -]?pause/i,t:'Rest-pause',
 what:'Une série avec une toute petite pause au milieu. Ça permet de faire plus de reps propres qu’en une seule fois.',
 exec:['Tu fais tes 10 reps.','Tu lâches la barre 15 secondes, pas plus. Debout, tu secoues les bras.','Tu reprends la barre et tu vas au max, toujours propre.','Dans l’appli, tu notes le total (par exemple 10 + 4 = 14).'],
 err:['Rallonger la pause à 30 s ou 1 min. Là ce n’est plus du rest-pause.','Finir avec des reps où le menton ne passe pas ou les bras ne se tendent pas.']},
{k:'m',re:/(s[ée]rie|test)\s*max|au max/i,t:'Série max',
 what:'Une seule série, le plus de reps possible. Seules les reps propres comptent.',
 exec:['Échauffe-toi bien avant : quelques reps faciles et les épaules.','Enchaîne le plus de reps possible avec une bonne technique.','Dès qu’une rep n’est pas complète, tu arrêtes. Elle ne compte pas.','Note ton score dans l’appli, il sert pour la suite de la séance.']},
{k:'m',re:/60\s*%/i,t:'Séries à 60 % du max',
 what:'Des séries faciles, calculées sur ta série max du jour. Le but, c’est d’accumuler du volume sans te cramer.',
 exec:['Reprends ton score de la série max.','Fais × 0,6 et arrondis. Max 15 → 9 reps. Max 32 → 19 reps.','Toutes les séries se font avec ce chiffre.','Les reps doivent rester faciles et rapides jusqu’à la dernière série.']},
{k:'m',re:/n[ée]gativ/i,t:'Négatives',
 what:'Tu ne fais que la descente, lentement. C’est un très bon moyen de prendre de la force pour la montée.',
 exec:['Monte en haut sans forcer, en sautant ou avec un banc. Menton au-dessus de la barre.','Tiens 1 seconde en haut.','Descends en comptant jusqu’à 5, à vitesse régulière, jusqu’à avoir les bras tendus.','Pose les pieds et recommence.'],
 err:['Lâcher d’un coup à mi-chemin.','Descendre vite au début puis freiner à la fin. La vitesse doit être la même du début à la fin.']},

/* ——— Musculation / poids de corps ——— */
{k:'x',re:/chin[ -]?up/i,t:'Chin-ups',
 what:'Des tractions mains en supination : paumes tournées vers toi quand tu tiens la barre. (Main tendue devant toi, c’est paume vers le ciel.) Les biceps bossent un peu plus qu’en prise classique.',
 setup:['Mains en supination, écartées à peu près à la largeur des épaules.','Le pouce fait le tour de la barre.','Bras tendus, épaules basses (loin des oreilles), abdos et fessiers serrés.'],
 exec:['Tire en ramenant les coudes vers les hanches, la poitrine vers la barre.','Le menton passe au-dessus de la barre.','Redescends en contrôlant jusqu’à avoir les bras tendus.'],
 err:['Te balancer ou donner des coups de jambes.','Ne pas tendre les bras en bas.']},
{k:'x',re:/australien|rowing invers/i,t:'Tractions australiennes',
 what:'Une traction à l’horizontale, pieds au sol. Ça travaille le dos et les bras avec moins de charge qu’une vraie traction.',
 setup:['Prends une barre à hauteur de hanches (barre basse, barre guidée, anneaux ou TRX).','Glisse-toi dessous et attrape la barre en pronation (paumes vers tes pieds), mains un peu plus larges que les épaules.','Talons au sol, corps bien droit des épaules aux chevilles. Serre les fessiers.'],
 exec:['Tire la poitrine jusqu’à la barre, coudes pas trop écartés.','Serre les omoplates en haut une seconde.','Redescends doucement, bras tendus.'],
 err:['Laisser tomber les fesses.','Tirer avec le cou en avançant le menton.'],
 tip:'Pour simplifier, plie les genoux. Pour corser, baisse la barre ou surélève les pieds.'},
{k:'x',re:/traction/i,t:'Tractions',
 what:'Tractions à la barre fixe en pronation : paumes vers l’avant, le dos de la main vers toi.',
 setup:['Mains un peu plus larges que les épaules, pouce autour de la barre.','Tu pars bras complètement tendus, épaules basses.','Abdos et fessiers serrés, jambes tendues ou croisées. On ne se balance pas.'],
 exec:['Tire les coudes vers le bas, comme si tu voulais amener la barre à ta poitrine.','Quand le menton passe la barre, la rep est bonne.','Redescends en 1 à 2 secondes jusqu’aux bras tendus.'],
 breath:'Souffle en montant, inspire en descendant.',
 err:['Ne pas tendre les bras en bas. Au concours, la rep ne compte pas.','Tendre le cou pour aller chercher la barre avec le menton.','Prendre de l’élan avec les jambes. Ici on veut des tractions strictes.'],
 tip:'Pour le lest : une ceinture avec un disque, ou un haltère coincé entre les pieds. Les kg dans l’appli, c’est le lest ajouté.'},
{k:'x',re:/pompe/i,t:'Pompes',
 what:'Des pompes classiques : pecs, épaules et triceps, avec le corps gainé.',
 setup:['Mains un peu plus larges que les épaules, doigts vers l’avant.','Épaules au-dessus des mains.','Corps droit de la tête aux talons, fessiers et abdos serrés.'],
 exec:['Descends en gardant les coudes à environ 45° du corps, pas écartés en croix.','La poitrine arrive à un poing du sol (ou le touche, selon le règlement du concours).','Pousse jusqu’à avoir les bras tendus.'],
 breath:'Inspire en descendant, souffle en poussant.',
 err:['Laisser le bassin tomber ou monter les fesses.','Ne descendre qu’à moitié.','Écarter les coudes à 90°, ça fatigue les épaules.'],
 tip:'Pour le lest : un gilet lesté, un sac à dos chargé, ou un disque posé entre les omoplates par quelqu’un. Les kg dans l’appli, c’est le lest ajouté.'},
{k:'x',re:/relev[ée]s? de jambes/i,t:'Relevés de jambes à la barre',
 what:'Gros travail des abdos, surtout le bas, et des hanches.',
 setup:['Suspendu à la barre fixe, bras tendus, épaules basses.','Jambes serrées, corps immobile avant de commencer.'],
 exec:['Monte les jambes tendues au moins jusqu’à l’horizontale, sans élan.','Redescends lentement, sans te balancer.'],
 err:['Utiliser le balancement pour remonter.','Laisser retomber les jambes d’un coup.'],
 tip:'Trop dur jambes tendues ? Monte les genoux vers la poitrine.'},
{k:'x',re:/gainage(?! lat)|planche(?! lat)/i,t:'Gainage (planche)',
 what:'Tu tiens la position sans bouger. Ça renforce tout le tronc : abdos, lombaires, fessiers.',
 setup:['Sur les avant-bras, coudes sous les épaules.','Sur la pointe des pieds, écartés à la largeur des hanches.','Corps droit de la tête aux talons, regard vers le sol.'],
 exec:['Serre les fessiers et rentre un peu le ventre.','Tiens le temps prévu en respirant normalement.','Si le bas du dos se creuse, tu arrêtes la série.'],
 err:['Fesses trop hautes ou bassin qui s’affaisse.','Bloquer la respiration.'],
 tip:'Pour le lest : un disque posé à plat sur le haut du dos par quelqu’un.'},

/* ——— Course ——— */
{k:'x',re:/fractionn[ée]/i,t:'Fractionné',
 what:'Des passages rapides avec des récups entre les deux. C’est ce qui fait progresser ta VMA et ta vitesse.',
 setup:['Toujours après l’échauffement.','Sur piste ou sur un terrain plat, avec ta montre GPS.'],
 exec:['30/30 : 30 secondes vite à l’allure prévue, puis 30 secondes en trottinant très lentement, sans t’arrêter. Un bloc, c’est la série de répétitions.','400 m ou 800 m : tu cours la distance à l’allure prévue, puis tu trottines pendant la récup.','Essaie de faire le même temps à chaque répétition (par exemple 1:28 au 400 m).'],
 err:['Partir trop vite sur les premières et exploser à la fin.','Marcher ou t’arrêter pendant les récups (sauf entre deux blocs).'],
 tip:'Les dernières doivent être dures, mais tenables. Si tu perds plus de 3 secondes sur ton temps, arrête la séance là.'},
{k:'x',re:/acc[ée]l[ée]ration/i,t:'Accélérations progressives',
 what:'De courtes lignes droites où tu prends de la vitesse petit à petit. Ça prépare les jambes à courir vite.',
 exec:['Sur 60 m environ, tu pars en trottinant et tu accélères doucement.','Tu finis à ta vitesse de fractionné, pas en sprint.','Tu reviens en marchant et tu enchaînes la suivante.'],
 err:['Sprinter à fond dès le départ.']},
{k:'x',re:/footing|retour au calme|activation/i,t:'Footing',
 what:'Course lente et facile, pour s’échauffer, récupérer ou travailler l’endurance de base.',
 exec:['Reste à l’allure prévue, ou plus lent. Tu dois pouvoir parler sans être essoufflé.','Foulée relâchée, épaules basses, petits pas.','À l’échauffement, tu finis un peu plus vite qu’au départ. Au retour au calme, tu ralentis petit à petit.'],
 err:['Courir trop vite les jours de récup. Tu te fatigues sans progresser.']},
{k:'x',re:/sortie longue/i,t:'Sortie longue',
 what:'Ta plus longue sortie de la semaine, sur route, avec une partie plus rapide.',
 exec:['Commence par au moins 15 à 20 minutes tranquilles.','Seuil : des blocs à l’allure prévue (par exemple 3 × 3 km), en trottinant entre les blocs.','Tempo : un long passage d’une traite au milieu de la sortie, à l’allure prévue.','Progressif : tu accélères petit à petit pour finir à l’allure prévue.','Finis toujours par quelques minutes au calme.'],
 err:['Courir trop vite les parties tranquilles.','Partir trop fort sur le premier bloc.'],
 tip:'Au-delà d’une heure, prends de l’eau, surtout s’il fait chaud.'}
];

/* Lexique : mot recherché → explication */
var GLOSS=[
 [/supination/i,'Supination','Paumes tournées vers toi quand tu tiens la barre. Main tendue devant toi, c’est paume vers le ciel.'],
 [/pronation/i,'Pronation','Paumes tournées vers l’avant quand tu tiens la barre. Main tendue devant toi, c’est paume vers le sol.'],
 [/\bvma\b/i,'VMA','Vitesse maximale aérobie. En gros, la vitesse que tu peux tenir 4 à 7 minutes. Toutes tes allures sont calculées à partir d’elle.'],
 [/\bef\b|endurance fondamentale/i,'EF','Endurance fondamentale. Allure facile, autour de 60 à 70 % de ta VMA. Tu peux parler en courant.'],
 [/zone\s*2/i,'Zone 2','Intensité facile, la même chose que l’EF.'],
 [/seuil/i,'Seuil','Allure soutenue mais maîtrisée, vers 80 à 85 % de ta VMA. Tu peux sortir quelques mots, pas tenir une conversation.'],
 [/tempo(?!\s*\d)/i,'Tempo','Allure soutenue, un peu sous le seuil, que tu pourrais tenir à peu près 1 h.'],
 [/\/km/i,'Allure (min/km)','Le temps que tu mets pour faire 1 km. 3:40/km, c’est 3 min 40 au km. Plus le chiffre est petit, plus tu vas vite.'],
 [/\brpe\b/i,'RPE','Ta note de difficulté sur 10. RPE 8, c’est quand il te reste encore 2 reps sous le coude.'],
 [/lest/i,'Lest','Le poids que tu ajoutes à ton poids de corps (ceinture, gilet, sac, disque). Les kg dans l’appli, c’est ce poids-là.'],
 [/[ée]chec/i,'Échec','Le moment où tu ne peux plus faire une seule rep. « Pas d’échec », ça veut dire t’arrêter 1 ou 2 reps avant.'],
 [/trot/i,'Trot / récup trottinée','Tu cours très lentement pendant la récup, sans t’arrêter et sans marcher.'],
 [/stricte/i,'Strict','Sans élan et sans balancement.']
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
  r+=list(b.sT||'Placement',b.setup);r+=list(b.eT||'Exécution',b.exec,true);if(b.breath)r+='<div class="gd-s"><span class="gd-h">Respiration</span><p class="gd-p">'+E(b.breath)+'</p></div>';
  r+=list('À éviter',b.err);if(b.tip)r+='<div class="gd-tip">'+E(b.tip)+'</div>';return r+'</div>'};
 if(g.howto)h+='<div class="gd-b"><h3 class="gd-t">Le mot du coach</h3><p class="gd-p">'+E(g.howto)+'</p></div>';
 h+=block(g.me);h+=block(g.mv);
 if(g.gl.length)h+='<div class="gd-b"><h3 class="gd-t">Les mots à connaître</h3>'+g.gl.map(function(x){return '<p class="gd-p"><b>'+E(x[1])+'</b> : '+E(x[2])+'</p>'}).join('')+'</div>';
 return h}
