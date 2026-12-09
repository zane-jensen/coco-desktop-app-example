/// <reference types="@electron-forge/plugin-vite/forge-vite-env" />
declare module '*.css';

interface Window {
  coco: {
    prompt(text: string): Promise<{ ok: boolean; text: string }>;
    reset(): Promise<void>;
  };
}
