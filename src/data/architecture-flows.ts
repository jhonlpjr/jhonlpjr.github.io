export type CatalogContext = 'catalog-explorer' | 'product-360';

type Localized = { en:string; es:string };
export const catalogContextDetails: Record<CatalogContext,{title:string;description:Localized;role:Localized;whyHere:Localized;usedBy:Localized}> = {
  'catalog-explorer': {
    title:'Catalog Explorer',
    description:{en:'Current REST experience for search, filtering, sorting, pagination and simple Catalog details.',es:'Experiencia REST actual para búsqueda, filtros, ordenamiento, paginación y detalles simples de Catalog.'},
    role:{en:'Resource-oriented Catalog experience',es:'Experiencia de Catalog orientada a recursos'},
    whyHere:{en:'REST remains the simplest contract for single-capability Catalog interactions.',es:'REST sigue siendo el contrato más simple para interacciones de una sola capacidad de Catalog.'},
    usedBy:{en:'Catalog Demo through the BFF and Catalog service',es:'Catalog Demo mediante el BFF y Catalog service'},
  },
  'product-360': {
    title:'Product 360',
    description:{en:'Planned Phase 7A GraphQL read composed by the BFF from Catalog, Orders and Inventory.',es:'Lectura GraphQL planificada para Phase 7A, compuesta por el BFF desde Catalog, Orders e Inventory.'},
    role:{en:'Frontend-oriented composite read',es:'Lectura compuesta orientada al frontend'},
    whyHere:{en:'GraphQL removes browser-side orchestration while preserving capability-owned REST APIs.',es:'GraphQL elimina la orquestación en el navegador y preserva las APIs REST propiedad de cada capacidad.'},
    usedBy:{en:'Catalog Demo; composed by the Engineering Lab BFF',es:'Catalog Demo; compuesto por Engineering Lab BFF'},
  },
};

export type ArchitectureFlow = {
  nodeIds: readonly string[];
  edgeIds: readonly string[];
};

export const catalogExplorerFlow: ArchitectureFlow = {
  nodeIds: ['catalog-web','bff','catalog','pg','redis'],
  edgeIds: ['catalog-web-bff','bff-catalog','catalog-pg','catalog-redis'],
};

export const product360Flow: ArchitectureFlow = {
  nodeIds: ['catalog-web','bff','catalog','orders','inventory'],
  edgeIds: ['catalog-web-bff-graphql','bff-catalog','bff-orders','bff-inventory'],
};

export function resolveCatalogFlow(context: CatalogContext): ArchitectureFlow {
  return context === 'product-360' ? product360Flow : catalogExplorerFlow;
}
