let budget = 1000;

export function route(cost:number){
  if(budget-cost<0) return "Fallback";
  budget-=cost;
  return "Primary";
}
