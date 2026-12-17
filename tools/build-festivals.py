"""Builds one page per extra festival from index.html (the EDC master page).
index.html marks festival-specific code with  /*@fest:NAME*/ ... /*@end:NAME*/  (or <!--@fest:NAME--> ... <!--@end:NAME-->).
festivals/<id>/ holds a replacement for each region; anything not replaced stays shared, so every feature
added to index.html reaches all festivals.  Usage: python3 tools/build-festivals.py [out_dir]"""
import json, os, re, sys
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out=sys.argv[1] if len(sys.argv)>1 else root
PAGES={'tml26':'tomorrowland-thailand-2026.html'}
src=open(os.path.join(root,'index.html'),encoding='utf-8').read()
def region(text,name):
    m=re.search(r'(/\*|<!--)@fest:%s(\*/|-->).*?(/\*|<!--)@end:%s(\*/|-->)'%(name,name),text,re.S)
    if not m: raise SystemExit('region %s not found'%name)
    return m
for fid,page in PAGES.items():
    d=os.path.join(root,'festivals',fid); html=src
    for fn in sorted(os.listdir(d)):
        name,ext=os.path.splitext(fn)
        if ext not in ('.js','.html'): continue
        frag=open(os.path.join(d,fn),encoding='utf-8').read().strip()
        if name=='links':
            frag=frag.replace('__TML_LINKS__',json.dumps(json.load(open(os.path.join(d,'links.json'),encoding='utf-8')),ensure_ascii=False,separators=(',',':')))
        m=region(html,name); assert region(frag,name).group(0)==frag, fn+' must be exactly one region'
        html=html[:m.start()]+frag+html[m.end():]
    left=[n for n in re.findall(r'@fest:(\w+)',html)]
    open(os.path.join(out,page),'w',encoding='utf-8').write(html)
    print('built',page,'regions:',left)
