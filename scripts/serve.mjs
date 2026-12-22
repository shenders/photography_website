import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,join} from 'node:path';
const studio=process.argv.includes('--studio');
const root=resolve(studio?'dist-studio':'dist');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.mjs':'text/javascript','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp'};
createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(/^\/(prints|gallery)(\/|$)/.test(pathname)||pathname==='/collections/'||pathname==='/collections'){res.writeHead(301,{Location:'/spectrum/'});res.end();return;}
    let p=resolve(root,'.'+pathname);
    if(p!==root&&!p.startsWith(root+'/')) throw Error('Invalid path');
    if((await stat(p)).isDirectory())p=join(p,'index.html');
    res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream'});res.end(await readFile(p));
  }catch{res.writeHead(404,{'Content-Type':'text/plain'});res.end('Not found');}
}).listen(Number(process.env.PORT||4173),studio?'127.0.0.1':'0.0.0.0',()=>console.log('Preview: http://localhost:'+ (process.env.PORT||4173)));
