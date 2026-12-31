function paintExhibit(index,rows,canvas=document.querySelector('#portrait')){
  const s=6,n=rows.length;
  canvas.width=canvas.height=n*s;
  canvas.className=index===2?'wings':'';
  const ctx=canvas.getContext('2d');
  if(exhibits[index].art)return paintPlate(ctx,exhibits[index].art);
  if(index===2)return butterfly(ctx,rows);
  const inside=(x,y)=>rows[Math.floor(y/s)]?.[Math.floor(x/s)]==='#';
  for(let y=0;y<n*s;y++)for(let x=0;x<n*s;x++){
    if(!inside(x,y))continue;
    const a=x/s,b=y/s,d=Math.abs(a-n/2);
    const rim=!inside(x-1,y)||!inside(x,y-1)||!inside(x+1,y)||!inside(x,y+1);
    let c;
    if(index>=20)c=pigment(index,x,y,n,rim,inside);
    else if(index>=8){
      const shade=(v)=>v[Math.min(3,Math.floor((a+b*.48)*4/n))];
      const leaf=['#bdd85f','#7db64e','#32865a','#17554b'],rose=['#ffe6ac','#ff9b80','#df5461','#962553'];
      const honey=['#fff4ae','#ffcb48','#eb8a2e','#ac4720'],blue=['#cbe9dc','#7bc6cb','#338494','#254567'];
      const bee=b<n*.4?blue:Math.floor(a*1.45)%2?honey:['#513142','#482736','#312235','#201c2a'];
      let palette=[b<3?rose:leaf,blue,leaf,b<5?['#efbc66','#a6582e','#923634','#662330']:blue,
        b>=9?honey:leaf,b>13?leaf:blue,bee,b<5&&a>3?honey:leaf,a>6?rose:blue,b<8?rose:leaf,
        a<11&&b<8?bee:['#d1a2ff','#a283d9','#986aca','#5b467f'],b<8?leaf:rose][index-8];
      c=shade(palette);
      if(rim)c='#352333';
      else if(!inside(x-2,y-2))c=palette[0];
      else if(!inside(x+2,y+2))c=palette[3];
      if(index===13&&b>14&&x%12<2)c='#164345';
      if(index===12&&b>10&&(y%7===0||x%8===0))c='#953f24';
      if(index===17&&Math.hypot(a-5,b-4.5)<2)c='#ffa121';
      if(index===19&&Math.hypot(d-4,b-4.5)<.85)c='#241b32';
      if(index===16&&Math.hypot(a-7,b-3.8)<.42)c='#201929';
    }else if(index===0){
      c=b<2.7?['#9d263b','#d32e39','#ff6751','#ffab56'][Math.min(3,Math.floor((a%1)*4))]:a%1<.5?'#19554a':'#5d973a';
      if(b<2.7&&b>2.3)c='#a82339';
      if(rim)c=b<2.7?'#64172c':'#173d34';
    }else if(index===1){
      c=d<.24||Math.abs((b+d*.62)%2-.8)<.12?'#ffe29c':a<5?'#c64a1d':'#ef8e23';
      if(d>.3&&Math.abs((b+d*.62)%2-1)<.21)c='#a4381b';
      if(rim)c='#6b301b';
    }else if(index>=4){
      const gold=rim?'#67381c':a%1<.26?'#fff3b0':a%1<.62?'#efb844':'#c58127';
      if(index===4){
        c=b<2?(rim?'#c34715':d<.45?'#fff093':'#ff9822'):
          rim?'#77332a':a<2?'#f1b46a':a<3?'#ffe79d':'#b34b32';
      }else if(index===5)c=gold;
      else if(index===6){
        const sand=(b>=3&&b<8&&d<7-b*.65)||(b>=8&&b<13&&d<Math.max(.55,b-9));
        c=b<2||b>=13||d>5.5?gold:sand?(rim?'#964825':(x+y*3)%11<3?'#ffe893':'#ed9c25'):(rim?'#214354':'#86cbcd');
      }else{
        c=b>=18?(rim?'#17516a':'#63c7ce'):b>=12?(rim?'#4a2732':b<13.6?'#eead54':b<15?'#ab4231':'#64353b'):
          b<3&&a>=10?(rim?'#8d2926':'#da3c30'):Math.floor(a)===9?gold:
          rim?'#345269':(a+b*.34)%4<1?'#dba969':'#ffedb6';
      }
    }else{
      c=b>18?'#d98b32':d>5?'#624043':b<10?'#9a5436':'#e6b570';
      if(b>10&&b<18&&Math.floor(b*2)%3===0&&((Math.floor(a*2)+Math.floor(b))%4<2))c='#985238';
      if(b<=10&&Math.hypot(d-4,b-7)<3.1)c='#ffcc69';
      if(rim)c='#40293a';
      if(b>=6&&b<8&&d>=3&&d<5)c=Math.hypot(d-4.3,b-6.55)<.32?'#fffaee':'#16192b';
      if(b>=7.5&&b<9&&d<(9-b)*.7)c='#ef8020';
    }
    ctx.fillStyle=c;ctx.fillRect(x,y,1,1);
  }
}

function butterfly(ctx,rows){for(let y=0;y<90;y++)for(let x=0;x<90;x++){
let u=Math.min(x,89-x),v=y,d=44-u, cell=(i,j)=>rows[Math.floor(j/6)]?.[Math.floor(i/6)]=='#'
if(!cell(u,v))continue
let ink='#241b24',c=ink
let edge=[[2,0],[-2,0],[0,2],[0,-2]].some(([i,j])=>!cell(u+i,v+j))
let r=Math.hypot(d,v-48),angle=Math.atan2(v-48,d),spot=Math.hypot(u-18,v-63)
if(u>=42)c=u==43&&y%6<4?'#bc7232':ink
else if(y>5&&!edge&&u<41){
c=r<15?'#ffe684':r<25?'#ffbd35':r<37?'#f58a18':'#c14a17'
if(Math.abs(Math.sin(angle*8+r*.025))*r<4||Math.abs(y-48)<1.6||r>39)c=ink
if(r>33&&r<38&&Math.sin(angle*16)>.05)c='#ffeaa3'
if(r>40&&r<47&&Math.cos(angle*29)>.25)c='#fff3c2'
if(y>48&&r>26&&r<31)c=Math.sin(angle*19)>.1?'#48b9b9':ink
if(spot<7)c=spot<2?'#ffeac4':spot<4?'#b43820':ink
}
ctx.fillStyle=c;ctx.fillRect(x,y,1,1)}}
