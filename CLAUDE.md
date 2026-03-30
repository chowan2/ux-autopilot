# CLAUDE.md — AI Design Team

## Figma MCP server rules
- If the Figma MCP server returns a localhost source for an image or SVG, use that source directly
- DO NOT import new icon packages — all assets come from the Figma payload
- DO NOT use placeholders if a localhost source is provided

## General rules
- Never hardcode color, spacing, typography, or radius values — always use design system tokens
- All components must handle: default, loading, empty, and error states
- Use real copy — no Lorem ipsum
- Typed props only — no `any`
