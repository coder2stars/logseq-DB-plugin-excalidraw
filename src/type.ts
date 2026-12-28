import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types'
import type { AppState, BinaryFiles } from '@excalidraw/excalidraw/types'
import type { SettingSchemaDesc } from '@logseq/libs/dist/LSPlugin'

import type { FONT_ID } from '@/lib/constants'

export type ExcalidrawData = {
  elements: readonly ExcalidrawElement[]
  appState?: AppState
  files: null | BinaryFiles
}

export type SettingItemSchema<TKey> = SettingSchemaDesc & {
  key: TKey
}

export type PluginSettingsKeys = keyof typeof FONT_ID | 'langCode'
export type PluginSettings = Record<PluginSettingsKeys, string>
