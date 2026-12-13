/* MFC Coaching — silhouette des muscles travaillés (face + dos) et détection des muscles d'une séance. */
var MUSC={
 pecs:'Pectoraux',delts:'Épaules',biceps:'Biceps',triceps:'Triceps',fore:'Avant-bras',abs:'Abdos',obl:'Obliques',
 traps:'Trapèzes',lats:'Dos',lower:'Lombaires',glutes:'Fessiers',quads:'Quadriceps',adduct:'Adducteurs',hams:'Ischios',
 calves:'Mollets',tib:'Releveurs du pied',ankle:'Chevilles',knee:'Genoux'};
/* [regex, {muscle:poids}] — 2 = principal, 1 = secondaire. Le premier qui correspond gagne. */
var MRULES=[
 [/^(é|e)chauffement|^articulaire|^activation|^gammes/i,null],
 [/footing|fractionn|sortie longue|acc[ée]l[ée]ration|retour au calme|course|trail|marche rapide/i,{quads:1,hams:1,calves:1,glutes:1}],
 [/v[ée]lo|rameur/i,{quads:1,glutes:1,hams:1,lats:1}],
 [/muscle[- ]?up/i,{lats:2,triceps:2,pecs:1,biceps:1,abs:1}],
 [/front lever/i,{lats:2,abs:2,lower:1}],
 [/chin[- ]?up/i,{lats:2,biceps:2,fore:1}],
 [/traction|australien|rowing|tirage|pull[- ]?over|shrugs/i,{lats:2,biceps:1,traps:1,fore:1}],
 [/face pull|oiseau|rotations? externe/i,{delts:2,traps:1}],
 [/dips/i,{pecs:2,triceps:2,delts:1}],
 [/pompe|d[ée]velopp[ée] couch|d[ée]velopp[ée] inclin|[ée]cart[ée]/i,{pecs:2,triceps:1,delts:1}],
 [/militaire|[ée]l[ée]vations? lat/i,{delts:2,triceps:1}],
 [/(?<!leg )curl/i,{biceps:2,fore:1}],
 [/extension triceps|triceps/i,{triceps:2}],
 [/relev[ée]s? de jambes|crunch|abdo/i,{abs:2,obl:1}],
 [/gainage lat|planche lat/i,{obl:2,abs:1}],
 [/gainage|planche/i,{abs:2,obl:1,lower:1}],
 [/extensions? lombaire/i,{lower:2,glutes:1}],
 [/[ée]quilibre/i,{ankle:2,calves:1}],
 [/[ée]version|inversion/i,{ankle:2}],
 [/flexion dorsale/i,{tib:2,ankle:1}],
 [/genou fl[ée]chi|sol[ée]aire|mollets|sur pointes|petits sauts|pogo/i,{calves:2,ankle:1}],
 [/spanish squat/i,{quads:2,knee:1}],
 [/step[- ]?down/i,{quads:2,glutes:1,knee:1}],
 [/marche lat[ée]rale|abduct/i,{glutes:2}],
 [/adducteur/i,{adduct:2}],
 [/soulev[ée] de terre|good morning|leg curl/i,{hams:2,glutes:2,lower:1}],
 [/hip thrust|pont fessier/i,{glutes:2,hams:1}],
 [/fente|bulgare|mont[ée]es? sur (la )?marche|step[- ]?up/i,{quads:2,glutes:2,adduct:1}],
 [/squat|presse|leg extension/i,{quads:2,glutes:1,adduct:1}]
];
function musclesOf(names){var sc={};(names||[]).forEach(function(n){for(var i=0;i<MRULES.length;i++){if(MRULES[i][0].test(n)){var m=MRULES[i][1];if(m)for(var k in m)sc[k]=(sc[k]||0)+m[k];break}}});return sc}
function focusOf(sc,n){return Object.keys(sc).sort(function(a,b){return sc[b]-sc[a]}).slice(0,n||3).map(function(k){return MUSC[k]})}
/* Silhouette : deux vues côte à côte. c = couleur d'accent. */
function bodySVG(sc,c,opts){opts=opts||{};c=c||'#D4AF6A';var mx=0;for(var k in sc)if(sc[k]>mx)mx=sc[k];
 var base='#1E2A52',skin='#16204A';
 var f=function(k){var v=sc[k]||0;if(!v)return 'fill="'+base+'"';var o=mx?(.45+.55*v/mx):1;return 'fill="'+c+'" fill-opacity="'+o.toFixed(2)+'"'};
 var E=function(k,cx,cy,rx,ry,r){return '<ellipse '+f(k)+' cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'"'+(r?' transform="rotate('+r+' '+cx+' '+cy+')"':'')+'/>'};
 var pair=function(k,cx,cy,rx,ry,r){return E(k,cx,cy,rx,ry,r||0)+E(k,100-cx,cy,rx,ry,-(r||0))};
 var sil=function(){return '<g fill="'+skin+'"><circle cx="50" cy="15" r="11"/><rect x="44" y="24" width="12" height="9" rx="3"/><rect x="28" y="32" width="44" height="66" rx="14"/>'
  +'<rect x="16" y="38" width="13" height="32" rx="6.5" transform="rotate(8 22 54)"/><rect x="71" y="38" width="13" height="32" rx="6.5" transform="rotate(-8 78 54)"/>'
  +'<rect x="13" y="66" width="11" height="32" rx="5.5" transform="rotate(6 18 82)"/><rect x="76" y="66" width="11" height="32" rx="5.5" transform="rotate(-6 82 82)"/>'
  +'<rect x="31" y="92" width="38" height="18" rx="9"/><rect x="31" y="100" width="17" height="48" rx="8.5"/><rect x="52" y="100" width="17" height="48" rx="8.5"/>'
  +'<rect x="33" y="144" width="13" height="42" rx="6.5"/><rect x="54" y="144" width="13" height="42" rx="6.5"/><ellipse cx="39" cy="190" rx="7" ry="4"/><ellipse cx="61" cy="190" rx="7" ry="4"/></g>'};
 var front='<g>'+sil()+pair('delts',30,42,8,7)+pair('pecs',41,49,9.5,7)+pair('biceps',23,57,4.8,10,8)+pair('fore',18,82,4.2,11,6)
  +'<rect '+f('abs')+' x="43" y="58" width="14" height="32" rx="5"/>'+pair('obl',36.5,74,3.8,11)
  +pair('quads',40,120,7.5,19)+pair('adduct',47.5,112,2.6,11)+pair('knee',40,143,4.5,4)+pair('tib',39.5,164,3.6,14)+pair('ankle',39.5,186,5,3.6)+'</g>';
 var back='<g>'+sil()+'<path '+f('traps')+' d="M50 27 L64 38 L50 56 L36 38 Z"/>'+pair('delts',30,42,8,7)+pair('lats',39,62,8,15,-8)+pair('triceps',23,57,4.8,10,8)+pair('fore',18,82,4.2,11,6)
  +'<rect '+f('lower')+' x="43" y="76" width="14" height="16" rx="5"/>'+pair('glutes',41,103,9,9)+pair('hams',40,126,7.2,16)+pair('calves',39.5,160,5.6,13)+pair('ankle',39.5,186,5,3.6)+'</g>';
 var lab=opts.labels===false?'':'<text x="50" y="208" fill="#7F8AA6" font-size="9" text-anchor="middle" font-family="Inter,sans-serif">Face</text><text x="150" y="208" fill="#7F8AA6" font-size="9" text-anchor="middle" font-family="Inter,sans-serif">Dos</text>';
 return '<svg viewBox="0 0 200 '+(opts.labels===false?198:212)+'" style="width:100%;height:auto;display:block" role="img" aria-label="Muscles travaillés">'+front+'<g transform="translate(100 0)">'+back+'</g>'+lab+'</svg>'}
