"use client";

import { useEffect, useRef } from "react";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { defaultKeymap, history } from "@codemirror/commands";
import { basicSetup } from "codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { autocompletion, snippetCompletion } from "@codemirror/autocomplete";

interface Props {
  content: string;
  onChange: (value: string) => void;
}

export default function TextEditor({ content, onChange }: Props) {
  const parentRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<EditorView | null>(null);

  const customTheme = EditorView.theme({
  "&": {
    backgroundColor: "#1e1e1e",   // VSCode dark background
    color: "#d4d4d4",
    height: "100%",
  },
  ".cm-content": {
    caretColor: "#ffffff",
  },
  ".cm-gutters": {
    backgroundColor: "#1e1e1e",
    color: "#858585",
    border: "none",
  }
}, { dark: true });

  const jsAutocomplete = autocompletion({
    override: [
      ctx => {
        let word = ctx.matchBefore(/\w*/);
        if (!word) return null;

        return {
          from: word.from,
          options: [
            snippetCompletion("console.log(${cursor})", {
              label: "log",
              type: "function",
              detail: "console.log()",
            }),
          ],
        };
      }
    ],
  });

  useEffect(() => {
    if (!parentRef.current) return;

    const startState = EditorState.create({
      doc: content,
      extensions: [
        basicSetup,
        history(),
        keymap.of(defaultKeymap),
        javascript({ jsx: true }),
        customTheme,
        jsAutocomplete,
        EditorView.updateListener.of(update => {
          if (update.docChanged) {
            onChange(update.state.doc.toString());
          }
        }),
      ],
    });

    const view = new EditorView({
      state: startState,
      parent: parentRef.current,
    });

    viewRef.current = view;

    return () => view.destroy();
  }, []);

  useEffect(() => {
    if (viewRef.current) {
      let current = viewRef.current.state.doc.toString();
      if (current !== content) {
        viewRef.current.dispatch({
          changes: { from: 0, to: current.length, insert: content }
        });
      }
    }
  }, [content]);

  return <div ref={parentRef} className="h-[400px] border rounded" />;
}
