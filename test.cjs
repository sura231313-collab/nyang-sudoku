const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script); // syntax-check complete game script
const names=['shuffle','seeded','makeSolution','countSolutions','makePuzzle','isPeer'];
const ctx=vm.createContext({});
for(const name of names){const line=script.split('\n').find(s=>s.startsWith('function '+name+'('));assert.ok(line,name);vm.runInContext(line,ctx);}
const {makeSolution,makePuzzle,countSolutions,seeded}=ctx;
let total=0;
for(const holes of [34,44,50,55])for(let seed=0;seed<10;seed++){
 const rng=seeded(seed),sol=makeSolution(rng),p=makePuzzle(sol,holes,rng);
 assert.equal(countSolutions(sol),1);assert.equal(countSolutions(p),1);
 assert.ok(p.every((n,i)=>n===0||n===sol[i]));assert.ok(p.filter(n=>!n).length<=holes);
 assert.equal(JSON.stringify(p),JSON.stringify((()=>{const r=seeded(seed);return makePuzzle(makeSolution(r),holes,r)})()));total++;
}
const s=makeSolution(seeded(67)),bad=Array.from(s);bad[1]=bad[0];
assert.equal(countSolutions(bad),0);assert.equal(countSolutions([]),0);assert.equal(countSolutions(Array(81).fill(0),2),2);assert.equal(JSON.stringify(makePuzzle(s,0)),JSON.stringify(s));assert.throws(()=>makePuzzle(s,-1));const empty=Array(81).fill(0);countSolutions(empty);assert.ok(empty.every(x=>x===0));
console.log(`PASS: ${total} generated puzzles; six edge cases; full script syntax. Browser gameplay not tested.`);
