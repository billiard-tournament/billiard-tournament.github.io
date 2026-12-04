// Bộ não bot (luồng phụ): mô phỏng và chấm điểm các cú đánh. Tạo tự động từ game.js. © Nguyen Khang MEDIA
const {R,TW,TH,CUSH,PHYS_DT,MU_SLIDE,MU_ROLL,E_BALL,E_RAIL,E_JAW}={"R":12,"TW":1000,"TH":540,"CUSH":68,"PHYS_DT":0.0016666666666666668,"MU_SLIDE":520,"MU_ROLL":42,"E_BALL":0.95,"E_RAIL":0.78,"E_JAW":0.6};
const SEG=[[104,68,468,68,0],[104,68,78,44,1],[468,68,482,42,1],[896,68,532,68,0],[896,68,922,44,1],[532,68,518,42,1],[104,472,468,472,0],[104,472,78,496,1],[468,472,482,498,1],[896,472,532,472,0],[896,472,922,496,1],[532,472,518,498,1],[68,104,68,436,0],[68,104,44,78,1],[68,436,44,462,1],[932,104,932,436,0],[932,104,956,78,1],[932,436,956,462,1]], POCKETS=[[54,54,21],[946,54,21],[54,486,21],[946,486,21],[500,44,19],[500,496,19]];
function mat3(){return [1,0,0,0,1,0,0,0,1]} function mul(a){return a}
function physStep(list, dt, ev) {
    for (const b of list) {
      const sp = Math.hypot(b.vx, b.vy);
      const slx = b.vx - b.sx, sly = b.vy - b.sy, sl = Math.hypot(slx, sly);
      if (sl > 2) {
        const frac = Math.min(1, MU_SLIDE * dt * 3.5 / sl);
        b.vx -= slx * frac * (2 / 7); b.vy -= sly * frac * (2 / 7);
        b.sx += slx * frac * (5 / 7); b.sy += sly * frac * (5 / 7);
      } else if (sp > 0) {
        const d = Math.max(0, sp - MU_ROLL * dt) / sp; b.vx *= d; b.vy *= d; b.sx = b.vx; b.sy = b.vy;
      }
      b.side *= (1 - 0.6 * dt);
      if (Math.hypot(b.vx, b.vy) < 1.5 && Math.hypot(b.sx, b.sy) < 3) { b.vx = b.vy = b.sx = b.sy = 0; }
      const ss = Math.hypot(b.sx, b.sy);
      if (ev.rotate && ss > 0.01) { b.rot = mul(mat3([-b.sy / ss, b.sx / ss, 0], ss * dt / R), b.rot); b.dirty = true; }
      b.x += b.vx * dt; b.y += b.vy * dt;
    }
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], c = list[j]; const dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy);
      if (d < 2 * R && d > 0) {
        const nx = dx / d, ny = dy / d, ov = 2 * R - d;
        a.x -= nx * ov / 2; a.y -= ny * ov / 2; c.x += nx * ov / 2; c.y += ny * ov / 2;
        const rv = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny;
        if (rv > 0) { const jn = rv * (1 + E_BALL) / 2; a.vx -= jn * nx; a.vy -= jn * ny; c.vx += jn * nx; c.vy += jn * ny; ev.hit(a, c); }
      }
    }
    for (const b of list) {
      for (const [x1, y1, x2, y2, jaw] of SEG) {
        const ex = x2 - x1, ey = y2 - y1, L2 = ex * ex + ey * ey;
        let t = ((b.x - x1) * ex + (b.y - y1) * ey) / L2; t = Math.max(0, Math.min(1, t));
        const px = x1 + ex * t, py = y1 + ey * t, dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy);
        if (d < R && d > 0) {
          const nx = dx / d, ny = dy / d; b.x += nx * (R - d); b.y += ny * (R - d);
          const vn = b.vx * nx + b.vy * ny;
          if (vn < 0) {
            const er = jaw ? E_JAW : E_RAIL, tx = -ny, ty = nx, vt = b.vx * tx + b.vy * ty, vt2 = vt * (jaw ? 0.85 : 0.92) + b.side * Math.abs(vn) * 0.45;
            b.vx = -vn * er * nx + vt2 * tx; b.vy = -vn * er * ny + vt2 * ty;
            const sn = b.sx * nx + b.sy * ny, st = b.sx * tx + b.sy * ty;
            b.sx = -sn * 0.3 * nx + st * 0.8 * tx; b.sy = -sn * 0.3 * ny + st * 0.8 * ty;
            b.side *= 0.55;
            ev.rail(b);
          }
        }
      }
      for (const [px, py, pr] of POCKETS) if (Math.hypot(b.x - px, b.y - py) < pr) { ev.pot(b, px, py); break; }
      if (!b.in && (b.x < 20 || b.x > TW - 20 || b.y < 20 || b.y > TH - 20)) ev.pot(b, Math.max(54, Math.min(946, b.x)), Math.max(54, Math.min(486, b.y)));
    }
  }
function launch(cb, p) {
    const V = (90 + 2350 * Math.pow(p.power, 1.15)) * (p.force || 1), dx = Math.cos(p.aim), dy = Math.sin(p.aim);
    cb.vx = dx * V; cb.vy = dy * V;
    const sm = p.spinMul || 1;
    cb.sx = -dx * V * 1.125 * p.spin[1] * sm; cb.sy = -dy * V * 1.125 * p.spin[1] * sm;
    cb.side = -p.spin[0] * sm;
  }

function blocked(x1,y1,x2,y2,ign,list){const ex=x2-x1,ey=y2-y1,L2=ex*ex+ey*ey||1;for(const o of list){if(o.in||ign.includes(o))continue;let t=((o.x-x1)*ex+(o.y-y1)*ey)/L2;t=Math.max(0,Math.min(1,t));if(Math.hypot(o.x-(x1+ex*t),o.y-(y1+ey*t))<2*R+1)return true;}return false;}
function ease(cx,cy,tgt,list){const obs=list.filter(o=>o.n!==0);let best=0;for(const [px,py] of POCKETS){const dxp=px-tgt.x,dyp=py-tgt.y,dp=Math.hypot(dxp,dyp);if(!dp)continue;const ux=dxp/dp,uy=dyp/dp,gx=tgt.x-ux*2*R,gy=tgt.y-uy*2*R,adx=gx-cx,ady=gy-cy,ad=Math.hypot(adx,ady);if(ad<1)continue;const cut=(adx/ad)*ux+(ady/ad)*uy;if(cut<0.25)continue;if(blocked(cx,cy,gx,gy,[tgt],obs)||blocked(tgt.x,tgt.y,px,py,[tgt],obs))continue;const e=Math.pow(cut,1.6)*(1-Math.min(0.6,(ad+dp)/2200));if(e>best)best=e;}return best;}
function sim(balls,p){const list=balls.map(b=>({n:b.n,x:b.x,y:b.y,vx:0,vy:0,sx:0,sy:0,side:0,in:false,fall:0,px:0,py:0}));const cue=list.find(b=>b.n===0);if(p.cx!=null){cue.x=p.cx;cue.y=p.cy;}launch(cue,p);
 const r={first:null,potted:[]};const ev={rotate:false,rail(){},hit(a,c){if(r.first==null){const cb=a.n===0?a:c.n===0?c:null;if(cb)r.first=(cb===a?c:a).n;}},pot(b){b.in=true;b.vx=b.vy=b.sx=b.sy=0;r.potted.push(b.n);}};
 let act=list.slice();for(let i=0;i<6000;i++){physStep(act,PHYS_DT,ev);if(r.potted.length)act=act.filter(b=>!b.in);if(i%30===29&&!act.some(b=>b.vx||b.vy))break;}
 r.list=list.filter(b=>!b.in);r.cue=list.find(b=>b.n===0);return r;}
function score(balls,p,low){const r=sim(balls,p),scr=r.potted.includes(0),legal=!scr&&r.first===low;if(scr)return -120;if(!legal)return r.first==null?-90:-70;if(r.potted.includes(9))return 1000;
 const rest=r.list.filter(b=>b.n>0),pot=r.potted.filter(n=>n>0).length;if(pot){const nl=rest.length?rest.reduce((m,b)=>b.n<m.n?b:m):null;return 60*pot+(nl?70*ease(r.cue.x,r.cue.y,nl,r.list):0);}
 const tl=rest.reduce((m,b)=>b.n<m.n?b:m,rest[0]);return 5-40*(tl?ease(r.cue.x,r.cue.y,tl,r.list):0);}
onmessage=(e)=>{const {id,balls,cands,low,noise}=e.data;const sc=cands.map(c=>[score(balls,c,low),c]);sc.sort((a,b)=>b[0]-a[0]);
 const top=sc.slice(0,6).map(t=>{let n=0;for(const sg of [-1,1])n+=score(balls,Object.assign({},t[1],{aim:t[1].aim+sg*noise}),low);return [(t[0]+n)/3+Math.min(t[0],n/2)*0.3,t[1]];}).sort((a,b)=>b[0]-a[0]);
 postMessage({id,ranked:top});};