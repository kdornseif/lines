/*@fest:travel*/
const VENUE_Q='Wisdom Valley, Khao Mai Kaeo, Bang Lamung, Chon Buri';
function travelHTML(){
  const L=(href,txt)=>`<a href="${href}" target="_blank" rel="noopener">${txt}</a>`;
  let h=`<h3>🚌 Travel</h3>`;
  h+=`<div class="tsec"><div class="th">📍 Wisdom Valley, Pattaya</div>
    <div>Purpose-built open-air site of 96+ hectares at Khao Mai Kaeo, Bang Lamung, Chon Buri, inland from Pattaya. Fri and Sat 1 PM–1 AM (last entry 10 PM), Sun 1 PM–midnight (last entry 9 PM).</div>
    <div class="tlinks">${L(gm(VENUE_Q),'🗺️ Open in Maps')} ${L(gdir('',VENUE_Q),'🚗 Directions from here')}</div></div>`;
  h+=`<div class="tsec"><div class="th">🚕 Getting there</div><ul class="tlist">
    <li>From central Pattaya it's a short drive inland. From Bangkok allow about 2 hours by road, more on festival days.</li>
    <li>${L(gdir('Suvarnabhumi Airport',VENUE_Q),'Route from Suvarnabhumi (BKK)')} · ${L(gdir('U-Tapao International Airport',VENUE_Q),'from U-Tapao (UTP)')} · ${L(gdir('Pattaya Beach Road',VENUE_Q),'from Pattaya Beach Road')}</li>
    <li>No same-day re-entry: if you leave, you can't come back in that day.</li></ul></div>`;
  h+=`<div class="tsec"><div class="th">🏥 Nearby help</div><ul class="tlist">
    <li>Hospitals: ${L(gm('Bangkok Hospital Pattaya'),'Bangkok Hospital Pattaya')} · ${L(gm('Pattaya Memorial Hospital'),'Pattaya Memorial Hospital')}. Emergency: 1669 (ambulance), 1155 (tourist police).</li></ul></div>`;
  h+=`<p class="note">Tomorrowland Thailand ran 11–13 Dec 2026. This page is kept for retracing the weekend: build a route of the sets you saw, and share it with your squad.</p>`;
  return h;
}
/*@end:travel*/
