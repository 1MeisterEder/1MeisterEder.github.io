(()=>{
 const el=document.querySelector('#review-demo');
 const get=s=>el.querySelector(s);
 const [seed,sam,primary,secondary,reset]=el.querySelectorAll('button');
 const slider=get('input'), mask=get('polygon');
 let review=false,aligned=false,fixed=false,result='';
 const de=()=>document.documentElement.lang==='de';
 const t=(en,ger)=>de()?ger:en;
 function render(){
  const frame=Number(slider.value), drift=frame>=4&&frame<=6;
  get('summary').textContent=t('Try Seed Review and SAM Review','Seed Review und SAM Review ausprobieren');
  get('small').textContent=t('Simulation using one reference photo. No participant data or live model output.','Simulation mit einem Referenzfoto. Keine Teilnehmerdaten oder Live-Modellausgaben.');
  seed.setAttribute('aria-pressed',!review);
  sam.setAttribute('aria-pressed',review);
  get('p').textContent=review?t('Move through the frames. Does the blue mask stay on the mural? Correct any drift before accepting the track.','Gehe die Bilder durch. Bleibt die blaue Maske auf dem Wandbild? Korrigiere Abweichungen vor der Freigabe.'):t('A seed is the outline that starts tracking. Check the proposed outline against the painted façade, adjust it if needed, then confirm.','Die Startkontur (Seed) dient als Ausgangspunkt für das Tracking. Prüfe den Vorschlag an der bemalten Fassade, passe ihn bei Bedarf an und bestätige ihn.');
  mask.setAttribute('transform',review?'translate('+(fixed?0:[0,0,0,0,12,25,14,0,0,0][frame])+' 0)':aligned?'translate(0 0)':'translate(19 27)');
  get('label').hidden=!review;
  get('label span').textContent=t('Frame ','Bild ')+frame+' / 9';
  primary.textContent=review?t('Correct mask','Maske korrigieren'):aligned?t('Restore proposal','Vorschlag anzeigen'):t('Align outline','Kontur ausrichten');
  primary.disabled=review&&(!drift||fixed);
  secondary.textContent=review?t('Accept tracking','Tracking bestätigen'):t('Confirm seed','Seed bestätigen');
  reset.textContent=t('Reset','Zurücksetzen');
  get('output').textContent=({
   bad:t('The outline extends below the mural. Align it first.','Die Kontur reicht über den unteren Rand hinaus. Richte sie zuerst aus.'),
   ready:t('Seed confirmed. Now check the tracking.','Seed bestätigt. Prüfe jetzt das Tracking.'),
   hint:t('The mask slips to the right in frames 4–6. Inspect frame 5.','In den Bildern 4–6 rutscht die Maske nach rechts. Prüfe Bild 5.'),
   corrected:t('Revised mask applied to frames 4–6. Review the result.','Maske in den Bildern 4–6 korrigiert. Prüfe das Ergebnis.'),
   done:t('Tracking accepted. The reviewed outline can now be used to classify gaze.','Tracking bestätigt. Die geprüfte Kontur kann nun zur Blickklassifikation verwendet werden.')
  })[result]||'';
 }
 seed.onclick=()=>{review=false;result='';render()};
 sam.onclick=()=>{review=true;result='';render()};
 slider.oninput=()=>{result='';render()};
 primary.onclick=()=>{if(review){fixed=true;result='corrected'}else{aligned=!aligned;fixed=false;result=''}render()};
 secondary.onclick=()=>{
  if(review)result=fixed?'done':'hint';
  else if(!aligned)result='bad';
  else{review=true;slider.value=1;result='ready'}
  render();
 };
 reset.onclick=()=>{review=aligned=fixed=false;result='';slider.value=1;render()};
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 render();
})();
