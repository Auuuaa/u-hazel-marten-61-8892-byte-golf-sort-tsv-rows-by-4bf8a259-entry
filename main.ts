import{readFileSync as r}from'fs'
let p=n=>(''+n).padStart(4,0),k=x=>(x.split('\t')[1]||'').replace(/^-?\d+|\d+/g,m=>{let n=m[0]=='-';m=m.replace(/^-?0+/,'');return n&&m?'-'+p(9999-m.length)+m.replace(/\d/g,c=>9-c):p(m.length)+m}),s=r(0,'utf8').split(/\r?\n/)
s.at(-1)||s.pop()
s.sort((a,b)=>(a=k(a))<(b=k(b))?-1:a>b).forEach(x=>console.log(x))
