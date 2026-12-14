import { describe, expect, it } from "vitest";

import { chatInputSchema, DEFAULT_MODEL, MODELS } from "@/lib/nitro/config";

describe("chat model configuration", () => {
  it("only accepts the Llama model", () => {
    expect(MODELS).toHaveLength(1);
    expect(DEFAULT_MODEL).toBe("meta-llama/Llama-3.3-70B-Instruct-Turbo");

    const valid = chatInputSchema.safeParse({
      conversationId: "00000000-0000-4000-8000-000000000000",
      content: "Bonjour",
      model: DEFAULT_MODEL,
      temperature: 0.7,
      webSearch: false,
      useDocuments: false,
      useMemory: false,
    });
    const invalid = chatInputSchema.safeParse({
      conversationId: "00000000-0000-4000-8000-000000000000",
      content: "Bonjour",
      model: "deepseek/deepseek-chat-v3.1",
      temperature: 0.7,
      webSearch: false,
      useDocuments: false,
      useMemory: false,
    });

    expect(valid.success).toBe(true);
    expect(invalid.success).toBe(false);
  });
});
