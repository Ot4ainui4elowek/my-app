"use client";

import styled, { css, keyframes } from "styled-components";

/* ---------- Layout ---------- */

export const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  background: var(--bg);
  /* subtle grid */
  background-image:
    linear-gradient(rgba(201,169,110,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(201,169,110,0.03) 1px, transparent 1px);
  background-size: 40px 40px;
`;

export const Card = styled.div`
  width: 100%;
  max-width: 480px;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 48px 40px;
  position: relative;

  /* corner accent */
  &::before {
    content: '';
    position: absolute;
    top: -1px; left: -1px;
    width: 24px; height: 24px;
    border-top: 2px solid var(--accent);
    border-left: 2px solid var(--accent);
  }
  &::after {
    content: '';
    position: absolute;
    bottom: -1px; right: -1px;
    width: 24px; height: 24px;
    border-bottom: 2px solid var(--accent);
    border-right: 2px solid var(--accent);
  }
`;

/* ---------- Typography ---------- */

export const Title = styled.h1`
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 400;
  color: var(--text);
  margin-bottom: 4px;
  letter-spacing: -0.02em;
`;

export const Subtitle = styled.p`
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 36px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

export const Label = styled.label`
  display: block;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 6px;
`;

/* ---------- Form ---------- */

export const FieldGroup = styled.div`
  margin-bottom: 20px;
`;

export const Input = styled.input<{ $error?: boolean }>`
  width: 100%;
  background: var(--surface-2);
  border: 1px solid ${({ $error }) => ($error ? "var(--error)" : "var(--border)")};
  color: var(--text);
  padding: 10px 14px;
  font-size: 13px;
  border-radius: var(--radius);
  outline: none;
  transition: border-color 0.2s, background 0.2s;

  ${({ $error }) =>
    $error &&
    css`
      background: var(--error-dim);
    `}

  &:focus {
    border-color: ${({ $error }) => ($error ? "var(--error)" : "var(--border-focus)")};
    background: var(--surface);
  }

  &::placeholder {
    color: var(--text-muted);
    opacity: 0.5;
  }
`;

export const Textarea = styled.textarea<{ $error?: boolean }>`
  width: 100%;
  background: var(--surface-2);
  border: 1px solid ${({ $error }) => ($error ? "var(--error)" : "var(--border)")};
  color: var(--text);
  padding: 10px 14px;
  font-size: 13px;
  border-radius: var(--radius);
  outline: none;
  resize: vertical;
  min-height: 120px;
  transition: border-color 0.2s, background 0.2s;
  font-family: var(--font-mono);

  ${({ $error }) =>
    $error &&
    css`
      background: var(--error-dim);
    `}

  &:focus {
    border-color: ${({ $error }) => ($error ? "var(--error)" : "var(--border-focus)")};
    background: var(--surface);
  }

  &::placeholder {
    color: var(--text-muted);
    opacity: 0.5;
  }
`;

export const ErrorMsg = styled.span`
  display: block;
  margin-top: 5px;
  font-size: 11px;
  color: var(--error);
  letter-spacing: 0.03em;
`;

const shimmer = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.6; }
  100% { opacity: 1; }
`;

export const Button = styled.button<{ $loading?: boolean }>`
  width: 100%;
  margin-top: 8px;
  padding: 12px 24px;
  background: var(--accent);
  color: #0d0d0d;
  border: none;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  cursor: pointer;
  border-radius: var(--radius);
  transition: opacity 0.2s, transform 0.1s;

  ${({ $loading }) =>
    $loading &&
    css`
      animation: ${shimmer} 1.2s ease-in-out infinite;
      cursor: not-allowed;
    `}

  &:hover:not(:disabled) {
    opacity: 0.88;
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid var(--border);
  margin: 28px 0;
`;

export const Tag = styled.span`
  display: inline-block;
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
  border: 1px solid var(--accent-dim);
  padding: 2px 8px;
  border-radius: 2px;
  margin-bottom: 16px;
`;
