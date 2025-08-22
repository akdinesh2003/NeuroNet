"use client";

// Helper to convert a string to an ArrayBuffer
function str2ab(str: string): ArrayBuffer {
  const buf = new ArrayBuffer(str.length);
  const bufView = new Uint8Array(buf);
  for (let i = 0, strLen = str.length; i < strLen; i++) {
    bufView[i] = str.charCodeAt(i);
  }
  return buf;
}

// Helper to convert ArrayBuffer to a hex string
function ab2hex(ab: ArrayBuffer): string {
  return Array.from(new Uint8Array(ab))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// Helper to convert a hex string to an ArrayBuffer
function hex2ab(hex: string): ArrayBuffer {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes.buffer;
}

// Generates a CryptoKey from a password string
async function getKey(password: string): Promise<CryptoKey> {
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    str2ab(password),
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );
  return window.crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: str2ab("a_constant_salt"), // In a real app, use a unique salt per user/session
      iterations: 100000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"]
  );
}

// Encrypts a message with AES-GCM
// Note: This is for demonstration. In the app, we only need decryption.
export async function encryptAES(
  plaintext: string,
  password?: string
): Promise<string | null> {
  if (typeof window === "undefined" || !password) return null;
  try {
    const key = await getKey(password);
    const iv = window.crypto.getRandomValues(new Uint8Array(12)); // 96-bit IV
    const encodedPlaintext = new TextEncoder().encode(plaintext);

    const ciphertext = await window.crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: iv,
      },
      key,
      encodedPlaintext
    );

    // Prepend IV to ciphertext for use in decryption
    return ab2hex(iv) + ab2hex(ciphertext);
  } catch (error) {
    console.error("Encryption failed:", error);
    return null;
  }
}

// Decrypts a message with AES-GCM
export async function decryptAES(
  encryptedHex: string,
  password?: string
): Promise<string | null> {
    if (typeof window === 'undefined' || !password) return null;
    try {
        const key = await getKey(password);
        const encryptedData = hex2ab(encryptedHex);

        const iv = encryptedData.slice(0, 12);
        const ciphertext = encryptedData.slice(12);

        const decrypted = await window.crypto.subtle.decrypt(
            {
                name: 'AES-GCM',
                iv: new Uint8Array(iv),
            },
            key,
            ciphertext
        );

        return new TextDecoder().decode(decrypted);
    } catch (error) {
        console.error('Decryption failed:', error);
        return null; // Decryption fails if key is wrong
    }
}
