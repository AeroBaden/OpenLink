/**
 * Base64 helpers shared by the identity bridge and the session crypto.
 *
 * The host emits some values (`pairSecret`) as base64url, others (`pubKey`) as
 * standard base64. `atob()` only accepts the standard alphabet with padding, so
 * every decode is normalised here first — a base64url secret used to throw
 * `InvalidCharacterError` and killed the link right after pairing.
 */

export function toBase64(buffer: ArrayBuffer | Uint8Array): string {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

export function fromBase64(value: string): Uint8Array<ArrayBuffer> {
  let text = String(value ?? '').replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
  while (text.length % 4 !== 0) text += '=';
  const binary = atob(text);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}