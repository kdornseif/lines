/*@fest:links*/
/* Artist links researched Dec 2026 (generated into LINKS by tools/gen-tml26-links.py). */
const LINKS=__TML_LINKS__;
function artistParts(name){ return name.split(/\s+B2B\s+/i).map(t=>t.trim()); }
function linksHTML(x){
  const A_=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  return artistParts(x.name).map(n=>{ const L=LINKS[n]||{}; let o='';
    if(L.ig) o+=A_('https://www.instagram.com/'+L.ig+'/','📷 @'+esc(L.ig));
    if(L.sc) o+=A_('https://soundcloud.com/'+L.sc,'🎧 SoundCloud');
    if(L.sp) o+=A_('https://open.spotify.com/artist/'+L.sp,'🟢 Spotify');
    if(L.yt) o+=A_('https://www.youtube.com/'+L.yt,'▶️ YouTube');
    if(L.bio) o+=A_(L.bio,'📄 Bio');
    const none=!(L.ig||L.sc||L.sp||L.yt);
    return `<div class="abio"><div class="alinks"><b>${esc(n)}</b>${L.unc?'<span class="uncon">best match, unconfirmed</span>':''}${none?'<span class="uncon">no public profile found</span>':''}</div>${L.b?`<div class="abt">${esc(L.b)}</div>`:''}<div class="alinks">${o}</div></div>`; }).join('');
}
/*@end:links*/
