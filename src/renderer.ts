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
const chat = document.querySelector<HTMLDivElement>('#chat')!;

function addMessage(role: 'user' | 'assistant' | 'error', text: string): HTMLDivElement {
  const el = document.createElement('div');
  el.className = `msg ${role}`;
  el.textContent = text;
  chat.append(el);
  el.scrollIntoView({ block: 'end' });
  return el;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  button.disabled = true;
  addMessage('user', text);
  const pending = addMessage('assistant', 'Thinking… (a browser window may open for SSO login)');
  const res = await window.coco.prompt(text);
  pending.className = `msg ${res.ok ? 'assistant' : 'error'}`;
  pending.textContent = res.text;
  button.disabled = false;
  input.focus();
});

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    form.requestSubmit();
  }
});

document.querySelector('#new-chat')!.addEventListener('click', async () => {
  await window.coco.reset();
  chat.replaceChildren();
});
