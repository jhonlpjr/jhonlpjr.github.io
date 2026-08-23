export type CatalogContext = 'catalog-explorer' | 'product-360';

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
