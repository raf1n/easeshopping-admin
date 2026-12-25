'use client';

import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  LuBold,
  LuHeading2,
  LuItalic,
  LuLink,
  LuListOrdered,
  LuList,
  LuQuote,
  LuRedo2,
  LuStrikethrough,
  LuUnderline,
  LuUndo2,
} from 'react-icons/lu';

interface RichTextEditorProps {
  label: string;
  /** HTML. */
  initialValue: string;
  onChange: (html: string) => void;
}

export function RichTextEditor({ label, initialValue, onChange }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [StarterKit.configure({ link: { openOnClick: false } })],
    content: initialValue,
    // The server cannot draw the editor, so it waits for the browser.
    immediatelyRender: false,
    onUpdate: ({ editor: changed }) => onChange(changed.isEmpty ? '' : changed.getHTML()),
    editorProps: {
      attributes: { 'aria-label': label, class: 'prose prose-neutral max-w-none text-ink min-h-64 p-4 outline-none' },
    },
  });

  return (
    <div>
      <span className="mb-1.5 block font-medium">{label}</span>
      <div className="rounded-lg border border-line transition-colors focus-within:border-ink">
        {editor && <Toolbar editor={editor} />}
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor }) {
  // Draws the buttons again when the cursor moves to text with another style.
  useEditorState({ editor, selector: ({ transactionNumber }) => transactionNumber });
  const command = () => editor.chain().focus();

  const setLink = () => {
    const url = window.prompt('Address of the link. Leave it empty to remove the link.', editor.getAttributes('link').href);
    if (url === null) return;
    if (url.trim()) command().extendMarkRange('link').setLink({ href: url.trim() }).run();
    else command().extendMarkRange('link').unsetLink().run();
  };

  const tools = [
    { name: 'Bold', Icon: LuBold, isOn: editor.isActive('bold'), run: () => command().toggleBold().run() },
    { name: 'Italic', Icon: LuItalic, isOn: editor.isActive('italic'), run: () => command().toggleItalic().run() },
    { name: 'Underline', Icon: LuUnderline, isOn: editor.isActive('underline'), run: () => command().toggleUnderline().run() },
    { name: 'Strike', Icon: LuStrikethrough, isOn: editor.isActive('strike'), run: () => command().toggleStrike().run() },
    { name: 'Heading', Icon: LuHeading2, isOn: editor.isActive('heading'), run: () => command().toggleHeading({ level: 2 }).run() },
    { name: 'Bullet list', Icon: LuList, isOn: editor.isActive('bulletList'), run: () => command().toggleBulletList().run() },
    { name: 'Numbered list', Icon: LuListOrdered, isOn: editor.isActive('orderedList'), run: () => command().toggleOrderedList().run() },
    { name: 'Quote', Icon: LuQuote, isOn: editor.isActive('blockquote'), run: () => command().toggleBlockquote().run() },
    { name: 'Link', Icon: LuLink, isOn: editor.isActive('link'), run: setLink },
    { name: 'Undo', Icon: LuUndo2, isOn: false, run: () => command().undo().run() },
    { name: 'Redo', Icon: LuRedo2, isOn: false, run: () => command().redo().run() },
  ];

  return (
    <div role="toolbar" aria-label="Text style" className="flex flex-wrap gap-0.5 border-b border-line p-1.5">
      {tools.map(({ name, Icon, isOn, run }) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          aria-pressed={isOn}
          title={name}
          // Keeps the cursor in the text, so that nothing typed right after a click is lost.
          onMouseDown={(event) => event.preventDefault()}
          onClick={run}
          className="grid size-9 place-items-center rounded-lg text-[17px] text-muted transition-colors hover:bg-surface hover:text-ink aria-pressed:bg-line aria-pressed:text-ink"
        >
          <Icon aria-hidden />
        </button>
      ))}
    </div>
  );
}
