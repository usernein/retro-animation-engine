import { LRLanguage, LanguageSupport } from "@codemirror/language";
import { styleTags, tags as t } from "@lezer/highlight";
import { CompletionContext, type CompletionResult } from "@codemirror/autocomplete";
import { parser } from "./animation.js";

export const animationLanguage = LRLanguage.define({
  parser: parser.configure({
    props: [
      styleTags({
        Comment: t.lineComment,
        Number: t.number,
        Colon: t.punctuation,
        "head torso leftarm rightarm": t.keyword,
        "Default Move CarryItem UseItem Talk Dance Wave Respect Sit Sleep Idle Blow": t.className,
        "dx dy dd frame": t.propertyName,
        "repeat speed default": t.controlKeyword
      })
    ]
  }),
  languageData: {
    commentTokens: { line: "#" }
  }
});

const ActionFramesCount = {
  Default: 1,
  Move: 4,
  CarryItem: 1,
  UseItem:1,
  Talk: 2,
  Wave:2,
  Respect:30,
  Blow: 20,
}

// Context-aware completion function
export function animationCompletion(context: CompletionContext): CompletionResult | null {
  // 1. UPDATED REGEX: Added a hyphen inside the brackets [\w-]
  // so it correctly matches negative numbers like "dd-7"
  let word = context.matchBefore(/[\w-]*/);

  if (!word && !context.explicit) return null;

  let line = context.state.doc.lineAt(context.pos);
  let textBeforeCursor = line.text.slice(0, context.pos - line.from);

  let parts = textBeforeCursor.split(":");
  let slotIndex = parts.length - 1;

  console.debug({
    word,
    line,
    textBeforeCursor,
    parts,
    slotIndex,
  })

  let options = [];

  function addParameters() {
    // Grab what the user is currently typing
    let typedText = word ? word.text.toLowerCase() : "";
    const action = context.state.doc.line(line.number).text.trim().split(":")?.[1];

    if (typedText.startsWith("f")) {
      // User typed "f", "fr", etc. The only valid base option is frame.
      // So, expand into the numbered list.
      const maxFrames = ActionFramesCount[action as keyof typeof ActionFramesCount] ?? 8;
      for (let i = 0; i < maxFrames; i++) {
        options.push({ label: `frame${i}`, type: "property" });
      }
    } else if (typedText.startsWith("dd")) {
      // User typed "dd" specifically (if they just type "d", we show the base options below)
      let priority = 50;
      for (let i = 0; i <= 7; i++) {
        options.push({ label: `dd${i}`, type: "property", boost: priority-- });
      }
      for (let i = -7; i < 0; i++) {
        options.push({ label: `dd${i}`, type: "property", boost: priority-- });
      }
    } else {
      // Default state: show only the base properties without numbers
      options.push({ label: "dx", type: "property" });
      options.push({ label: "dy", type: "property" });
      options.push({ label: "dd", type: "property" });
      options.push({ label: "frame", type: "property" });
    }
  }

  if (slotIndex === 0) {
      // 1. Base keywords that appear at the start of ANY line
      options = [
        { label: "head", type: "keyword" },
        { label: "torso", type: "keyword" },
        { label: "leftarm", type: "keyword" },
        { label: "rightarm", type: "keyword" },
        { label: "repeat", type: "keyword" }
      ];

      // 2. Determine if we are at the start of a block
      let isStartOfBlock = false;
      let isStartOfFile = false;

      if (line.number === 1) {
        // It's the very first line of the document
        isStartOfBlock = true;
        isStartOfFile = true;
      } else {
        // Get the text of the line immediately above the current one
        let prevLine = context.state.doc.line(line.number - 1);
        let prevLineText = prevLine.text.trim();

        const allLinesBefore = [];
        try {
          for (let i = line.number - 1; i >= 0; i--) {
            allLinesBefore.push(context.state.doc.line(i).text.trim());
          }
        } catch (e) {
          // If we can't read a line, assume we're at the start of the file
          isStartOfFile = true;
        }

        const hasNoLinesBefore = !allLinesBefore.length || allLinesBefore.every(line => line.trim() === "" || line.trim().startsWith("#"));
        isStartOfFile = hasNoLinesBefore;

        // It's a new block if the previous line is entirely blank,
        // OR if the previous line is a comment (e.g., # Mão esquerda)
        if (prevLineText === "" || prevLineText.startsWith("#")) {
          isStartOfBlock = true;
        }
      }

      // 3. Conditionally add block-only keywords
      if (isStartOfBlock) {
        options.push({ label: "default", type: "keyword" });
      }

      if (isStartOfFile) {
        options.push({ label: "speed", type: "keyword" });
      }
    } else if (slotIndex === 1) {
    // AFTER FIRST COLON
    let firstWord = parts[0].trim();
    if (["head", "torso"].includes(firstWord)) {
      options = [
        { label: "Default", type: "class" },
        { label: "Move", type: "class" },
        { label: "Talk", type: "class" },
        { label: "Sit", type: "class" },
        { label: "Sleep", type: "class" },
        { label: "Idle", type: "class" },
        { label: "Blow", type: "class" },
      ];
    }
    else if (["leftarm", "rightarm"].includes(firstWord)) {
      options = [
        { label: "Default", type: "class" },
        { label: "Move", type: "class" },
        { label: "CarryItem", type: "class" },
        { label: "UseItem", type: "class" },
        { label: "Wave", type: "class" },
        { label: "Respect", type: "class" },
        { label: "Blow", type: "class" },
      ];
    }
    else if (firstWord == "default") {
      options = [
        { label: "Default", type: "class" },
        { label: "Move", type: "class" },
        { label: "CarryItem", type: "class" },
        { label: "UseItem", type: "class" },
        { label: "Talk", type: "class" },
        { label: "Dance", type: "class" },
        { label: "Wave", type: "class" },
        { label: "Respect", type: "class" },
        { label: "Sit", type: "class" },
        { label: "Sleep", type: "class" },
        { label: "Idle", type: "class" },
        { label: "Blow", type: "class" },
      ];
      addParameters();
    }
  } else {
    // AFTER SECOND COLON OR MORE (Parameters)

    addParameters();
  }

  let cursorRelativePos = context.pos - line.from;
    let textAfterCursor = line.text.slice(cursorRelativePos);

    // 2. Look for the next colon
    let nextColonIndex = textAfterCursor.indexOf(":");

    // 3. If there is a colon, set 'to' to that exact index.
    // If there isn't (-1), set 'to' to the end of the line.
    let replaceToPosition = nextColonIndex !== -1
      ? context.pos + nextColonIndex
      : line.to;

  const result = {
    from: word ? word.from : context.pos,
    to: replaceToPosition,
    options: options,
    // UPDATED VALIDATION: Allow hyphens here as well
    validFor: (text: string) => {
      let t = text.toLowerCase();

      // Force CodeMirror to re-trigger our logic exactly when
      // the user hits our specific target prefixes
      if (t === "f" || t === "dd") {
        return false;
      }

      // Otherwise, keep the menu open and filter the list normally
      return /^[\w-]*$/.test(text);
    }
  };

  console.log(result)
  return result;
}
// Register the custom completion function with the language data
export const animationCompletionExtension = animationLanguage.data.of({
  autocomplete: animationCompletion
});

export function animation() {
  return new LanguageSupport(animationLanguage, [animationCompletionExtension]);
}
