(() => {
  'use strict';

  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  function resize() {
    const cssW = canvas.clientWidth || 1100;
    const cssH = canvas.clientHeight || 650;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize(); addEventListener('resize', resize);

  const dom = {
    score: document.getElementById('score'),
    clock: document.getElementById('clock'),
    overlay: document.getElementById('overlay'),
    overlayEnd: document.getElementById('overlayEnd'),
    final: document.getElementById('final'),
    btnStart: document.getElementById('btnStart'),
    btnRestart: document.getElementById('btnRestart'),
    matchLength: document.getElementById('matchLength'),
    difficulty: document.getElementById('difficulty'),
    teamSelect: document.getElementById('teamSelect'),
    homeName: document.getElementById('homeName'),
    awayName: document.getElementById('awayName'),
    sprintBtn: document.getElementById('sprintBtn'),
  };

  // Off-brand names -> canonical mapping
  const OFF = {
    "Arsinal": "Arsenal",
    "Aston Villagers": "Aston Villa",
    "Bournemyth": "Bournemouth",
    "Brentfjord": "Brentford",
    "Brightawn": "Brighton",
    "Chelsee": "Chelsea",
    "Crystal Palms": "Crystal Palace",
    "Ever-Town": "Everton",
    "Fullham": "Fulham",
    "Ipswichshire": "Ipswich Town",
    "Leicesta": "Leicester City",
    "Liverpoole": "Liverpool",
    "Manchesta City": "Manchester City",
    "Manchesta United": "Manchester United",
    "New Castle": "Newcastle United",
    "Forestham": "Nottingham Forest",
    "South Coast": "Southampton",
    "Tott Nam": "Tottenham Hotspur",
    "West Hammers": "West Ham United",
    "Wolveshampton": "Wolverhampton"
  };
  const OFF_NAMES = Object.keys(OFF);

  // populate select
  for (const n of OFF_NAMES){
    const opt = document.createElement('option'); opt.value = n; opt.textContent = n; dom.teamSelect.appendChild(opt);
  }

  // Colors & legends keyed by canonical names
  const TEAM_COLORS = {
    "Arsenal": ["#EF0107","#FFFFFF"], "Aston Villa": ["#670E36","#95BFE5"],
    "Bournemouth": ["#DA291C","#000000"], "Brentford": ["#D20000","#FFFFFF"],
    "Brighton": ["#0057B8","#FFFFFF"], "Chelsea": ["#034694","#FFFFFF"],
    "Crystal Palace": ["#1B458F","#C4122E"], "Everton": ["#003399","#FFFFFF"],
    "Fulham": ["#FFFFFF","#000000"], "Ipswich Town": ["#0057B8","#FFFFFF"],
    "Leicester City": ["#003090","#FDBE11"], "Liverpool": ["#C8102E","#FFFFFF"],
    "Manchester City": ["#6CABDD","#FFFFFF"], "Manchester United": ["#DA291C","#000000"],
    "Newcastle United": ["#000000","#FFFFFF"], "Nottingham Forest": ["#DD0000","#FFFFFF"],
    "Southampton": ["#D71920","#FFFFFF"], "Tottenham Hotspur": ["#132257","#FFFFFF"],
    "West Ham United": ["#7A263A","#1BB1E7"], "Wolverhampton": ["#FDB913","#000000"]
  };

  const LEGENDS = {
    "Arsenal": ["Seaman","Dixon","Adams","Campbell","Cole","Vieira","Pires","Özil","Bergkamp","Henry","Wright"],
    "Aston Villa": ["Sorensen","Laursen","McGrath","Southgate","Young","Barry","Milner","Cowans","Yorke","Carew","Agbonlahor"],
    "Bournemouth": ["Begovic","Francis","Cook","Ake","Daniels","L.Cook","Surman","Stanislas","Fraser","Wilson","King"],
    "Brentford": ["Raya","Henry","Mee","Pinnock","Canos","Norgaard","Jensen","Mbeumo","Benrahma","Toney","Maupay"],
    "Brighton": ["Ryan","Dunk","Webster","March","Gross","Caicedo","Mac Allister","Knockaert","Mitoma","Murray","Welbeck"],
    "Chelsea": ["Cech","Azpilicueta","Terry","Carvalho","Cole","Makelele","Lampard","Hazard","Drogba","Zola","Costa"],
    "Crystal Palace": ["Speroni","Wan‑Bissaka","Dann","Delaney","Van Aanholt","Kouyaté","McArthur","Townsend","Zaha","Wright","Benteke"],
    "Everton": ["Neville","Baines","Jagielka","Stones","Coleman","Arteta","Cahill","Fellaini","Pienaar","Rooney","Lukaku"],
    "Fulham": ["Schwarzer","Ream","Hangeland","Konchesky","Odoi","J.Murphy","Cairney","J.Sessegnon","Dempsey","Mitrović","Berbatov"],
    "Ipswich Town": ["Wright","Mills","Butcher","Hunter","Brazil","Wark","Muhren","Thijssen","Dyer","Kiwomya","Mariner"],
    "Leicester City": ["Schmeichel","Fuchs","Morgan","Huth","Simpson","Kanté","Drinkwater","Mahrez","Maddison","Vardy","Okazaki"],
    "Liverpool": ["Alisson","Alexander‑Arnold","Carragher","Van Dijk","Robertson","Gerrard","Alonso","Salah","Mané","Suárez","Torres"],
    "Manchester City": ["Ederson","Zabaleta","Kompany","Dias","Clichy","De Bruyne","Silva","Touré","Agüero","Sterling","Haaland"],
    "Manchester United": ["Schmeichel","Neville","Ferdinand","Vidic","Evra","Keane","Scholes","Giggs","Cantona","Rooney","Ronaldo"],
    "Newcastle United": ["Given","Beresford","Albert","Woodgate","Beye","Speed","Solano","Robert","Shearer","Beardsley","Ferdinand"],
    "Nottingham Forest": ["Shilton","Anderson","Walker","Pearce","Swain","O’Neill","Keane","Stone","Johnson","Collymore","Birtles"],
    "Southampton": ["Niemi","Dodd","Lundekvam","van Dijk","Bridge","Le Tissier","Ward‑Prowse","Mané","Walcott","Lambert","Shearer"],
    "Tottenham Hotspur": ["Lloris","Walker","King","Alderweireld","Rose","Modrić","Dembele","Son","Bale","Kane","Defoe"],
    "West Ham United": ["Fabianski","Cresswell","Ogbonna","Reid","Johnson","Rice","Noble","Benrahma","Payet","Antonio","Tevez"],
    "Wolverhampton": ["Patricio","Doherty","Coady","Boly","Jonny","Neves","Moutinho","Traoré","Jota","Jiménez","Bull"]
  };

  let W = canvas.clientWidth || 1100, H = canvas.clientHeight || 650;
  function pitchGeom(){
    return { left: 30, right: W-30, top: 30, bottom: H-30, midX: W/2, midY: H/2,
             goalWidth: Math.max(180, Math.min(270, (W-60)*0.23)), boxDepth: 120 };
  }
  const TEAM_HOME=0, TEAM_AWAY=1;

  // Isometric skew for SLS vibe
  const CAM = { skewX: -0.24, shadowDx: 30, shadowDy: 46 };

  const params = {
    halfMinutes: 3, difficulty: 'normal',
    ballFriction: 0.992, ballBounce: 0.45,
    playerAccel: 940, playerFriction: 0.90, sprintMul: 1.55,
    passPower: 560, shootPowerBase: 500, shootPowerMax: 1200,
    pickupCooldown: 0.01, gravity: 1800
  };

  let state='menu', celebrationT=0;
  let timeLeft=0, half=1;
  let scoreHome=0, scoreAway=0;
  let home=[], away=[]; let ball=null, controlled=null;
  let kits={home:["#3aa0ff","#ffffff"], away:["#ff5a5a","#ffffff"], homeName:"Home", awayName:"Away"};
  let sprintHeld=false;
  let isCharging=false, chargeStart=0, chargePct=0;
  let introT=2.5; // floating title seconds after kickoff

  // Trophy
  let postGamePhase='none', trophyT=0, confetti=[];

  const keys = new Set();
  addEventListener('keydown', e=>{
    if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
    keys.add(e.code);
    if (e.code==='KeyC' && state==='play' && ball?.owner===controlled && !isCharging){
      isCharging=true; chargeStart=performance.now()/1000;
    }
  });
  addEventListener('keyup', e=>{
    keys.delete(e.code);
    if (e.code==='KeyC' && isCharging){
      const t=performance.now()/1000 - chargeStart;
      isCharging=false; const pct=Math.min(1, Math.max(0, t/1.2));
      doShoot(controlled, pct);
    }
  });

  function setSprint(v){ sprintHeld=v; dom.sprintBtn.style.transform=v?'scale(0.96)':'scale(1)'; }
  dom.sprintBtn.addEventListener('mousedown', ()=>setSprint(true));
  dom.sprintBtn.addEventListener('mouseup',   ()=>setSprint(false));
  dom.sprintBtn.addEventListener('mouseleave',()=>setSprint(false));
  dom.sprintBtn.addEventListener('touchstart',e=>{ setSprint(true); e.preventDefault(); }, {passive:false});
  dom.sprintBtn.addEventListener('touchend',  e=>{ setSprint(false); e.preventDefault(); }, {passive:false});

  function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }
  function dist(a,b){ const dx=a.x-b.x, dy=a.y-b.y; return Math.hypot(dx,dy); }
  function norm(x,y){ const m = Math.hypot(x,y)||1; return {x:x/m, y:y/m}; }
  function rand(a,b){ return a + Math.random()*(b-a); }

  function depthScale(y){ const g=pitchGeom(); const t=(y-g.top)/(g.bottom-g.top); return 0.78 + t*0.42; }
  function projectX(x,y){ return x + (y - H/2) * CAM.skewX; }
  function projectY(y,z){ return y - z*0.05; }

  function resetBall(center=true){ const g=pitchGeom(); ball={x:g.midX+(center?0:rand(-60,60)),y:g.midY+(center?0:rand(-120,120)),z:0,vx:0,vy:0,vz:0,r:7,owner:null,sinceKick:0}; }
  function makePlayer(team,x,y,role,name=""){ return {team,x,y,z:0,vx:0,vy:0,vz:0,role,name,stamina:100,hasBall:false,homeX:x,homeY:y,animT:Math.random()*Math.PI*2}; }
  function formationAnchors(team){
    const g=pitchGeom(); const side=team===TEAM_HOME?-1:1;
    const defX=g.midX+side*(W*0.35), midX=g.midX+side*(W*0.08), fwdX=g.midX-side*(W*0.18);
    const rowsY=[g.top+60,g.top+g.goalWidth*0.33,g.midY,g.bottom-g.goalWidth*0.33,g.bottom-60];
    return [
      {x:g.midX+side*(W*0.44),y:g.midY,role:'GK'},
      {x:defX,y:rowsY[0],role:'RB'},
      {x:defX+side*30,y:rowsY[2]-40,role:'RCB'},
      {x:defX+side*30,y:rowsY[2]+40,role:'LCB'},
      {x:defX,y:rowsY[4],role:'LB'},
      {x:midX,y:rowsY[1],role:'RM'},
      {x:midX,y:rowsY[2],role:'CM'},
      {x:midX,y:rowsY[3],role:'LM'},
      {x:fwdX,y:rowsY[1],role:'RW'},
      {x:fwdX - side*20,y:rowsY[2],role:'ST'},
      {x:fwdX,y:rowsY[3],role:'LW'},
    ];
  }
  function createTeams(offName){
    const canon = OFF[offName] || "Arsenal";
    const ah=formationAnchors(TEAM_HOME), aa=formationAnchors(TEAM_AWAY);
    const names=(LEGENDS[canon]||["G1","D2","D3","D4","D5","M6","M7","M8","W9","ST10","W11"]).slice(0,11);
    home=ah.map((a,i)=>makePlayer(TEAM_HOME,a.x,a.y,a.role,names[i]));
    away=aa.map((a,i)=>makePlayer(TEAM_AWAY,a.x,a.y,a.role,"All‑Star "+(i+1)));
    controlled=home[9];
  }

  function startMatch(){
    const offName=dom.teamSelect.value;
    const canon=OFF[offName];
    const c=TEAM_COLORS[canon]||["#3aa0ff","#ffffff"];
    kits.home=[c[0],c[1]]; kits.homeName=offName;
    kits.away=(parseInt(c[0].slice(1,3),16)+parseInt(c[1].slice(1,3),16)>255)?["#101820","#ffffff"]:["#e6e6e6","#101010"];
    kits.awayName="All‑Stars"; dom.homeName.textContent=kits.homeName; dom.awayName.textContent=kits.awayName;
    const mul=dom.difficulty.value==='easy'?0.92:dom.difficulty.value==='hard'?1.08:1; params.playerAccel=940*mul;
    params.halfMinutes=+dom.matchLength.value/2;
    scoreHome=0;scoreAway=0;dom.score.textContent=`${scoreHome} - ${scoreAway}`;
    half=1;createTeams(offName);resetBall(true);
    timeLeft=params.halfMinutes*60; dom.clock.textContent=formatClock(timeLeft);
    state='play'; celebrationT=0; isCharging=false; dom.overlay.classList.remove('visible');
    postGamePhase='none'; trophyT=0; confetti.length=0; introT=2.5;
  }
  function halftime(){ half=2; [home,away].forEach(t=>t.forEach(p=>{p.homeX=W-p.homeX;p.homeY=H-p.homeY;p.x=p.homeX;p.y=p.homeY;p.vx=p.vy=p.vz=0;p.z=0;})); resetBall(true); timeLeft=params.halfMinutes*60; dom.clock.textContent=formatClock(timeLeft); }
  function fulltime(){
    state='trophy'; postGamePhase='trophy'; trophyT=6;
    const g=pitchGeom(); const win = scoreHome===scoreAway ? null : (scoreHome>scoreAway?TEAM_HOME:TEAM_AWAY);
    const pack = win===TEAM_HOME?home:away;
    if (win!==null){
      pack.forEach((p,i)=>{ p.x = g.midX + (i%6 - 2.5)*26; p.y = g.midY + (Math.floor(i/6)-0.5)*26; p.vx=p.vy=0; });
      const color = (win===TEAM_HOME?kits.home[0]:kits.away[0]) || "#ffd54d";
      confetti = Array.from({length:180}, ()=>({ x: Math.random()*W, y: -Math.random()*70, vx: (Math.random()*60-30), vy: 80+Math.random()*100, rot: Math.random()*6.28, col: color, w: 2+Math.random()*3, h: 6+Math.random()*6 }));
    }
    dom.final.textContent = `${kits.homeName} ${scoreHome} — ${scoreAway} ${kits.awayName}`;
  }
  function formatClock(secs){ const m=Math.floor(secs/60), s=Math.max(0,Math.floor(secs%60)); return `${half===1?'1st':'2nd'} ${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`; }

  function nearestToBall(team){ let best=null,bd=1e9; for(const m of team){const d=dist(m,ball); if(d<bd){bd=d; best=m;}} return best; }

  function controlPlayer(p,dt){
    // Movement input
    let ax=0,ay=0;
    if(keys.has('KeyW')||keys.has('ArrowUp')) ay-=1;
    if(keys.has('KeyS')||keys.has('ArrowDown')) ay+=1;
    if(keys.has('KeyA')||keys.has('ArrowLeft')) ax-=1;
    if(keys.has('KeyD')||keys.has('ArrowRight')) ax+=1;
    if(ax||ay){ const n=norm(ax,ay); const sprint=(keys.has('ShiftLeft')||keys.has('ShiftRight')||sprintHeld)?params.sprintMul:1; p.vx+=n.x*params.playerAccel*dt*sprint; p.vy+=n.y*params.playerAccel*dt*sprint; }
    // Pass to next (cycle)
    if(keys.has('KeyX') && ball?.owner===p){
      keys.delete('KeyX');
      // Select next teammate in Y-order to feel like "to the next"
      const team=home.slice().sort((a,b)=>a.y-b.y);
      let idx=team.indexOf(p); const mate=team[(idx+1)%team.length];
      passTo(p,mate); controlled=mate;
    }
    // Defend soft brake
    if(keys.has('KeyZ')){ p.vx*=0.94; p.vy*=0.94; }
    if(keys.has('KeyV')){ keys.delete('KeyV'); }
  }
  function passTo(player,receiver){ const d=norm(receiver.x-player.x, receiver.y-player.y); ball.owner=null; player.hasBall=false; ball.vx=d.x*params.passPower; ball.vy=d.y*params.passPower; ball.vz=120; ball.z=6; ball.sinceKick=0; }
  function doShoot(player,pct){ const g=pitchGeom(); const tx=g.right-6; const ty=Math.max(g.top+60, Math.min(g.bottom-60, g.midY + (Math.random()*2-1)*g.goalWidth*0.28)); const d=norm(tx-player.x, ty-player.y); const pow=params.shootPowerBase+(params.shootPowerMax-params.shootPowerBase)*pct; ball.owner=null; player.hasBall=false; ball.vx=d.x*pow; ball.vy=d.y*pow; ball.vz=340+400*pct; ball.z=10; }

  function aiTeam(team,opp,dt,isHome){
    const g=pitchGeom();
    for(let i=0;i<team.length;i++){
      const p=team[i];
      if(isHome && p===controlled) continue;
      if(p.hasBall && ball?.owner===p){
        const attackDir=isHome?1:-1;
        const target={x:p.x+140*attackDir, y:Math.max(g.top+30, Math.min(g.bottom-30, p.y+(Math.random()*80-40)))};
        const n=norm(target.x-p.x, target.y-p.y);
        p.vx+=n.x*params.playerAccel*0.9*dt; p.vy+=n.y*params.playerAccel*0.9*dt;
        const nearGoal=isHome?(p.x>g.right-220):(p.x<30+220);
        if(nearGoal && Math.random()< (isHome?0.02:0.015)){
          const tx=isHome?g.right-6:36, ty=Math.max(g.top+60, Math.min(g.bottom-60, g.midY + (Math.random()*2-1)*g.goalWidth*0.3));
          const dir=norm(tx-p.x, ty-p.y); const pow=params.shootPowerBase+(params.shootPowerMax-params.shootPowerBase)*0.6;
          ball.owner=null; p.hasBall=false; ball.vx=dir.x*pow; ball.vy=dir.y*pow; ball.vz=420; ball.z=10;
        } else if(Math.random()<0.015){
          const j=(i+1)%team.length; passTo(p, team[j]);
        }
        continue;
      }
      let target={x:p.homeX,y:p.homeY};
      const dBall=dist(p,ball);
      if(ball?.owner){ if(ball.owner.team!==p.team && dBall<(isHome?220:180)){ target={x:ball.x,y:ball.y}; } if(ball.owner.team===p.team){ target.x+=(isHome?18:-18); } }
      else { const sorted=team.slice().sort((a,b)=>dist(a,ball)-dist(b,ball)); if(p===sorted[0]||p===sorted[1]) target={x:ball.x,y:ball.y}; }
      const n=norm(target.x-p.x,target.y-p.y); p.vx+=n.x*params.playerAccel*(isHome?0.75:0.68)*dt; p.vy+=n.y*params.playerAccel*(isHome?0.75:0.68)*dt;
    }
  }
  function physicsPlayers(team,dt){
    const g=pitchGeom();
    for(const p of team){ p.vx*=params.playerFriction; p.vy*=params.playerFriction; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vz-=params.gravity*dt*0.3; p.z+=p.vz*dt; if(p.z<0){p.z=0;p.vz=0;} p.x=clamp(p.x,g.left+6,g.right-6); p.y=clamp(p.y,g.top+6,g.bottom-6); }
  }
  function ballPhysics(dt){
    const g=pitchGeom(); if(!ball)return; ball.sinceKick+=dt;
    if(ball.owner){ const p=ball.owner; const d=norm(p.vx,p.vy), ahead=14+p.z*0.2; ball.x=p.x+d.x*ahead; ball.y=p.y+d.y*ahead; ball.z=Math.max(0,p.z*0.5); ball.vx=p.vx; ball.vy=p.vy; ball.vz=p.vz; return; }
    ball.vx*=params.ballFriction; ball.vy*=params.ballFriction; ball.x+=ball.vx*dt; ball.y+=ball.vy*dt;
    ball.vz-=params.gravity*dt; ball.z+=ball.vz*dt; if(ball.z<0){ball.z=0; ball.vz*=-0.45; ball.vx*=0.96; ball.vy*=0.96;}
    if(ball.x-ball.r<30){ball.x=30+ball.r; ball.vx*=-params.ballBounce;} if(ball.x+ball.r>W-30){ball.x=W-30-ball.r; ball.vx*=-params.ballBounce;}
    if(ball.y-ball.r<30){ball.y=30+ball.r; ball.vy*=-params.ballBounce;} if(ball.y+ball.r>H-30){ball.y=H-30-ball.r; ball.vy*=-params.ballBounce;}

    for(const p of [...home,...away]){ const d2=dist(p,ball); if(d2<14 && ball.sinceKick>params.pickupCooldown){ ball.owner=p; p.hasBall=true; ball.sinceKick=0; } }

    const gy1=pitchGeom().midY-pitchGeom().goalWidth/2, gy2=pitchGeom().midY+pitchGeom().goalWidth/2;
    if(ball.x>W-40 && ball.y>gy1 && ball.y<gy2 && ball.z<30){ scoreHome++; triggerCelebration(); }
    if(ball.x<40   && ball.y>gy1 && ball.y<gy2 && ball.z<30){ scoreAway++; triggerCelebration(); }
  }
  function triggerCelebration(){ celebrationT=2.2; dom.score.textContent=`${scoreHome} - ${scoreAway}`; }
  function afterCelebrationReset(){ [home,away].forEach(t=>t.forEach(p=>{p.x=p.homeX; p.y=p.homeY; p.vx=p.vy=p.vz=0; p.z=0; p.hasBall=false;})); resetBall(true); }

  function update(dt){
    if(state==='play'){
      // Auto control: always choose nearest HOME teammate to the ball (or the owner if home has it)
      const owner = ball?.owner;
      if (owner && owner.team===TEAM_HOME){
        if (controlled !== owner) controlled = owner;
      } else {
        const nearest = nearestToBall(home);
        if (nearest && controlled !== nearest) controlled = nearest;
      }

      if(isCharging){ const t=performance.now()/1000 - chargeStart; chargePct=Math.min(1, Math.max(0, t/1.2)); } else chargePct=0;
      if(celebrationT>0){ celebrationT-=dt; if(celebrationT<=0){ afterCelebrationReset(); } }
      else {
        timeLeft-=dt; if(timeLeft<=0){ if(half===1) { half=2; [home,away].forEach(t=>t.forEach(p=>{p.homeX=W-p.homeX;p.homeY=H-p.homeY;p.x=p.homeX;p.y=p.homeY;p.vx=p.vy=p.vz=0;p.z=0;})); resetBall(true); timeLeft=params.halfMinutes*60; } else { fulltime(); } }
        dom.clock.textContent=formatClock(Math.max(0,timeLeft));
        controlPlayer(controlled, dt); aiTeam(home,away,dt,true); aiTeam(away,home,dt,false);
        physicsPlayers(home,dt); physicsPlayers(away,dt); ballPhysics(dt);
      }
      if (introT>0){ introT -= dt; }
    } else if(state==='trophy'){
      const win = scoreHome===scoreAway ? null : (scoreHome>scoreAway?TEAM_HOME:TEAM_AWAY);
      if(win!==null){
        for(const p of confetti){ p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=80*dt; if(p.y>H+20){ p.y=-10; p.x=Math.random()*W; p.vy=80+Math.random()*100;} p.rot+=dt*4; }
      }
      trophyT -= dt;
      if(trophyT<=0){ state='end'; dom.overlayEnd.classList.add('visible'); }
    }
  }

  // --- Rendering ---
  function drawSkewedRect(x, y, w, h){
    ctx.beginPath();
    ctx.moveTo(projectX(x,y), y);
    ctx.lineTo(projectX(x+w,y), y);
    ctx.lineTo(projectX(x+w,y+h), y+h);
    ctx.lineTo(projectX(x,y+h), y+h);
    ctx.closePath(); ctx.stroke();
  }
  function drawArc(x,y,r,a1,a2){ ctx.beginPath(); ctx.arc(projectX(x,y), y, r, a1, a2); ctx.stroke(); }
  function drawGoal(left, g){
    const mouthX = left ? 24 : W-30;
    const y1 = g.midY - g.goalWidth/2, y2 = g.midY + g.goalWidth/2;
    ctx.fillStyle = '#eaf2ff';
    const depth = 32;
    const barY = y1 - 6;
    ctx.fillRect(mouthX, y1, 6, g.goalWidth);
    ctx.fillRect(mouthX, barY, left? -depth: depth, 6);
    ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1;
    const cols = 8, rows = 12;
    for (let i=0;i<=cols;i++){
      const t = i/cols; const xFront = mouthX + (left? -t*depth : t*depth);
      ctx.beginPath(); ctx.moveTo(xFront, y1); ctx.lineTo(xFront, y2); ctx.stroke();
    }
    for (let j=0;j<=rows;j++){
      const t = j/rows; const yy = y1 + t*(y2-y1);
      ctx.beginPath(); ctx.moveTo(mouthX + (left? -depth : depth), yy); ctx.lineTo(mouthX, yy); ctx.stroke();
    }
    // corner flags
    ctx.fillStyle = '#ffd54d';
    ctx.fillRect(projectX(30,30)-2, 30-10, 4, 10);
    ctx.fillRect(projectX(W-30,30)-2, 30-10, 4, 10);
    ctx.fillRect(projectX(30,H-30)-2, H-30-10, 4, 10);
    ctx.fillRect(projectX(W-30,H-30)-2, H-30-10, 4, 10);
  }
  function drawSLSPitch(){
    const g = pitchGeom();
    ctx.fillStyle = '#0c1226'; ctx.fillRect(0,0,W,26);
    ctx.fillStyle = '#121a34'; ctx.fillRect(0,26,W,10);
    ctx.fillStyle = '#0c1226'; ctx.fillRect(0,H-26,W,26);
    const grad = ctx.createLinearGradient(0,0,0,H);
    grad.addColorStop(0, '#0fb25a'); grad.addColorStop(1, '#0d7a45');
    ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);
    ctx.globalAlpha = .25;
    const rows = 10, h = (H-60)/rows;
    for (let i=0;i<rows;i++){
      ctx.fillStyle = (i%2? '#000':'#fff');
      const y = 30 + i*h;
      ctx.beginPath();
      ctx.moveTo(projectX(30,y), y);
      ctx.lineTo(projectX(W-30,y), y);
      ctx.lineTo(projectX(W-30,y+h), y+h);
      ctx.lineTo(projectX(30,y+h), y+h);
      ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2.2;
    drawSkewedRect(30,30,W-60,H-60);
    ctx.beginPath(); ctx.moveTo(projectX(W/2,30), 30); ctx.lineTo(projectX(W/2,H-30), H-30); ctx.stroke();
    ctx.beginPath(); ctx.arc(projectX(W/2,H/2), H/2, 60, 0, Math.PI*2); ctx.stroke();
    ctx.beginPath(); ctx.arc(projectX(W/2,H/2), H/2, 3, 0, Math.PI*2); ctx.fillStyle='#fff'; ctx.fill();
    const gwh = g.goalWidth;
    drawSkewedRect(30, H/2 - gwh*0.75, g.boxDepth, gwh*1.5);
    drawSkewedRect(W-30-g.boxDepth, H/2 - gwh*0.75, g.boxDepth, gwh*1.5);
    drawSkewedRect(30, H/2 - gwh*0.33, g.boxDepth*0.45, gwh*0.66);
    drawSkewedRect(W-30-g.boxDepth*0.45, H/2 - gwh*0.33, g.boxDepth*0.45, gwh*0.66);
    drawArc(30+g.boxDepth, H/2, 50, Math.PI*0.6, Math.PI*1.4);
    drawArc(W-30-g.boxDepth, H/2, 50, Math.PI*-0.4, Math.PI*0.4);
    ctx.beginPath(); ctx.arc(projectX(30+g.boxDepth*0.75, H/2), H/2, 2.2, 0, Math.PI*2); ctx.fillStyle='#fff'; ctx.fill();
    ctx.beginPath(); ctx.arc(projectX(W-30-g.boxDepth*0.75, H/2), H/2, 2.2, 0, Math.PI*2); ctx.fill();
    const cr=14;
    drawArc(30,30,cr,0,Math.PI/2);
    drawArc(W-30,30,cr,Math.PI/2,Math.PI);
    drawArc(30,H-30,cr,-Math.PI/2,0);
    drawArc(W-30,H-30,cr,Math.PI,Math.PI*1.5);
    drawGoal(true,g); drawGoal(false,g);
  }

  function drawHuman(p, colors){
    const s = depthScale(p.y);
    const px = projectX(p.x,p.y), py = projectY(p.y,p.z);
    const bodyH = 26*s, bodyW = 14*s, legLen = 14*s, armLen = 12*s;
    const speed = Math.hypot(p.vx, p.vy);
    p.animT += speed * 0.02;
    const swing = Math.sin(p.animT);
    const dir = Math.atan2(p.vy, p.vx) || 0;
    ctx.save();
    ctx.globalAlpha = .25;
    ctx.beginPath(); ctx.ellipse(px + 30, py + 46, 16*s, 6*s, 0, 0, Math.PI*2);
    ctx.fillStyle='#000'; ctx.fill(); ctx.globalAlpha = 1;
    ctx.translate(px, py); ctx.rotate(dir);
    ctx.lineWidth = Math.max(2*s,1.5); ctx.strokeStyle = '#0b0d10';
    ctx.fillStyle = colors[0];
    ctx.beginPath(); ctx.roundRect?.(-bodyW/2, -bodyH/2, bodyW, bodyH, 4*s);
    if (!ctx.roundRect){ ctx.rect(-bodyW/2, -bodyH/2, bodyW, bodyH); }
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = colors[1]; ctx.fillRect(-bodyW/2+2*s, -2*s, bodyW-4*s, 4*s);
    ctx.strokeStyle = '#e8eef6'; ctx.lineWidth = Math.max(2*s,1.6);
    ctx.beginPath(); ctx.moveTo(0, -bodyH/2 + 4*s); ctx.lineTo( (armLen)*swing*0.6, 0);
    ctx.moveTo(0, -bodyH/2 + 4*s); ctx.lineTo(-(armLen)*swing*0.6, 0); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-4*s, bodyH/2); ctx.lineTo(-4*s, bodyH/2 + legLen*(1+swing*0.4));
    ctx.moveTo( 4*s, bodyH/2); ctx.lineTo( 4*s, bodyH/2 + legLen*(1-swing*0.4)); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -bodyH/2 - 7*s, 7*s, 0, Math.PI*2);
    ctx.fillStyle = '#f2d4b1'; ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.font = `${Math.max(10*s,9)}px system-ui, sans-serif`; ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.textAlign = 'center'; ctx.fillText(p.name || '', px, py - 18*s);
    ctx.restore();
    if (p === controlled){ ctx.strokeStyle = '#27e0a6'; ctx.lineWidth = 2; ctx.strokeRect(px - 12*s, py - 20*s, 24*s, 30*s); }
    if (p.hasBall){ ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, py, 16*s, 0, Math.PI*2); ctx.stroke(); }
  }

  function drawBall(){
    if (!ball) return; const s = depthScale(ball.y);
    const px = projectX(ball.x, ball.y), py = projectY(ball.y, ball.z);
    ctx.save();
    ctx.globalAlpha = .25; ctx.beginPath();
    ctx.ellipse(px + 30, (ball.y + ball.r) + 46, 10*s*(1+0.03*ball.z), 4*s*(1+0.03*ball.z), 0, 0, Math.PI*2);
    ctx.fillStyle = '#000'; ctx.fill(); ctx.globalAlpha = 1;
    const grad = ctx.createRadialGradient(px-2, py-2, 2, px, py, ball.r+3*s);
    grad.addColorStop(0,'#fff'); grad.addColorStop(1,'#c6d2e3');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(px, py, ball.r*s*(1+0.01*ball.z), 0, Math.PI*2); ctx.fill();
    ctx.restore();
  }

  function drawFloatingTitle(){
    if (introT <= 0) return;
    const t = performance.now()/1000;
    const bob = Math.sin(t*2)*6;
    const alpha = Math.max(0, Math.min(1, introT/2.5));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '900 54px system-ui, sans-serif';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.fillText('SOCCER IN THE AIR', W/2, H/2 - 110 + bob);
    ctx.restore();
  }

  function render(){
    W = canvas.clientWidth || 1100; H = canvas.clientHeight || 650;
    drawSLSPitch();
    const all = [
      ...home.map(p=>({t:'p',y:projectY(p.y,p.z),team:'home',obj:p})),
      ...away.map(p=>({t:'p',y:projectY(p.y,p.z),team:'away',obj:p})),
      {t:'b',y:projectY(ball?.y||0, ball?.z||0),obj:ball}
    ].sort((a,b)=>a.y-b.y);
    for (const it of all){ if (it.t==='p') drawHuman(it.obj, it.team==='home' ? kits.home : kits.away); else if (it.t==='b') drawBall(); }
    if (state==='play' && introT>0) drawFloatingTitle();
    if (state==='trophy'){
      const win = scoreHome===scoreAway ? null : (scoreHome>scoreAway?0:1);
      const color = win===0 ? kits.home[0] : kits.away[0];
      for(const c of confetti){ ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.fillStyle = c.col; ctx.fillRect(-c.w/2, -c.h/2, c.w, c.h); ctx.restore(); }
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, 40, W, 80); ctx.fillStyle = '#fff'; ctx.font = '900 36px system-ui, sans-serif'; ctx.textAlign='center';
      ctx.fillText(win===null ? 'Match Drawn' : `🏆 ${(win===0?kits.homeName:kits.awayName)} Champions!`, W/2, 90); ctx.restore();
      drawTrophy(W/2, H/2 - 10, 1.1, color||"#ffd54d");
    }
    if (state==='play' && celebrationT>0){
      ctx.save(); ctx.globalAlpha = Math.min(1, celebrationT/2.2 + 0.2); ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(0, H/2-60, W, 120);
      ctx.fillStyle = '#fff'; ctx.font = '900 64px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('GOAL!', W/2, H/2+20); ctx.restore();
    }
  }

  function hexToRgb(hex){ const v = hex.replace('#',''); return { r:parseInt(v.slice(0,2),16), g:parseInt(v.slice(2,4),16), b:parseInt(v.slice(4,6),16) }; }
  function drawTrophy(cx, cy, s, color="#ffd54d"){
    ctx.save(); ctx.translate(cx, cy);
    const t = performance.now()/1000; const wob = Math.sin(t*2)*0.06; ctx.rotate(wob);
    ctx.fillStyle = '#4b3b1f'; ctx.fillRect(-24*s, 18*s, 48*s, 10*s);
    ctx.fillStyle = '#6a5229'; ctx.fillRect(-18*s, 12*s, 36*s, 6*s);
    const rgb = hexToRgb(color); const grad = ctx.createLinearGradient(0,-30*s,0,20*s);
    grad.addColorStop(0, `rgba(${rgb.r},${rgb.g},${rgb.b},1)`);
    grad.addColorStop(1, `rgba(${min255(rgb.r+40)},${min255(rgb.g+40)},${min255(rgb.b+40)},1)`);
    ctx.fillStyle = grad; ctx.strokeStyle = '#f7f1c5'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12*s, -30*s); ctx.quadraticCurveTo(-22*s, -10*s, -14*s, 8*s); ctx.lineTo(14*s, 8*s); ctx.quadraticCurveTo(22*s, -10*s, 12*s, -30*s); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-12*s, -24*s); ctx.quadraticCurveTo(-28*s, -18*s, -18*s, -6*s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12*s, -24*s); ctx.quadraticCurveTo(28*s, -18*s, 18*s, -6*s); ctx.stroke();
    ctx.fillStyle = '#fff8c6'; for(let i=0;i<5;i++){ const a = (i*72 + t*120)%360 * Math.PI/180; ctx.fillRect(Math.cos(a)*6*s-1, Math.sin(a)*6*s-1, 2, 2); }
    ctx.restore();
  }
  function min255(v){ return Math.min(255, v); }

  // Loop
  let last = performance.now();
  function loop(ts){
    const dt = Math.min(0.033, (ts - last)/1000); last = ts;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }
  resetBall(true);
  requestAnimationFrame(loop);

  // Buttons
  dom.btnStart.addEventListener('click', () => { startMatch(); });
  dom.btnRestart?.addEventListener('click', () => { dom.overlayEnd.classList.remove('visible'); dom.overlay.classList.add('visible'); });

})();