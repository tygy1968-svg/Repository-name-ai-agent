import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveChatModel, chatRequest } from '../chat-model.js';

test('default text model uses the Chat Completions limit and preserves the full conversation and image', () => {
  const messages = [
    { role: 'system', content: 'Test context' },
    { role: 'user', content: 'First question' },
    { role: 'assistant', content: 'First reply' },
    { role: 'user', content: [
      { type: 'text', text: 'Photo question' },
      { type: 'image_url', image_url: { url: 'https://example.invalid/photo.jpg' } }
    ] }
  ];
  assert.equal(resolveChatModel('  '), 'gpt-5.6-terra');
  assert.deepEqual(chatRequest(resolveChatModel(), messages, { temperature: 0.4, max_tokens: 700 }), {
    model: 'gpt-5.6-terra', messages, reasoning_effort: 'none', max_completion_tokens: 700, store: false
  });
});

test('model override preserves short helper budgets and legacy request options', () => {
  const messages = [{ role: 'user', content: 'Question' }];
  const options = { temperature: 0, max_tokens: 120 };
  const model = resolveChatModel(' gpt-5.6-sol ');
  assert.equal(model, 'gpt-5.6-sol');
  assert.equal(chatRequest(model, messages, options).max_completion_tokens, 120);
  assert.deepEqual(chatRequest(resolveChatModel('legacy-model'), messages, options), {
    model: 'legacy-model', messages, temperature: 0, max_tokens: 120, store: false
  });
});
