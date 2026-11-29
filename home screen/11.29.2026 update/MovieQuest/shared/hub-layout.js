// Placeholder world geometry, separate from encounter content and ready for Tiled replacement.
export const layouts={
 town:{surface:0x283a30,paths:[[640,490,120,310],[385,375,510,105],[870,425,460,105],[230,270,110,220],[1040,320,100,250],[640,235,100,220]],blocks:[[400,195,100,100],[850,180,120,85],[420,535,110,85],[1000,535,100,70],[810,300,65,65]],kind:'trees'},
 colony:{surface:0x152b3c,paths:[[640,375,200,540],[365,330,550,160],[915,330,550,160],[1030,465,160,270]],blocks:[[335,190,240,90],[925,190,240,90],[330,520,240,100],[830,535,100,80]],kind:'machines'}
};
export function drawHub(scene,key){
 const l=layouts[key];if(!l)return;
 scene.rect(640,390,1140,550,l.surface);
 for(const [x,y,w,h] of l.paths) {scene.rect(x,y,w,h,key==='town'?0x66635a:0x36596c);if(key==='colony')scene.rect(x,y,w-12,h-12,0x29495b);}
 for(const [x,y,w,h] of l.blocks){
 if(key==='town'){scene.rect(x,y,w,h,0x202d25);for(let i=-1;i<=1;i++) {scene.circle(x+i*w/3,y,26,0x344c35);scene.circle(x+i*w/3-5,y-8,16,0x486044);}}
 else {scene.rect(x,y,w,h,0x101e2b);scene.rect(x,y,w-12,h-12,0x426171);for(let i=-1;i<=1;i++)scene.rect(x+i*w/4,y,12,24,0x61d6e9);}
 }
}
export function blocked(key,x,y){return (layouts[key]?.blocks||[]).some(([bx,by,w,h])=>Math.abs(x-bx)<w/2+24&&Math.abs(y+15-by)<h/2+30);}
