import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('coco', {
  prompt: (text: string): Promise<{ ok: boolean; text: string }> =>
    ipcRenderer.invoke('coco:prompt', text),
  reset: (): Promise<void> => ipcRenderer.invoke('coco:reset'),
});
