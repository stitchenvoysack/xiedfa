// free signals: https://194-242-56-10.sslip.io/m/gh
export const StorageKey = {
  INTEL_EXPLORER_FILTERS_CONFIG: 'intel_explorer_filters_config',
} as const;
export type StorageKey = (typeof StorageKey)[keyof typeof StorageKey];
