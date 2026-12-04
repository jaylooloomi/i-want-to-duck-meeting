import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {consoleGuard} from '../qa/harness.js';
const url='http://127.0.0.1:8791/api/meetings';
const resource=(page,status=500,at=url)=>page.emit('console',{type:()=> 'error',text:()=>`Failed to load resource: the server responded with a status of ${status} (Server Error)`,location:()=>({url:at})});
test('QA guard accepts only an explicitly expected, observed HTTP failure and retains its diagnostics',()=>{
  const page=new EventEmitter(),guard=consoleGuard(page,[{path:'/api/meetings',status:500}]);
  page.emit('response',{url:()=>url,status:()=>500});resource(page);
  assert.doesNotThrow(()=>guard.assertClean());assert.equal(guard.errors.length,1);
});
test('QA guard rejects expected-looking messages without matching network evidence',()=>{
  const page=new EventEmitter(),guard=consoleGuard(page,[{path:'/api/meetings',status:500}]);resource(page);
  assert.throws(()=>guard.assertClean());
});
test('QA guard rejects unexpected status codes, other endpoints and application errors',()=>{
  for(const kind of ['status','endpoint','application','pageerror']){
    const page=new EventEmitter(),guard=consoleGuard(page,[{path:'/api/meetings',status:500}]);
    page.emit('response',{url:()=>url,status:()=>500});
    if(kind==='status')resource(page,403);
    if(kind==='endpoint')resource(page,500,'http://127.0.0.1:8791/api/other');
    if(kind==='application')page.emit('console',{type:()=> 'error',text:()=> 'Application exception',location:()=>({url})});
    if(kind==='pageerror')page.emit('pageerror',new Error('Runtime exception'));
    assert.throws(()=>guard.assertClean(),kind);
  }
});
test('QA guard accepts only the specifically observed injected transport failure',()=>{
  const page=new EventEmitter(),guard=consoleGuard(page,[{path:'/api/meetings',status:'net::ERR_TIMED_OUT'}]);
  page.emit('requestfailed',{url:()=>url,failure:()=>({errorText:'net::ERR_TIMED_OUT'})});
  page.emit('console',{type:()=> 'error',text:()=> 'Failed to load resource: net::ERR_TIMED_OUT',location:()=>({url})});
  assert.doesNotThrow(()=>guard.assertClean());
});
