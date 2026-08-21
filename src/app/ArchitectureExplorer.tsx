import { useMemo, useState, type CSSProperties } from 'react';
import { ExternalLink, Network } from 'lucide-react';
import { engineeringLabProjects } from '../data/engineering-lab';

type Locale = 'en' | 'es';
type GraphNode = { id:string; x:number; y:number; label:string; stack:string; accent:string; projectId?:string; layer:string };
type GraphEdge = { from:string; to:string; event?:boolean };

const nodes: GraphNode[] = [
  {id:'portfolio',x:100,y:48,label:'Portfolio shell',stack:'React / Vite',accent:'#22d3ee',projectId:'portfolio',layer:'PORTFOLIO / DEMOS'},
  {id:'identity-web',x:300,y:48,label:'Identity demo',stack:'Vanilla TS',accent:'#34d399',projectId:'identity-web',layer:'PORTFOLIO / DEMOS'},
  {id:'catalog-web',x:500,y:48,label:'Catalog demo',stack:'Blazor WASM',accent:'#818cf8',projectId:'catalog-web',layer:'PORTFOLIO / DEMOS'},
  {id:'analytics-web',x:700,y:48,label:'Analytics web',stack:'Next.js',accent:'#a78bfa',projectId:'analytics-web',layer:'PORTFOLIO / DEMOS'},
  {id:'bff',x:400,y:155,label:'BFF Gateway',stack:'NestJS',accent:'#22d3ee',projectId:'bff',layer:'GATEWAY'},
  {id:'identity',x:75,y:270,label:'Identity',stack:'Node.js / Koa',accent:'#34d399',projectId:'identity',layer:'SERVICES'},
  {id:'catalog',x:245,y:270,label:'Catalog',stack:'.NET',accent:'#818cf8',projectId:'catalog',layer:'SERVICES'},
  {id:'orders',x:415,y:270,label:'Orders',stack:'Java / Spring',accent:'#fb7185',projectId:'orders',layer:'SERVICES'},
  {id:'inventory',x:585,y:270,label:'Inventory',stack:'Go',accent:'#38bdf8',projectId:'inventory',layer:'SERVICES'},
  {id:'analytics',x:755,y:270,label:'Analytics / AI',stack:'Python / FastAPI',accent:'#a78bfa',projectId:'analytics',layer:'SERVICES'},
  {id:'notifications',x:190,y:395,label:'Notifications',stack:'Node.js / NestJS',accent:'#f472b6',projectId:'notifications',layer:'WORKERS'},
  {id:'backoffice',x:600,y:395,label:'Backoffice',stack:'PHP / Laravel',accent:'#f97316',projectId:'backoffice',layer:'WORKERS'},
  {id:'pg',x:70,y:525,label:'PostgreSQL',stack:'Data',accent:'#4169e1',layer:'INFRASTRUCTURE'},
  {id:'redis',x:245,y:525,label:'Redis',stack:'Cache',accent:'#dc382d',layer:'INFRASTRUCTURE'},
  {id:'rabbitmq',x:420,y:525,label:'RabbitMQ',stack:'Messaging',accent:'#ff7e00',layer:'INFRASTRUCTURE'},
  {id:'docker',x:595,y:525,label:'Docker',stack:'Runtime',accent:'#2496ed',layer:'INFRASTRUCTURE'},
  {id:'cloud',x:770,y:525,label:'LocalStack / AWS',stack:'Cloud',accent:'#ff9900',layer:'INFRASTRUCTURE'},
];
const edges: GraphEdge[] = [
  ...['portfolio','identity-web','catalog-web','analytics-web'].map(from=>({from,to:'bff'})),
  ...['identity','catalog','orders','inventory','analytics','backoffice'].map(to=>({from:'bff',to})),
  {from:'orders',to:'notifications',event:true},{from:'orders',to:'analytics',event:true},{from:'inventory',to:'orders'},
  {from:'identity',to:'pg'},{from:'identity',to:'redis'},{from:'catalog',to:'pg'},{from:'orders',to:'pg'},{from:'orders',to:'redis'},{from:'orders',to:'rabbitmq',event:true},{from:'inventory',to:'pg'},{from:'inventory',to:'rabbitmq',event:true},{from:'notifications',to:'rabbitmq',event:true},{from:'analytics',to:'pg'},{from:'analytics',to:'redis'},{from:'backoffice',to:'pg'},{from:'backoffice',to:'redis'},
  {from:'bff',to:'docker'},{from:'bff',to:'cloud'},
];
const infraIds=new Set(['pg','redis','rabbitmq','docker','cloud']);
const position=(id:string)=>nodes.find(node=>node.id===id)!;
const pathFor=(edge:GraphEdge)=>{const a=position(edge.from),b=position(edge.to);const ax=a.x+65,ay=a.y+31,bx=b.x+65,by=b.y+31;return `M ${ax} ${ay} C ${ax} ${(ay+by)/2}, ${bx} ${(ay+by)/2}, ${bx} ${by}`;};

export function ArchitectureExplorer({locale}:{locale:Locale}) {
  const [selectedId,setSelectedId]=useState('bff');
  const selectedNode=nodes.find(node=>node.id===selectedId);
  const project=engineeringLabProjects.find(item=>item.id===(selectedNode?.projectId??'infra'))??engineeringLabProjects[0];
  const flow=useMemo(()=>{
    const nodeIds=new Set<string>([selectedId]);
    const edgeIds=new Set<string>();
    const edgeKey=(edge:GraphEdge)=>`${edge.from}-${edge.to}`;
    if(selectedId==='infra'){
      for(const edge of edges){if(infraIds.has(edge.to)){nodeIds.add(edge.from);nodeIds.add(edge.to);edgeIds.add(edgeKey(edge));}}
      return {nodeIds,edgeIds};
    }
    const pending=[selectedId];
    const visited=new Set<string>();
    while(pending.length){
      const current=pending.shift();
      if(!current||visited.has(current))continue;
      visited.add(current);
      for(const edge of edges){if(edge.from===current){nodeIds.add(edge.from);nodeIds.add(edge.to);edgeIds.add(edgeKey(edge));pending.push(edge.to);}}
    }
    for(const edge of edges){if(edge.to===selectedId){nodeIds.add(edge.from);edgeIds.add(edgeKey(edge));}}
    return {nodeIds,edgeIds};
  },[selectedId]);
  const active=(edge:GraphEdge)=>flow.edgeIds.has(`${edge.from}-${edge.to}`);
  const label={source:locale==='es'?'Código fuente':'Source code',demo:locale==='es'?'Demo':'Live demo',soon:locale==='es'?'Próximamente':'Coming soon'};
  return <div className="lab-explorer graph-explorer"><div className="architecture-canvas graph-scroll"><div className="graph-stage"><div className="canvas-grid" aria-hidden="true"/>{['PORTFOLIO / DEMOS','GATEWAY','SERVICES','WORKERS','INFRASTRUCTURE'].map((layer,index)=><span key={layer} className="graph-layer-label" style={{top:[20,130,245,370,492][index]}}>{layer}</span>)}<svg className="graph-edges" viewBox="0 0 920 590" aria-hidden="true">{edges.map((edge,index)=>{const enabled=active(edge);const path=pathFor(edge);return <g key={`${edge.from}-${edge.to}`}><path d={path} className={`${edge.event?'event-edge':''} ${enabled?'active-edge':''}`}/>{enabled&&<circle r="3" className="flow-particle"><animateMotion dur={`${1.6+(index%3)*.3}s`} repeatCount="indefinite" path={path}/></circle>}</g>})}</svg>{nodes.map(node=>{const isInfra=infraIds.has(node.id);const target=isInfra?'infra':node.id;const isRelated=selectedId==='infra'?isInfra||flow.nodeIds.has(node.id):flow.nodeIds.has(node.id);return <button key={node.id} className={`graph-node ${selectedId===target?'selected':''} ${isRelated?'related':'dimmed'}`} style={{left:node.x,top:node.y,'--accent':node.accent} as CSSProperties} onClick={()=>setSelectedId(target)} aria-pressed={selectedId===target}><span/><strong>{node.label}</strong><small>{node.stack}</small></button>})}<div className="graph-legend"><span><i className="legend-available"/>Available</span><span><i className="legend-progress"/>In progress</span><span><i className="legend-event"/>Event flow</span></div></div></div><aside className="architecture-detail" aria-live="polite"><div className="detail-icon"><Network/></div><p className="eyebrow">// {locale==='es'?'flujo seleccionado':'selected flow'}</p><h3>{project.name}</h3><span className={`status status-${project.status}`}>{project.status}</span><p>{locale==='es'?project.purposeEs:project.purpose}</p><dl><div><dt>Stack</dt><dd>{project.stack}</dd></div><div><dt>{locale==='es'?'Patrón / rol':'Pattern / role'}</dt><dd>{project.architecture}</dd></div></dl><div className="detail-actions">{project.sourceUrl?<a href={project.sourceUrl} target="_blank" rel="noreferrer">{label.source}<ExternalLink size={13}/></a>:<span className="disabled">{label.source} · {label.soon}</span>}{project.demoUrl?<a href={project.demoUrl} target="_blank" rel="noreferrer">{label.demo}<ExternalLink size={13}/></a>:<span className="disabled">{label.demo} · {label.soon}</span>}</div><small>{locale==='es'?'Selecciona un nodo para recorrer su flujo completo hasta servicios, procesos e infraestructura.':'Select a node to trace its complete flow through services, processes, and infrastructure.'}</small></aside></div>;
}
