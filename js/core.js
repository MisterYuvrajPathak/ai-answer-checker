(function(root){'use strict';
function splitClaims(text){return String(text||'').replace(/\s+/g,' ').split(/(?<=[.!?])\s+/).map(function(s){return s.trim();}).filter(function(s){return s.length>12;});}
var NUM=/\b\d+(\.\d+)?\s*(%|percent|crore|lakh|million|billion|days?|years?|months?|hours?|rs|inr|usd|\$)?\b/i;
var ABS=/\b(always|never|everyone|nobody|guaranteed|100%|proven|best|fastest|first|only|all|none)\b/i;
var SRC=/\b(according to|study|research|report|survey|data|source|published|journal|university)\b/i;
var CAUSE=/\b(because|therefore|causes?|leads to|results in|due to)\b/i;
function checkClaim(c){var flags=[];var risk=0;
 if(NUM.test(c)){flags.push('number needs a source');risk+=30;}
 if(ABS.test(c)){flags.push('absolute word, test the opposite');risk+=25;}
 if(CAUSE.test(c)){flags.push('cause claim, check the mechanism');risk+=20;}
 if(!SRC.test(c)&&(NUM.test(c)||ABS.test(c))){flags.push('no source named');risk+=15;}
 if(c.length>180){flags.push('long claim, split it before trusting it');risk+=10;}
 return {claim:c,flags:flags,risk:Math.min(100,risk),needsSource:flags.length>0};}
function oppositeQuestion(c){var t=c.replace(/[.!?]+$/,'');
 if(/\balways\b/i.test(t))return 'When does this fail? Name one real case where it does not hold.';
 if(/\bnever\b/i.test(t))return 'Has this happened even once? Search for a single counterexample.';
 if(NUM.test(t))return 'Where did this number come from, who measured it, and when?';
 if(CAUSE.test(t))return 'What else could explain this result without that cause?';
 return 'What would prove the opposite of: "'+t.slice(0,90)+'"?';}
function analyse(text){var claims=splitClaims(text).map(checkClaim);
 var risky=claims.filter(function(c){return c.needsSource;}).length;
 var avg=claims.length?claims.reduce(function(a,c){return a+c.risk;},0)/claims.length:0;
 var confidence=claims.length?Math.max(0,Math.min(100,Math.round(100-avg))):0;
 return {claims:claims,total:claims.length,risky:risky,confidence:confidence,
  verdict:!claims.length?'Paste an AI answer first.':confidence>=75?'Mostly safe to use, still spot check the flagged claims.':confidence>=45?'Use with care. Verify every flagged claim before you publish or act.':'Do not trust this as written. Most claims need a source or an opposite test.'};}
function checklist(result){var lines=['AI answer verification checklist','Confidence: '+result.confidence+'/100, claims: '+result.total+', flagged: '+result.risky,''];
 result.claims.forEach(function(c,i){lines.push((c.needsSource?'[ ]':'[x]')+' Claim '+(i+1)+': '+c.claim);
  c.flags.forEach(function(f){lines.push('    - '+f);});
  if(c.needsSource)lines.push('    Opposite test: '+oppositeQuestion(c.claim));});
 lines.push('','Rule: an AI yes is not proof. A source you can open is.');
 return lines.join('\n');}
var api={splitClaims:splitClaims,checkClaim:checkClaim,oppositeQuestion:oppositeQuestion,analyse:analyse,checklist:checklist};
if(typeof module!=='undefined'&&module.exports)module.exports=api;root.AiCheck=api;})(typeof window!=='undefined'?window:globalThis);
