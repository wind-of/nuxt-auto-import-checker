export interface ModuleOptions {
  /**
   * Enable/disable the module
   * @default true
   */
  enabled?: boolean
  
  /**
   * Directories to scan for components usage
   * @default ['pages', 'layouts', 'components']
   */
  scanDirs?: string[]
  
  /**
   * Show detailed output
   * @default false
   */
  verbose?: boolean
  
  /**
   * Include auto-imported components in output
   * @default true
   */
  showAutoImported?: boolean
  
  /**
   * Include registered components in output
   * @default false
   */
  showRegistered?: boolean
  
  /**
   * Include unknown components in output
   * @default true
   */
  showUnknown?: boolean
}

export interface ComponentUsage {
  file: string
  component: string
  isAutoImported: boolean
  isRegistered: boolean
  isUnknown: boolean
}