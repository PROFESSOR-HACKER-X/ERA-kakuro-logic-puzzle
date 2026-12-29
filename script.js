const PUZZLES=[
{name:'Warm Up',cells:[
[null,{down:11},{down:15},{down:19}],
[{right:9},1,2,6],
[{right:12},3,5,4],
[{right:24},7,8,9]]},
{name:'Cross Sums',cells:[
[null,{down:14},{down:13},{down:18},{down:12}],
[{right:20},3,8,2,7],
[{right:20},6,1,9,4],
[{right:17},5,4,7,1]]}];
let puzzleIndex=0,vals=[],sel=null;
function puzzle(){return PUZZLES[puzzleIndex]}
function load(i){puzzleIndex=i;vals=puzzle().cells.map(r=>r.map(v=>typeof v==='number'?0:null));sel=null;render();
 document.getElementById('msg').textContent=puzzle().name+': fill every white cell with digits 1-9.'}
function runs(){const cells=puzzle().cells,out=[];
 cells.forEach((row,r)=>row.forEach((cell,co)=>{if(!cell||typeof cell==='number')return;
  if(cell.right){const list=[];for(let j=co+1;j<row.length&&typeof row[j]==='number';j++)list.push([r,j]);out.push({sum:cell.right,list})}
  if(cell.down){const list=[];for(let i=r+1;i<cells.length&&typeof cells[i][co]==='number';i++)list.push([i,co]);out.push({sum:cell.down,list})}}));
 return out}
function validate(values){let empty=0,wrong=0;
 puzzle().cells.forEach((row,r)=>row.forEach((v,co)=>{if(typeof v==='number'&&!values[r][co])empty++}));
 runs().forEach(run=>{const ds=run.list.map(([r,co])=>values[r][co]);
  if(ds.includes(0))return;
  if(ds.reduce((a,b)=>a+b,0)!==run.sum||new Set(ds).size!==ds.length)wrong++});
 return {empty,wrong,solved:empty===0&&wrong===0}}
function render(){const cells=puzzle().cells,cols=cells[0].length;let h='';
 h+='<div style="display:grid;grid-template-columns:repeat('+cols+',1fr);gap:4px">';
 cells.forEach((row,r)=>row.forEach((cell,co)=>{
  if(typeof cell==='number'){const on=sel&&sel[0]===r&&sel[1]===co;
   h+='<button data-r="'+r+'" data-c="'+co+'" class="'+(on?'acc':'ghost')+'" style="aspect-ratio:1;font-size:clamp(18px,5vw,26px);padding:0;border-radius:10px">'+(vals[r][co]||'')+'</button>'}
  else if(cell){h+='<div style="aspect-ratio:1;background:#0b0f15;border:1px solid #2a3442;border-radius:10px;position:relative;color:#ffb84d;font-weight:900;font-size:clamp(11px,3vw,15px)">'+
   (cell.right?'<span style="position:absolute;top:3px;right:6px">'+cell.right+'</span>':'')+
   (cell.down?'<span style="position:absolute;bottom:3px;left:6px">'+cell.down+'</span>':'')+
   '<span style="position:absolute;inset:0;background:linear-gradient(to top right,transparent calc(50% - 1px),#2a3442 50%,transparent calc(50% + 1px))"></span></div>'}
  else h+='<div style="aspect-ratio:1;background:#05070a;border:1px solid #1b2431;border-radius:10px"></div>'}));
 document.getElementById('board').innerHTML=h+'</div>';
 document.querySelectorAll('#board button').forEach(b=>b.onclick=()=>{sel=[+b.dataset.r,+b.dataset.c];render()});
 document.getElementById('pad').innerHTML=[1,2,3,4,5,6,7,8,9,0].map(n=>
  '<button class="ghost" data-n="'+n+'" style="padding:11px 0">'+(n||'Clear')+'</button>').join('');
 document.querySelectorAll('#pad button').forEach(b=>b.onclick=()=>{if(!sel){
   document.getElementById('msg').textContent='Tap a white cell first.';return}
  vals[sel[0]][sel[1]]=+b.dataset.n;render()})}
document.getElementById('check').onclick=()=>{const v=validate(vals);
 document.getElementById('msg').textContent=v.solved?'Solved. Every run adds up with no repeated digit.'
  :v.empty?v.empty+' cell(s) still empty.'+(v.wrong?' '+v.wrong+' completed run(s) are wrong.':'')
  :v.wrong+' run(s) do not add up or repeat a digit. Keep checking.'};
document.getElementById('hint').onclick=()=>{const cells=puzzle().cells;
 for(let r=0;r<cells.length;r++)for(let co=0;co<cells[r].length;co++)
  if(typeof cells[r][co]==='number'&&vals[r][co]!==cells[r][co]){
   vals[r][co]=cells[r][co];sel=[r,co];render();
   document.getElementById('msg').textContent='One correct digit placed for you.';return}
 document.getElementById('msg').textContent='Every digit already matches a solution.'};
document.getElementById('new').onclick=()=>load((puzzleIndex+1)%PUZZLES.length);
addEventListener('keydown',e=>{if(sel&&/^[0-9]$/.test(e.key)){vals[sel[0]][sel[1]]=+e.key;render()}});
load(0);
