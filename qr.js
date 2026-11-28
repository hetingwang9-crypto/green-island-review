"use strict";
// QR Model 2, version 5-L, byte mode, mask 0. Local and dependency-free.
function greenIslandQR(value) {
  const bytes = new TextEncoder().encode(value);
  if (bytes.length > 106) return null;
  const bits = [];
  function append(num, len) { for (let i=len-1; i>=0; i--) bits.push((num>>i)&1); }
  append(4,4); append(bytes.length,8);
  for (const byte of bytes) append(byte,8);
  append(0, Math.min(4,864-bits.length));
  while(bits.length%8) bits.push(0);
  const data = [];
  for(let i=0;i<bits.length;i+=8) {
    let n=0;for(let j=0;j<8;j++)n=(n<<1)|bits[i+j];data.push(n);
  }
  for(let i=0;data.length<108;i++) data.push(i%2?0x11:0xec);
  function mul(a,b) {
    let r=0;while(b){if(b&1)r^=a;b>>=1;a<<=1;if(a&256)a^=285;}return r;
  }
  let poly=[1], root=1;
  for(let i=0;i<26;i++){
    const next=Array(poly.length+1).fill(0);
    poly.forEach((v,j)=>{next[j]^=v;next[j+1]^=mul(v,root)});
    poly=next;root=mul(root,2);
  }
  const margin=Array(26).fill(0);
  for(const byte of data){
    const factor=byte^margin.shift();margin.push(0);
    for(let j=0;j<26;j++)margin[j]^=mul(poly[j+1],factor);
  }
  const words=data.concat(margin), size=37;
  const m=Array.from({length:size},()=>Array(size).fill(null));
  const put=(x,y,b)=>{if(x>=0&&y>=0&&x<size&&y<size)m[y][x]=!!b};
  for(const [x,y] of [[3,3],[size-4,3],[3,size-4]]) {
    for(let dx=-4;dx<=4;dx++)for(let dy=-4;dy<=4;dy++){
      const d=Math.max(Math.abs(dx),Math.abs(dy)); put(x+dx,y+dy,d!==2&&d!==4);
    }
  }
  for(let i=8;i<size-8;i++){put(i,6,i%2===0);put(6,i,i%2===0)}
  for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++)put(30+dx,30+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  const f=i=>(0x77c4>>i)&1;
  for(let i=0;i<=5;i++)put(8,i,f(i));
  put(8,7,f(6));put(8,8,f(7));put(7,8,f(8));
  for(let i=9;i<=14;i++)put(14-i,8,f(i));
  for(let i=0;i<=7;i++)put(size-1-i,8,f(i));
  for(let i=8;i<=14;i++)put(8,size-15+i,f(i));
  put(8,size-8,1);
  let idx=0;
  for(let col=size-1;col>=1;col-=2){
    if(col===6)col=5;
    const upwards=((col+1)&2)===0;
    for(let i=0;i<size;i++){
      const y=upwards?size-1-i:i;
      for(let j=0;j<2;j++){
        const x=col-j;
        if(m[y][x]!==null)continue;
        const dark=idx<words.length*8?(words[idx>>3]>>(7-idx%8))&1:0;
        put(x,y,dark^((x+y)%2===0));idx++;
      }
    }
  }
  return m;
}
function drawGreenIslandQR(ctx,m,x,y,w){
  const span=m.length+8, step=Math.floor(w/span), offset=Math.floor((w-span*step)/2)+4*step;
  ctx.fillStyle="#fff";ctx.fillRect(x,y,w,w);
  ctx.fillStyle="#0c2d24";
  for(let row=0;row<m.length;row++)for(let col=0;col<m.length;col++)
    if(m[row][col])ctx.fillRect(x+offset+col*step,y+offset+row*step,step,step);
}
