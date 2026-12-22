// ===== scripted playtester: plays the real game loop with a simulated player =====
const BOT={real:0,menus:0,log:[],ranks:{},stuck:{},guild:'craft',walk:0,acts:{},notes:[]};
const note=m=>{BOT.notes.push(`d${state.day} ${clockStr(state.time)} ${m}`)};
function bTick(d){keys.up=keys.down=keys.left=keys.right=0;keys.act=0;if(dlg)closeDlg();paused=false;update(d);now+=d;act3TickFast()}
function act3TickFast(){a3T=-99;act3Tick()}
function bSpend(sec){BOT.real+=sec;let t=sec;while(t>1e-6){const d=Math.min(.1,t);bTick(d);t-=d}}
function menu(){BOT.real+=1.6;BOT.menus++}
function bpick(re){if(!dlg)return false;const i=dlg.opts.findIndex(o=>!o.disabled&&re.test(o.label));if(i<0)return false;menu();choose(i);return true}
function closeAll(){if(dlg){menu();closeDlg()}}
// --- walking
const walkable=(x,y)=>scene?!solidIn(x,y):(inMap(x,y)&&!solid[gi(x,y)]);
function bfs(sx,sy){const W=scene?scene.w:MW,H=scene?scene.h:MH,D=new Int32Array(W*H).fill(-1),q=[[sx,sy]];if(sx<0||sy<0||sx>=W||sy>=H)return {D,W};D[sy*W+sx]=0;
  while(q.length){const [x,y]=q.shift(),d=D[y*W+x];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;if(D[ny*W+nx]>=0||!walkable(nx,ny))continue;D[ny*W+nx]=d+1;q.push([nx,ny])}}return {D,W}}
const ptile=()=>[Math.floor(player.x/T),Math.floor((player.y-2)/T)];
function speed(){let sp=62*(state.bg==='orphan'?1.15:1);if(player.carry)sp*=Math.min(.95,.7+.04*(L('str')-1));return sp}
function reach(re){
  const list=inter(),it=list.find(i=>re.test(i.label));if(!it){BOT.stuck[re]=(BOT.stuck[re]||0)+1;return null}
  const r=it.r,[sx,sy]=ptile(),{D,W}=bfs(sx,sy);const cands=[];
  const tx0=Math.floor(r.x/T),tx1=Math.floor((r.x+r.w-1)/T),ty0=Math.floor(r.y/T),ty1=Math.floor((r.y+r.h-1)/T);
  for(let x=tx0;x<=tx1;x++){cands.push({x:x*T+8,y:r.y+r.h+11,dir:1});cands.push({x:x*T+8,y:r.y-4,dir:0})}
  for(let y=ty0;y<=ty1;y++){cands.push({x:r.x+r.w+8,y:y*T+12,dir:2});cands.push({x:r.x-8,y:y*T+12,dir:3})}
  let best=null,bd=1e9;
  for(const c of cands){if(blocked(c.x,c.y))continue;const tx=Math.floor(c.x/T),ty=Math.floor((c.y-2)/T);const d=D[ty*W+tx];if(d<0)continue;if(d<bd){bd=d;best=c}}
  if(!best){BOT.stuck['unreachable '+it.label]=(BOT.stuck['unreachable '+it.label]||0)+1;return null}
  const sec=bd*T/speed()*1.2+.25;BOT.walk+=sec;bSpend(sec);
  player.x=best.x;player.y=best.y;player.dir=best.dir;
  const t=findTarget();if(!t||!re.test(t.label)){BOT.stuck['miss '+it.label]=(BOT.stuck['miss '+it.label]||0)+1;return null}
  return t;
}
function resolve(){
  let guard=0;
  while((player.busy||fishing||mini)&&guard++<2000){
    if(fishing){if(fishing.state==='bite'){bSpend(.3);if(fishing)fishAct()}else bSpend(.1);continue}
    if(mini&&mini.type==='forge'){if(mini.plan===undefined||mini.planS!==mini.strikes){mini.planS=mini.strikes;mini.plan=Math.random()<.72;mini.wait=rand(.4,1.4)}const inz=mini.pos>=mini.zone[0]&&mini.pos<=mini.zone[1];mini.wait-=.05;if(mini.wait<=0&&(mini.plan?inz:!inz)){miniAct();BOT.real+=.05}bSpend(.05);continue}
    if(mini&&mini.type==='copy'){bSpend(.32);if(!mini)break;if(Math.random()<.08)miniArrow(pick2(mini.seq[mini.i]));else miniArrow(mini.seq[mini.i]);continue}
    bSpend(.05);
  }
}
const pick2=k=>ARW[(ARW.indexOf(k)+1)%4];
function doAct(re){const t=reach(re);if(!t)return false;BOT.acts[t.label]=(BOT.acts[t.label]||0)+1;t.act();BOT.real+=.2;resolve();return true}
// --- scenes
const DOOR={inn:/Tipsy Heron/,hall:/Reeve's Hall/,shack:/lean-to/,guild:/Guild Hall/,library:/Library/,smithy:/Smithy/,cottage:/Riverside Cottage/,townhouse:/Market Townhouse/,manor:/Hollowmere Manor/,castle:/Road to Hollowmere Castle/,cave:/old mine/};
function leave(){
  if(!scene)return;closeAll();
  if(scene===SCENES.room){bSpend(4);exitScene();}
  if(!scene)return;
  const [sx,sy]=ptile(),{D,W}=bfs(sx,sy),d=D[(scene.h-2)*W+scene.door];bSpend(((d<0?6:d)+1)*T/speed()*1.2);if(scene)exitScene();
}
function goScene(id){
  if(id===null){leave();return true}
  if(scene===SCENES[id])return true;
  if(id==='room'){goScene('inn');if(state.room<=0)return false;bSpend(4);goRoom();return scene===SCENES.room}
  leave();if(!scene&&id==='cave'){const t=reach(DOOR.cave);if(!t)return false;t.act();return true}
  const t=reach(DOOR[id]);if(!t)return false;t.act();closeAll();return scene===SCENES[id];
}
const WHERE={greta:'inn',hollis:'hall',ysolde:'guild',brannoc:'smithy',pim:'library'};
function talkTo(id){
  const w=WHERE[id];
  if(w){if(!goScene(w))return false;const t=reach(new RegExp('Talk to .*'+PEOPLE[id].name+'|'+PEOPLE[id].name));if(t){t.act();menu();return !!dlg}talk(id);menu();return !!dlg}
  goScene(null);const t=reach(new RegExp('Talk to .*'+PEOPLE[id].name));if(!t)return false;t.act();menu();return !!dlg;
}
// --- needs
function eat(){
  if(BOT.noFood===state.day)return;if(!goScene('inn'))return;
  if(!talkTo('greta'))return;if(!bpick(/Rooms, food/)){closeAll();return}
  while(state.energy<state.maxE-40&&state.coins>=5){if(!bpick(/hot stew/)){bpick(/Buy bread/);if(!dlg)innMenu();if(!bpick(/Buy bread/))break}innMenu();}
  closeAll();if(state.energy<state.maxE*.5)BOT.noFood=state.day;
}
function buyGifts(want){
  if(!want.length)return;if(!talkTo('greta'))return;if(!bpick(/Rooms, food/)){closeAll();return}
  if(!bpick(/Buy goods/)){closeAll();return}
  for(const k of want){const i=dlg?dlg.opts.findIndex(o=>o.label.startsWith(ITEMS[k].n)&&!o.disabled):-1;if(i>=0){menu();choose(i)}}
  closeAll();
}
const LOVE=id=>PEOPLE[id].love.find(k=>ITEMS[k]&&ITEMS[k].p)||null;
function socialList(){
  const L0=[];for(const j of state.held)L0.push(JOBS[j].boss);
  if(state.rank>=2)L0.push('hollis');
  if(state.rank>=4){for(const id of ['greta','mae','bram','fen','ysolde','tilda','wynn'])if(!L0.includes(id))L0.push(id)}
  return [...new Set(L0)].filter(id=>hearts(id)<10).slice(0,state.rank>=4?7:3);
}
function social(){
  const list=socialList();const want=list.map(LOVE).filter(Boolean).filter(k=>!(state.inv[k]>0));
  if(want.length&&state.coins>60)buyGifts(want);
  for(const id of list){const r=rel(id);if(r.chat===state.day)continue;if(!talkTo(id))continue;
    bpick(/^Chat/);closeAll();const lk=PEOPLE[id].love.find(k=>state.inv[k]>0);
    if(lk&&r.gift!==state.day){talk(id);menu();if(bpick(/Give a gift/)){const i=dlg.opts.findIndex(o=>o.label.startsWith(ITEMS[lk].n));if(i>=0){menu();choose(i)}}closeAll()}}
}
function errands(){
  // rent room
  if(!bestHome()&&state.room<=1&&state.coins>=ROOM.cost+5){if(talkTo('greta')&&bpick(/Rooms, food/)){bpick(/Rent a room/)}closeAll()}
  // promotions
  for(const j of state.held){if(promoText(j).ok){if(talkTo(JOBS[j].boss)&&bpick(/promotion/))bpick(/Accept/);closeAll();note('promoted '+j+' -> '+JOBS[j].titles[tier(j)])}}
  // second job as Freeman
  if(state.rank>=1&&state.held.length<2){const j2=BOT.job2;if(!holds(j2)&&talkTo(JOBS[j2].boss)){bpick(/Ask for work/);closeAll()}}
  // guild
  if(state.rank===1&&!state.guild&&state.coins>=GUILD_DUES+10){if(talkTo('ysolde')&&bpick(/The guilds/)){bpick(new RegExp(GUILDS[BOT.guild].n.split(/[' ]/)[0]));bpick(/Join/)}closeAll()}
  // estates
  const order=['cottage','townhouse','manor'];for(const id of order){const e=ESTATES[id];if(!owns(id)&&state.rank>=e.need&&state.coins>=e.price+(id==='manor'?0:150)){const prev=order[order.indexOf(id)-1];if(prev&&!owns(prev)&&id!=='manor')continue;if(talkTo('hollis')&&bpick(/Property deeds/))bpick(new RegExp('Buy '+e.n));closeAll();if(owns(id))note('bought '+e.n)}}
  // rank up at the hall
  const q=rankReq();
  if(q&&!q.guild&&!q.castle&&q.c.every(c=>c.ok)){if(talkTo('hollis')&&bpick(/next rank/))bpick(/Swear/);closeAll()}
  if(q&&q.castle&&q.c.every(c=>c.ok)&&state.rank===5){if(goScene('castle')){const t=reach(/Steward Aldric|throne/);if(t){t.act();menu();bpick(/Buy Hollowmere Castle/);closeAll()}}}
  // crafting for the mine
  if(state.rank>=3){for(const c of [CRAFTS[2],CRAFTS[1],CRAFTS[0],CRAFTS[3]])if(c.ok()&&has(c.m)&&state.coins>=c.c+50){if(talkTo('brannoc')&&bpick(/Forge with ore/))bpick(new RegExp(c.n));closeAll();note('crafted '+c.n)}}
  // marry once someone is close enough
  if(state.rank>=4&&!state.spouse&&bestHome()){const who=['tilda','ysolde','fen','wynn'].find(id=>hearts(id)>=8);if(who){if(!state.inv.ring&&state.coins>400){const m={gold:3,gem:1};const miss=Object.entries(m).filter(([o,n])=>(state.inv[o]||0)<n);if(miss.length&&talkTo('brannoc')&&bpick(/Buy ore/)){for(const [o,n] of miss)for(let i=(state.inv[o]||0);i<n;i++)bpick(new RegExp('Buy 1 '+ORE[o].n.toLowerCase()))}closeAll();if(talkTo('brannoc')&&bpick(/Forge with ore/))bpick(/Gold ring/);closeAll()}
    if(state.inv.ring&&talkTo(who)){if(bpick(/Give a gift/)){const i=dlg.opts.findIndex(o=>o.label.startsWith('Gold ring'));if(i>=0){menu();choose(i)}}closeAll();if(state.spouse)note('married '+who)}}}
  // sell spare ore
  const keep={copper:12,iron:18,gold:8,gem:3};if(Object.keys(ORE).some(k=>(state.inv[k]||0)>keep[k]+10)){if(talkTo('brannoc')&&bpick(/Sell ore/)){for(const k of Object.keys(ORE))if((state.inv[k]||0)>keep[k]+10)bpick(new RegExp('Sell all '+ORE[k].n.toLowerCase()))}closeAll()}
  // village works once rich
  const needW=(state.rank===4&&nBuilt()<1)||(state.rank===5&&nBuilt()<3)||state.coins>16000;
  if(state.rank>=3&&needW&&(owns('manor')||state.rank<4)&&state.coins>1200){const pj=Object.entries(PROJECTS).filter(([k])=>!built(k)).sort((a,b)=>a[1].c-b[1].c)[0];
    if(pj){const [k,P]=pj;const miss=Object.entries(P.m).map(([o,n])=>[o,n-(state.inv[o]||0)]).filter(x=>x[1]>0);const cost=P.c+miss.reduce((a,[o,n])=>a+n*ORE[o].buy,0);
      if(state.coins>=cost+200){if(miss.length&&talkTo('brannoc')&&bpick(/Buy ore/)){for(const [o,n] of miss)for(let i=0;i<n;i++)bpick(new RegExp('Buy 1 '+ORE[o].n.toLowerCase()))}closeAll();
        if(talkTo('hollis')&&bpick(/Fund village works/)){bpick(new RegExp('^'+P.n))}closeAll();if(built(k))note('funded '+P.n)}}}
}
// --- work units (each one task); return false if unavailable
function lowEnergy(){return state.energy<16}
function unitHaul(){if(!holds('haul')||hour()<6||hour()>=18)return false;goScene(null);if(!player.carry){if(!doAct(/Lift a crate/))return false;if(player.carry!=='crate')return false}return doAct(/Deliver crate/)}
function unitMuck(){if(!holds('stable')||hour()>=20)return false;goScene(null);if(!muck.length&&!(tier('stable')>=1&&horses.some(h=>h.groomed!==state.day)))return false;if(tier('stable')>=1&&horses.some(h=>h.groomed!==state.day))return doAct(/Groom horse/);return doAct(/Shovel muck/)}
function unitForge(){if(!inGuild('craft'))return false;if(!goScene('smithy'))return false;const t=reach(/Work the anvil/);if(!t)return false;t.act();menu();const items=[...SMITH_ITEMS].reverse();for(const it of items)if(L('smith')>=it.lvl){if(bpick(new RegExp('^'+it.n)))break}if(dlg)closeAll();resolve();return true}
function unitCopy(){if(!inGuild('scholar'))return false;if(!goScene('library'))return false;return doAct(/Copy a manuscript/)}
function unitMine(){
  if(state.rank<3&&!inGuild('adventure'))return false;
  if(!scene||!scene.cave){goScene(null);const t=reach(DOOR.cave);if(!t)return false;t.act();menu();
    if(dlg){const deep=state.mineDeep||1,stops=[20,15,10,5,1].filter(f=>f<=deep).concat(deep).sort((a,b)=>b-a);const target=!state.slainKing?Math.min(10,deep):stops[0];bpick(new RegExp('^Floor '+target+'( |$)'))||bpick(new RegExp('^Floor '+stops.find(f=>f<=target)+'( |$)'))||bpick(/^Floor 1$/);closeAll()}
    if(!scene||!scene.cave)return false}
  if(slimes.length){const s=slimes[0];const d=Math.hypot(s.x-player.x,s.y-player.y);bSpend(Math.min(3,d/62)+.2);if(!scene||!scene.cave)return true;player.x=s.x;player.y=s.y+10;player.dir=1;if(blocked(player.x,player.y)){player.y=s.y-6;player.dir=0}
    const hits=Math.random()<.5?1:0;if(hits&&player.inv<=0){state.energy=Math.max(0,state.energy-(s.dmg||5));player.inv=1}
    if(!scene||!scene.cave)return true;const before=s.hp;strike(s);BOT.real+=.35;bSpend(.2);if(s.hp===before&&slimes.includes(s)){slimes.splice(slimes.indexOf(s),1);slimes.push(s)}return true}
  if(ores.length){const o=ores[0];bSpend(1.2);player.x=o.x*T+8;player.y=(o.y+1)*T+11;player.dir=1;const t=findTarget();if(t&&/Mine/.test(t.label)){t.act();BOT.real+=.3}else ores.shift();return true}
  if(ladder&&(!state.slainKing||mineFloor()<10||state.rank>=4)){bSpend(1.5);descend();return true}
  leave();return false;
}
function work(){
  const plan=[];
  if(state.rank>=3&&!state.slainKing)plan.push(unitMine);
  if(BOT.guild==='craft')plan.push(unitForge);if(BOT.guild==='scholar')plan.push(unitCopy);if(BOT.guild==='adventure')plan.push(unitMine);
  plan.push(unitHaul,unitMuck);
  for(const u of plan){const c0=state.coins,x0=JSON.stringify(state.xp);if(u()){if(state.coins!==c0||JSON.stringify(state.xp)!==x0||(scene&&scene.cave))return true}}
  return false;
}
function sleepNow(){
  closeAll();const h=bestHome();
  if(h){goScene(h);bSpend(3);sleep(h)}else if(state.room>0){goScene('room');bSpend(3);sleep('room')}else{goScene('shack');bSpend(3);sleep('shack')}
  BOT.real+=4;closeAll();
}
function botDay(){
  const d0=state.day;
  errands();social();
  let idle=0;
  while(state.day===d0&&hour()<25){
    if(lowEnergy()){if(state.coins>=5&&BOT.noFood!==state.day){eat()}if(lowEnergy()&&(BOT.noFood===state.day||state.coins<5))break}
    if(!work()){idle++;bSpend(20);if(idle>40||hour()>=24)break}else idle=0;
    if((hour()>=19&&hour()<19.2)||(hour()>=12&&BOT.noon!==state.day)){BOT.noon=state.day;errands()}
  }
  if(state.day===d0)sleepNow();
  BOT.snaps=BOT.snaps||{};if([4,14,24,30,45].includes(state.day)||(state.rank===6&&!BOT.snaps.noble)){const k=state.rank===6?'noble':'d'+state.day;BOT.snaps[k]=JSON.stringify(state)}
  for(let r=1;r<=6;r++)if(state.rank>=r&&!BOT.ranks[r])BOT.ranks[r]={day:state.day,hours:+(BOT.real/3600).toFixed(2)};
}
function botStart(opts){
  Object.assign(BOT,opts||{});pendingLife=rollLife();pendingLife.bg='farm';begin(pendingLife,null);closeAll();
  if(talkTo('bram'))bpick(/Ask for work/);closeAll();BOT.job2=BOT.job2||'stable';
}
function botRun(days){for(let i=0;i<days&&state.rank<6;i++)botDay();return botReport()}
function botReport(){return {day:state.day,hours:+(BOT.real/3600).toFixed(2),walkH:+(BOT.walk/3600).toFixed(2),rank:RANKS[state.rank],coins:state.coins,rep:state.rep,ranks:BOT.ranks,skills:Object.fromEntries(Object.keys(SKILLS).map(k=>[k,L(k)])),guild:state.guild,owned:state.owned,deep:state.mineDeep,king:!!state.slainKing,friends8:friends8(),hearts:Object.fromEntries(Object.keys(state.rel).map(k=>[k,hearts(k)])),stuck:BOT.stuck,quests:Object.keys(state.qdone).length,age:state.age,menus:BOT.menus,notes:BOT.notes.slice(-12),acts:BOT.acts}}
window.__bot={start:botStart,run:botRun,report:botReport,BOT,day:botDay,snaps:()=>BOT.snaps};
window.__bot.debug=()=>{const o=[];o.push('scene '+(scene&&scene.name));const ok=goScene('guild');o.push('goScene '+ok+' '+(scene&&scene.name));o.push('labels '+inter().map(i=>i.label).join('|'));const t=reach(/Talk to .*Ysolde|Ysolde/);o.push('reach '+(t&&t.label));if(t){t.act();o.push('dlg '+(dlg&&dlg.opts.map(x=>x.label).join('/')))}o.push(JSON.stringify(BOT.stuck));return o};
window.__bot.debug2=()=>{const o=[];state.rank=3;enterScene('cave');exitScene();const [x,y]=ptile();o.push('after cave exit tile '+x+','+y+' px '+player.x+','+player.y+' solid '+solid[gi(x,y)]);const {D,W}=bfs(x,y);let n=0;for(const v of D)if(v>=0)n++;o.push('reachable tiles '+n);
 goScene('inn');o.push('scene '+(scene&&scene.name));leave();const [a,b]=ptile();o.push('after inn exit '+a+','+b);return o};
window.__bot.debug3=()=>{const o=[];for(let i=0;i<15;i++){sleep('shack');closeAll();o.push(state.day+':'+state.age)}return o.join(' ')};
