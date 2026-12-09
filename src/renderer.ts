/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 */

import './index.css';

console.log(
  '👋 This message is being logged by the renderer process, included via Vite',
);

const form = document.querySelector<HTMLFormElement>('#prompt-form')!;
const input = document.querySelector<HTMLTextAreaElement>('#prompt-input')!;
const button = form.querySelector('button')!;
const output = document.querySelector<HTMLPreElement>('#output')!;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  button.disabled = true;
  output.textContent = 'Thinking… (a browser window may open for SSO login)';
  const res = await window.coco.prompt(text);
  output.textContent = res.ok ? res.text : `Error: ${res.text}`;
  button.disabled = false;
});
