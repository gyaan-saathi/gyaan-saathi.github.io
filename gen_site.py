import json,os,re,html
ROOT='/tmp/gs/papers'
D=json.load(open(ROOT+'/published.json'))
def esc(s): return html.escape(str(s))
SLUGFIX={'अन्य / मिश्रित':'anya-mishrit'}
def slug(s):
    if s in SLUGFIX: return SLUGFIX[s]
    r=re.sub(r'-+','-',re.sub(r'[^a-z0-9]+','-',s.lower())).strip('-')
    return r or 'subject'
def ulabel(c,u):
    u=str(u)
    if not u: return 'सेमेस्टर स्पष्ट नहीं'
    if u[:1]=='y': return 'वर्ष '+u[1:]
    if u[:1]=='s': return 'सेमेस्टर '+u[1:]
    if c=='BA': return 'वर्ष '+u
    return 'सेमेस्टर '+u
COURSES=[('BA','BA','1st–4th वर्ष'),('MA','MA','सेमेस्टर 1–4'),('BCOM','B.Com','वार्षिक + सेमेस्टर'),('BSC','B.Sc','वार्षिक + सेमेस्टर'),('MCOM','M.Com','सेमेस्टर 1–4'),('MSC','M.Sc','सेमेस्टर 1–4')]
SOON=[]
HEAD=open('/tmp/head.html').read()
FOOT='<footer class="foot"><p>Gyaan Saathi · सार्वजनिक स्रोतों से जुटाए पुराने प्रश्नपत्र · <a href="https://wa.me/918120317123">WhatsApp</a> · <a href="/index.html#privacy">गोपनीयता और उपयोग</a></p></footer>'
NAV='<nav aria-label="मुख्य नेविगेशन" class="topnav"><a href="/index.html">अध्ययन लाइब्रेरी</a><a href="/papers/">पुराने प्रश्नपत्र</a><a href="/exams/index.html">परीक्षा केंद्र</a><a href="/ebooks.html">मुफ़्त ई-बुक्स</a><a href="/updates.html?topic=jobs#updates">नौकरी के अवसर</a><a href="/news.html">दैनिक समाचार</a><a href="/current-affairs.html">परीक्षा Current Affairs</a></nav>'
NOTICE='<p class="notice"><strong>ये पत्र कहाँ से आए:</strong> ये DAVV के परीक्षा प्रश्नपत्र हैं, सार्वजनिक स्रोतों से इकट्ठे किए गए — यह DAVV का आधिकारिक संग्रह नहीं है।<br>स्रोत: gkpad.com<br>कोई अधिकार-धारक या विश्वविद्यालय किसी पत्र को हटाने को कहे तो तुरंत हटा दिया जाएगा; कोई पत्र गलत या छूटा लगे तो भी <a href="https://wa.me/918120317123?text=Gyaan%20Saathi%20paper%20report">WhatsApp पर बताइए</a>।</p>'

STUDY_PATH=ROOT+'/study.json'
try: STUDY=json.load(open(STUDY_PATH))
except Exception: STUDY=[]
from collections import defaultdict as _dd
SB=_dd(list)
for _it in STUDY: SB[(_it['course'],_it.get('stream',''),_it['subject'])].append(_it)
def study_block(course,stream,subject):
    items=sorted(SB.get((course,stream,subject),[]),key=lambda i:(i.get('order',10**6),i['path']))
    if not items: return ''
    rows=[]
    for it in items:
        src=f'<a class="button secondary" href="{esc(it["src"])}" target="_blank" rel="noopener nofollow">स्रोत</a>' if it.get('src') else ''
        rows.append(f'<div class="row"><span class="name">{esc(it["title"])}</span><span class="acts"><a class="button" href="/study/{esc(it["path"])}" target="_blank" rel="noopener">PDF</a>{src}</span></div>')
    return ('<section class="section"><div class="section-head"><h2>अध्ययन सामग्री</h2>'
            f'<p>{len(items)} फ़ाइल</p></div><div class="list"><div class="subject-block">'+''.join(rows)+'</div></div></section>')
STH='<th>सामग्री</th>' if STUDY else ''
def STD(course,subject):
    if not STUDY: return ''
    n=study_count(course,subject)
    return f'<td class="{"zero" if not n else ""}">{n or "—"}</td>'
def study_count(course,subject):
    return sum(len(v) for k,v in SB.items() if k[0]==course and k[2]==subject)

def page(title,desc,body,canon):
    return f'''<!DOCTYPE html>
<html lang="hi"><head><meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1, viewport-fit=cover" name="viewport"/>
<title>{esc(title)}</title><meta content="{esc(desc)}" name="description"/>
<link href="/papers/papers.css?v=20261210-new2" rel="stylesheet"/>
<link href="{canon}" rel="canonical"/><link href="/favicon.ico" rel="icon" sizes="any"/><link href="/icon.svg" rel="icon" type="image/svg+xml"/><link href="/apple-touch-icon.png" rel="apple-touch-icon"/>
<meta content="website" property="og:type"/><meta content="Gyaan Saathi" property="og:site_name"/><meta content="hi_IN" property="og:locale"/>
<meta content="{esc(title)}" property="og:title"/><meta content="{esc(desc)}" property="og:description"/><meta content="{canon}" property="og:url"/>
</head><body><main class="page">{HEAD}{NAV}{body}{FOOT}</main></body></html>'''

by={}
for p in D: by.setdefault(p['course'],{}).setdefault(p['subject'],[]).append(p)

# ---------- course index ----------
cards=[]
for code,name,units in COURSES:
    subs=by.get(code,{}); n=sum(len(v) for v in subs.values())
    cards.append(f'<a class="card course-card" href="/papers/{code.lower()}/"><h3>{esc(name)}</h3><p>{len(subs)} विषय · {n} पत्र</p><span>{units}</span></a>')
for name,code in SOON:
    cards.append(f'<div class="card course-card soon"><h3>{esc(name)}</h3><p>अभी जुड़ रहा है</p><span>जल्द</span></div>')
body=f'''<header class="head"><p class="eyebrow">DAVV · PREVIOUS YEAR PAPERS</p>
<h1>पुराने प्रश्नपत्र</h1>
<p class="intro">देवी अहिल्या विश्वविद्यालय (DAVV), इंदौर के पुराने प्रश्नपत्र — कोर्स के हिसाब से अलग फ़ोल्डर, हर फ़ोल्डर में उसके विषय। कोर्स चुनें, विषय चुनें, पत्र एक टैप में खुलता है।</p>
<div class="head-meta"><span id="meta-total">{len(D)} पत्र</span><span>छह कोर्स</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
{NOTICE}
<section class="section"><div class="section-head"><h2>कोर्स चुनें</h2><p>हर कोर्स का अपना फ़ोल्डर</p></div>
<div class="course-grid">{''.join(cards)}</div></section>
<section class="section"><div class="section-head"><h2>पुराना खोज पेज</h2><p>विषय + वर्ष एक साथ छाँटने के लिए</p></div>
<p class="hint">सब कुछ एक ही सूची में देखना हो तो <a href="/papers/all/">पुराना खोज पेज</a> खोलें।</p></section>'''
open(ROOT+'/index.html','w').write(page('Gyaan Saathi | DAVV पुराने प्रश्नपत्र — कोर्स के हिसाब से','DAVV इंदौर के पुराने प्रश्नपत्र, कोर्स और विषय के हिसाब से अलग फ़ोल्डर में। BA और MA अभी उपलब्ध, बाकी कोर्स जुड़ रहे हैं।',body,'https://gyaan-saathi.github.io/papers/'))

# ---------- course pages ----------
for code,name,units in COURSES:
    if code in ('BCOM','BSC'): continue
    subs=by.get(code,{})
    if not subs: continue
    os.makedirs(f'{ROOT}/{code.lower()}',exist_ok=True)
    rows=[]
    for s in sorted(subs):
        ps=subs[s]; sl=slug(s)
        rows.append(f'<a class="card course-card" href="/papers/{code.lower()}/{sl}/"><h3>{esc(s)}</h3><p>{len(ps)} पत्र · {len(set(str(x["session"]) for x in ps))} सत्र</p><span>{", ".join(sorted(set(ulabel(code,x["unit"]) for x in ps)))}</span></a>')
    # coverage
    us=sorted(set(str(x['unit']) for v in subs.values() for x in v),key=lambda u:(u[:1],int(u[-1]) if u and u[-1].isdigit() else 0))
    th=''.join(f'<th>{esc(ulabel(code,u))}</th>' for u in us)
    trs=[]
    for s in sorted(subs):
        cnt={u:sum(1 for x in subs[s] if str(x['unit'])==u) for u in us}
        tds=''.join(f'<td class="{"zero" if c==0 else ""}">{c if c else "—"}</td>' for c in cnt.values())
        trs.append(f'<tr><td><a href="/papers/{code.lower()}/{slug(s)}/">{esc(s)}</a></td>{tds}{STD(code,s)}</tr>')
    body=f'''<header class="head"><p class="eyebrow">DAVV · {esc(name)} · PREVIOUS YEAR PAPERS</p>
<h1>{esc(name)} के पुराने प्रश्नपत्र</h1>
<p class="intro">विषय चुनें — हर विषय का अपना फ़ोल्डर। {esc(units)}।</p>
<div class="head-meta"><span>{len(subs)} विषय</span><span>{sum(len(v) for v in subs.values())} पत्र</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
<p class="notice"><a href="/papers/">← सभी कोर्स</a></p>
{NOTICE}
<section class="section"><div class="section-head"><h2>विषय</h2><p>{esc(name)} के सभी विषय</p></div><div class="course-grid">{''.join(rows)}</div></section>
<section class="section"><div class="section-head"><h2>कवरेज</h2><p>विषय × {esc(units)}</p></div>
<p class="hint">«—» = उस विषय का उस वर्ष/सेमेस्टर का कोई पत्र सार्वजनिक रूप से नहीं मिला। जहाँ पत्र के अपने हेडर में विषय का नाम नहीं छपा, वहाँ स्रोत की विषय-सूची से विषय लिया गया है।</p>
<div class="table-wrap"><table class="coverage"><thead><tr><th>विषय</th>{th}{STH}</tr></thead><tbody>{''.join(trs)}</tbody></table></div></section>'''
    open(f'{ROOT}/{code.lower()}/index.html','w').write(page(f'Gyaan Saathi | DAVV {name} पुराने प्रश्नपत्र — विषय के हिसाब से',f'DAVV {name} के पुराने प्रश्नपत्र, विषय के हिसाब से अलग फ़ोल्डर में। {sum(len(v) for v in subs.values())} पत्र, {len(subs)} विषय।',body,f'https://gyaan-saathi.github.io/papers/{code.lower()}/'))

    # ---------- subject pages ----------
    for s,ps in subs.items():
        sl=slug(s); d=f'{ROOT}/{code.lower()}/{sl}'
        os.makedirs(d,exist_ok=True)
        byu={}
        for x in ps: byu.setdefault(str(x['unit']),[]).append(x)
        blocks=[]
        for u in sorted(byu,key=lambda u:(u[:1],int(u[-1]) if u and u[-1].isdigit() else 0)):
            items=[]
            for x in sorted(byu[u],key=lambda x:(str(x['session']),x['paper'])):
                badges=f'<span class="badge">{esc(x["session"] or "सत्र स्पष्ट नहीं")}</span>'
                if x.get('supp'): badges+='<span class="badge supp">अनुपूरक</span>'
                items.append(f'<div class="row"><span class="name">{esc(x["paper"])}</span>{badges}<span class="acts"><a class="button" href="/papers/{esc(x["file"])}" target="_blank" rel="noopener">PDF</a><a class="button secondary" href="{esc(x["src"])}" target="_blank" rel="noopener nofollow">स्रोत</a></span></div>')
            blocks.append(f'<div class="subject-block"><div class="subject-head"><h3>{esc(ulabel(code,u))}</h3><span>{len(byu[u])} पत्र</span></div>{"".join(items)}</div>')
        body=f'''<header class="head"><p class="eyebrow">DAVV · {esc(name)} · {esc(s)}</p>
<h1>{esc(s)} — पुराने प्रश्नपत्र</h1>
<p class="intro">{esc(name)} {esc(s)} के पुराने प्रश्नपत्र, {esc(units)}। हर पत्र के साथ उसका स्रोत भी दिया है।</p>
<div class="head-meta"><span>{len(ps)} पत्र</span><span>{len(byu)} {esc("वर्ष" if code=="BA" else "सेमेस्टर")}</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
<p class="notice"><a href="/papers/">सभी कोर्स</a> → <a href="/papers/{code.lower()}/">{esc(name)}</a> → {esc(s)}</p>
{NOTICE}
<section class="section"><div class="list">{''.join(blocks)}</div></section>{study_block(code,"",s)}'''
        open(d+'/index.html','w').write(page(f'Gyaan Saathi | DAVV {name} {s} पुराने प्रश्नपत्र',f'DAVV {name} {s} के {len(ps)} पुराने प्रश्नपत्र, स्रोत के लिंक के साथ।',body,f'https://gyaan-saathi.github.io/papers/{code.lower()}/{sl}/'))
print('done')


# ---------- B.Com: course -> stream -> subject ----------
STREAMS=[('varshik','वार्षिक (1st–4th वर्ष)'),('semester','सेमेस्टर (1st–6th सेमेस्टर)')]
bp=by.get('BCOM',{})
if bp:
    st={}
    for subj,ps in bp.items():
        for x in ps: st.setdefault(x.get('stream','semester'),{}).setdefault(subj,[]).append(x)
    os.makedirs(f'{ROOT}/bcom',exist_ok=True)
    cards=[]
    for sk,label in STREAMS:
        subs=st.get(sk,{}); n=sum(len(v) for v in subs.values())
        if not n: continue
        cards.append(f'<a class="card course-card" href="/papers/bcom/{sk}/"><h3>{esc(label)}</h3><p>{len(subs)} विषय · {n} पत्र</p><span>खोलें</span></a>')
    body=f'''<header class="head"><p class="eyebrow">DAVV · B.COM · PREVIOUS YEAR PAPERS</p>
<h1>B.Com के पुराने प्रश्नपत्र</h1>
<p class="intro">B.Com के दोनों स्ट्रीम अलग रखे हैं — वार्षिक और सेमेस्टर। स्ट्रीम चुनें, फिर विषय। विषय का नाम पत्र पर छपे नाम से लिया है; जो पत्र किसी विषय में साफ़ नहीं बैठे वे «अन्य / मिश्रित» में हैं।</p>
<div class="head-meta"><span>{sum(len(v) for v in bp.values())} पत्र</span><span>{len(bp)} विषय</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
<p class="notice"><a href="/papers/">← सभी कोर्स</a></p>
{NOTICE}
<section class="section"><div class="section-head"><h2>स्ट्रीम चुनें</h2><p>वार्षिक और सेमेस्टर अलग</p></div><div class="course-grid">{''.join(cards)}</div></section>'''
    open(f'{ROOT}/bcom/index.html','w').write(page('Gyaan Saathi | DAVV B.Com पुराने प्रश्नपत्र','DAVV B.Com के पुराने प्रश्नपत्र — वार्षिक और सेमेस्टर स्ट्रीम अलग, हर विषय का अपना फ़ोल्डर।',body,'https://gyaan-saathi.github.io/papers/bcom/'))
    for sk,label in STREAMS:
        subs=st.get(sk,{})
        if not subs: continue
        os.makedirs(f'{ROOT}/bcom/{sk}',exist_ok=True)
        rows=[]
        for subj in sorted(subs):
            ps=subs[subj]
            rows.append(f'<a class="card course-card" href="/papers/bcom/{sk}/{slug(subj)}/"><h3>{esc(subj)}</h3><p>{len(ps)} पत्र · {len(set(str(x["session"]) for x in ps))} सत्र</p><span>{", ".join(sorted(set(ulabel("BCOM",x["unit"]) for x in ps)))}</span></a>')
        us=sorted(set(str(x['unit']) for v in subs.values() for x in v),key=lambda u:(u[:1],int(u[-1]) if u and u[-1].isdigit() else 0))
        th=''.join(f'<th>{esc(ulabel("BCOM",u))}</th>' for u in us)
        trs=[]
        for subj in sorted(subs):
            cnt={u:sum(1 for x in subs[subj] if str(x['unit'])==u) for u in us}
            tds=''.join(f'<td class="{"zero" if c==0 else ""}">{c if c else "—"}</td>' for c in cnt.values())
            trs.append(f'<tr><td><a href="/papers/bcom/{sk}/{slug(subj)}/">{esc(subj)}</a></td>{tds}{STD("BCOM",subj)}</tr>')
        body=f'''<header class="head"><p class="eyebrow">DAVV · B.COM · {esc(label)}</p>
<h1>B.Com — {esc(label)}</h1>
<p class="intro">विषय चुनें। हर पत्र के साथ उसका स्रोत भी दिया है।</p>
<div class="head-meta"><span>{len(subs)} विषय</span><span>{sum(len(v) for v in subs.values())} पत्र</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
<p class="notice"><a href="/papers/">सभी कोर्स</a> → <a href="/papers/bcom/">B.Com</a> → {esc(label)}</p>
{NOTICE}
<section class="section"><div class="section-head"><h2>विषय</h2><p>{esc(label)}</p></div><div class="course-grid">{''.join(rows)}</div></section>
<section class="section"><div class="section-head"><h2>कवरेज</h2><p>विषय × वर्ष/सेमेस्टर</p></div>
<p class="hint">«—» = उस विषय का उस वर्ष/सेमेस्टर का कोई पत्र सार्वजनिक रूप से नहीं मिला। जहाँ पत्र के अपने हेडर में विषय का नाम नहीं छपा, वहाँ स्रोत की विषय-सूची से विषय लिया गया है।</p>
<div class="table-wrap"><table class="coverage"><thead><tr><th>विषय</th>{th}{STH}</tr></thead><tbody>{''.join(trs)}</tbody></table></div></section>'''
        open(f'{ROOT}/bcom/{sk}/index.html','w').write(page(f'Gyaan Saathi | DAVV B.Com {label} पुराने प्रश्नपत्र',f'DAVV B.Com {label} के पुराने प्रश्नपत्र, विषय के हिसाब से।',body,f'https://gyaan-saathi.github.io/papers/bcom/{sk}/'))
        for subj,ps in subs.items():
            d=f'{ROOT}/bcom/{sk}/{slug(subj)}'; os.makedirs(d,exist_ok=True)
            byu={}
            for x in ps: byu.setdefault(str(x['unit']),[]).append(x)
            blocks=[]
            for u in sorted(byu,key=lambda u:(u[:1],int(u[-1]) if u and u[-1].isdigit() else 0)):
                items=[]
                for x in sorted(byu[u],key=lambda x:(str(x['session']),x['paper'])):
                    badges=f'<span class="badge">{esc(x["session"] or "सत्र स्पष्ट नहीं")}</span>'
                    if x.get('supp'): badges+='<span class="badge supp">अनुपूरक</span>'
                    items.append(f'<div class="row"><span class="name">{esc(x["paper"])}</span>{badges}<span class="acts"><a class="button" href="/papers/{esc(x["file"])}" target="_blank" rel="noopener">PDF</a><a class="button secondary" href="{esc(x["src"])}" target="_blank" rel="noopener nofollow">स्रोत</a></span></div>')
                blocks.append(f'<div class="subject-block"><div class="subject-head"><h3>{esc(ulabel("BCOM",u))}</h3><span>{len(byu[u])} पत्र</span></div>{"".join(items)}</div>')
            body=f'''<header class="head"><p class="eyebrow">DAVV · B.COM · {esc(label)} · {esc(subj)}</p>
<h1>{esc(subj)} — पुराने प्रश्नपत्र</h1>
<p class="intro">B.Com {esc(subj)}, {esc(label)}। हर पत्र के साथ उसका स्रोत भी दिया है।</p>
<div class="head-meta"><span>{len(ps)} पत्र</span><span>{len(byu)} समूह</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
<p class="notice"><a href="/papers/">सभी कोर्स</a> → <a href="/papers/bcom/">B.Com</a> → <a href="/papers/bcom/{sk}/">{esc(label)}</a> → {esc(subj)}</p>
{NOTICE}
<section class="section"><div class="list">{''.join(blocks)}</div></section>{study_block("BCOM",sk,subj)}'''
            open(d+'/index.html','w').write(page(f'Gyaan Saathi | DAVV B.Com {subj} पुराने प्रश्नपत्र',f'DAVV B.Com {subj} के {len(ps)} पुराने प्रश्नपत्र, स्रोत के लिंक के साथ।',body,f'https://gyaan-saathi.github.io/papers/bcom/{sk}/{slug(subj)}/'))
    print('bcom done')

# ---------- B.Sc: course -> stream -> subject ----------
STREAMS2=[('varshik','वार्षिक (1st–3rd वर्ष)'),('semester','सेमेस्टर (1st–6th सेमेस्टर)')]
bp=by.get('BSC',{})
if bp:
    st={}
    for subj,ps in bp.items():
        for x in ps: st.setdefault(x.get('stream','semester'),{}).setdefault(subj,[]).append(x)
    os.makedirs(f'{ROOT}/bsc',exist_ok=True)
    cards=[]
    for sk,label in STREAMS2:
        subs=st.get(sk,{}); n=sum(len(v) for v in subs.values())
        if not n: continue
        cards.append(f'<a class="card course-card" href="/papers/bsc/{sk}/"><h3>{esc(label)}</h3><p>{len(subs)} विषय · {n} पत्र</p><span>खोलें</span></a>')
    body=f'''<header class="head"><p class="eyebrow">DAVV · B.COM · PREVIOUS YEAR PAPERS</p>
<h1>B.Sc के पुराने प्रश्नपत्र</h1>
<p class="intro">B.Sc के दोनों स्ट्रीम अलग रखे हैं — वार्षिक और सेमेस्टर। स्ट्रीम चुनें, फिर विषय। विषय का नाम पत्र पर छपे नाम से लिया है; जो पत्र किसी विषय में साफ़ नहीं बैठे वे «अन्य / मिश्रित» में हैं।</p>
<div class="head-meta"><span>{sum(len(v) for v in bp.values())} पत्र</span><span>{len(bp)} विषय</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
<p class="notice"><a href="/papers/">← सभी कोर्स</a></p>
{NOTICE}
<section class="section"><div class="section-head"><h2>स्ट्रीम चुनें</h2><p>वार्षिक और सेमेस्टर अलग</p></div><div class="course-grid">{''.join(cards)}</div></section>'''
    open(f'{ROOT}/bsc/index.html','w').write(page('Gyaan Saathi | DAVV B.Sc पुराने प्रश्नपत्र','DAVV B.Sc के पुराने प्रश्नपत्र — वार्षिक और सेमेस्टर स्ट्रीम अलग, हर विषय का अपना फ़ोल्डर।',body,'https://gyaan-saathi.github.io/papers/bsc/'))
    for sk,label in STREAMS2:
        subs=st.get(sk,{})
        if not subs: continue
        os.makedirs(f'{ROOT}/bsc/{sk}',exist_ok=True)
        rows=[]
        for subj in sorted(subs):
            ps=subs[subj]
            rows.append(f'<a class="card course-card" href="/papers/bsc/{sk}/{slug(subj)}/"><h3>{esc(subj)}</h3><p>{len(ps)} पत्र · {len(set(str(x["session"]) for x in ps))} सत्र</p><span>{", ".join(sorted(set(ulabel("BCOM",x["unit"]) for x in ps)))}</span></a>')
        us=sorted(set(str(x['unit']) for v in subs.values() for x in v),key=lambda u:(u[:1],int(u[-1]) if u and u[-1].isdigit() else 0))
        th=''.join(f'<th>{esc(ulabel("BCOM",u))}</th>' for u in us)
        trs=[]
        for subj in sorted(subs):
            cnt={u:sum(1 for x in subs[subj] if str(x['unit'])==u) for u in us}
            tds=''.join(f'<td class="{"zero" if c==0 else ""}">{c if c else "—"}</td>' for c in cnt.values())
            trs.append(f'<tr><td><a href="/papers/bsc/{sk}/{slug(subj)}/">{esc(subj)}</a></td>{tds}{STD("BSC",subj)}</tr>')
        body=f'''<header class="head"><p class="eyebrow">DAVV · B.COM · {esc(label)}</p>
<h1>B.Sc — {esc(label)}</h1>
<p class="intro">विषय चुनें। हर पत्र के साथ उसका स्रोत भी दिया है।</p>
<div class="head-meta"><span>{len(subs)} विषय</span><span>{sum(len(v) for v in subs.values())} पत्र</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
<p class="notice"><a href="/papers/">सभी कोर्स</a> → <a href="/papers/bsc/">B.Sc</a> → {esc(label)}</p>
{NOTICE}
<section class="section"><div class="section-head"><h2>विषय</h2><p>{esc(label)}</p></div><div class="course-grid">{''.join(rows)}</div></section>
<section class="section"><div class="section-head"><h2>कवरेज</h2><p>विषय × वर्ष/सेमेस्टर</p></div>
<p class="hint">«—» = उस विषय का उस वर्ष/सेमेस्टर का कोई पत्र सार्वजनिक रूप से नहीं मिला। जहाँ पत्र के अपने हेडर में विषय का नाम नहीं छपा, वहाँ स्रोत की विषय-सूची से विषय लिया गया है।</p>
<div class="table-wrap"><table class="coverage"><thead><tr><th>विषय</th>{th}{STH}</tr></thead><tbody>{''.join(trs)}</tbody></table></div></section>'''
        open(f'{ROOT}/bsc/{sk}/index.html','w').write(page(f'Gyaan Saathi | DAVV B.Sc {label} पुराने प्रश्नपत्र',f'DAVV B.Sc {label} के पुराने प्रश्नपत्र, विषय के हिसाब से।',body,f'https://gyaan-saathi.github.io/papers/bsc/{sk}/'))
        for subj,ps in subs.items():
            d=f'{ROOT}/bsc/{sk}/{slug(subj)}'; os.makedirs(d,exist_ok=True)
            byu={}
            for x in ps: byu.setdefault(str(x['unit']),[]).append(x)
            blocks=[]
            for u in sorted(byu,key=lambda u:(u[:1],int(u[-1]) if u and u[-1].isdigit() else 0)):
                items=[]
                for x in sorted(byu[u],key=lambda x:(str(x['session']),x['paper'])):
                    badges=f'<span class="badge">{esc(x["session"] or "सत्र स्पष्ट नहीं")}</span>'
                    if x.get('supp'): badges+='<span class="badge supp">अनुपूरक</span>'
                    items.append(f'<div class="row"><span class="name">{esc(x["paper"])}</span>{badges}<span class="acts"><a class="button" href="/papers/{esc(x["file"])}" target="_blank" rel="noopener">PDF</a><a class="button secondary" href="{esc(x["src"])}" target="_blank" rel="noopener nofollow">स्रोत</a></span></div>')
                blocks.append(f'<div class="subject-block"><div class="subject-head"><h3>{esc(ulabel("BCOM",u))}</h3><span>{len(byu[u])} पत्र</span></div>{"".join(items)}</div>')
            body=f'''<header class="head"><p class="eyebrow">DAVV · B.COM · {esc(label)} · {esc(subj)}</p>
<h1>{esc(subj)} — पुराने प्रश्नपत्र</h1>
<p class="intro">B.Sc {esc(subj)}, {esc(label)}। हर पत्र के साथ उसका स्रोत भी दिया है।</p>
<div class="head-meta"><span>{len(ps)} पत्र</span><span>{len(byu)} समूह</span><span>मुफ़्त</span></div>
<div class="head-contact"><strong>Lucky</strong><span>WhatsApp: <a href="https://wa.me/918120317123">+91 81203 17123</a></span><span>Instagram: <a href="https://www.instagram.com/gyaan_sadhi_" rel="noopener">@gyaan_sadhi_</a></span><span>Gmail: <a href="mailto:luckymuramkar@gmail.com">luckymuramkar@gmail.com</a></span><p class="credit">Created by Meera</p></div></header>
<p class="notice"><a href="/papers/">सभी कोर्स</a> → <a href="/papers/bsc/">B.Sc</a> → <a href="/papers/bsc/{sk}/">{esc(label)}</a> → {esc(subj)}</p>
{NOTICE}
<section class="section"><div class="list">{''.join(blocks)}</div></section>{study_block("BSC",sk,subj)}'''
            open(d+'/index.html','w').write(page(f'Gyaan Saathi | DAVV B.Sc {subj} पुराने प्रश्नपत्र',f'DAVV B.Sc {subj} के {len(ps)} पुराने प्रश्नपत्र, स्रोत के लिंक के साथ।',body,f'https://gyaan-saathi.github.io/papers/bsc/{sk}/{slug(subj)}/'))
    print('bsc done')
