"use strict";
const exhibits = [
  {name:"Scarlet Tulip", wing:"The Garden", image:[
    "#.#.#","#####",".###.","..#.#",".###."
  ]},
  {name:"Oak Leaf", wing:"The Garden", image:[
    "....##....","...####...","....##....",".##.##.##.",
    ".########.","..######..","##.####.##",".########.","...####...","....##...."
  ]},
  {name:"Amber Swallowtail", wing:"Butterfly Conservatory", image:[
    '....##...##....','##...#...#...##','####..#.#..####','#####..#..#####','######.#.######',
    '###############','.#############.','..###########..','...#########...','..###########..',
    '.#####.#.#####.','.#####.#.#####.','..###..#..###..','..#....#....#..','.#...........#.'
  ]},
  {name:"The Night Watchman", wing:"Birds of the World", image:[
    "..#..............#..","..###..........###..","..#####......#####..","..################..",
    "..#######..#######..","..##....####....##..",".##..##..##..##..##.",".##..##..##..##..##.",
    ".###....####....###.","..#######..#######..","..################..",".##################.",
    ".####.########.####.",".####..######..####.",".####...####...####.","..####..####..####..",
    "...##############...","....############....",".....###....###.....","....####....####...."
  ]},
  {name:"First Light",wing:"Grand Hall",image:[
    "..#..",".##..",".....",".###.",".###."
  ]},
  {name:"The Brass Key",wing:"Grand Hall",image:[
    "...####...","..##..##..","..##..##..","...####...","....##....",
    "....##....","....####..","....##....","....####..",".........."
  ]},
  {name:"Sands of Time",wing:"Grand Hall",image:[
    ".#############.",".#############.",".##.........##.",".#############.",".#.#########.#.",
    ".#..#######..#.",".#...#####...#.",".#....###....#.",".#.#.#.#.#.#.#.",".#..#..#..#..#.",
    ".#.#..###..#.#.",".##..#####..##.","..###########..","..###########..",".#############."
  ]},
  {name:"The Evening Star",wing:"Maritime Hall",image:[
    ".........#..........",".........#####......",".........###........",".........#..........",
    ".......#.#.#........","......##.#.##.......",".....###.#.###......","....####.#.####.....",
    "...#####.#.#####....","..######.#.######...",".#######.#.#######..",".........#..........",
    "....############....","####################",".##################.","..################..",
    "...##############...","....................",".####...####...####.","....####....####...."
  ]}
];
function runs(s){return s.split(/[^#]+/).filter(Boolean).map(v=>v.length)}
function placements([first,...rest],size){
  if(!first)return ['.'.repeat(size)];
  const result=[];
  for(let i=0;i<=size-first-(rest.length?1:0);i++){
    const head='.'.repeat(i)+'#'.repeat(first)+(rest.length?'.':'');
    for(const tail of placements(rest,size-head.length))result.push(head+tail);
  }
  return result;
}
function makeLines(image){
  const n=image.length;
  return Array.from({length:n*2},(_,i)=>{
    const ids=image.map((_,j)=>i<n?i*n+j:j*n+i-n);
    const clue=runs(ids.map(k=>image[Math.floor(k/n)][k%n]).join(''));
    if(!clue.length)clue.push(0);
    return {ids,clue,possible:placements(clue,n),name:(i<n?'Row ':'Column ')+(i%n+1)};
  });
}
function deduction(lines,board){
  for(const line of lines){
    const {ids,possible}=line;
    const left=possible.filter(s=>ids.every((k,j)=>board[k]=='?'||board[k]==s[j]));
    if(!left.length)return {error:line.name};
    for(const [j,k] of ids.entries()){
      if(board[k]=='?' && left.every(s=>s[j]==left[0][j]))
        return {k,mark:left[0][j],line,count:left.length};
    }
  }
}
function stroke(original,n,start,end,mark,axis){
  const result=original.slice();
  if(!axis){
    result[start]=original[start]==mark?'?':original[start]=='?'?mark:original[start];
  }else{
    const step=axis=='x'?1:n;
    for(let k=Math.min(start,end);k<=Math.max(start,end);k+=step)
      if(original[k]=='?')result[k]=mark;
  }
  return result;
}

