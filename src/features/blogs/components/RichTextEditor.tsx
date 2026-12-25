'use client';

import { EditorContent, useEditor, useEditorState, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  FaBold,
  FaHeading,
  FaItalic,
  FaLink,
  FaListOl,
  FaListUl,
  FaQuoteRight,
  FaRedo,
  FaStrikethrough,
  FaUnderline,
  FaUndo,
} from 'react-icons/fa';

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
      attributes: { 'aria-label': label, class: 'prose max-w-none min-h-64 p-4 outline-none' },
    },
  });

  return (
    <div>
      <span className="mb-1.5 block font-semibold">{label}</span>
      <div className="rounded border border-line bg-[#fdfdff] focus-within:border-brand">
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
    { name: 'Bold', Icon: FaBold, isOn: editor.isActive('bold'), run: () => command().toggleBold().run() },
    { name: 'Italic', Icon: FaItalic, isOn: editor.isActive('italic'), run: () => command().toggleItalic().run() },
    { name: 'Underline', Icon: FaUnderline, isOn: editor.isActive('underline'), run: () => command().toggleUnderline().run() },
    { name: 'Strike', Icon: FaStrikethrough, isOn: editor.isActive('strike'), run: () => command().toggleStrike().run() },
    { name: 'Heading', Icon: FaHeading, isOn: editor.isActive('heading'), run: () => command().toggleHeading({ level: 2 }).run() },
    { name: 'Bullet list', Icon: FaListUl, isOn: editor.isActive('bulletList'), run: () => command().toggleBulletList().run() },
    { name: 'Numbered list', Icon: FaListOl, isOn: editor.isActive('orderedList'), run: () => command().toggleOrderedList().run() },
    { name: 'Quote', Icon: FaQuoteRight, isOn: editor.isActive('blockquote'), run: () => command().toggleBlockquote().run() },
    { name: 'Link', Icon: FaLink, isOn: editor.isActive('link'), run: setLink },
    { name: 'Undo', Icon: FaUndo, isOn: false, run: () => command().undo().run() },
    { name: 'Redo', Icon: FaRedo, isOn: false, run: () => command().redo().run() },
  ];

  return (
    <div role="toolbar" aria-label="Text style" className="flex flex-wrap gap-1 border-b border-line p-2">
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
          className="grid size-9 place-items-center rounded hover:bg-line aria-pressed:bg-brand aria-pressed:text-white"
        >
          <Icon aria-hidden />
        </button>
      ))}
    </div>
  );
}
