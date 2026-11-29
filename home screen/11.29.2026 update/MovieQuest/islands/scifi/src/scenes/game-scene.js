import {drawHub,blocked} from '../../../../shared/hub-layout.js';
import {showDialogue, showProgress, bindProgressButton} from '../../../../shared/dialogue.js';
import Phaser from '../lib/phaser.js';
import {SCENE_KEYS} from '../common/scene-keys.js';
import {ROOMS} from '../common/rooms.js';
import {ENCOUNTERS} from '../common/encounters.js';
import {newProfile,applyChoice,recommend,explain} from '../common/recommender.js';
const SPEED=240,RANGE=105;
export class GameScene extends Phaser.Scene{
 constructor(){super({key:SCENE_KEYS.GAME_SCENE});}
 create(){this.profile=newProfile();this.completed=new Set();this.mode='explore';this.active=null;this.room='colony';this.ui=[];this.world=[];this.player=null;
 this.cursors=this.input.keyboard.createCursorKeys();this.keys=this.input.keyboard.addKeys('W,A,S,D,E,J,ESC,ONE,TWO,THREE,R');
 bindProgressButton(this,'Mission Log');this.input.keyboard.on('keydown-J',()=>this.toggleNotebook());this.input.keyboard.on('keydown-ESC',()=>{if(this.mode==='notebook')this.clearOverlay();});
 this.input.keyboard.on('keydown-E',()=>this.interact());this.input.keyboard.on('keydown-ONE',()=>this.choose(0));this.input.keyboard.on('keydown-TWO',()=>this.choose(1));this.input.keyboard.on('keydown-THREE',()=>this.choose(2));
 this.input.keyboard.on('keydown-R',()=>{if(this.mode==='results')this.scene.restart();});this.drawRoom('colony');}
 addWorld(o){this.world.push(o);return o;}
 clearWorld(){this.world.forEach(o=>o.destroy());this.world=[];}
 rect(x,y,w,h,c){return this.addWorld(this.add.rectangle(x,y,w,h,c));}
 circle(x,y,r,c){return this.addWorld(this.add.circle(x,y,r,c));}
 label(x,y,t,size=18,color='#e8e8e8'){return this.addWorld(this.add.text(x,y,t,{fontFamily:'monospace',fontSize:`${size}px`,color,align:'center'}).setOrigin(.5));}
 drawRoom(key,spawn){this.clearWorld();this.room=key;const r=ROOMS[key];this.mode='explore';
 this.rect(640,360,1280,720,0x101820);this.rect(640,367,1140,610,r.floor);this.rect(640,86,1140,44,r.trim);
 for(let x=100;x<1200;x+=64)for(let y=135;y<625;y+=64){const g=this.add.graphics();g.lineStyle(1,0xffffff,.07);g.strokeRect(x,y,64,64);this.addWorld(g);}
 drawHub(this,key);
 this.label(640,36,r.title,29,'#e9d9b5');
 for(const prop of r.props)this.drawProp(prop);
 for(const d of r.doors){this.rect(d.x,d.y,110,28,0x1d2029);this.rect(d.x,d.y,88,12,0x61d6e9);this.label(d.x,d.y+32,d.label,14,'#fff2ce');}
 for(const e of ENCOUNTERS.filter(e=>e.room===key)){this.circle(e.x,e.y-43,10,0xe6cc78);this.label(e.x,e.y-68,this.completed.has(e.id)?'✓':'?',22,'#fff1a8');}
 const pos=spawn||r.spawn;this.player=this.drawExplorer(pos.x,pos.y);
 this.hint=this.label(640,685,'WASD / arrows: move  •  E: interact / enter  •  J: log',18,'#e8e8e8');
 this.status=this.label(1070,36,`Encounters: ${this.completed.size} / ${ENCOUNTERS.length}`,16,'#e9d9b5');}
 drawProp(p){const {x,y,kind}=p;
 if(kind==='pills'){this.rect(x,y,110,66,0x182b39);this.rect(x-22,y,30,13,0xe34b53);this.rect(x+22,y,30,13,0x468de8);}
 if(kind==='vehicle'){this.rect(x,y,160,78,0x9baab5);this.rect(x,y,65,62,0x26384e);for(const dx of [-60,60])for(const dy of [-38,38])this.rect(x+dx,y+dy,28,17,0x17212d);this.rect(x+66,y,12,24,0x57deed);}
 if(kind==='robot'){this.rect(x,y,100,120,0x24405b);this.circle(x,y-29,19,0xb8d1dc);this.rect(x,y+14,42,49,0x8398a9);this.rect(x-8,y-31,6,4,0x54e9ff);this.rect(x+8,y-31,6,4,0x54e9ff);}
 if(kind==='computer'){this.rect(x,y,170,95,0x182b39);this.rect(x,y-13,137,48,0x276c85);this.circle(x,y-13,16,0x121d31);this.rect(x,y+28,100,10,0x61d6e9);}
 if(kind==='egg'){this.rect(x,y+25,110,65,0x233747);this.addWorld(this.add.ellipse(x,y-10,56,82,0x798b56));this.rect(x,y-43,25,6,0x37482e);}
 this.label(x,y+65,{pills:'Red / Blue Pills',vehicle:'Time Machine',robot:'Humanoid Robot',computer:'Navigation Computer',egg:'Alien Egg'}[kind],16);}
 drawExplorer(x,y){const c=this.add.container(x,y);const pixels=[
 [0,-23,30,10,0x4b3023],[0,-17,34,7,0x6d4530],
 [0,-6,28,25,0xe2b087],[-9,-9,6,7,0x222b37],[9,-9,6,7,0x222b37],
 [0,18,34,29,0xbac7cf],[-13,9,9,8,0xef893a],[13,9,9,8,0xef893a],[0,8,12,5,0xef893a],
 [-10,39,12,18,0x343b4a],[10,39,12,18,0x343b4a],
 [-24,16,9,24,0x596675],[24,16,9,24,0x596675],
 [-10,51,15,8,0x303b48],[10,51,15,8,0x303b48]];
 for(const [px,py,w,h,color] of pixels)c.add(this.add.rectangle(px,py,w,h,color));this.addWorld(c);return c;}
 nearby(){const e=ENCOUNTERS.find(e=>e.room===this.room&&!this.completed.has(e.id)&&Phaser.Math.Distance.Between(this.player.x,this.player.y,e.x,e.y)<RANGE);
 if(e)return {kind:'encounter',value:e,distance:Phaser.Math.Distance.Between(this.player.x,this.player.y,e.x,e.y)};
 const doors=ROOMS[this.room].doors.map(d=>({kind:'door',value:d,distance:Phaser.Math.Distance.Between(this.player.x,this.player.y,d.x,d.y)})).filter(d=>d.distance<RANGE).sort((a,b)=>a.distance-b.distance);return doors[0]||null;}
 update(_,delta){if(this.mode!=='explore')return;let dx=0,dy=0;
 if(this.cursors.left.isDown||this.keys.A.isDown)dx--;if(this.cursors.right.isDown||this.keys.D.isDown)dx++;
 if(this.cursors.up.isDown||this.keys.W.isDown)dy--;if(this.cursors.down.isDown||this.keys.S.isDown)dy++;
 const mag=Math.hypot(dx,dy)||1;const step=Math.min(delta,50)/1000*SPEED/mag;
 const x=Phaser.Math.Clamp(this.player.x+dx*step,115,1165),y=Phaser.Math.Clamp(this.player.y+dy*step,160,575);
 if(!blocked(this.room,x,this.player.y))this.player.x=x;
 if(!blocked(this.room,this.player.x,y))this.player.y=y;
 const n=this.nearby();this.hint.setText(n?`Press E: ${n.kind==='door'?'Enter '+n.value.label:n.value.name}`:'WASD / arrows: move  •  E: interact / enter  •  J: log');}
 toggleNotebook(){if(this.mode==='notebook'){this.clearOverlay();return;}if(this.mode!=='explore')return;this.mode='notebook';this.overlay();showProgress(this,'MISSION LOG',ENCOUNTERS);}
 interact(){if(this.mode!=='explore')return;const n=this.nearby();if(!n)return;
 if(n.kind==='door'){this.drawRoom(n.value.to,n.value.spawn);return;}
 this.active=n.value;this.mode='choice';this.overlay();showDialogue(this,n.value);}
 choose(index){if(this.mode!=='choice'||!this.active)return;const e=this.active,c=e.choices[index];if(!c)return;
 applyChoice(this.profile,c.effects);this.completed.add(e.id);this.active=null;this.clearOverlay();
 if(this.completed.size===ENCOUNTERS.length)this.showResults();else this.drawRoom(this.room,{x:this.player.x,y:this.player.y});}
 overlay(){this.ui.push(this.add.rectangle(640,360,1040,540,0x182532).setStrokeStyle(4,0x61d6e9));}
 write(x,y,t,size){const o=this.add.text(x,y,t,{fontFamily:'monospace',fontSize:`${size}px`,color:'#f2ead7',wordWrap:{width:930}});this.ui.push(o);return o;}
 clearOverlay(){this.ui.forEach(o=>o.destroy());this.ui=[];this.mode='explore';}
 showResults(){this.mode='results';this.overlay();const results=recommend(this.profile);
 this.write(160,130,'SCI-FI ISLAND • MISSION COMPLETE',29);
 this.write(160,215,`Your movie: ${results[0].title} (${results[0].year})`,25);
 this.write(160,285,`Compatibility: ${results[0].score.toFixed(1)}%`,22);
 this.write(160,340,explain(this.profile,results[0]),19);
 this.write(160,405,`Also try: ${results[1].title} and ${results[2].title}`,18);
 this.write(160,540,'Press R to explore again.',18);}
}
