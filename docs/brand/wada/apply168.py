"""Rewrite docs/brand/tokens.json colours to Wada #168 (sharpened) and regenerate the colour blocks of tokens.css.
Run from the repo root: python3 docs/brand/wada/apply168.py"""
import json, re
def lum(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def cr(a,b):
    x,y=sorted([lum(a),lum(b)],reverse=True); return f"{(x+0.05)/(y+0.05):.1f}:1"

L={ # light, dark
 'brand':('#964362','#e597b4'),'brand-deep':('#7a3350','#964362'),'on-brand':('#ffffff','#012333'),'on-brand-deep':('#ffffff','#ffffff'),
 'night':('#012333','#0a3a50'),'on-night':('#ffffff','#ffffff'),'on-night-muted':('#b4c7cf','#c3d3da'),
 'brand-tint':('#f3e4ea','#2e1822'),'lemon':('#faed03','#faed03'),'on-lemon':('#012333','#012333'),
 'ink':('#141414','#f8f8e7'),'ink-muted':('#5a5a52','#b5b4a0'),
 'surface':('#fdfdf6','#01161f'),'surface-paper':('#f8f8e7','#031d29'),'surface-sunken':('#ecebd8','#082a38'),
 'border':('#dad9c4','#163b4b'),'input-border':('#84836f','#5f7a86'),
 'code-bg':('#012333','#000f16'),'code-ink':('#f8f8e7','#f8f8e7'),
}
U={
 'brand':lambda l,d:f"Plum (Wada #168, sharpened). The Skills accent and the action colour on light grounds: primary buttons, links, the AI tile on paper, focus rings, the marker underline on paper. White on it {cr('#ffffff',l)}; as text {cr(l,L['surface'][0])} on surface, {cr(l,L['surface-paper'][0])} on surface-paper (light); {cr(d,L['surface'][1])} on surface (dark). Never on night (2.5:1).",
 'night':lambda l,d:f"Ink (Wada #168, sharpened). The Studio ground: heroes, closing calls to action, the switcher bar. White on it {cr('#ffffff',l)}.",
 'on-night-muted':lambda l,d:f"Supporting text on night: {cr(l,L['night'][0])}.",
 'lemon':lambda l,d:f"Lemon (Wada #168, sharpened). The spark, fills only: the AI tile and primary button on night, the marker underline on night, the Free badge. On night {cr(l,L['night'][0])}. Never text, lines or icons on light grounds ({cr(l,L['surface-paper'][0])} on paper).",
 'on-lemon':lambda l,d:f"Text on lemon: {cr(l,L['lemon'][0])}.",
 'ink':lambda l,d:f"Body text. {cr(l,L['surface-paper'][0])} on surface-paper (light); {cr(d,L['surface-paper'][1])} (dark).",
 'ink-muted':lambda l,d:f"Secondary text. {cr(l,L['surface-paper'][0])} on surface-paper, {cr(l,L['surface-sunken'][0])} on surface-sunken (light); {cr(d,L['surface'][1])} (dark).",
 'surface-paper':lambda l,d:"Paper (Wada #168, sharpened). The page ground for both sides.",
 'input-border':lambda l,d:f"Control edges, 3:1 minimum (WCAG 1.4.11): {cr(l,L['surface-paper'][0])} on paper (light); {cr(d,L['surface'][1])} (dark).",
}
p='docs/brand/tokens.json'; j=json.load(open(p))
for t in j['color']['tokens']:
    if t['name']=='lemon': t['name']='lemon'
    if t['name']=='on-lemon': t['name']='on-lemon'
    if t['name'] in L:
        l,d=L[t['name']]; t['value']={'light':l,'dark':d}
        if t['name'] in U: t['usage']=U[t['name']](l,d)
    if 'usage' in t: t['usage']=t['usage'].replace('lemon','lemon').replace('withAI Blue','plum').replace('navy','ink')
for s in j.get('shadow',[]) if isinstance(j.get('shadow'),list) else []:
    for k in ('value',):
        if isinstance(s.get(k),str): s[k]=s[k].replace('11, 31, 63','1, 35, 51')
json.dump(j,open(p,'w'),indent=2,ensure_ascii=False); open(p,'a').write('\n')
c=open('docs/brand/tokens.css').read()
def block(theme):
    i=0 if theme=='light' else 1
    lines=[f"  --{t['name']}: {t['value'][theme]};" for t in j['color']['tokens']]
    return lines
for theme,sel in (('light',':root, [data-theme="light"] {'),('dark','[data-theme="dark"] {')):
    a=c.index(sel)+len(sel); b=c.index('}',a)
    body=c[a:b].split('\n')
    keep=[x for x in body if x.strip().startswith('--') and x.split(':')[0].strip()[2:] not in [t['name'] for t in j['color']['tokens']] and 'lemon' not in x]
    keep=[x.replace('11, 31, 63','1, 35, 51') for x in keep]
    c=c[:a]+'\n'+'\n'.join(block(theme)+keep)+'\n'+c[b:]
open('docs/brand/tokens.css','w').write(c)
