async function plan(){
  return ["search","summarize","cite"];
}

async function act(step:string){
  return `Executed ${step}`;
}

async function run(){
  for(const s of await plan()){
    console.log(await act(s));
  }
}

run();
