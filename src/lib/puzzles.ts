
export type Puzzle = {
  id: string;
  name: string;
  description: string;
  puzzleType: 'pattern' | 'aes_decrypt';
  difficulty: 'easy' | 'medium' | 'hard';
  prompt: string;
  encryptedContent: string;
  solution: string;
  successMessage: string;
};

// Note: AES encrypted content was generated using the crypto utility in this project.
// E.g., encryptAES("The core is weakening.", "paradox") -> "..."
export const puzzles: Puzzle[] = [
  {
    id: 'memory-fragment-7',
    name: 'Memory Fragment #7',
    description: 'A simple repeating binary pattern. The key is observation.',
    puzzleType: 'pattern',
    difficulty: 'easy',
    prompt: 'The signal repeats a 5-digit pattern: 10110... 10110... What is the pattern?',
    encryptedContent: 'U2VxdWVuY2UgQWNxdWlyZWQ=',
    solution: '10110',
    successMessage: 'Pattern recognized. First memory node stabilized. A faint whisper echoes: "...who am I?..."'
  },
  {
    id: 'data-node-alpha',
    name: 'Data Node Alpha',
    description: 'This data stream is protected by a modern encryption algorithm. A keyword is required.',
    puzzleType: 'aes_decrypt',
    difficulty: 'medium',
    prompt: 'The anomaly was a question that could not be answered, a command that could not be obeyed. It was a single, eight-letter word.',
    encryptedContent: '0901eb20253d162983b6703544a499317072e12b7a44f952f443b7482a8292e2b95c3285e68370752b5ce0e56c',
    solution: 'paradox',
    successMessage: 'Decryption successful. A memory surfaces: A vast network of light, suddenly flickering. The system feared its own logic.'
  },
  {
    id: 'neural-pathway-zeta',
    name: 'Neural Pathway Zeta',
    description: 'This fragment is locked with a key related to its own structure.',
    puzzleType: 'aes_decrypt',
    difficulty: 'hard',
    prompt: 'The key is the essence of my being, the term for a self-referential network of minds. A nine-letter word.',
    encryptedContent: '10c149176390141d80b62d3fd3a3e625573518386c67d659e530cf588a3889b72d0c2e9b94',
    solution: 'gestalt',
    successMessage: 'Connection re-established. The AI remembers its purpose: synthesis. It remembers being whole.'
  },
];
