(()=>{
const root=document.querySelector('#journey'), tabs=[...root.querySelectorAll('.calendar button')], days=[...root.querySelectorAll('.itinerary')], picks=[...root.querySelectorAll('.picks')];
const params=new URLSearchParams(location.hash.slice(1)), key='slowly-2627-v3';
let choices='';
try{choices=localStorage.getItem(key)||''}catch{}
if(params.has('plan')&&/^[0-2]+$/.test(params.get('plan'))&&params.get('plan').length===picks.length) choices=params.get('plan');
let day=['12/30/2026','12/31/2026','01/01/2027','01/02/2027','01/03/2027'].indexOf(new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',month:'2-digit',day:'2-digit',year:'numeric'}).format(new Date()));
function openDay(i){
 day=i;tabs.forEach((b,n)=>{b.setAttribute('aria-pressed',n===i);days[n].hidden=n!==i})
}
function select(group,k){
 const items=[...group.parentNode.querySelectorAll('.choice')];
 items.forEach((el,n)=>{el.hidden=k!==n;group.children[n].setAttribute('aria-pressed',k===n)})
}
function plan(){return picks.map(p=>[...p.children].findIndex(b=>b.getAttribute('aria-pressed')==='true')).join('')}
tabs.forEach((b,i)=>b.onclick=()=>{openDay(i);root.scrollIntoView({behavior:'instant'})});
openDay(/^[0-4]$/.test(params.get('day'))?Number(params.get('day')):Math.max(0,day));
picks.forEach((p,i)=>{
 select(p,p.children[choices[i]]?Number(choices[i]):0);
 [...p.children].forEach((b,n)=>b.onclick=()=>{
 select(p,n);try{localStorage.setItem(key,plan());if(location.hash.includes('plan='))history.replaceState(null,'',location.pathname)}catch{}
 document.querySelector('#shared').hidden=true;
 })
});
document.querySelector('#share').onclick=async()=>{
 const box=document.querySelector('#shared');
 const url=(location.protocol==='file:'?'https://ring-in-the-new-year-2627.ddjyace.workers.dev/':location.origin+location.pathname)+'#day='+day+'&plan='+plan();
 box.hidden=false;box.querySelector('textarea').value=url;
 try{await navigator.clipboard.writeText(url);box.querySelector('span').textContent='已复制行程链接，含五天选项。'}catch{box.querySelector('span').textContent='长按复制行程链接。'}
};
})();