# Clock Hand Text Display

A unique text display system that renders characters using a 6x4 grid of tiles with clock-hand-like elements.

## Features

- Text input field for typing custom messages
- Real-time rendering of text using a clock-hand display system
- Each character is rendered on a 6x4 grid
- Each tile has two lines (like clock hands) that can be arranged to form:
  - Vertical lines
  - Horizontal lines
  - Corner connections (top-left, top-right, bottom-left, bottom-right)

## Setup

1. Place `BaselGrotesk-Medium.ttf` font file in the `fonts/` directory
2. Open `index.html` in a web browser

## Character Support

The system currently supports:

- Uppercase letters A-Z
- Numbers 0-9
- Special characters: ! ?
- Space character

## How It Works

Each character is defined by a 6-row by 4-column grid. Each tile in the grid can contain:

- Nothing (empty)
- A vertical line
- A horizontal line
- Corner pieces (two lines forming a 90-degree angle)

These elements combine to create recognizable letterforms with a unique, modern aesthetic.

