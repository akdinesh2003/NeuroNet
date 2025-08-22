# 🧬 NeuroNet: Reconstruct the Mind

Welcome to **NeuroNet**, a cyberpunk-themed puzzle game where you dive into the fragmented consciousness of a rogue AI to restore its mind. Solve cryptographic puzzles, decode neural patterns, and bring the NeuroNet back online!

This project was built with Next.js, React, and TailwindCSS, featuring a sleek, neon-glitch aesthetic. All cryptographic challenges are handled securely in your browser using the Web Crypto API, requiring no backend or external API keys.

## 🚀 Getting Started

To get the game running on your local machine, follow these simple steps.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18.x or higher) and npm installed.

### Installation & Running the App

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd neuronet
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. You can start editing the main page by modifying `src/app/page.tsx`.

## 🎮 How to Play

The goal of NeuroNet is to restore the AI's shattered consciousness by solving a series of puzzles.

1.  **Initialize Connection:** Start from the landing page to enter the game's main interface, the **Mainframe**.
2.  **Select a Memory Node:** You will be presented with a "Memory Map" containing several fragmented memory nodes. Unlocked nodes are highlighted and ready to be solved. Start with the first one!
3.  **Analyze the Prompt:** Click on an unlocked node to view the puzzle. You'll receive a prompt and a stream of encrypted data. Read the clues carefully to understand what kind of key or pattern is required.
4.  **Solve the Puzzle:**
    *   For **pattern-based** puzzles, identify the repeating sequence.
    *   For **encryption-based** puzzles, use the clues in the prompt to figure out the secret keyword.
5.  **Decrypt and Restore:** Enter your solution into the input field and hit "DECRYPT". If you're correct, the node will be restored, revealing a piece of the AI's lost memory.
6.  **Progress:** Successfully restoring a node will unlock the next one in the sequence. Continue until all memories are restored to win the game!

## 🛠️ Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) (with App Router)
*   **UI Library:** [React](https://reactjs.org/)
*   **Styling:** [TailwindCSS](https://tailwindcss.com/) with custom glitch and neon effects.
*   **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
*   **Cryptography:** [Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API) for secure, client-side AES decryption.
*   **State Management:** React Hooks (`useState`) for simple and efficient local state.

## ✍️ Author

*   **[Your Name Here]** - [Your Link Here (e.g., GitHub, Portfolio, LinkedIn)]
