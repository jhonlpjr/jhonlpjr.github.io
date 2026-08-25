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
    description:{en:'Unified product view that brings together product details, stock availability and order activity in one screen for faster product and operational review.',es:'Vista unificada de producto que reúne detalles del catálogo, disponibilidad de stock y actividad de pedidos en una sola pantalla para agilizar la revisión comercial y operativa.'},
    role:{en:'Unified product and operational overview',es:'Vista integral del producto y su operación'},
    whyHere:{en:'Shows how one user-facing query can present a complete product context without exposing the boundaries between Catalog, Orders and Inventory.',es:'Muestra cómo una sola consulta orientada al usuario presenta el contexto completo de un producto sin exponer los límites entre Catalog, Orders e Inventory.'},
    usedBy:{en:'People reviewing products, stock and order activity in Catalog Demo',es:'Personas que consultan productos, stock y actividad de pedidos en Catalog Demo'},
  },
};

export type ArchitectureFlow = {
  nodeIds: readonly string[];
  edgeIds: readonly string[];
};

export const catalogExplorerFlow: ArchitectureFlow = {
  nodeIds: ['catalog-web','bff','catalog','pg','redis'],
  edgeIds: ['catalog-web-bff','bff-redis','bff-catalog','catalog-pg','catalog-redis'],
};

export const product360Flow: ArchitectureFlow = {
  nodeIds: ['catalog-web','bff','catalog','orders','inventory','pg','redis'],
  edgeIds: ['catalog-web-bff-graphql','bff-redis','bff-catalog','bff-orders','bff-inventory','catalog-pg','catalog-redis','orders-pg','inventory-pg'],
};

export function resolveCatalogFlow(context: CatalogContext): ArchitectureFlow {
  return context === 'product-360' ? product360Flow : catalogExplorerFlow;
}
