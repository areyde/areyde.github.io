"""Pronunciation for the frequency word list.

Order: official HSK 3.0 pinyin, then HSK 2.0, then CC-CEDICT, using the same
dictionary entry the meaning came from (gloss.py). Words whose meaning was put
together from parts ("≈") get their pinyin put together from the same parts.
"""
import sys, json, re, unicodedata
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gloss as G

MARKS = {'a': 'āáǎà', 'e': 'ēéěè', 'i': 'īíǐì', 'o': 'ōóǒò', 'u': 'ūúǔù', 'ü': 'ǖǘǚǜ'}

def mark(syl):
    """'lu:4' -> 'lǜ', 'ma5' -> 'ma', 'Bei3' -> 'Běi'."""
    m = re.fullmatch(r'([A-Za-zü:]+?)([1-5])?', syl)
    if not m:
        return None
    base, tone = m.group(1), int(m.group(2) or 5)
    cap = base[:1].isupper()
    b = base.lower().replace('u:', 'ü').replace('v', 'ü')
    if tone != 5:
        if 'a' in b: i = b.index('a')
        elif 'e' in b: i = b.index('e')
        elif 'ou' in b: i = b.index('o')
        else:
            vs = [k for k, c in enumerate(b) if c in 'iouü']
            if not vs: return None
            i = vs[-1]
        b = b[:i] + MARKS[b[i]][tone - 1] + b[i + 1:]
    return b[:1].upper() + b[1:] if cap else b

def tone_of(syl):
    m = re.search(r'([1-5])$', syl)
    return int(m.group(1)) if m else 5

NO_YI_SANDHI = set('月号日楼层〇零一二三四五六七八九十百千万亿')

def from_ced(raw, word):
    """CEDICT 'bu4 ke4 qi5' -> 'búkèqi' (joined, 一/不 tone change, apostrophes)."""
    raw = raw.replace(' - ', ' ').replace(',', ' , ').replace('·', ' · ')
    syls = raw.split()
    chars = [c for c in word]
    out = []
    ci = 0  # index into word characters, to know which syllable is 一/不
    for k, s in enumerate(syls):
        if s in (',', '·'):
            out.append(s); continue
        if s.lower() in ('r5', 'r'):            # erhua: attach to previous syllable
            if out: out[-1] = out[-1] + 'r'
            ci += 1
            continue
        nxt = next((x for x in syls[k + 1:] if x not in (',', '·')), None)
        ch = chars[ci] if ci < len(chars) else ''
        t = tone_of(s)
        if nxt and ch == '不' and s.lower().startswith('bu') and tone_of(nxt) == 4:
            s = 'bu2'
        elif (nxt and ch == '一' and s.lower().startswith('yi') and t == 1 and ci == 0
              and (ci + 1 < len(chars) and chars[ci + 1] not in NO_YI_SANDHI)):
            s = 'yi2' if tone_of(nxt) == 4 else 'yi4'
        p = mark(s)
        if p is None:
            return None
        out.append(p)
        ci += 1
    # join: a capitalised syllable after the first starts a new word (names);
    # commas/dots become separators
    res = ''
    for k, p in enumerate(out):
        if p == ',': res += ','; continue
        if p == '·': res += ' · '; continue
        if res and res[-1] == ',':
            res += ' '
        elif res and not res.endswith(' ') and p[:1].isupper():
            res += ' '
        elif res and not res.endswith(' ') and p[:1].lower() in 'aāáǎàoōóǒòeēéěè':
            res += "'"
        res += p
    return unicodedata.normalize('NFC', res.strip())

def entry(word):
    es = G.BY.get(word)
    if not es:
        return None
    return sorted(es, key=G.rank)[0]

def ced_pinyin(word):
    e = entry(word)
    return from_ced(e['pinyin'], word) if e else None

GRAM_PY = {'们': 'men', '的': 'de', '了': 'le', '着': 'zhe', '过': 'guò', '地': 'de', '性': 'xìng', '化': 'huà',
           '者': 'zhě', '家': 'jiā', '员': 'yuán', '式': 'shì', '上': 'shàng', '中': 'zhōng', '里': 'lǐ',
           '下': 'xià', '后': 'hòu', '前': 'qián', '不': 'bù', '很': 'hěn', '都': 'dōu', '也': 'yě', '在': 'zài',
           '和': 'hé', '与': 'yǔ', '是': 'shì', '有': 'yǒu', '没': 'méi', '个': 'gè', '一': 'yī', '这': 'zhè',
           '那': 'nà', '被': 'bèi', '把': 'bǎ', '将': 'jiāng', '要': 'yào', '会': 'huì', '能': 'néng', '可': 'kě',
           '说': 'shuō', '大': 'dà', '小': 'xiǎo', '多': 'duō', '新': 'xīn', '老': 'lǎo', '好': 'hǎo', '第': 'dì',
           '次': 'cì', '年': 'nián', '月': 'yuè', '日': 'rì', '人': 'rén', '国': 'guó', '市': 'shì', '省': 'shěng',
           '县': 'xiàn', '区': 'qū'}
assert set(GRAM_PY) == set(k for k in G.GRAM if len(k) == 1), set(G.GRAM) ^ set(GRAM_PY)

def segments(word):
    """Same segmentation as gloss.compose()."""
    i = 0; segs = []
    while i < len(word):
        for j in range(len(word), i, -1):
            if word[i:j] in G.BY or (j - i == 1 and word[i] in G.GRAM):
                segs.append(word[i:j]); i = j; break
        else:
            return None
    return segs

def composed_pinyin(word):
    segs = segments(word)
    if not segs: return None
    parts = []
    for s in segs:
        if len(s) == 1:
            p = GRAM_PY.get(s)
        else:
            e = entry(s)
            p = from_ced(e['pinyin'], s) if e else None
        if p is None: return None
        parts.append(p)
    res = parts[0]
    for k, p in enumerate(parts[1:], 1):
        if p[:1].isupper() or parts[k - 1][:1].isupper(): res += ' '   # keep names apart
        elif p[:1].lower() in 'aāáǎàoōóǒòeēéěè': res += "'"
        res += p
    return res

if __name__ == '__main__':
    tests = {'不客气': 'bú kèqi', '北京': 'Běijīng', '女儿': "nǚ'ér", '一下儿': 'yíxiàr', '一起': 'yìqǐ',
             '一月': 'yīyuè', '玩儿': 'wánr', '毛泽东': 'Máo Zédōng', '绿色': 'lǜsè', '没有': 'méiyǒu',
             '东西': 'dōngxi', '不过': 'búguò', '第一': 'dìyī', '统一': 'tǒngyī'}
    for w, exp in tests.items():
        print(w, ced_pinyin(w), '| expected', exp)
