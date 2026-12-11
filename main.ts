f=require('fs'),i=f.readdirSync('/input')[0],o=f.readFileSync('/input/'+i,'utf8').trim().split('\n').slice(1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'),f.mkdirSync('/output',{recursive:true}),f.writeFileSync('/output/'+i.slice(0,-2)+'out',o+'\n')
// RLE: each run -> length + letter
