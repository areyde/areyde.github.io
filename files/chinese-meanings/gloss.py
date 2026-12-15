# Builds short English meanings from CC-CEDICT (npm package @tykok/cedict-dictionary, data/cedict.json).
# gloss2(word) for the frequency list; gloss2(word, pinyin) for HSK lists (matches the reading).
# Used to make the *.tsv files in this folder for the Chinese database (Dec 2026).
import json,re,collections,unicodedata
ced=json.load(open('/tmp/ced/package/data/cedict.json'))
BY=collections.defaultdict(list)
for e in ced: BY[e['simplified']].append(e)
DROP=re.compile(r'^(CL:|old variant of|variant of|also written|also pr\.|see also|see |Taiwan pr\.|erhua variant|used in |pr\. |abbr\. for|surname |\(old\)|\(archaic\)|\(dialect\)|\(literary\) variant)',re.I)
REF=re.compile(r'([^\s\[\],;/|]*\|)?([^\s\[\],;/|]+)\[[^\]]*\]')
def clean(s):
    s=REF.sub(r'\2',s)              # 學校|学校[xue2 xiao4] -> 学校
    s=re.sub(r'\s*\(Tw\)|\s*\(PRC\)','',s)
    s=s.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"')
    return re.sub(r'\s+',' ',s).strip(' ,;')
def senses(e):
    out=[]
    for s in e['english']:
        if DROP.match(s): continue
        c=clean(s)
        if c and c.lower() not in [o.lower() for o in out]: out.append(c)
    return out
def numbered(p):  # tone-marked -> numbered syllable keys, loosely
    p=unicodedata.normalize('NFD',p.lower()); tones={'̄':'1','́':'2','̌':'3','̀':'4'}
    t=''.join(tones.get(c,'') for c in p)
    base=''.join(c for c in p if c not in tones and c.isalpha()).replace('ü','v')
    return base,t
def ced_key(p):
    syl=p.lower().replace('u:','v').split()
    return ''.join(re.sub(r'\d','',s) for s in syl), ''.join(re.sub(r'\D','',s).replace('5','') for s in syl)
def rank(e):
    return (e['pinyin'][:1].isupper(), not senses(e), -len(senses(e)))
def pick(word,py=None):
    es=BY.get(word)
    if not es: return None
    if py:
        b,t=numbered(py.split(' / ')[0])
        m=[e for e in es if ced_key(e['pinyin'])==(b,t)] or [e for e in es if ced_key(e['pinyin'])[0]==b]
        if m: es=m
    es=sorted(es,key=rank)
    s=senses(es[0])
    if not s:  # only cross-references: follow "variant of X"
        for x in es[0]['english']:
            m=REF.search(x)
            if m and m.group(2)!=word:
                r=pick(m.group(2)); 
                if r: return r
        s=[clean(x) for x in es[0]['english']]
    return s
def short(s,maxn=3,maxlen=70):
    out=[]
    for x in s:
        if len(x)>45 and out: continue
        if len('; '.join(out+[x]))>maxlen and out: break
        out.append(x)
        if len(out)==maxn: break
    return '; '.join(out)
def gloss(word,py=None):
    s=pick(word,py)
    return short(s) if s else ''
GRAM={'们':'(pl.)','的':"('s)",'了':'(done)','着':'(-ing)','过':'(ever)','地':'(-ly)','性':'(-ness)','化':'(-ize)','者':'(-er)','家':'(-ist)','员':'(member)','式':'(style)','上':'(on)','中':'(in)','里':'(in)','下':'(under)','后':'(after)','前':'(before)','不':'not','很':'very','都':'all','也':'also','在':'at','和':'and','与':'and','是':'is','有':'have','没':'not','个':'(measure)','一':'one','这':'this','那':'that','被':'(passive)','把':'(object)','将':'will','要':'want; will','会':'can; will','能':'can','可':'can','说':'say','大':'big','小':'small','多':'many','新':'new','老':'old','好':'good','第':'(ordinal)','次':'time(s)','年':'year','月':'month','日':'day','人':'person','国':'country','市':'city','省':'province','县':'county','区':'district','公司':'company'}
def first(w):
    s=pick(w)
    if not s: return None
    x=re.split(r'[;,:]',s[0])[0].strip()
    return x if len(x)<=25 else x[:25].rsplit(' ',1)[0]
def compose(word):
    i=0;segs=[]
    while i<len(word):
        for j in range(len(word),i,-1):
            if word[i:j] in BY or (j-i==1 and word[i] in GRAM):
                segs.append(word[i:j]); i=j; break
        else: return None
    if len(segs)<2: return None
    singles=[s for s in segs if len(s)==1 and s not in GRAM]
    if singles: return None          # a lone character we can't reliably gloss -> leave blank
    parts=[GRAM.get(s) if len(s)==1 else first(s) for s in segs]
    if any(p is None for p in parts): return None
    return '≈ '+' + '.join(parts)
def gloss2(word,py=None):
    if py and ' / ' in py:
        return ' / '.join(filter(None,(gloss(word,p) for p in py.split(' / '))))
    g=gloss(word,py)
    if g:
        if len(g)>70: g=g[:68].rsplit(' ',1)[0].rstrip(',;:')+'…'
        return g
    return compose(word) or ''
