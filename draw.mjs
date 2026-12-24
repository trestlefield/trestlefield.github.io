import {writeFileSync} from 'node:fs'
let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 600">
<defs>
<pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#6595b6" stroke-opacity=".17"/></pattern>
<radialGradient id="fade"><stop offset=".57" stop-color="white"/><stop offset="1" stop-color="black"/></radialGradient>
<mask id="vignette"><ellipse cx="407" cy="300" rx="398" ry="300" fill="url(#fade)"/></mask>
</defs>
<g mask="url(#vignette)"><rect width="760" height="600" fill="url(#grid)"/>`
const round = n=>Math.round(n*10)/10
const pt = ([x,y])=>round(x)+','+round(y)
const line = (points,color,width=1,fill='none')=>{
  svg+='<path d="M'+points.map(pt).join('L')+'" stroke="'+color+'" stroke-width="'+width+'" fill="'+fill+'"/>\n'
}
const blue='#6393b3', light='#cde5fa', aqua='#61e5df', dark='#0c1d2e'
for(let i=0;i<48;i++){
  const points=[]
  for(let x=0;x<=780;x+=5){
    const a=x+i*1.75
    const valley=208*Math.exp(-(((a-395)/168)**2))
    points.push([x,245-x*.29+valley+i*6+Math.sin(a/34)*8+Math.sin((x-i)/14)*2])
  }
  line(points,i%5?'#20445b':'#32657e',.85)
}
// Oblique projection of the deck and tapered lattice piers
const p=(x,y=0,z=0)=>[x+z,340-x*.34+y+z*.51]
const beam=(a,b,c,w=1)=>line([p(...a),p(...b)],c,w)
function pier(x,h,z,c){
  const edge=(y,s)=>[x+s*(9+y*.085),y,z]
  const n=Math.round(h/42)
  for(const s of [-1,1])beam(edge(0,s),edge(h,s),c,3)
  for(let i=0;i<n;i++){
    const y=i*h/n,b=y+h/n
    for(const s of [-1,1])beam(edge(y,s),edge(b,-s),c,1.4)
    beam(edge(b,-1),edge(b,1),c,2)
  }
  for(const s of [-1,1]){
    const [u,v]=p(...edge(h,s))
    line([[u-6,v],[u+6,v-4],[u+7,v+5],[u-7,v+9],[u-6,v]],c,1,dark)
  }
}
for(const [x,h] of [[574,92],[462,192],[350,240],[238,184],[126,86]]){
  pier(x,h,0,blue)
  const n=Math.round(h/42)
  for(let i=0;i<n;i++){
    let a=i*h/n,b=a+h/n
    for(const s of [-1,1]){
      const edge=y=>x+s*(9+y*.085)
      beam([edge(a),a,0],[edge(b),b,68],'#487999',1.4)
      beam([edge(b),b,0],[edge(a),a,68],'#487999',1.4)
      beam([edge(b),b,0],[edge(b),b,68],blue,1.6)
    }
  }
  pier(x,h,68,light)
}
for(const z of [0,68]){
  for(let i=14;i<686;i+=28){
    beam([i,0,z],[i+14,-33,z],z?light:blue,1.7)
    beam([i+14,-33,z],[i+28,0,z],z?light:blue,1.7)
  }
  beam([14,0,z],[686,0,z],z?light:blue,3)
}
line([p(14,-34),p(686,-34),p(686,-34,68),p(14,-34,68),p(14,-34)],light,2,dark)
for(let x=14;x<=686;x+=7)beam([x,-35,4],[x,-35,64],blue,1.3)
for(const z of [0,15,53,68]){
  beam([14,-38,z],[686,-38,z],z===15||z===53?aqua:light,2)
  if(z===0||z===68){
    for(let x=14;x<=686;x+=14)beam([x,-38,z],[x,-53,z],light)
    beam([14,-53,z],[686,-53,z],light,1.3)
  }
}
svg+='</g>'
for(const [x,y,s,label] of [[320,194,-1,'01   DECK'],[525,186,-1,'02   TRUSS'],[418,360,1,'03   PIER']]){
  const v=y+(label.startsWith('03')?135:label.startsWith('02')?-100:-66)
  line([[x,y],[x+52*s,v],[x+135*s,v]],aqua,1)
  svg+=`<circle cx="${x}" cy="${y}" r="8" fill="${dark}" stroke="${aqua}"/><circle cx="${x}" cy="${y}" r="3" fill="${aqua}"/><text x="${x+92*s}" y="${v-10}" fill="${aqua}" text-anchor="middle" font-family="monospace" font-size="14" letter-spacing="1">${label}</text>`
}
writeFileSync('docs/bridge.svg',svg+'</svg>\n')
