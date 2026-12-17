/*@fest:info*/
function renderInfo(){
  const ic=(i,h,b,unc)=>`<div class="icard"><div class="h"><span class="i">${i}</span>${h}${unc?'<span class="uncon">unconfirmed</span>':''}</div>${b}</div>`;
  const SEC={}; let o='<div class="cards">';
  o+=ic('🎆','MainStage closers','Martin Garrix (Fri 11:50 PM–12:50 AM), Steve Aoki (Sat 11:50 PM–12:50 AM) and Swedish House Mafia (Sun 10:50–11:50 PM) on the Consciencia MainStage, rebuilt from Tomorrowland Belgium.',true);
  o+=ic('🤝','B2Bs &amp; specials','Flosstradamus B2B Yellow Claw and Ferry Corsten B2B Marsh (Fri); Amber Broos B2B Space 92, Blastoyz B2B WHITENO1SE, Mad Maxx B2B Stryker and DJ Boring B2B Luuk van Dijk (Sat); Kevin de Vries B2B MORTEN, ARTBAT B2B R3HAB, AMÉMÉ B2B HoneyLuv and Joris Voorn B2B Krystal Klear (Sun).');
  o+=ic('🇹🇭','Thai artists','Nakadia, Botcash (playing the phin), Honey Gee (in Chud Thai), 22 Bullets, SABAI and WUKONG, plus Mike Bond, Lonskii, Yukio, Pixzy, Maysaa, Riviere, KARTY, Meltmode, Tiger Drama, DaDoo, SM1LE, Nuttrix, XY, Halo, Jonnie B, CLAUDINE, Meguru, Dennis Gold and Puffer P.');
  o+=ic('🏷️','Stages','MainStage · Freedom by Budweiser (Asian debut; Atmosphere techno on Saturday) · Crystal Garden by Anker (trance, then psytrance) · CODEX (bass, with Thai house-gable design) · CORE (Asian debut; techno and house) · Papillon (house) · Moose Bar (Belgian bar DJs).');
  o+='</div>'; SEC.specials=['🎆 Specials','<h3>🎆 Specials &amp; stages</h3>'+o]; o='<div class="cards">';
  o+=ic('🌍','Consciencia','The theme is built around six emotions: wonder, love, anger, joy, desire and sadness. Locally sourced bamboo and Thai craftsmanship went into the build.');
  o+=ic('📍','Wisdom Valley','Open-air site of 96+ hectares near Pattaya, Chon Buri. Sold out, about 150,000 admissions from 180+ nationalities. First of five editions (2026–2030).');
  o+='</div>'; SEC.venue=['🎡 Venue','<h3>🎡 Venue</h3>'+o]; o='<div class="cards">';
  o+=ic('🕐','Hours','Fri and Sat 1 PM–1 AM, last entry 10 PM. Sun 1 PM–midnight, last entry 9 PM. Entry refused after the check-in deadline, even with a valid ticket.');
  o+=ic('🚫','No re-entry','Leaving the site ends your day: no same-day re-entry.');
  o+='</div>'; SEC.entry=['🪪 Entry &amp; rules','<h3>🪪 Entry &amp; rules</h3>'+o];
  o=`<h3>🔑 Legend</h3><div class="legend">`;
  o+=`<div><span class="k"><span class="thaiflag">🇹🇭 ไทย</span></span>Thai artist (gold card)</div>`;
  o+=`<div><span class="k">🇬🇧</span>Artist nationality</div><div><span class="k unk">🌐</span>Nationality not verified</div>`;
  for(const k in SPECIAL_ICONS){ if(k==='closer') continue; const s=SPECIAL_ICONS[k]; o+=`<div><span class="k">${s.i}</span>${s.n}${s.unconfirmed?'<span class="uncon">unconfirmed</span>':''}</div>`; }
  o+=`<div><span class="k">🏷️</span>Stage partner / host</div>`;
  o+=`<div><span class="k" style="color:var(--fav)">♥</span>Favorite</div>`;
  o+=`<div><span class="k"><svg width="30" height="14"><path d="M1,11 L9,11 C15,11 15,3 21,3 L29,3" stroke="#59f29a" stroke-width="3" fill="none"/></svg></span>Route line (forks = parallel options, then rejoins)</div>`;
  o+=`<div><span class="k"><span class="sa" style="width:22px;height:20px;font-family:Georgia;font-style:italic">i</span></span>Set details</div>`;
  o+=`<div><span class="k"><span class="sa" style="width:22px;height:20px">♡</span></span>Favorite</div>`;
  o+=`<div><span class="k"><span class="sa" style="width:22px;height:20px;background:#59f29a;color:#111">${PATH_SVG}</span></span>Add/remove in your default route</div>`;
  o+=`<div><span class="k"><span class="sa" style="width:22px;height:20px">＋</span></span>Pick which routes a set is in</div>`;
  o+=`<div><span class="k" style="color:#3ee08f">▮</span>Compare: all routes together</div>`;
  o+=`<div><span class="k" style="color:#ffb020">▮</span>Compare: some routes together</div>`;
  o+=`<div><span class="k" style="color:#ffb55a">━</span>Sunset ~5:50 PM</div>`;
  o+=`<div><span class="k tier">★★★★</span>Headliner</div><div><span class="k tier">★★★</span>Major act</div><div><span class="k tier">★★</span>Notable</div><div><span class="k tier">★</span>Support / local</div>`;
  for(const st of STAGES) o+=`<div><span class="k" style="color:${st.c}">●</span>${st.name}</div>`;
  o+='</div>'; SEC.legend=['🔑 Legend',o];
  o=`<h3>ℹ️ About this page</h3><p class="note">Set times come from the published Tomorrowland Thailand 2026 timetable (11–13 Dec), cross-checked across unorthodoxmusic.co.uk, festiplannr, lyneup.io and clashfinder. Where they disagree (Kryder, Ghost Rider, Like Mike) the set is marked ❓ and the latest version is shown. Bios, nationalities, genres and tiers come from artist research; anything not confirmed is marked. Favorites and routes save automatically on this phone, separately from EDC Thailand.</p>${creditHTML()}`;
  SEC.about=['ℹ️ About',o];
  SEC.venue=['🎡 Venue, rules &amp; about', SEC.venue[1]+SEC.entry[1]+SEC.about[1]];
  SEC.travel=['🚌 Travel', travelHTML()];
  SEC.legend=['🔑 Legend &amp; stages', SEC.legend[1]+SEC.specials[1]+genreGuideHTML()]; delete SEC.specials;
  delete SEC.entry; delete SEC.about;
  INFO=SEC;
  document.getElementById('legbar').innerHTML=['legend','travel','venue'].map(k=>`<button data-info="${k}">${SEC[k][0]}</button>`).join('');
}
/*@end:info*/
