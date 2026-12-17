from PIL import Image, ImageDraw
import sys
out=sys.argv[1]
def icon(size, pad_frac, path):
    S=size*4
    im=Image.new('RGB',(S,S),(11,8,32)); d=ImageDraw.Draw(im)
    p=S*pad_frac; w=S-2*p
    cols=[(255,95,210),(56,182,255),(89,242,154),(255,210,63)]
    lw=w*0.085; gap=lw*1.0
    # four parallel subway lines: horizontal, then bend 45deg down-right, then horizontal
    x0=p+w*0.06; x3=p+w*0.94
    for i,c in enumerate(cols):
        off=(i-1.5)*gap
        y0=p+w*0.30+off; y1=p+w*0.70+off
        xa=p+w*0.30-off*0.4142; xb=xa+(w*0.40)
        pts=[(x0,y0),(xa,y0),(xb,y1),(x3,y1)]
        d.line(pts,fill=c,width=int(lw),joint='curve')
        for (x,y) in (pts[0],pts[-1]):
            r=lw/2; d.ellipse([x-r,y-r,x+r,y+r],fill=c)
    # station pill across the lines at the bend
    cx=p+w*0.50; cy=p+w*0.50; L=gap*5.2; t=lw*1.25
    pill=Image.new('RGBA',(S,S),(0,0,0,0)); pd=ImageDraw.Draw(pill)
    pd.rounded_rectangle([cx-t/2,cy-L/2,cx+t/2,cy+L/2],radius=t/2,fill=(255,255,255,255),outline=(11,8,32,255),width=int(lw*0.3))
    pill=pill.rotate(-45,center=(cx,cy),resample=Image.BICUBIC)
    im.paste(pill,(0,0),pill)
    im.resize((size,size),Image.LANCZOS).save(path)
icon(192,0.10,out+'/icon-192.png')
icon(512,0.10,out+'/icon-512.png')
icon(512,0.20,out+'/maskable-512.png')
icon(180,0.12,out+'/apple-touch-icon.png')
icon(48,0.06,out+'/favicon-48.png')
