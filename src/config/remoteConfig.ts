/**
 * Remote ComfyUI Configuration
 * Allows connecting to a remote gateway instead of localhost ComfyUI
 */

export interface RemoteConfig {
  /** API base URL (e.g., https://gateway.example.com) */
  apiBaseUrl: string
  /** WebSocket base URL (e.g., wss://gateway.example.com) */
  wsBaseUrl: string
  /** Whether we're in remote mode */
  isRemote: boolean
}

function getRemoteConfig(): RemoteConfig {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || ''
  const wsBaseUrl = import.meta.env.VITE_WS_BASE_URL || ''
  
  return {
    apiBaseUrl,
    wsBaseUrl,
    isRemote: !!apiBaseUrl
  }
}

export const remoteConfig = getRemoteConfig()
