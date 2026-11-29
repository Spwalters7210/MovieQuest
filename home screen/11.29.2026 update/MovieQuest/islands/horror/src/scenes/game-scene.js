import {TOWN_BOUNDS,townBlocked} from '../common/town-map.js';
import {drawHub,blocked} from '../../../../shared/hub-layout.js';
import {showDialogue, showProgress, bindProgressButton} from '../../../../shared/dialogue.js';
import Phaser from '../lib/phaser.js';
import {SCENE_KEYS} from '../common/scene-keys.js';
import {ROOMS} from '../common/rooms.js';
import {ENCOUNTERS} from '../common/encounters.js';
import {newProfile,applyChoice,recommend,explain} from '../common/recommender.js';
const SPEED=240,RANGE=105;
// Approximate furniture footprints, since the supplied TMX has no collision objects.
function houseBlocked(x,y){return [[760,270,18,21],[777,270,40,24],[808,270,17,24],[865,270,25,24],[630,373,20,29]].some(([a,b,w,h])=>x>=a-5&&x<=a+w+5&&y>=b-5&&y<=b+h+5);}

function hospitalBlocked(x,y){return [[470,218,55,35],[790,218,40,35],[650,505,38,36],...([368,416,464,512,560,768,816,864,912].flatMap(a=>[480,545].map(b=>[a-13,b-12,26,27])))].some(([a,b,w,h])=>x>=a&&x<=a+w&&y>=b&&y<=b+h);}
function cabinBlocked(x,y){return x>=738&&x<=797&&y>=432&&y<=482;}

export class GameScene extends Phaser.Scene{
 constructor(){super({key:SCENE_KEYS.GAME_SCENE});}
 create(){this.profile=newProfile();this.completed=new Set();this.mode='explore';this.active=null;this.room='town';this.ui=[];this.world=[];this.player=null;this.hud=[];
 this.hudCamera=this.cameras.add(0,0,this.scale.width,this.scale.height);
 this.scale.on('resize',this.configureCameras,this);
 this.events.once('shutdown',()=>this.scale.off('resize',this.configureCameras,this));
 this.cursors=this.input.keyboard.createCursorKeys();this.keys=this.input.keyboard.addKeys('W,A,S,D,E,J,ESC,ONE,TWO,THREE,R');
 bindProgressButton(this,'Survivor’s Log');this.input.keyboard.on('keydown-J',()=>this.toggleNotebook());this.input.keyboard.on('keydown-ESC',()=>{if(this.mode==='notebook')this.clearOverlay();});
 this.input.keyboard.on('keydown-E',()=>this.interact());this.input.keyboard.on('keydown-ONE',()=>this.choose(0));this.input.keyboard.on('keydown-TWO',()=>this.choose(1));this.input.keyboard.on('keydown-THREE',()=>this.choose(2));
 this.input.keyboard.on('keydown-R',()=>{if(this.mode==='results')this.scene.restart();});this.drawRoom('town');}
 addWorld(o){this.world.push(o);this.hudCamera.ignore(o);return o;}
 hudObject(o){this.hud.push(o);this.cameras.main.ignore(o);return o;}
 hudLabel(x,y,t,size=18,color='#e8e8e8'){return this.hudObject(this.add.text(x,y,t,{fontFamily:'monospace',fontSize:`${size}px`,color,align:'center'}).setOrigin(.5));}
 configureCameras(){
 if(!this.player)return;const w=this.scale.width,h=this.scale.height,z=Math.min(w/1280,h/720);
 const top=Math.round((h-720*z)/2+60*z),bottom=Math.round((h-720*z)/2+655*z);
 const cam=this.cameras.main;this.hudCamera.setViewport(0,0,w,h).setZoom(z).centerOn(640,360);
 const town=this.room==='town';
 const bounds=town?{x:266,y:60,w:748,h:612}:this.room==='house'?{x:360,y:160,w:560,h:400}:this.room==='cabin'?{x:440,y:200,w:400,h:320}:{x:320,y:120,w:640,h:480};
 cam.setViewport(0,top,w,Math.max(1,bottom-top));
 cam.setBounds(bounds.x,bounds.y,bounds.w,bounds.h);
 cam.setZoom(Math.max(town?2/.85:1.8,w/bounds.w,(bottom-top)/bounds.h));
 cam.startFollow(this.player,true,.14,.14);cam.centerOn(this.player.x,this.player.y);
 }
 clearWorld(){this.world.forEach(o=>o.destroy());this.world=[];}
 rect(x,y,w,h,c){return this.addWorld(this.add.rectangle(x,y,w,h,c));}
 circle(x,y,r,c){return this.addWorld(this.add.circle(x,y,r,c));}
 label(x,y,t,size=18,color='#e8e8e8'){return this.addWorld(this.add.text(x,y,t,{fontFamily:'monospace',fontSize:`${size}px`,color,align:'center'}).setOrigin(.5));}
 drawRoom(key,spawn){this.clearWorld();this.hud.forEach(o=>o.destroy());this.hud=[];this.room=key;const r=ROOMS[key];this.mode='explore';
 this.rect(640,360,1280,720,0x101820);if(key==='town'){this.addWorld(this.add.image(266,60,'horror-town').setOrigin(0).setScale(.85));}else if(key==='house'){this.addWorld(this.add.image(360,160,'horror-house').setOrigin(0));}else if(key==='cabin'){this.addWorld(this.add.image(440,200,'horror-cabin').setOrigin(0));}else if(key==='hospital'){this.addWorld(this.add.image(320,120,'horror-hospital').setOrigin(0));}else{this.rect(640,367,1140,610,r.floor);this.rect(640,86,1140,44,r.trim);
 for(let x=100;x<1200;x+=64)for(let y=135;y<625;y+=64){const g=this.add.graphics();g.lineStyle(1,0xffffff,.07);g.strokeRect(x,y,64,64);this.addWorld(g);}
 drawHub(this,key);}
 this.hudObject(this.add.rectangle(640,30,1280,60,0x000000));this.hudObject(this.add.rectangle(640,687.5,1280,65,0x000000));
 this.hudLabel(640,30,r.title,29,'#e9d9b5');
 if(key!=='town'&&key!=='house'&&key!=='cabin'&&key!=='hospital')for(const prop of r.props)this.drawProp(prop);
 if(key!=='town'&&key!=='house'&&key!=='cabin'&&key!=='hospital')for(const d of r.doors){this.rect(d.x,d.y,110,28,0x1d2029);this.rect(d.x,d.y,88,12,0xd5b06c);this.label(d.x,d.y+32,d.label,14,'#fff2ce');}
 const pos=spawn||r.spawn;this.player=this.drawSurvivor(pos.x,pos.y);this.player.setScale(key==='town'?(.27*73/83*.85):(key==='house'||key==='cabin'||key==='hospital')?(.45*73/83):(.81*73/83));this.player.setDepth(2);
 this.hint=this.hudLabel(640,685,'WASD / arrows: move  •  E: interact / enter  •  J: log',18,'#e8e8e8');
 this.status=this.hudLabel(1070,30,`Encounters: ${this.completed.size} / ${ENCOUNTERS.length}`,16,'#e9d9b5');this.configureCameras();}
 drawProp(p){const {x,y,kind}=p;
 if(kind==='phone'){this.rect(x,y,105,85,0x20252b);this.rect(x,y-20,85,18,0x9a9da0);this.rect(x,y+10,40,35,0x666c72);this.label(x,y+10,'☎',24);}
 if(kind==='balloon'){this.circle(x,y+25,38,0x14191e);this.rect(x,y+25,55,6,0x596066);this.rect(x,y-10,2,55,0xc8bbbb);this.circle(x,y-43,24,0xb32632);}
 if(kind==='doll'){this.rect(x,y,90,105,0x654331);this.circle(x,y-25,19,0xcba18a);this.rect(x,y+13,46,49,0xd0c4a4);this.rect(x,y+6,35,7,0x963840);}
 if(kind==='book'){this.rect(x,y,165,95,0x654331);this.rect(x,y,65,78,0x382323);this.label(x,y,'✦',30,'#c39360');}
 if(kind==='tv'){this.rect(x,y,145,105,0x1b2023);this.rect(x-8,y-5,105,76,0x57646a);this.circle(x-8,y-9,23,0xe2d9ce);this.circle(x-17,y-13,5,0x9e2630);this.circle(x+1,y-13,5,0x9e2630);}
 this.label(x,y+65,{phone:'Telephone',balloon:'Red Balloon',doll:'Doll',book:'Ancient Book',tv:'Television'}[kind],16);}
 drawSurvivor(x,y){const c=this.add.container(x,y);const pixels=[
 [0,-23,30,10,0x4b3023],[0,-17,34,7,0x6d4530],
 [0,-6,28,25,0xe2b087],[-9,-9,6,7,0x222b37],[9,-9,6,7,0x222b37],
 [0,18,34,29,0x455c3c],[0,8,12,5,0x22282d],
 [-10,39,12,18,0x343b4a],[10,39,12,18,0x343b4a],
 [-24,16,9,24,0xe2b087],[24,16,9,24,0xe2b087],
 [-10,51,15,8,0x634735],[10,51,15,8,0x634735]];
 for(const [px,py,w,h,color] of pixels)c.add(this.add.rectangle(px,py,w,h,color));this.addWorld(c);return c;}
 nearby(){const e=ENCOUNTERS.find(e=>e.room===this.room&&!this.completed.has(e.id)&&Phaser.Math.Distance.Between(this.player.x,this.player.y,e.x,e.y)<(this.room==='town'?30:(this.room==='house'||this.room==='cabin'||this.room==='hospital')?44:RANGE));
 if(e)return {kind:'encounter',value:e,distance:Phaser.Math.Distance.Between(this.player.x,this.player.y,e.x,e.y)};
 const doors=ROOMS[this.room].doors.map(d=>({kind:'door',value:d,distance:Phaser.Math.Distance.Between(this.player.x,this.player.y,d.x,d.y)})).filter(d=>d.distance<(this.room==='town'?30:(this.room==='house'||this.room==='cabin'||this.room==='hospital')?44:RANGE)).sort((a,b)=>a.distance-b.distance);return doors[0]||null;}
 update(_,delta){if(this.mode!=='explore')return;let dx=0,dy=0;
 if(this.cursors.left.isDown||this.keys.A.isDown)dx--;if(this.cursors.right.isDown||this.keys.D.isDown)dx++;
 if(this.cursors.up.isDown||this.keys.W.isDown)dy--;if(this.cursors.down.isDown||this.keys.S.isDown)dy++;
 const mag=Math.hypot(dx,dy)||1;const step=Math.min(delta,50)/1000*(this.room==='town'?SPEED*.85:(this.room==='house'||this.room==='cabin'||this.room==='hospital')?SPEED*.65:SPEED)/mag;
 const town=this.room==='town',b=town?TOWN_BOUNDS:this.room==='house'?{left:382,right:898,top:285,bottom:529}:this.room==='cabin'?{left:463,right:817,top:321,bottom:493}:{left:342,right:938,top:242,bottom:570};
 const steps=Math.max(1,Math.ceil(step/3));
 for(let i=0;i<steps;i++){
 const x=Phaser.Math.Clamp(this.player.x+dx*step/steps,b.left,b.right);
 if(!(town?townBlocked(x,this.player.y):this.room==='house'?houseBlocked(x,this.player.y):this.room==='cabin'?cabinBlocked(x,this.player.y):hospitalBlocked(x,this.player.y)))this.player.x=x;
 const y=Phaser.Math.Clamp(this.player.y+dy*step/steps,b.top,b.bottom);
 if(!(town?townBlocked(this.player.x,y):this.room==='house'?houseBlocked(this.player.x,y):this.room==='cabin'?cabinBlocked(this.player.x,y):hospitalBlocked(this.player.x,y)))this.player.y=y;
 }
 const n=this.nearby();this.hint.setText(n?`Press E: ${n.kind==='door'?'Enter '+n.value.label:n.value.name}`:'WASD / arrows: move  •  E: interact / enter  •  J: log');}
 toggleNotebook(){if(this.mode==='notebook'){this.clearOverlay();return;}if(this.mode!=='explore')return;this.mode='notebook';this.overlay();showProgress(this,'SURVIVOR’S LOG',ENCOUNTERS);}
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
 this.write(160,130,'HORROR ISLAND • SURVIVED',29);
 this.write(160,215,`Your movie: ${results[0].title} (${results[0].year})`,25);
 this.write(160,285,`Compatibility: ${results[0].score.toFixed(1)}%`,22);
 this.write(160,340,explain(this.profile,results[0]),19);
 this.write(160,405,`Also try: ${results[1].title} and ${results[2].title}`,18);
 this.write(160,540,'Press R to explore again.',18);}
}
