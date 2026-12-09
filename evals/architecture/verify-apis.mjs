import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { writeFileSync } from "node:fs";

const [fixture, receipt] = process.argv.slice(2);
const require = createRequire(join(resolve(fixture), "package.json"));
const toolkit = require("@reduxjs/toolkit");
const bindings = require("react-redux");
const adapter = toolkit.createEntityAdapter();
const entities = adapter.addOne(adapter.getInitialState(), { id: "wo-1", minutes: 45 });
assert.equal(adapter.getSelectors().selectById(entities, "wo-1").minutes, 45);
const listeners = toolkit.createListenerMiddleware();
assert.equal(typeof listeners.startListening, "function");
assert.equal(typeof bindings.useSelector.withTypes, "function");
assert.equal(typeof bindings.useDispatch.withTypes, "function");
const {createApi,fakeBaseQuery} = require("@reduxjs/toolkit/query");
const api = createApi({baseQuery:fakeBaseQuery(),endpoints:build=>({
  board:build.query({queryFn:async tenant=>({data:tenant})})
})});
function makeStore() {
  return toolkit.configureStore({ reducer:{[api.reducerPath]:api.reducer},middleware:m=>m().concat(api.middleware) });
}
const east=makeStore(),west=makeStore();
const request=east.dispatch(api.endpoints.board.initiate("east"));
try {
  assert.equal(await request.unwrap(),"east");
  assert.equal(api.endpoints.board.select("east")(west.getState()).isUninitialized,true);
  east.dispatch(api.util.resetApiState());
  assert.equal(api.endpoints.board.select("east")(east.getState()).isUninitialized,true);
} finally {request.unsubscribe()}
writeFileSync(receipt,JSON.stringify({rtk:require("@reduxjs/toolkit/package.json").version,bindings:require("react-redux/package.json").version,
  node:process.version,checks:["normalized entity lookup","listener middleware public API","typed hook factories exposed","independent store instances","RTK Query reset"],scope:"Node runtime. Fixture compilation and browser checks cover the typed React caller. No SSR framework used."},null,2)+"\n");
