import type { ComponentType } from 'react';
export interface Asset { id: string; label: string; display: {width: number; height: number} }
type SlotOptions =
  | {name: string; id: string; order: number}
  | {name: 'plugins.bundle.config'; key: string}
export interface ThemeContext {
  effect(callback: () => (() => void)): void;
  theme: {overrideTokens(source: string, tokens: Record<string,{light:string;dark:string}>): () => void; setTheme(id: string): void};
  slots: {inject(name: string, callback: () => unknown): void;register(options: SlotOptions, component: ComponentType): unknown};
}
