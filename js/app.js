var $=function(id){return document.getElementById(id);};var last=null;
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function run(){last=AiCheck.analyse($('input').value);
 $('score').innerHTML=last.confidence+'<small>/100</small>';$('verdict').textContent=last.verdict;
 $('stats').innerHTML='<div class="stat"><b>'+last.total+'</b><span>claims found</span></div><div class="stat"><b>'+last.risky+'</b><span>need a source</span></div><div class="stat"><b>'+(last.total-last.risky)+'</b><span>look safe</span></div>';
 $('rows').innerHTML=last.claims.map(function(c,i){return '<tr><td>'+(i+1)+'</td><td>'+esc(c.claim)+'</td><td class="'+(c.risk>=50?'bad':c.risk>0?'warn':'good')+'">'+c.risk+'</td><td>'+(c.flags.length?esc(c.flags.join('; '))+'<br><span class="hint">Opposite: '+esc(AiCheck.oppositeQuestion(c.claim))+'</span>':'<span class="good">No flag</span>')+'</td></tr>';}).join('');
 $('out').value=AiCheck.checklist(last);}
$('check').onclick=run;
$('sample').onclick=function(){$('input').value='AI tools always increase income by 300 percent within 30 days. Everyone who posts daily becomes successful because the algorithm rewards consistency. According to a 2025 university study, practice improves retention. This method is guaranteed to work for all creators.';run();};
$('download').onclick=function(){if(!last)run();var blob=new Blob([$('out').value],{type:'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ai-answer-checklist.txt';a.click();};
$('copy').onclick=function(){navigator.clipboard&&navigator.clipboard.writeText($('out').value);};
