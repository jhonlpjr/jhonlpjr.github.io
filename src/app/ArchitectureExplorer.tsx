import { useMemo, useState, type CSSProperties } from 'react';
import { ExternalLink, Network } from 'lucide-react';
import { engineeringLabProjects } from '../data/engineering-lab';
import { catalogContextDetails, resolveCatalogFlow, type CatalogContext } from '../data/architecture-flows';
import { architectureNodeDetails, type ArchitectureNodeId } from '../data/architecture-node-details';

type Locale = 'en' | 'es';
type NodeLayer = 'FRONTEND' | 'GATEWAY' | 'SERVICE' | 'WORKER' | 'INFRASTRUCTURE';
type RelationType = 'navigation' | 'rest' | 'graphql' | 'grpc' | 'event' | 'data' | 'cache' | 'session' | 'provider' | 'runtime';
type GraphNode = { id:ArchitectureNodeId; x:number; y:number; label:string; stack:string; accent:string; projectId?:string; layer:NodeLayer };
type GraphEdge = { id:string; source:ArchitectureNodeId; target:ArchitectureNodeId; type:RelationType; direction:'forward'; label:string };

const nodes: GraphNode[] = [
  {id:'portfolio',x:100,y:48,label:'Portfolio shell',stack:'React / Vite',accent:'#22d3ee',projectId:'portfolio',layer:'FRONTEND'},
  {id:'identity-web',x:300,y:48,label:'Identity demo',stack:'Vanilla TS',accent:'#34d399',projectId:'identity-web',layer:'FRONTEND'},
  {id:'catalog-web',x:500,y:48,label:'Catalog demo',stack:'Vue 3 / TypeScript',accent:'#818cf8',projectId:'catalog-web',layer:'FRONTEND'},
  {id:'analytics-web',x:700,y:48,label:'Analytics web',stack:'Next.js',accent:'#a78bfa',projectId:'analytics-web',layer:'FRONTEND'},
  {id:'bff',x:400,y:155,label:'BFF Gateway',stack:'NestJS · REST + GraphQL',accent:'#22d3ee',projectId:'bff',layer:'GATEWAY'},
  {id:'identity',x:75,y:270,label:'Identity',stack:'Node.js / Koa',accent:'#34d399',projectId:'identity',layer:'SERVICE'},
  {id:'catalog',x:245,y:270,label:'Catalog',stack:'.NET',accent:'#818cf8',projectId:'catalog',layer:'SERVICE'},
  {id:'orders',x:415,y:270,label:'Orders',stack:'Java / Spring',accent:'#fb7185',projectId:'orders',layer:'SERVICE'},
  {id:'inventory',x:585,y:270,label:'Inventory',stack:'Go',accent:'#38bdf8',projectId:'inventory',layer:'SERVICE'},
  {id:'analytics',x:755,y:270,label:'Analytics / AI',stack:'Python / FastAPI',accent:'#a78bfa',projectId:'analytics',layer:'SERVICE'},
  {id:'notifications',x:60,y:395,label:'Notifications',stack:'Node.js / NestJS',accent:'#f472b6',projectId:'notifications',layer:'WORKER'},
  {id:'dynamodb',x:230,y:395,label:'DynamoDB',stack:'NoSQL / LocalStack',accent:'#7894b8',projectId:'infra',layer:'WORKER'},
  {id:'ses',x:400,y:395,label:'SES',stack:'Provider / LocalStack',accent:'#d8a44a',projectId:'infra',layer:'WORKER'},
  {id:'s3',x:570,y:395,label:'S3 Object Storage',stack:'LocalStack',accent:'#6f9b74',projectId:'infra',layer:'WORKER'},
  {id:'backoffice',x:740,y:395,label:'Backoffice',stack:'PHP / Laravel',accent:'#f97316',projectId:'backoffice',layer:'WORKER'},
  {id:'pg',x:70,y:525,label:'PostgreSQL',stack:'Data',accent:'#4169e1',layer:'INFRASTRUCTURE'},
  {id:'redis',x:245,y:525,label:'Redis',stack:'Cache',accent:'#dc382d',layer:'INFRASTRUCTURE'},
  {id:'rabbitmq',x:420,y:525,label:'RabbitMQ',stack:'Messaging',accent:'#ff7e00',layer:'INFRASTRUCTURE'},
  {id:'docker',x:595,y:525,label:'Docker',stack:'Runtime',accent:'#2496ed',layer:'INFRASTRUCTURE'},
  {id:'localstack',x:770,y:525,label:'LocalStack',stack:'AWS-compatible',accent:'#ff9900',layer:'INFRASTRUCTURE'},
];

const dockerTargets: readonly ArchitectureNodeId[] = ['bff','identity','catalog','orders','inventory','notifications','analytics','pg','redis','rabbitmq','localstack','backoffice'];

const edges: GraphEdge[] = [
  {id:'portfolio-identity-web',source:'portfolio',target:'identity-web',type:'navigation',direction:'forward',label:'NAV'},
  {id:'portfolio-catalog-web',source:'portfolio',target:'catalog-web',type:'navigation',direction:'forward',label:'NAV'},
  {id:'portfolio-analytics-web',source:'portfolio',target:'analytics-web',type:'navigation',direction:'forward',label:'NAV'},
  {id:'identity-web-bff',source:'identity-web',target:'bff',type:'rest',direction:'forward',label:'REST'},
  {id:'catalog-web-bff',source:'catalog-web',target:'bff',type:'rest',direction:'forward',label:'REST'},
  {id:'catalog-web-bff-graphql',source:'catalog-web',target:'bff',type:'graphql',direction:'forward',label:'GRAPHQL'},
  {id:'analytics-web-bff',source:'analytics-web',target:'bff',type:'rest',direction:'forward',label:'REST'},
  {id:'bff-identity',source:'bff',target:'identity',type:'rest',direction:'forward',label:'REST'},
  {id:'bff-catalog',source:'bff',target:'catalog',type:'rest',direction:'forward',label:'REST'},
  {id:'bff-orders',source:'bff',target:'orders',type:'rest',direction:'forward',label:'REST'},
  {id:'bff-inventory',source:'bff',target:'inventory',type:'rest',direction:'forward',label:'REST'},
  {id:'bff-analytics',source:'bff',target:'analytics',type:'rest',direction:'forward',label:'REST'},
  {id:'bff-redis',source:'bff',target:'redis',type:'session',direction:'forward',label:'SESSION'},
  {id:'orders-inventory',source:'orders',target:'inventory',type:'grpc',direction:'forward',label:'gRPC'},
  {id:'identity-pg',source:'identity',target:'pg',type:'data',direction:'forward',label:'DATA'},
  {id:'catalog-pg',source:'catalog',target:'pg',type:'data',direction:'forward',label:'DATA'},
  {id:'catalog-redis',source:'catalog',target:'redis',type:'cache',direction:'forward',label:'CACHE'},
  {id:'orders-pg',source:'orders',target:'pg',type:'data',direction:'forward',label:'DATA'},
  {id:'inventory-pg',source:'inventory',target:'pg',type:'data',direction:'forward',label:'DATA'},
  {id:'analytics-pg',source:'analytics',target:'pg',type:'data',direction:'forward',label:'DATA'},
  {id:'analytics-s3',source:'analytics',target:'s3',type:'data',direction:'forward',label:'DATA'},
  {id:'orders-rabbitmq',source:'orders',target:'rabbitmq',type:'event',direction:'forward',label:'EVENT'},
  {id:'rabbitmq-notifications',source:'rabbitmq',target:'notifications',type:'event',direction:'forward',label:'EVENT'},
  {id:'rabbitmq-analytics',source:'rabbitmq',target:'analytics',type:'event',direction:'forward',label:'EVENT'},
  {id:'notifications-dynamodb',source:'notifications',target:'dynamodb',type:'data',direction:'forward',label:'DATA'},
  {id:'notifications-ses',source:'notifications',target:'ses',type:'provider',direction:'forward',label:'SES'},
  {id:'s3-localstack',source:'s3',target:'localstack',type:'runtime',direction:'forward',label:'RUNTIME'},
  {id:'dynamodb-localstack',source:'dynamodb',target:'localstack',type:'runtime',direction:'forward',label:'RUNTIME'},
  {id:'ses-localstack',source:'ses',target:'localstack',type:'runtime',direction:'forward',label:'RUNTIME'},
  ...dockerTargets.map(target=>({id:`docker-${target}`,source:'docker' as const,target,type:'runtime' as const,direction:'forward' as const,label:'RUNTIME'})),
];

// Architectural boundaries: these are complete edge lists, never traversal seeds.
const contextFlows: Record<string, readonly string[]> = {
  portfolio:['portfolio-identity-web','portfolio-catalog-web','portfolio-analytics-web'],
  'identity-web':['identity-web-bff','bff-redis','bff-identity','identity-pg'],
  'catalog-web':['catalog-web-bff','bff-redis','bff-catalog','catalog-pg','catalog-redis'],
  'analytics-web':['analytics-web-bff','bff-redis','bff-analytics','analytics-pg','analytics-s3','s3-localstack'],
  bff:['identity-web-bff','catalog-web-bff','analytics-web-bff','bff-redis','bff-identity','bff-catalog','bff-orders','bff-inventory','bff-analytics'],
  identity:['bff-identity','identity-pg'],
  catalog:['bff-catalog','catalog-pg','catalog-redis'],
  orders:['bff-orders','orders-pg','orders-inventory','orders-rabbitmq','rabbitmq-notifications','rabbitmq-analytics'],
  inventory:['orders-inventory','inventory-pg'],
  notifications:['rabbitmq-notifications','notifications-dynamodb','notifications-ses'],
  analytics:['bff-analytics','rabbitmq-analytics','analytics-pg','analytics-s3','s3-localstack'],
  backoffice:[],
};

const reverseContextFlows: Record<string, readonly string[]> = {
  pg:['identity-web-bff','bff-identity','identity-pg','catalog-web-bff','bff-catalog','catalog-pg','bff-orders','orders-pg','orders-inventory','inventory-pg','analytics-web-bff','bff-analytics','analytics-pg'],
  redis:['identity-web-bff','catalog-web-bff','analytics-web-bff','bff-redis','bff-catalog','catalog-redis'],
  rabbitmq:['bff-orders','orders-rabbitmq','rabbitmq-notifications','rabbitmq-analytics'],
  docker:['docker-bff','docker-identity','docker-catalog','docker-orders','docker-inventory','docker-notifications','docker-analytics','docker-pg','docker-redis','docker-rabbitmq','docker-localstack','docker-backoffice'],
  localstack:['analytics-s3','s3-localstack','notifications-dynamodb','dynamodb-localstack','notifications-ses','ses-localstack'],
  dynamodb:['rabbitmq-notifications','notifications-dynamodb','dynamodb-localstack'],
  ses:['rabbitmq-notifications','notifications-ses','ses-localstack'],
  s3:['analytics-s3','s3-localstack'],
};

const position=(id:ArchitectureNodeId)=>nodes.find(node=>node.id===id)!;
const projectFor=(node:GraphNode)=>engineeringLabProjects.find(project=>project.id===(node.projectId??'infra'));
const pathFor=(edge:GraphEdge)=>{const a=position(edge.source),b=position(edge.target);if(edge.type==='navigation'){const ax=a.x+130,ay=a.y+31,bx=b.x,by=b.y+31;const lift=Math.min(58,24+Math.abs(bx-ax)*.06);return `M ${ax} ${ay} C ${ax+30} ${ay-lift}, ${bx-30} ${by-lift}, ${bx} ${by}`;}const ax=a.x+65,ay=a.y+31,bx=b.x+65,by=b.y+31;return `M ${ax} ${ay} C ${ax} ${(ay+by)/2}, ${bx} ${(ay+by)/2}, ${bx} ${by}`;};
const directEdges=(nodeId:string)=>edges.filter(edge=>(edge.source===nodeId||edge.target===nodeId)&&(nodeId==='docker'||edge.type!=='runtime')).map(edge=>edge.id);
const fullFrontendHoverIds = new Set(['portfolio','identity-web','catalog-web','analytics-web']);

export function ArchitectureExplorer({locale}:{locale:Locale}) {
  const [selectedId,setSelectedId]=useState<string|null>(null);
  const [hoveredId,setHoveredId]=useState<string|null>(null);
  const [catalogContext,setCatalogContext]=useState<CatalogContext>('catalog-explorer');
  const focusId=selectedId??hoveredId;
  const selectedNode=nodes.find(node=>node.id===selectedId);
  const projectId=selectedNode?.projectId??(selectedNode?.layer==='INFRASTRUCTURE'?'infra':'bff');
  const project=engineeringLabProjects.find(item=>item.id===projectId)??engineeringLabProjects[0];
  const detail=architectureNodeDetails[selectedNode?.id??'bff'];
  const contextDetail=selectedId==='catalog-web'?catalogContextDetails[catalogContext]:null;
  const localized=(value:{en:string;es:string})=>value[locale];
  const flow=useMemo(()=>{
    if(!focusId)return {nodeIds:new Set(nodes.map(node=>node.id)),edgeIds:new Set<string>()};
    if(selectedId&&focusId==='catalog-web'){
      const selectedFlow=resolveCatalogFlow(catalogContext);
      return {nodeIds:new Set(selectedFlow.nodeIds),edgeIds:new Set(selectedFlow.edgeIds)};
    }
    const selectedEdges=selectedId?(contextFlows[focusId]??reverseContextFlows[focusId]??[]):fullFrontendHoverIds.has(focusId)?(contextFlows[focusId]??[]):directEdges(focusId);
    const edgeIds=new Set(selectedEdges);
    const nodeIds=new Set<string>([focusId]);
    for(const edge of edges)if(edgeIds.has(edge.id)){nodeIds.add(edge.source);nodeIds.add(edge.target);}
    return {nodeIds,edgeIds};
  },[focusId,selectedId,catalogContext]);
  const clearSelection=()=>setSelectedId(null);
  const label={source:locale==='es'?'Código fuente':'Source code',demo:locale==='es'?'Demo':'Live demo',soon:locale==='es'?'Próximamente':'Coming soon'};
  return <div className="lab-explorer graph-explorer">
    <div className="architecture-canvas graph-scroll" onClick={clearSelection}><div className="graph-stage">
      <div className="canvas-grid" aria-hidden="true"/>
      {['PORTFOLIO / DEMOS','GATEWAY','SERVICES','WORKERS','INFRASTRUCTURE'].map((layer,index)=><span key={layer} className="graph-layer-label" style={{top:[20,130,245,370,492][index]}}>{layer}</span>)}
      <svg className="graph-edges" viewBox="0 0 920 590" aria-hidden="true">{edges.map((edge,index)=>{const enabled=flow.edgeIds.has(edge.id);const businessFlow=edge.type!=='runtime'&&edge.type!=='navigation';const path=pathFor(edge);const product360FanOut=selectedId==='catalog-web'&&catalogContext==='product-360'&&edge.source==='bff';return <g key={edge.id} data-edge-id={edge.id} data-relation={edge.type} data-label={edge.label}><path d={path} className={`relation-${edge.type} ${enabled?'active-edge':''}`}/>{enabled&&edge.type!=='runtime'&&<text className={`edge-label relation-${edge.type}`} x={(position(edge.source).x+position(edge.target).x)/2+65} y={(position(edge.source).y+position(edge.target).y)/2+27}>{edge.label}</text>}{selectedId&&enabled&&businessFlow&&<circle key={`${catalogContext}-${edge.id}`} r="3" className={`flow-particle relation-${edge.type}`}><animateMotion begin={product360FanOut?'0.65s':'0s'} dur={`${1.6+(index%3)*.3}s`} repeatCount="indefinite" path={path}/></circle>}</g>})}</svg>
      {nodes.map(node=>{const isRelated=flow.nodeIds.has(node.id);const status=projectFor(node)?.status??'available';return <button key={node.id} className={`graph-node ${selectedId===node.id?'selected':''} ${isRelated?'related':'dimmed'}`} style={{left:node.x,top:node.y,'--accent':node.accent} as CSSProperties} onMouseEnter={()=>setHoveredId(node.id)} onMouseLeave={()=>setHoveredId(null)} onFocus={()=>setHoveredId(node.id)} onBlur={()=>setHoveredId(null)} onClick={event=>{event.stopPropagation();setSelectedId(current=>{const next=current===node.id?null:node.id;if(next==='catalog-web')setCatalogContext('catalog-explorer');return next;});}} aria-pressed={selectedId===node.id}><span className={`graph-status status-${status}`}/><strong>{node.label}</strong><small>{node.stack}</small></button>})}
      <button className="graph-reset" type="button" onClick={event=>{event.stopPropagation();setSelectedId(null);}} disabled={!selectedId}>{locale==='es'?'Restablecer':'Reset'}</button>
      <div className="graph-legend" aria-label={locale==='es'?'Leyenda de relaciones y estados':'Relationship and status legend'}><span><i className="legend-navigation"/>{locale==='es'?'Navegación':'Navigation'}</span><span><i className="legend-rest"/>REST</span><span><i className="legend-graphql"/>GraphQL</span><span><i className="legend-grpc"/>gRPC</span><span><i className="legend-event"/>Event</span><span><i className="legend-data"/>Data</span><span><i className="legend-cache"/>Cache</span><span><i className="legend-session"/>{locale==='es'?'Sesión':'Session'}</span><span className="legend-status"><i className="legend-available"/>{locale==='es'?'Disponible':'Available'}</span><span><i className="legend-progress"/>{locale==='es'?'En progreso':'In progress'}</span><span><i className="legend-planned"/>{locale==='es'?'Planificado':'Planned'}</span></div>
    </div></div>
    <aside className="architecture-detail" aria-live="polite"><div className="detail-icon"><Network/></div><p className="eyebrow">// {contextDetail?(locale==='es'?'contexto seleccionado':'selected context'):(locale==='es'?'nodo seleccionado':'selected node')}</p><h3>{contextDetail?.title??detail.title}</h3><span className={`status status-${contextDetail&&catalogContext==='product-360'?'planned':project.status}`}>{contextDetail&&catalogContext==='product-360'?'planned':project.status}</span><p>{localized(contextDetail?.description??detail.description)}</p>
      {selectedId==='catalog-web'&&<div className="context-selector" role="group" aria-label={locale==='es'?'Experiencia de Catalog Demo':'Catalog Demo experience'}><button type="button" className={catalogContext==='catalog-explorer'?'active':''} aria-pressed={catalogContext==='catalog-explorer'} onClick={()=>setCatalogContext('catalog-explorer')}>REST · Catalog Explorer <small>{locale==='es'?'Actual':'Current'}</small></button><button type="button" className={catalogContext==='product-360'?'active':''} aria-pressed={catalogContext==='product-360'} onClick={()=>setCatalogContext('product-360')}>GraphQL · Product 360 <small>Planned · Phase 7A</small></button></div>}
      <dl><div><dt>{locale==='es'?'Rol':'Role'}</dt><dd>{localized(contextDetail?.role??detail.role)}</dd></div><div><dt>Stack</dt><dd>{project.stack}</dd></div><div><dt>{locale==='es'?'Por qué está aquí':'Why here'}</dt><dd>{localized(contextDetail?.whyHere??detail.whyHere)}</dd></div><div><dt>{locale==='es'?'Utilizado por':'Used by'}</dt><dd>{localized(contextDetail?.usedBy??detail.usedBy)}</dd></div></dl><div className="detail-actions">{project.sourceUrl?<a href={project.sourceUrl} target="_blank" rel="noreferrer">{label.source}<ExternalLink size={13}/></a>:<span className="disabled">{label.source} · {label.soon}</span>}{project.demoUrl?<a href={project.demoUrl} target="_blank" rel="noreferrer">{label.demo}<ExternalLink size={13}/></a>:<span className="disabled">{label.demo} · {label.soon}</span>}</div><small>{locale==='es'?'Selecciona un nodo para explorar únicamente su contexto arquitectónico.':'Select a node to explore only its architectural context.'}</small>
    </aside>
  </div>;
}
