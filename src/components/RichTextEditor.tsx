import React, { useEffect, useRef } from 'react';
import {
  Bold,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Quote,
  Table,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Write formatted article content...',
}) => {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const exec = (command: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  const insertLink = () => {
    const url = window.prompt('Enter URL (https://...)');
    if (url && /^https?:\/\//i.test(url.trim())) {
      exec('createLink', url.trim());
    }
  };

  const insertImage = () => {
    const url = window.prompt('Enter image URL');
    if (url && (/^https?:\/\//i.test(url.trim()) || url.trim().startsWith('/'))) {
      exec('insertImage', url.trim());
    }
  };

  const insertTable = () => {
    const html =
      '<table><thead><tr><th>Column 1</th><th>Column 2</th></tr></thead><tbody><tr><td>Value 1</td><td>Value 2</td></tr></tbody></table><p></p>';
    exec('insertHTML', html);
  };

  const btnCls =
    'p-2 rounded-md text-[#334155] hover:bg-[#E7EEF7] hover:text-[#00285E] transition-colors';

  return (
    <div className="border border-[#CBD5E1] rounded-xl overflow-hidden bg-white">
      <div className="flex flex-wrap items-center gap-1 px-2 py-1.5 bg-[#F4F7FB] border-b border-[#E2E8F0]">
        <button type="button" title="Heading 2" onClick={() => exec('formatBlock', 'H2')} className={btnCls}>
          <Heading2 className="w-4 h-4" />
        </button>
        <button type="button" title="Heading 3" onClick={() => exec('formatBlock', 'H3')} className={btnCls}>
          <Heading3 className="w-4 h-4" />
        </button>
        <span className="w-px h-5 bg-[#CBD5E1] mx-1" aria-hidden="true" />
        <button type="button" title="Bold" onClick={() => exec('bold')} className={btnCls}>
          <Bold className="w-4 h-4" />
        </button>
        <button type="button" title="Italic" onClick={() => exec('italic')} className={btnCls}>
          <Italic className="w-4 h-4" />
        </button>
        <span className="w-px h-5 bg-[#CBD5E1] mx-1" aria-hidden="true" />
        <button type="button" title="Bullet list" onClick={() => exec('insertUnorderedList')} className={btnCls}>
          <List className="w-4 h-4" />
        </button>
        <button type="button" title="Numbered list" onClick={() => exec('insertOrderedList')} className={btnCls}>
          <ListOrdered className="w-4 h-4" />
        </button>
        <button type="button" title="Blockquote" onClick={() => exec('formatBlock', 'BLOCKQUOTE')} className={btnCls}>
          <Quote className="w-4 h-4" />
        </button>
        <span className="w-px h-5 bg-[#CBD5E1] mx-1" aria-hidden="true" />
        <button type="button" title="Insert Link" onClick={insertLink} className={btnCls}>
          <LinkIcon className="w-4 h-4" />
        </button>
        <button type="button" title="Insert Image" onClick={insertImage} className={btnCls}>
          <ImageIcon className="w-4 h-4" />
        </button>
        <button type="button" title="Insert Table" onClick={insertTable} className={btnCls}>
          <Table className="w-4 h-4" />
        </button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={() => {
          if (editorRef.current) onChange(editorRef.current.innerHTML);
        }}
        className="clinical-prose min-h-[260px] p-4 focus:outline-none text-sm leading-relaxed"
      />
    </div>
  );
};
