// Shared dialogue layout in logical game coordinates.
export function showDialogue(scene, encounter) {
 const write=(x,y,text,size)=>scene.write(x,y,text,size);
 write(160,135,encounter.name,30);
 const question=write(160,195,encounter.prompt,23);
 const options=encounter.choices.map((c,i)=>write(175,0,`${i+1}. ${c.text}`,21));
 const start=question.y+question.height+22;
 const end=558;
 const total=options.reduce((sum,o)=>sum+o.height,0);
 const gap=Math.max(8,(end-start-total)/options.length);
 let y=start;
 for(const option of options){option.y=y;y+=option.height+gap;}
 write(160,580,'Press 1, 2 or 3 to choose.',18);
}
const LOGS = {
 'TRIP ITINERARY': {
  heading: 'TRIP ITINERARY  •  LAS VEGAS', subtitle: 'A Weekend to Remember... Hopefully',
  clues: {tiger: "Last night was a blur. Something doesn't belong.", suitcase: 'A little unexpected fortune could go a long way.', slots: 'Not everyone is playing the same game.', flowers: 'Sometimes the best invitation is the one you never received.', booth: "A new identity might cause more trouble than it's worth."},
  counter: 'Unfinished adventures', footer: 'What happens in Vegas stays in Vegas.'
 },
 'SURVIVOR’S LOG': {
  heading: 'SURVIVOR’S LOG  •  ABANDONED TOWN', subtitle: "Something Doesn't Feel Right",
  clues: {phone: "Someone knows you're here. But how?", balloon: 'Not everything that looks innocent can be trusted.', doll: 'Some things refuse to stay where you left them.', book: 'Certain words are better left unspoken.', tv: 'Every game has rules. Not everyone survives them.'},
  counter: 'Unexplained disturbances', footer: "You're not alone."
 },
 'MISSION LOG': {
  heading: 'MISSION LOG  •  SPACE COLONY', subtitle: 'Beyond the Known Universe',
  clues: {pills: 'Reality may not be what it seems.', vehicle: 'Yesterday and tomorrow are closer than you think.', robot: "Perhaps consciousness isn't limited to humanity.", computer: "Time doesn't move the same way everywhere.", egg: 'Humanity may not be alone after all.'},
  counter: 'Unresolved anomalies', footer: 'The unknown awaits.'
 }
};
export function showProgress(scene,title,encounters){
 const log=LOGS[title];
 scene.write(160,115,log.heading,29);
 scene.write(160,175,log.subtitle,20);
 encounters.forEach((e,i)=>scene.write(170,230+i*48,`${scene.completed.has(e.id)?'[DONE]':'[     ]'}  ${log.clues[e.id]}`,18));
 const remaining=encounters.filter(e=>!scene.completed.has(e.id)).length;
 scene.write(170,480,`${log.counter}: ${remaining}  •  ${log.footer}`,17);
 scene.write(170,565,'Press J or Esc to close',16);
}
export function bindProgressButton(scene,title){
 const button=document.getElementById('progress-log');
 button.textContent=title;
 const toggle=()=>{button.blur();scene.toggleNotebook();};
 button.addEventListener('click',toggle);
 scene.events.once('shutdown',()=>button.removeEventListener('click',toggle));
}
