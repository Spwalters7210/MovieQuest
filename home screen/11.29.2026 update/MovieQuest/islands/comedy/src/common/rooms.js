// Five connected stops on one increasingly ridiculous Vegas weekend.
export const ROOMS = {
 strip:{title:'VEGAS • THE NEON STRIP',floor:0x55415f,trim:0x33253c,spawn:{x:800,y:500},doors:[
 {x:317,y:235,to:'suite',spawn:{x:640,y:530},label:'Hotel Suite'},
 {x:952,y:235,to:'casino',spawn:{x:640,y:530},label:'Casino Floor'},
 {x:543,y:235,to:'chapel',spawn:{x:640,y:530},label:'Wedding Chapel'},
 {x:1008,y:635,to:'diner',spawn:{x:640,y:530},label:'24-Hour Diner'}],props:[{x:350,y:370,kind:'neon'},{x:850,y:390,kind:'palm'},{x:630,y:380,kind:'fountain'}]},
 suite:{title:'THE GRAND MIRAGE • HOTEL SUITE',floor:0x72576a,trim:0x423044,spawn:{x:640,y:535},doors:[{x:640,y:620,to:'strip',spawn:{x:317,y:265},label:'Neon Strip'}],props:[{x:310,y:315,kind:'bed'},{x:910,y:295,kind:'bath'},{x:635,y:335,kind:'suitcase'}]},
 casino:{title:'LUCKY SEVENS • CASINO FLOOR',floor:0x305e55,trim:0x183a35,spawn:{x:640,y:535},doors:[{x:640,y:620,to:'strip',spawn:{x:952,y:265},label:'Neon Strip'}],props:[{x:330,y:310,kind:'slots'},{x:920,y:315,kind:'roulette'},{x:630,y:245,kind:'neon'}]},
 chapel:{title:'FOREVER MAYBE • WEDDING CHAPEL',floor:0x86636e,trim:0x553b47,spawn:{x:640,y:535},doors:[{x:640,y:620,to:'strip',spawn:{x:543,y:265},label:'Neon Strip'}],props:[{x:320,y:310,kind:'flowers'},{x:920,y:300,kind:'cake'},{x:630,y:235,kind:'arch'}]},
 diner:{title:'SUNRISE SPECIAL • 24-HOUR DINER',floor:0x71614e,trim:0x3f352b,spawn:{x:640,y:535},doors:[{x:640,y:620,to:'strip',spawn:{x:1008,y:665},label:'Neon Strip'}],props:[{x:320,y:310,kind:'booth'},{x:925,y:300,kind:'jukebox'},{x:620,y:270,kind:'coffee'}]}
};
