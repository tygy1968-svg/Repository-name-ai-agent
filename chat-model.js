// Shared by Telegram (text and photos) and the authenticated phone assistant.
// Realtime audio and transcription have their own model selection.
export function resolveChatModel(configured) {
  return configured?.trim() || 'gpt-5.6-terra';
}

export function chatRequest(model, messages, { temperature, max_tokens }) {
  const body = { model, messages, store: false };
  if (/^gpt-(?:5\.6|6)(?:[.-]|$)/.test(model)) {
    // Small routing and validation calls share the same short budgets as chat.
    // Keep the budget for visible output and omit sampling overrides.
    return { ...body, reasoning_effort: 'none', max_completion_tokens: max_tokens };
  }
  // Keep the previous request format for an explicit legacy override.
  return { ...body, temperature, max_tokens };
}
