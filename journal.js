/* Local rule-based prototype; not a trained AI model. */
(function(root){
function extract(input){
const s=String(input).toLowerCase().replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
const result={};
const sleep=s.match(/(?:slept|sleep|نمت|نوم)\s*(?:for\s*)?(\d+(?:\.\d+)?)\s*(?:hours?|hrs?|ساعة|ساعات)/u);
if(sleep&&Number(sleep[1])<=24)result.sleep=Number(sleep[1]);
for(const [key,pattern] of [['pain',/(?:pain|ألم|وجع|مغص)\s*(?:[:=]|was)?\s*(\d+)\s*\/\s*10/u],['fatigue',/(?:fatigue|تعب|إرهاق)\s*(?:[:=]|was)?\s*(\d+)\s*\/\s*10/u],['stress',/(?:stress|توتر|ضغط)\s*(?:[:=]|was)?\s*(\d+)\s*\/\s*10/u]]){const m=s.match(pattern);if(m&&Number(m[1])<=10)result[key]=Number(m[1]);}
return result;
}
if(typeof module!=='undefined')module.exports={extract};else root.CareJournal={extract};
})(typeof window!=='undefined'?window:globalThis);
