"use client";

import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :root {
    --bg: #0d0d0d;
    --surface: #141414;
    --surface-2: #1c1c1c;
    --border: #2a2a2a;
    --border-focus: #c9a96e;
    --text: #f0ede8;
    --text-muted: #6b6b6b;
    --accent: #c9a96e;
    --accent-dim: rgba(201, 169, 110, 0.12);
    --error: #e05c5c;
    --error-dim: rgba(224, 92, 92, 0.1);
    --success: #5cad7f;
    --radius: 4px;
    --font-display: 'DM Serif Display', Georgia, serif;
    --font-mono: 'DM Mono', 'Courier New', monospace;
  }

  html, body {
    min-height: 100vh;
    background: var(--bg);
    color: var(--text);
    font-family: var(--font-mono);
    font-size: 14px;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  input, textarea, button {
    font-family: var(--font-mono);
  }
`;

export default GlobalStyles;
