// Inspect the frozen Vite app's relative static imports with its installed parser.
import {createRequire} from 'node:module';
import {resolve,dirname,relative,join} from 'node:path';
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const [rootArg,output] = process.argv.slice(2);
const root = resolve(rootArg);
const require = createRequire(join(root,'package.json'));
const {parseAst} = await import(pathToFileURL(require.resolve('rolldown/parseAst')));
function sourceFiles(dir) {
  return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
    const file=join(dir,entry.name);
    if(entry.isDirectory())return sourceFiles(file);
    return /\.[cm]?tsx?$/.test(file)?[file]:[];
  });
}
const files=new Set(sourceFiles(join(root,'src')));
function localTarget(file,specifier) {
  const base=resolve(dirname(file),specifier);
  const stem=base.replace(/\.jsx?$/,'');
  const candidates=[base,...['.ts','.tsx','.mts','.cts'].flatMap(ext=>[stem+ext,join(stem,'index'+ext)])];
  return candidates.find(candidate=>files.has(candidate));
}
const modules={};
for(const file of [...files].sort()) {
  const name=relative(root,file);
  const tree=parseAst(readFileSync(file,'utf8'),{lang:file.endsWith('tsx')?'tsx':'ts'},file);
  const imports=new Set(), external=new Set(), resources=new Set(), globals=new Set(), exports=new Set();
  function walk(node) {
    if(!node || typeof node!=='object')return;
    if(['ImportDeclaration','ExportNamedDeclaration','ExportAllDeclaration'].includes(node.type)&&node.source){
      const spec=node.source.value;
      if(spec.startsWith('.')){
        const match=localTarget(file,spec);
        if(match) imports.add(relative(root,match)); else resources.add(spec);
      }else external.add(spec);
    }
    if(['ExportDefaultDeclaration','ExportNamedDeclaration'].includes(node.type)&&node.declaration){
      const declaration=node.declaration;
      if(declaration.id?.name) exports.add(declaration.id.name);
      for(const binding of declaration.declarations??[]) if(binding.id?.name) exports.add(binding.id.name);
    }
    if(node.type==='Identifier'&&['localStorage','sessionStorage','document','window','fetch'].includes(node.name))globals.add(node.name);
    for(const value of Object.values(node))if(value&&typeof value==='object')walk(value);
  }
  walk(tree);
  modules[name]={localImports:[...imports].sort(),packageImports:[...external].sort(),otherRelativeImports:[...resources].sort(),browserIdentifierMentions:[...globals].sort(),declarationExports:[...exports].sort()};
}
const cycles=new Set();
function visit(name,path) {
  if(path.includes(name)){
    const loop=path.slice(path.indexOf(name));
    const rotations=loop.map((_,i)=>[...loop.slice(i),...loop.slice(0,i)].join(' → '));
    cycles.add(rotations.sort()[0]);return;
  }
  for(const target of modules[name].localImports)visit(target,[...path,name]);
}
for(const name of Object.keys(modules))visit(name,[]);
writeFileSync(output,JSON.stringify({modules,staticCycles:[...cycles].sort()},null,2)+'\n');
