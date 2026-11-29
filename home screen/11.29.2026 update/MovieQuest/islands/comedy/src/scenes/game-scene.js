import {showDialogue, showProgress, bindProgressButton} from '../../../../shared/dialogue.js';
import Phaser from '../lib/phaser.js';
import {SCENE_KEYS} from '../common/scene-keys.js';
import {ROOMS} from '../common/rooms.js';
import {ENCOUNTERS} from '../common/encounters.js';
import {newProfile,applyChoice,recommend,explain} from '../common/recommender.js';
const SPEED=240,RANGE=105;
export class GameScene extends Phaser.Scene{
 constructor(){super({key:SCENE_KEYS.GAME_SCENE});}
 create(){this.profile=newProfile();this.completed=new Set();this.mode='explore';this.active=null;this.room='strip';this.ui=[];this.world=[];this.player=null;this.hud=[];this.hudCamera=this.cameras.add(0,0,1280,720);
 this.cursors=this.input.keyboard.createCursorKeys();this.keys=this.input.keyboard.addKeys('W,A,S,D,E,J,ESC,ONE,TWO,THREE,R');
 bindProgressButton(this,'Trip Itinerary');this.input.keyboard.on('keydown-J',()=>this.toggleNotebook());this.input.keyboard.on('keydown-ESC',()=>{if(this.mode==='notebook')this.clearOverlay();});
 this.input.keyboard.on('keydown-E',()=>this.interact());this.input.keyboard.on('keydown-ONE',()=>this.choose(0));this.input.keyboard.on('keydown-TWO',()=>this.choose(1));this.input.keyboard.on('keydown-THREE',()=>this.choose(2));
 this.input.keyboard.on('keydown-R',()=>{if(this.mode==='results')this.scene.restart();});this.drawRoom('strip');}
 addWorld(o){this.world.push(o);this.hudCamera.ignore(o);return o;}
 hudObject(o){this.hud.push(o);this.cameras.main.ignore(o);return o;}
 hudLabel(x,y,t,size=18,color="#e8e8e8"){return this.hudObject(this.add.text(x,y,t,{fontFamily:"monospace",fontSize:`${size}px`,color}).setOrigin(.5));}
 clearWorld(){this.world.forEach(o=>o.destroy());this.world=[];}
 rect(x,y,w,h,c){return this.addWorld(this.add.rectangle(x,y,w,h,c));}
 circle(x,y,r,c){return this.addWorld(this.add.circle(x,y,r,c));}
 label(x,y,t,size=18,color='#e8e8e8'){return this.addWorld(this.add.text(x,y,t,{fontFamily:'monospace',fontSize:`${size}px`,color,align:'center'}).setOrigin(.5));}
 drawRoom(key,spawn){this.clearWorld();this.hud.forEach(o=>o.destroy());this.hud=[];this.room=key;const r=ROOMS[key];this.mode='explore';
 this.rect(640,360,1280,720,0x101820);if(key==="strip"){this.addWorld(this.add.image(160,60,"comedy-strip").setOrigin(0));}else{this.rect(640,367,1140,610,r.floor);this.rect(640,86,1140,44,r.trim);
 for(let x=100;x<1200;x+=64)for(let y=135;y<625;y+=64){const g=this.add.graphics();g.lineStyle(1,0xffffff,.07);g.strokeRect(x,y,64,64);this.addWorld(g);}
 }this.hudObject(this.add.rectangle(640,30,1280,60,0));this.hudObject(this.add.rectangle(640,687.5,1280,65,0));this.hudLabel(640,36,r.title,29,'#e9d9b5');
 if(key!=="strip")for(const prop of r.props)this.drawProp(prop);
 if(key!=="strip")for(const d of r.doors){this.rect(d.x,d.y,110,28,0x1d2029);this.rect(d.x,d.y,88,12,0xd5b06c);this.label(d.x,d.y+32,d.label,14,'#fff2ce');}
 for(const e of ENCOUNTERS.filter(e=>e.room===key)){this.circle(e.x,e.y-43,10,0xe6cc78);this.label(e.x,e.y-68,this.completed.has(e.id)?'✓':'?',22,'#fff1a8');}
 const pos=spawn||r.spawn;this.player=this.drawVacationer(pos.x,pos.y);
 this.hint=this.hudLabel(640,685,'WASD / arrows: move  •  E: interact / enter  •  J: log',18,'#e8e8e8');
 this.status=this.hudLabel(1070,36,`Moments: ${this.completed.size} / ${ENCOUNTERS.length}`,16,'#e9d9b5');const cam=this.cameras.main;if(key==='strip'){this.player.setScale(.27*73/83);cam.setViewport(0,60,1280,595).setBounds(160,60,960,640).setZoom(2).startFollow(this.player,true,.14,.14);cam.centerOn(this.player.x,this.player.y);}else{cam.stopFollow();cam.removeBounds();cam.setViewport(0,0,1280,720).setZoom(1).setScroll(0,0);}}
 drawProp(p){const {x,y,kind}=p;
 if(kind==='bed'){this.rect(x,y,190,115,0x5b304d);this.rect(x,y+12,175,85,0xa95e78);this.rect(x-55,y-25,55,35,0xf3dfbf);this.rect(x+55,y-25,55,35,0xf3dfbf);}
 else if(kind==='bath'){this.rect(x,y,175,115,0xe8e5d9);this.rect(x,y,145,83,0x8ac4c8);this.circle(x+18,y-3,28,0xe5b05a);this.label(x+18,y-3,'TIGER',13,'#4a2c21');}
 else if(kind==='suitcase'){this.rect(x,y,110,70,0x6e9aaf);this.rect(x,y-30,45,9,0xe4c46b);this.rect(x,y,95,8,0xd8b868);}
 else if(kind==='slots'){for(let i=-1;i<=1;i++){this.rect(x+i*90,y,65,125,0x8d3e79);this.rect(x+i*90,y-15,50,54,0xf2c85c);this.label(x+i*90,y-15,'777',17,'#51294d');}}
 else if(kind==='roulette'){this.circle(x,y,80,0x704126);this.circle(x,y,66,0x192a28);this.circle(x,y,51,0xb65443);this.circle(x,y,24,0x191f22);}
 else if(kind==='flowers'){for(let i=0;i<5;i++){this.circle(x-50+i*25,y-15+(i%2)*18,20,[0xf0b2c4,0xffe3a4,0xd9a7e4][i%3]);this.circle(x-50+i*25,y-15+(i%2)*18,7,0xf7edce);}}
 else if(kind==='cake'){this.rect(x,y+30,155,16,0xe4c9a6);this.rect(x,y,100,62,0xffe8e5);this.rect(x,y-45,65,30,0xf3c9da);this.label(x,y-46,'♥',22,'#c3426b');}
 else if(kind==='arch'){this.rect(x-100,y,12,110,0xe5c6aa);this.rect(x+100,y,12,110,0xe5c6aa);this.rect(x,y-55,215,14,0xe5c6aa);this.label(x,y-55,'♥  ♥  ♥',20,'#e7839e');}
 else if(kind==='booth'){this.rect(x,y,190,100,0x953f4b);this.rect(x,y,125,65,0xc99d6d);this.rect(x,y-7,90,8,0xf4d9ad);}
 else if(kind==='jukebox'){this.rect(x,y,95,135,0x6a2e64);this.rect(x,y-18,70,75,0xf1b94e);this.label(x,y-18,'♪',36,'#7a3261');}
 else if(kind==='coffee'){this.rect(x,y,160,55,0x9c6b45);this.circle(x,y-10,20,0xf0e1c3);this.circle(x,y-10,14,0x694431);}
 else if(kind==='palm'){this.rect(x,y+20,16,110,0x775239);for(let i=0;i<6;i++){const a=i*Math.PI/3;this.rect(x+Math.cos(a)*35,y-40+Math.sin(a)*24,90,13,0x38826a);}}
 else if(kind==='neon'){this.rect(x,y,165,90,0x241d3c);this.label(x,y,'VEGAS!',27,'#ff8cce');}
 else if(kind==='fountain'){this.circle(x,y,58,0x2e4656);this.circle(x,y,42,0x6496a0);}}
 drawVacationer(x,y){const c=this.add.container(x,y);const pixels=[
 [0,-23,30,10,0x4b3023],[0,-17,34,7,0x6d4530],
 [0,-6,28,25,0xe2b087],[-9,-9,6,7,0x222b37],[9,-9,6,7,0x222b37],
 [0,18,34,29,0x35b9bc],[0,8,12,5,0xf2e5bb],
 [-10,39,12,18,0xe4c66c],[10,39,12,18,0xe4c66c],
 [-24,16,9,24,0xe2b087],[24,16,9,24,0xe2b087],
 [-10,51,15,8,0xf0ede4],[10,51,15,8,0xf0ede4]];
 for(const [px,py,w,h,color] of pixels)c.add(this.add.rectangle(px,py,w,h,color));this.addWorld(c);return c;}
 nearby(){const e=ENCOUNTERS.find(e=>e.room===this.room&&!this.completed.has(e.id)&&Phaser.Math.Distance.Between(this.player.x,this.player.y,e.x,e.y)<RANGE);
 if(e)return {kind:'encounter',value:e,distance:Phaser.Math.Distance.Between(this.player.x,this.player.y,e.x,e.y)};
 const doors=ROOMS[this.room].doors.map(d=>({kind:'door',value:d,distance:Phaser.Math.Distance.Between(this.player.x,this.player.y,d.x,d.y)})).filter(d=>d.distance<(this.room==="strip"?32:RANGE)).sort((a,b)=>a.distance-b.distance);return doors[0]||null;}
 update(_,delta){if(this.mode!=='explore')return;let dx=0,dy=0;
 if(this.cursors.left.isDown||this.keys.A.isDown)dx--;if(this.cursors.right.isDown||this.keys.D.isDown)dx++;
 if(this.cursors.up.isDown||this.keys.W.isDown)dy--;if(this.cursors.down.isDown||this.keys.S.isDown)dy++;
 const mag=Math.hypot(dx,dy)||1;if(this.room==="strip"){const step=Math.min(delta,50)/1000*SPEED/mag;const blocked=(x,y)=>[[225,75,126,155],[512,86,128,148],[816,60,272,174],[928,480,160,153],[388,352,265,116]].some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h);const x=Phaser.Math.Clamp(this.player.x+dx*step,170,1110),y=Phaser.Math.Clamp(this.player.y+dy*step,75,685);if(!blocked(x,this.player.y))this.player.x=x;if(!blocked(this.player.x,y))this.player.y=y;}else{this.player.x=Phaser.Math.Clamp(this.player.x+dx/mag*SPEED*delta/1000,115,1165);this.player.y=Phaser.Math.Clamp(this.player.y+dy/mag*SPEED*delta/1000,160,575);}
 const n=this.nearby();this.hint.setText(n?`Press E: ${n.kind==='door'?'Enter '+n.value.label:n.value.name}`:'WASD / arrows: move  •  E: interact / enter  •  J: log');}
 toggleNotebook(){if(this.mode==='notebook'){this.clearOverlay();return;}if(this.mode!=='explore')return;this.mode='notebook';this.overlay();showProgress(this,'TRIP ITINERARY',ENCOUNTERS);}
 interact(){if(this.mode!=='explore')return;const n=this.nearby();if(!n)return;
 if(n.kind==='door'){this.drawRoom(n.value.to,n.value.spawn);return;}
 this.active=n.value;this.mode='choice';this.overlay();showDialogue(this,n.value);}
 choose(index){if(this.mode!=='choice'||!this.active)return;const e=this.active,c=e.choices[index];if(!c)return;
 applyChoice(this.profile,c.effects);this.completed.add(e.id);this.active=null;this.clearOverlay();
 if(this.completed.size===ENCOUNTERS.length)this.showResults();else this.drawRoom(this.room,{x:this.player.x,y:this.player.y});}
 overlay(){const o=this.add.rectangle(640,360,1040,540,0x182532).setStrokeStyle(4,0xc7a66d).setDepth(100);this.ui.push(o);this.cameras.main.ignore(o);}
 write(x,y,t,size){const o=this.add.text(x,y,t,{fontFamily:'monospace',fontSize:`${size}px`,color:'#f2ead7',wordWrap:{width:930}});o.setDepth(101);this.ui.push(o);this.cameras.main.ignore(o);return o;}
 clearOverlay(){this.ui.forEach(o=>o.destroy());this.ui=[];this.mode='explore';}
 showResults(){this.mode='results';this.overlay();const results=recommend(this.profile);
 this.write(160,130,'WEEKEND COMPLETE • COMEDY UNLOCKED',29);
 this.write(160,215,`Your movie: ${results[0].title} (${results[0].year})`,25);
 this.write(160,285,`Compatibility: ${results[0].score.toFixed(1)}%`,22);
 this.write(160,340,explain(this.profile,results[0]),19);
 this.write(160,405,`Also try: ${results[1].title} and ${results[2].title}`,18);
 this.write(160,540,'Press R to take another trip.',18);}
}
