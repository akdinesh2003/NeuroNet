export type Puzzle = {
  id: string;
  name: string;
  description: string;
  puzzleType: 'caesar_cipher' | 'aes_decrypt';
  difficulty: 'easy' | 'medium' | 'hard';
  prompt: string;
  encryptedContent: string;
  solution: string;
  successMessage: string;
};

export const puzzles: Puzzle[] = [
  {
    id: 'the-first-key',
    name: 'The First Key',
    description: 'A simple substitution cipher stands in your way. The key is in the shift.',
    puzzleType: 'caesar_cipher',
    difficulty: 'easy',
    prompt: 'The dial is set to 3. What does the message say?',
    encryptedContent: 'Khoor, zruog!',
    solution: 'Hello, world!',
    successMessage: 'A familiar phrase. This is just the beginning. The next message is encoded with stronger magic.'
  },
  {
    id: 'aes-intro',
    name: 'A Modern Lock',
    description: 'This message is protected by a modern digital cipher. You will need the correct password to unlock its secrets.',
    puzzleType: 'aes_decrypt',
    difficulty: 'medium',
    prompt: 'The password is the name of the Roman goddess of wisdom.',
    // This is a placeholder. A real implementation would generate this dynamically.
    // Encrypted with AES-GCM, key "minerva", iv is first 12 bytes, ciphertext is the rest.
    encryptedContent: '59a557173b98357890867866e4a2e55639430f81d50029b386f6f95f51458e0a7f1412bdae1f8a',
    solution: 'minerva',
    successMessage: 'The lock breaks. You have proven your worth. More challenges await.'
  },
    {
    id: 'the-watcher',
    name: 'The Watcher',
    description: 'Another encrypted file. This one feels different... older.',
    puzzleType: 'aes_decrypt',
    difficulty: 'medium',
    prompt: 'It is a six-letter word. It sees everything but has no eyes.',
    encryptedContent: '10f5451e59c17376a91f523ac5d5a6a66b262d1a24d54f59e665d506e12e35a1195616',
    solution: 'vision',
    successMessage: 'The message reveals a map fragment. The path is becoming clearer.'
  },
];
