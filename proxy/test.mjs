import assert from 'node:assert/strict';
import worker from './worker.mjs';
import roles from './roles.mjs';
const origin = 'https://lzc-lzc-lzc.github.io';
const allow = {limit:async()=>({success:true})};
const env = {GAME_ORIGIN:origin,BEATAPI_MODEL:'test',BEATAPI_API_KEY:'mock',PLAYER_LIMIT:allow,GAME_LIMIT:allow};
function call(body, overrides={}, client=origin, method='POST'){
  return worker.fetch(new Request('https://test.invalid/chat',{method,headers:{origin:client,'Content-Type':'application/json'},body:JSON.stringify(body)}), {...env,...overrides});
}
const q={id:'hu:神秘小驴友',text:'你好'};
const original=globalThis.fetch;
let called=0;
try{
 globalThis.fetch=async(url,opts)=>{
  called++;
  const body=JSON.parse(opts.body);
  assert.equal(url,'https://direct.beatapi.io/v1/chat/completions');
  assert.equal(opts.redirect,'manual');
  assert.equal(opts.headers.Authorization,'Bearer mock');
  assert.equal(body.model,'test');
  assert.equal(body.messages[0].role,'system');
  assert.equal(body.messages.at(-1).role,'user');
  assert.equal(body.messages.length,4);
  return Response.json({choices:[{message:{content:'收到'}}]});
 };
 assert.equal((await call(q,{},'https://example.com')).status,403);
 assert.equal((await call(q,{},origin,'OPTIONS')).status,204);
 for(const [overrides,error] of [[{BEATAPI_API_KEY:''},'missing_secret'],[{BEATAPI_MODEL:''},'missing_model'],[{GAME_LIMIT:null},'missing_limits']]){
  const result=await call(q,overrides);
  assert.equal(result.status,503);
  assert.deepEqual(await result.json(),{error});
 }
 assert.equal((await call({...q,id:'wx:陈实'})).status,400);
 assert.equal((await call({...q,id:'__proto__'})).status,400);
 assert.equal((await call({...q,text:'a'.repeat(401)})).status,400);
 assert.equal((await call({...q,history:[{role:'system',content:'x'}]})).status,400);
 assert.equal((await call(q,{PLAYER_LIMIT:{limit:async()=>({success:false})}})).status,429);
 assert.deepEqual(await (await call({...q,text:'兰亭村 安全网呢？'})).json(),{clue:'safety'});
 assert.equal(called,0);
 for(const id of Object.keys(roles)){
  const result=await call({...q,id,history:[['问','答']],model:'ignored'});
  assert.deepEqual(await result.json(),{reply:'收到'});
 }
 assert.equal(called,37);
 globalThis.fetch=async()=>{throw new Error('sensitive upstream details')};
 assert.deepEqual(await (await call(q)).json(),{error:'provider_connection'});
 assert.deepEqual(await (await call(q,{BEATAPI_API_KEY:'测试'})).json(),{error:'invalid_secret_format'});
 assert.deepEqual(await (await call(q,{PLAYER_LIMIT:{limit:async()=>{throw Error('test')}}})).json(),{error:'limit_service'});
 globalThis.fetch=async()=>Response.json({error:'secret'},{status:401});
 assert.deepEqual(await (await call(q)).json(),{error:'provider_http_401'});
 for(const [code,message,error] of [['invalid_api_key','secret','invalid_key'],['invalid_api_key','key quota','key_quota'],['forbidden','IP restricted','ip_restricted'],['forbidden','model is restricted','model_restricted']]){
  globalThis.fetch=async()=>Response.json({error:{code,message}},{status:code==='forbidden'?403:401});
  assert.deepEqual(await (await call(q)).json(),{error});
 }
 globalThis.fetch=async()=>Response.json({error:'secret'},{status:429});
 assert.equal((await call(q)).status,429);
 console.log('All roles, clue, validation, CORS, rate limit and upstream error checks passed.');
}finally{globalThis.fetch=original}
