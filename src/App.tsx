import { Center, Title } from '@mantine/core';
import { animation } from './language';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';
import CodeMirror, { Prec } from '@uiw/react-codemirror';
import { useCallback, useEffect, useRef } from 'react';
import { useSnapshot } from 'valtio';
import './App.css';
import { init, state } from './avatargerador';
import { changeEffect } from './helpers';

import { keymap } from "@codemirror/view";
import { insertNewlineAndIndent } from "@codemirror/commands";
import { startCompletion } from "@codemirror/autocomplete";
import { EditorView } from "@codemirror/view";
import { selectedCompletion } from "@codemirror/autocomplete";
import { Window, type WindowProps } from '@gfazioli/mantine-window';

export const completionHoverListener = EditorView.updateListener.of((update) => {
  // 1. Grab the hovered completion from before and after this exact keystroke/update
  const prev = selectedCompletion(update.startState);
  const current = selectedCompletion(update.state);

  // 2. If the user navigated to a new item in the list
  if (current && current !== prev) {
    // CodeMirror completions use 'apply' if the inserted text is different from 'label'
    const suggestionText = typeof current.apply === "string"
      ? current.apply
      : current.label;

    // --- OPTION A: If you just want the word (e.g., "frame2" or "Move") ---
    // imagine(suggestionText);


    // --- OPTION B: If you want the full line preview (e.g., "head:Move:frame2") ---
    // Because your syntax relies on colons, we can grab the text up to the cursor,
    // drop the incomplete word they are typing, and attach the hovered suggestion.
    const cursor = update.state.selection.main.head;
    const line = update.state.doc.lineAt(cursor);
    const textBeforeCursor = line.text.slice(0, cursor - line.from);

    // Keep everything up to the last colon
    const baseText = textBeforeCursor.substring(0, textBeforeCursor.lastIndexOf(":") + 1);

    // Combine the base text with the hovered suggestion
    const fullLinePreview = baseText + suggestionText;

    const allLines = [];
    for (let i = 0; i < update.state.doc.lines; i++) {
      if (i === line.number - 1) {
        allLines.push(fullLinePreview);
      } else {
        allLines.push(update.state.doc.line(i).text);
      }
    }

    // Call your function with the full text!
    changeEffect(allLines.join("\n"));
  }
});

export const completionAcceptedListener = EditorView.updateListener.of((update) => {
  if (update.docChanged) {
    const isCompletion = update.transactions.some(tr =>
      tr.isUserEvent("input.complete")
    );

    if (isCompletion) {
      const cursor = update.state.selection.main.head;
      const line = update.state.doc.lineAt(cursor);

      // 1. Get the exact text up to where the cursor is right now
      const textBeforeCursor = line.text.slice(0, cursor - line.from);

      // (Optional) Call your function if you still want to run it here
      // imagine(line.text);

      // 2. NEW LOGIC: Check if the user just inserted "frame" or "dd".
      // We use a regex to ensure it's preceded by a colon or space,
      // so we don't accidentally trigger on words that just happen to end in "dd"
      if (/(?:^|:|\s)(frame|dd)$/.test(textBeforeCursor)) {

        // 3. Force the autocomplete menu to re-open immediately
        setTimeout(() => {
          startCompletion(update.view);
        }, 10);

      }
    }
  }
});

export const autoOpenOnEnter = Prec.highest(
  keymap.of([
    // {
    //   key: "Enter",
    //   run: (view) => {
    //     // 1. Let CodeMirror insert the new line and handle indentation
    //     const handled = insertNewlineAndIndent(view);

    //     // 2. If it successfully made a new line, force the menu open
    //     // after a tiny delay so the editor state has time to update.
    //     if (handled) {
    //       setTimeout(() => {
    //         startCompletion(view);
    //       }, 10); // 10ms is completely unnoticeable to the user but fixes the race condition
    //     }

    //     return handled; // Tell CodeMirror we handled the key press
    //   }
    // },
    {
      key: "Backspace",
      run: (view) => {
        // Queue the autocomplete menu to open right AFTER the text updates
        setTimeout(() => {
          startCompletion(view);
        }, 10);

        // Return FALSE so CodeMirror still performs its native Backspace logic
        // (This preserves deleting selections, whole words, etc.)
        return false;
      }
    }
  ])
);

const View = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInit = useRef(false);

  useEffect(() => {

    if (ref.current) {
      state.display = () => ref.current;
      state.dance = 1;

      if (!isInit.current) {
        init().then(() => {
    changeEffect(state.text);
          isInit.current = true;
        });
      }
    }
  }, []);

  return <div className="avatar-display" onClick={(e) => {
    if (e.shiftKey) {
      state.direction = ((state.direction ?? 0) - 1 + 8) % 8;
    } else {
      state.direction = ((state.direction ?? 0) + 1) % 8;
    }
  }} onContextMenu={(e) => {
    e.preventDefault();
    state.direction = ((state.direction ?? 0) - 1 + 8) % 8;
  }} style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    width: "300px",
    height: "300px",
    cursor: "pointer"
  }} ref={ref}></div>;
};

function Code() {
  const value = useSnapshot(state).text;

  const onChange = useCallback((val: string, viewUpdate) => {
    state.text = val;
    changeEffect(val);
  }, []);

  return (
    <CodeMirror
      style={{
        color: 'black',
        fontSize: 12,
        height: "100%",
        width: "100%",
        padding: "50px 50px 50px 0px"
      }}
      height="100%"
      width="100%"
      value={value}
      theme={vscodeDark}
      extensions={[animation(), autoOpenOnEnter, completionHoverListener, completionAcceptedListener]}
      onChange={onChange}
    />
  );
}

const App = () => {
  return (
    <Center w="100%" h="100%" className='main-center'>
        {/*<Window
          w="max-content"
          h="max-content"
          defaultX={0} defaultY={0}
          withinPortal={false}
          opened
          color="#1e1e1e"
          title="Avatar Preview"
          styles={{content: {padding: "0px", height: "100%"}, closeButton: {display: "none"}}}
          // persistState={true}
          collapsable={false}
        >*/}
          <View />
        {/*</Window>
        <Window
          styles={{content: {padding: "0px", height: "100%"}, closeButton: {display: "none"}}}
          defaultX={0} defaultY={0}
          withinPortal={false}
          opened
          color="#1e1e1e"
          title="Code Editor"
          // persistState={true}
          collapsable={false}
        >*/}
          <Code />
        {/*</Window>*/}
    </Center>
  );
};

export default App;
