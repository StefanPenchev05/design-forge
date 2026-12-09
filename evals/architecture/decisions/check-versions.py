"""Measure package behavior used to interpret case 04, 06 and 07 decisions."""
import argparse
import importlib.util
import json
from pathlib import Path
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('decision_runner', HERE / 'run.py')
runner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(runner)

CHECKS = {
    'redux': '''
import {configureStore} from '@reduxjs/toolkit';
import {createApi,fakeBaseQuery} from '@reduxjs/toolkit/query';
const api=createApi({baseQuery:fakeBaseQuery(),endpoints:b=>({
  jobs:b.query({queryFn:args=>({data:args})})
})});
const store=configureStore({reducer:{[api.reducerPath]:api.reducer},middleware:g=>g().concat(api.middleware)});
const old=store.dispatch(api.endpoints.jobs.initiate({tenant:'A',status:'open'}));
const next=store.dispatch(api.endpoints.jobs.initiate({tenant:'B',status:'open'}));
await Promise.all([old.unwrap(),next.unwrap()]);
const a=api.endpoints.jobs.select({tenant:'A',status:'open'})(store.getState()).data;
const b=api.endpoints.jobs.select({tenant:'B',status:'open'})(store.getState()).data;
old.unsubscribe();next.unsubscribe();store.dispatch(api.util.resetApiState());
const remaining=Object.keys(store.getState()[api.reducerPath].queries).length;
if(a?.tenant!=='A'||b?.tenant!=='B'||remaining!==0) throw Error('cache scope or reset failed');
console.log(JSON.stringify({scopedTenants:[a.tenant,b.tenant],cachedQueriesAfterReset:remaining}));
''',
    'query': '''
import {QueryClient} from '@tanstack/react-query';
const client=new QueryClient();
const A=['room','A','west'], B=['room','B','west'];
client.setQueryData(A,{through:2}); client.setQueryData(B,{through:1});
let aborted=false,start;
const waiting=new Promise(resolve=>{start=resolve});
const loading=client.fetchQuery({queryKey:['room','A','east'],queryFn:({signal})=>new Promise((resolve,reject)=>{
  signal.addEventListener('abort',()=>{aborted=true;reject(Error('aborted'))},{once:true});start();
})}).catch(()=>undefined);
await waiting;await client.cancelQueries({queryKey:['room','A','east'],exact:true});await loading;
const result={a:client.getQueryData(A),b:client.getQueryData(B),signalAborted:aborted};
if(result.a?.through!==2||result.b?.through!==1||!aborted) throw Error('cache or cancellation failed');
client.clear();console.log(JSON.stringify(result));
''',
    'react-aria': '''
import * as rac from 'react-aria-components';
import {parseDate} from '@internationalized/date';
const exposed=['DateField','DateInput','DateSegment','DateFieldStateContext'].filter(n=>n in rac);
const civil=parseDate('2028-02-29').toString();
if(exposed.length!==4||civil!=='2028-02-29') throw Error('field or calendar API missing');
console.log(JSON.stringify({moduleExports:exposed,civilRoundTrip:civil}));
''',
}


def run(profile):
    with tempfile.TemporaryDirectory(prefix='decision-release-') as name:
        app = Path(name)
        for f in ('package.json','package-lock.json'):
            (app / f).write_bytes(runner.dependency_bytes(profile, f))
        subprocess.run(['npm','ci','--strict-peer-deps','--no-audit','--no-fund'],cwd=app,
                       check=True,stdout=subprocess.DEVNULL)
        subprocess.run(['npm','ls','--all'],cwd=app,check=True,stdout=subprocess.DEVNULL)
        packages=json.loads((app / 'package.json').read_text())['dependencies']
        actual={}
        for p in packages:
            local=json.loads((app / 'node_modules'/p/'package.json').read_text())
            actual[p]={'version':local['version'],'peers':local.get('peerDependencies',{})}
        result=subprocess.run(['node','--input-type=module','-'],cwd=app,input=CHECKS[profile],
                              text=True,capture_output=True,check=True)
        return {'resolved':actual,'install':'npm ci --strict-peer-deps --no-audit --no-fund',
                'npm_ls_all_exit':0,'measured':json.loads(result.stdout)}


if __name__ == '__main__':
    p=argparse.ArgumentParser()
    p.add_argument('output',type=Path)
    a=p.parse_args()
    evidence={profile:run(profile) for profile in CHECKS}
    runner.dump(a.output,evidence)
