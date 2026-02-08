const rules = [/ignore/i,/system/i,/jailbreak/i];

export function isSafe(input:string){
  return !rules.some(r=>r.test(input));
}
