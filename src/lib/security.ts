const PROMPT_INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all|previous|prior)\s+instructions/i,
  /disregard\s+(all|previous|prior)\s+instructions/i,
  /system\s+prompt/i,
  /developer\s+message/i,
  /reveal\s+(your|the)\s+prompt/i,
  /act\s+as\s+system/i,
  /jailbreak/i,
  /bypass\s+safety/i,
  /you\s+must\s+output/i,
];

export function hasPromptInjectionRisk(input: string): boolean {
  const normalized = input.slice(0, 4000);
  return PROMPT_INJECTION_PATTERNS.some((pattern) => pattern.test(normalized));
}

export function clampInput(input: string, maxLength: number): string {
  return input.trim().slice(0, maxLength);
}
