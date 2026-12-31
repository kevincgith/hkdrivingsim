"""Takes the outlines of the Chinese characters found on Hong Kong signs out of Noto Sans HK, at weight 500.
Needs fontTools. Put NotoSansHK.ttf (the variable font from Google Fonts, SIL Open Font License 1.1) in data/raw/font/noto first.
Run from the project folder: python3 scripts/han-glyphs.py"""
import sys,json,gzip,re,os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
R=''
S=set()
def walk(v):
    if isinstance(v,str): S.update(c for c in v if '\u3400'<=c<='\u9fff')
    elif isinstance(v,list): [walk(x) for x in v]
    elif isinstance(v,dict): [walk(x) for x in v.values()]
for f in ('public/data/roads.bin','public/data/s/names.bin'): walk(json.loads(gzip.open(R+f).read()))
walk(json.load(open(R+'src/m4-guide/places.json'))); walk(json.load(open(R+'data/raw/csdi/nameplates.json')))
walk('出口往經及或只限除外車輛准許證持有者貨櫃碼頭巴士的士小巴旅遊泊停場公眾私家電收費隧道橋封閉改道請使用前方分流慢駛中央控制區如需協助致電管制緊急救援服務站海關檢查入境事務處衛生署貨運機場客大樓抵港離港行人高速公路南北東西中環島噸長闊米里分鐘速限自動繳費易通咪錶上落客貨地下層號座期村邨苑花園廣醫院學校體育館郵輪市政商業工堆填警察消防局法所有其他目的各區租車快綫綠專線電車纜渡訪待候等候旋處回轉南行北行左右靠')
f=TTFont(R+'data/raw/font/noto/NotoSansHK.ttf'); f=instantiateVariableFont(f,{'wght':500}); cm=f.getBestCmap(); gs=f.getGlyphSet(); out={}; miss=[]
for c in sorted(S|set('，、。（）')):
    if ord(c) not in cm: miss.append(c); continue
    p=DecomposingRecordingPen(gs); gs[cm[ord(c)]].draw(p); cs=[]; cur=None
    for op,a in p.value:
        if op=='moveTo': cur=[list(a[0])]; cs.append(cur)
        elif op=='lineTo': cur.append(list(a[0]))
        elif op=='qCurveTo':
            pts=list(a); last=cur[-1][:2]
            for i in range(len(pts)-1):
                c0=pts[i]; e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2)
                cur.append([round(e[0]),round(e[1]),round(c0[0]),round(c0[1])])
    out[c]=cs
json.dump({'upm':f['head'].unitsPerEm,'g':out},open(R+'data/raw/font/noto/glyphs.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),'chars, missing',''.join(miss), f['head'].unitsPerEm)
