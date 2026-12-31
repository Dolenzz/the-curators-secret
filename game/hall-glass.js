"use strict";
// Enamel roundels for the Hall. The artwork uses a 200-unit dial, centred at the origin.
// Each copy gets its own fragment IDs, including the small copies set into the room.
const hallEnamel=(()=>{
 let serial=0;
 const mirror=art=>art+'<g transform="scale(-1 1)">'+art+'</g>';
 const path=(d,c='none',w=2.3,ink='#392024')=>'<path d="'+d+'" fill="'+c+'" stroke="'+ink+'" stroke-width="'+w+'"/>';
 const dot=(x,y,r,c,s='none',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
 const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const rotate=(angle,body)=>'<g transform="rotate('+angle+')">'+body+'</g>';
 const gold='#f8be49',light='#ffe59a',dark='#301d27',cream='#fff1ba';
 const sun=()=>many(16,i=>rotate(i*22.5,path('M0 -79L-5 -53 0 -39 5 -53Z',i%2?'#246e77':'#36928c',1.2,'#112938')));
 function subject(i){
 switch(i){
 case 0:return path('M-3 64L-5 -9H4L3 63Z','#88b746')+
 mirror(path('M0 65Q-39 63 -51 0Q-9 19 0 65Z','#418b50')+path('M0 64Q-8 38 -43 10L-23 50Z','#acc04c',1.5))+
 path('M0 8C-31 6 -26 -37 0 -65C24 -36 34 1 0 8Z','#ff9728')+
 mirror(path('M0 7Q-44 6 -39 -53Q-5 -36 0 -2Z','#c42c35')+path('M-34 -45Q-31 -12 0 1Q-14 -33 -34 -45Z','#ff6953',1.6))+
 path('M0 9Q-28 -5 0 -41Q28 -5 0 9Z','#eb3c32')+path('M0 -36Q-10 -19 0 4Z','#ffc45b',1);
 case 1:return '<g transform="rotate(18)">'+mirror(path('M0 -68C-22 -67 -9 -40 -18 -44C-40 -58 -41 -33 -30 -25C-17 -13 -28 -20 -38 -23C-64 -26 -55 -4 -32 6C-12 18 -38 3 -41 18Q-42 33 0 48Z','#de6523')+
 path('M0 -66L-5 -36 -28 -43 -8 -20 -39 -18 -7 8 -33 16 0 42Z','#ffb02e',1.3)+
 path('M0 37L-33 15M0 13L-47 -14M0 -16L-31 -39','none',2))+
 path('M-2 -60L-4 64H4L1 -60Z',light,1.6)+'</g>';
 case 2:return mirror(path('M-6 -14Q-22 -49 -69 -39Q-69 7 -34 10Q-55 29 -28 42L-32 56 -18 43Q-3 38 -5 9Z',dark)+
 path('M-8 1Q-17 -36 -62 -34L-34 -9 -51 -7 -29 5Z',gold)+
 path('M-7 7L-29 10Q-44 35 -20 36L-17 22 -10 30Z','#ff9826')+
 path('M-10 -2L-44 -27M-16 -11L-26 -27M-9 7L-27 31M-35 -9L-8 0M0 -18Q-10 -38 -16 -45')+
 many(6,j=>dot(-32-j*5.4,-35+j*j*.93,2.1,light))+dot(-30,22,4,'#7dddd9',dark)+dot(-16,-45,2,light))+
 path('M0 -22Q-12 -18 0 36Q12 -18 0 -22Z','#854429')+dot(0,-18,5,dark);
 case 3:return path('M-41 -45Q0 -72 41 -45L46 27Q0 98 -46 27Z','#bf6e34')+
 path('M-32 -8Q-30 50 0 60Q33 44 32 -8Z','#f0c57e')+
 mirror(path('M-42 -12Q-65 15 -32 49L-17 19Z','#65423d')+path('M-49 -55L-17 -38 0 -42 0 2Q-48 23 -49 -55Z','#8c4832')+
 dot(-21,-15,21,light,dark)+dot(-21,-15,14,'#ff9f23',dark)+dot(-20,-14,9,'#141e29')+dot(-23,-18,3.4,'#fff8ce')+
 path('M-46 -48L-3 -30 -2 -20Z','#f6d296')+
 many(3,j=>path('M-16 '+(13+j*10)+'l5 4 5 -4','none',2,'#8a462d')))+path('M-8 1L0 -7 8 1 0 15Z',gold);
 case 4:return dot(0,-23,37,'#e4ae5144','#f5be56')+path('M-19 -5H19V49H-19Z',cream)+path('M6 -3H18V48H6Z','#db8e38',1)+
 path('M-19 -6H19Q23 22 13 9Q7 2 4 14Q-4 29 -8 3Q-14 -8 -19 9Z','#fff9dd')+
 path('M0 -11Q-30 -20 4 -64Q4 -48 14 -32Q22 -15 0 -11Z','#f98d25')+path('M0 -10Q-11 -19 2 -37Q13 -15 0 -10Z',cream,1)+
 path('M-45 37H45Q33 56 9 54L24 63H-24L-9 54Q-33 56 -45 37Z',gold)+path('M32 37C32 5 61 11 56 30Q54 43 39 42','none',5,gold);
 case 5:return '<g transform="rotate(34)">'+path('M-6 -19H6V59L0 68 -6 59Z',gold)+path('M5 30H28V38H21V47H29V57H5Z',gold)+
 path('M0 59V-10','none',2,cream)+dot(0,-32,26,gold,dark,4)+dot(0,-34,16,'#155660',dark)+
 mirror(dot(-20,-34,4,cream,dark,1))+dot(0,-54,4,cream,dark,1)+path('M-12 0H12V7H-12Z',light)+'</g>';
 case 6:return mirror(path('M-39 -49L-32 -46V49H-39Z',gold))+
 path('M-28 -45C-28 -6 -4 -15 -3 0C-4 15 -28 6 -28 45H28C28 6 4 15 3 0C4 -15 28 -6 28 -45Z','#8bc8be')+
 path('M-23 -29H23Q20 -15 0 -5Q-20 -15 -23 -29ZM-26 44Q-22 33 0 24Q22 33 26 44Z','#ffbc3f',1.3)+path('M0 -6V30','none',2,gold)+
 mirror(path('M-42 -56H0V-45H-42ZM-42 45H0V56H-42Z',gold)+path('M-23 -42L-21 -32','none',3,cream));
 case 7:return dot(22,-32,21,'#f3ad46',dark)+path('M-6 -60V38','none',4,light)+path('M-5 -61L28 -54 -5 -48Z','#d94734')+
 path('M-11 -42Q-26 -12 -55 19L-11 14ZM0 -38L47 18 0 12Z',cream)+path('M-51 18L-12 -18V14ZM0 12L1 -16 35 15Z','#e9a658')+
 path('M-56 25L56 25 36 46H-31Z','#be5524')+path('M-48 30H46','none',3,cream)+
 path('M-58 42Q-43 35 -29 44T0 44T30 44T57 42L44 54Q28 48 14 57T-14 57T-43 55Z','#52acac');
 }
 }
 return (i,installed=true)=>{
 const key='gem'+serial++;
 const grad=(id,c)=>'<linearGradient id="'+key+id+'" x2=".8" y2="1">'+c.map((v,j)=>'<stop offset="'+j/(c.length-1)+'" stop-color="'+v+'"/>').join('')+'</linearGradient>';
 const rim='url(#'+key+'rim)';
 return '<svg class="enamel" viewBox="-102 -102 204 204" aria-hidden="true"><defs>'+grad('rim',['#734120','#ffe7a2','#ad691f','#f3bd62','#75451d','#ffe4a5'])+grad('face',installed?['#064354','#155968','#08222f']:['#112627','#142726','#101b1e'])+
 grad('shine',['#fff6','#fff0','#fff0','#fb61'])+'</defs>'+dot(0,0,99,rim,'#321904',2)+dot(0,0,94,'#472419')+
 dot(0,0,90,rim)+dot(0,0,86,'#482922')+many(32,j=>rotate(j*11.25,dot(0,-84,j%4?2.2:3.8,j%4?'#dfac53':'#ffeeaf')))+dot(0,0,79,'url(#'+key+'face)',gold,1.4)+
 (installed?sun():'')+'<g stroke-linejoin="round" opacity="'+(installed?1:.28)+'">'+subject(i)+'</g>'+dot(0,0,78,'url(#'+key+'shine)')+'</svg>'
 };
})();
