"""Educational classifier trained on synthetic phrases, not patient records."""
import json, math, re
from collections import Counter
from pathlib import Path
TRAIN = {
 "sleep": ["slept badly", "hours of sleep", "woke up repeatedly", "نمت قليلا", "ساعات النوم", "صحيت كتير"],
 "pain": ["abdominal pain", "stomach cramps", "belly hurts", "وجع البطن", "مغص شديد", "ألم المعدة"],
 "fatigue": ["felt tired", "low energy", "exhausted today", "تعب شديد", "إرهاق اليوم", "حاسس بتعب"],
 "stress": ["felt stressed", "anxious today", "under pressure", "توتر شديد", "قلق اليوم", "ضغط نفسي"]
}
TEST = {"sleep":["sleep badly","نمت ساعات"],"pain":["stomach pain","ألم البطن"],"fatigue":["tired today","تعب اليوم"],"stress":["felt anxious","توتر اليوم"]}
def tokens(s): return re.findall(r"[^\W\d_]+",s.lower())
counts={k:Counter(t for s in v for t in tokens(s)) for k,v in TRAIN.items()}
vocab=sorted(set().union(*(set(c) for c in counts.values())))
def predict(s):
    ts=[t for t in tokens(s) if t in vocab]
    if not ts:return None
    scores={k:sum(math.log((c[t]+1)/(sum(c.values())+len(vocab))) for t in ts) for k,c in counts.items()}
    ordered=sorted(scores,key=scores.get,reverse=True)
    return ordered[0] if scores[ordered[0]]>scores[ordered[1]] else None
results=[{"expected":k,"text":s,"predicted":predict(s)} for k,v in TEST.items() for s in v]
out={"training_examples":sum(map(len,TRAIN.values())),"evaluation_examples":len(results),"correct":sum(r["expected"]==r["predicted"] for r in results),"results":results,"limitations":"Tiny synthetic dataset; overlapping vocabulary; not clinical validation."}
print(json.dumps(out,ensure_ascii=False,indent=2))
Path(__file__).with_name("model.json").write_text(json.dumps({"counts":counts,"vocabulary":vocab},ensure_ascii=False),encoding="utf-8")
