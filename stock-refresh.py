"""Stock refresh: python stock-refresh.py export.xlsx CURRENT_APP_DIRECTORY OUTPUT_DIRECTORY YYYY-MM-DD_HHMM
Use the currently deployed prices.json and gallery.json as the baseline.
Review and commit all three output JSON files together. Do not publish the workbook.
"""
from collections import defaultdict
from decimal import Decimal
from pathlib import Path
import argparse,json,re,zipfile,xml.etree.ElementTree as ET

REV=r'\d{4}-\d{2}-\d{2}_\d{4}'
NS={'x':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}

def parse(path):
    with zipfile.ZipFile(path) as z:
        if len([x for x in z.namelist() if re.fullmatch(r'xl/worksheets/sheet\d+\.xml',x)])!=1:
            raise ValueError('Expected the one-sheet stock report')
        shared=[''.join(t.text or '' for t in si.findall('.//x:t',NS)) for si in ET.fromstring(z.read('xl/sharedStrings.xml'))]
        tree=ET.fromstring(z.read('xl/worksheets/sheet1.xml'))
    vals=[]
    for row in tree.findall('.//x:row',NS):
        cols={}
        for cell in row:
            v=cell.findtext('x:v',None,NS)
            if v is not None:
                col=re.sub(r'\d+','',cell.attrib['r']);cols[col]=shared[int(v)] if cell.get('t')=='s' else v
        if cols: vals.append(cols)
    if len(vals)<7 or vals[3]!={'A':'الكمية','B':'سعر البيع','C':'وصف المادة','D':'رمز المادة'} or vals[-1]!={'B':'المجموع:'} or set(vals[-2])!={'A'}:
        raise ValueError('Unrecognized stock report header or totals')
    out=[]; ids=set(); total=Decimal(0)
    for i,r in enumerate(vals[4:-2],start=5):
        if set(r)!=set('ABCD') or r['D'] in ids: raise ValueError(f'Missing or duplicate data, report row {i}')
        ids.add(r['D']); qty,price=Decimal(r['A']),Decimal(r['B'])
        if not qty.is_finite() or not price.is_finite():raise ValueError(f'Invalid numeric value, report row {i}')
        m=re.search(r'(?<![\d-])(\d{3}-\d{4}(?:-\d+)?)(?!\d)',r['C']);code=m.group(1) if m else ''
        if not m:
            m=re.search(r'(?<![\d-])(\d{4})-(\d{3})(?!\d)',r['C']);code=m[2]+'-'+m[1] if m else ''
        name=' '.join((r['C'][:m.start()]+' '+r['C'][m.end():] if m else r['C']).split())
        if not name: raise ValueError(f'Missing description, report row {i}')
        total+=qty;out.append([code,name,qty,price])
    if abs(total-Decimal(vals[-2]['A']))>=Decimal('.000001'):raise ValueError('Stock quantities do not reconcile to the report total')
    return out

def group(rows):
    g=defaultdict(dict)
    for code,name,qty,price in rows:
        m=re.fullmatch(r'(\d{3}-\d{3,4})(?:-\d+)?',code)
        if not m:continue
        c=m[1];k=(code,' '.join(name.split()))
        if k in g[c]:raise ValueError(f'Duplicate stock variant for code {c}')
        g[c][k]=qty
    return g

def movement(before,after):
    a,b=map(group,(before,after)); out=[];excluded=[]
    for code in a.keys() & b.keys():
        old,new=a[code],b[code]
        if old.keys()!=new.keys() or any(q<0 or q!=int(q) for q in [*old.values(),*new.values()]):
            excluded.append(code);continue
        drop=int(sum(old.values())-sum(new.values()))
        if drop>0:
            name=max(new,key=lambda k:(old[k]-new[k],new[k],k))[1]
            out.append(dict(code=code,drop=drop,name=name))
    return sorted(out,key=lambda x:(-x['drop'],x['code']))[:20],sorted(excluded)

def write(path,obj):
    path.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'),default=lambda x:int(x) if x==int(x) else float(x))+'\n')

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('xlsx',type=Path);p.add_argument('baseline',type=Path);p.add_argument('destination',type=Path);p.add_argument('revision');a=p.parse_args()
    a.destination.mkdir(parents=True,exist_ok=True);dest=[a.destination/f for f in ('prices.json','gallery.json','stock-movement.json')]
    if any(f.exists() for f in dest):raise ValueError('Use an empty staging directory; no baseline file is overwritten')
    s=(a.baseline/'gallery.json').read_text();g=json.loads(s);rev=g['updated']
    if not re.fullmatch(REV,rev) or not re.fullmatch(REV,a.revision) or rev>=a.revision:raise ValueError('Check that the revision is newer than the current app snapshot')
    before=json.loads((a.baseline/'prices.json').read_text(),parse_float=Decimal);after=parse(a.xlsx)
    rank,skipped=movement(before,after)
    html,ct=re.subn(r'("updated"\s*:\s*")'+re.escape(rev)+r'(")',lambda m:m[1]+a.revision+m[2],s)
    if ct!=1 or json.loads(html)!=dict(g,updated=a.revision):raise ValueError('Gallery cache marker not uniquely located')
    write(dest[0],after);dest[1].write_text(html);write(dest[2],{'from':rev,'to':a.revision,'items':rank})
    print(f'Inventory: {len(before)} -> {len(after)} rows; {len(rank)} ranked model codes; {len(skipped)} excluded from comparison for changed variants/unsupported quantities')

if __name__=='__main__':main()
