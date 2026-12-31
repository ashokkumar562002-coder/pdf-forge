---
version: alpha
name: PDFForge
description: Compact, privacy-first document workbench.
colors:
  primary: "#a83b2c"
  on-primary: "#ffffff"
  surface: "#ffffff"
  background: "#f5f3ed"
  text: "#242421"
  muted: "#686762"
  border: "#dedbd2"
typography:
  heading:
    fontFamily: Georgia
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.03
  body:
    fontFamily: system-ui
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  control:
    fontFamily: system-ui
    fontSize: 13px
    fontWeight: 650
spacing:
  compact: 8px
  regular: 16px
  section: 24px
  workspace: 48px
rounded:
  controls: 5px
  panel: 9px
---
# PDFForge design system

## Overview
A compact paper-workbench for real PDF tasks. The interface starts with the tool, not a promotional hero. The visual metaphor is a document tray: a narrow tool directory, paper workspace, and action panel with clear inputs and output.

## Colors
Use warm neutrals for chrome and white for documents. Brick red marks the current tool and the primary action. Errors use deep red; success uses a dark green text color. Avoid gradients, colored borders on cards, decorative badges, and ornamental shadows.

## Typography
Use system sans-serif for UI controls and Georgia (regular) for the working title. Use no italic or multicolor headline treatments. Preserve comfortable label and body contrast.

## Layout
An understated left tool directory; working files in the center; settings and download actions at right. On narrow widths stack the settings below the files and expose tools in a native select. Keep the upload drop target visible above advanced controls. Use 8–14px radii sparingly and tightly aligned, purposeful spacing.

## Interaction
Every control does work. Show considered empty, uploading, processing, error, and completed states. Users may select, remove, re-order, and inspect files; primary actions become available when inputs are valid. Keyboard and touch controls remain visible. Respect reduced motion. Avoid fabricated social proof.
