export interface Preferences {enabled:boolean;contrast:number;brightness:number;blur:number}
export const MAX_BLUR = 10;
export const defaults:Preferences={enabled:true,contrast:100,brightness:100,blur:3};
export function normalize(input:unknown, fallback:Preferences=defaults):Preferences{
 const value=(typeof input==='object'&&input!==null?input:{}) as Record<string,unknown>;
 const number=(key:'contrast'|'brightness'|'blur',max:number)=>typeof value[key]==='number'&&Number.isFinite(value[key])?Math.max(0,Math.min(max,value[key] as number)):fallback[key];
 return {enabled:typeof value.enabled==='boolean'?value.enabled:fallback.enabled,contrast:number('contrast',200),brightness:number('brightness',200),blur:number('blur',MAX_BLUR)};
}
