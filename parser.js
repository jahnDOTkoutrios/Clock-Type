// Parser to read letter designs from all.txt file

// Map ASCII characters to hand types
const ASCII_TO_HAND = {
  "│": "v",
  "─": "h",
  "┌": "tl",
  "┐": "tr",
  "└": "bl",
  "┘": "br",
  "/": "df", // diagonal forward (bottom-left to top-right)
  "\\": "db", // diagonal backward (top-left to bottom-right)
  " ": "",
};

// Function to parse a single letter from the grid format
function parseLetterGrid(gridText) {
  const lines = gridText.trim().split("\n");
  const dataLines = [];

  // Filter out the border lines and keep only data lines
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (
      line.includes("│") &&
      !line.startsWith("┌") &&
      !line.startsWith("├") &&
      !line.startsWith("└")
    ) {
      dataLines.push(line);
    }
  }

  // Parse each data line into hand types
  const letterData = [];
  for (const line of dataLines) {
    // Each cell is 6 characters wide (including dividers)
    // Format: │  X  │ where X is the content character
    // Parse by fixed positions instead of splitting
    const row = [];
    const cellWidth = 6;

    // Start at position 1 (after first │) and read every 6 characters
    for (let i = 1; i < line.length; i += cellWidth) {
      const cellContent = line.substring(i, i + cellWidth - 1); // Don't include the trailing │
      const trimmed = cellContent.trim();

      // Convert the character to hand type
      let handType = "";
      for (const char of trimmed) {
        if (ASCII_TO_HAND.hasOwnProperty(char)) {
          const hand = ASCII_TO_HAND[char];
          if (hand !== undefined) {
            handType = hand;
            break; // Take first non-empty hand found
          }
        }
      }
      row.push(handType);
    }

    // Pad row to 6 elements to match expected format
    while (row.length < 6) {
      row.push("");
    }
    letterData.push(row);
  }

  return letterData;
}

// Function to load and parse all.txt
async function loadLetterDesigns() {
  try {
    const response = await fetch("letters/all.txt");
    const text = await response.text();

    const charset = {};

    // Split by letter markers
    const letterBlocks = text.split(/\/\/\/\/\/\/Start (.+?)\/\/\/\/\/\//);

    for (let i = 1; i < letterBlocks.length; i += 2) {
      const letterName = letterBlocks[i].trim();
      const letterContent = letterBlocks[i + 1].split(/\/\/\/\/\/\/End/)[0];

      // Parse the grid
      const letterData = parseLetterGrid(letterContent);

      // Map letter name to key
      let key = letterName;
      if (letterName === "SPACE") {
        key = " ";
      } else if (letterName.length === 1) {
        key = letterName;
      }

      charset[key] = letterData;
    }

    return charset;
  } catch (error) {
    console.error("Error loading letter designs:", error);
    return null;
  }
}

// Export for use in main script
window.loadLetterDesigns = loadLetterDesigns;
s;
