import {ATTRIBUTES,MOVIES} from './movie-data.js';
export function newProfile(){return Object.fromEntries(ATTRIBUTES.map(a=>[a,1]));}
export function applyChoice(profile,effects){for(const attr of ATTRIBUTES)profile[attr]=Math.max(0,Math.min(5,profile[attr]+(effects[attr]||0)));return profile;}
export function scoreMovie(profile,movie){const distance=ATTRIBUTES.reduce((sum,a)=>sum+Math.abs(profile[a]-movie.traits[a]),0);return 100-(distance/(ATTRIBUTES.length*5))*100;}
export function recommend(profile,catalog=MOVIES){return catalog.map(m=>({...m,score:scoreMovie(profile,m)})).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title));}
export function explain(profile,movie){const ranked=[...ATTRIBUTES].sort((a,b)=>Math.abs(profile[a]-movie.traits[a])-Math.abs(profile[b]-movie.traits[b]));return `Your closest sci-fi preferences: ${ranked.slice(0,2).join(' and ')}.`;}
