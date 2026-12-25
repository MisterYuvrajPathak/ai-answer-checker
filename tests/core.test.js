const assert=require('assert');const A=require('../js/core.js');
const r=A.analyse('AI always increases income by 300 percent in 30 days. According to a university study, practice helps.');
assert.strictEqual(r.total,2);assert.ok(r.risky>=1);assert.ok(r.confidence<100);
assert.ok(A.checkClaim('This is guaranteed for everyone.').needsSource);
assert.ok(A.oppositeQuestion('It always works.').includes('fail'));
assert.ok(A.checklist(r).includes('verification checklist'));
assert.strictEqual(A.analyse('').total,0);
console.log('ai-answer-checker core tests passed');
