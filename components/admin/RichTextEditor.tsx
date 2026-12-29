'use client';

import { useEditor, EditorContent, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Underline from '@tiptap/extension-underline';
import Image from '@tiptap/extension-image';
import Link from '@tiptap/extension-link';
import TextAlign from '@tiptap/extension-text-align';
import { useEffect, useRef, useCallback, useState, useMemo } from 'react';
import { applyAutoInterlinks } from '@/lib/autoInterlink';

export interface InternalLinkOption {
  type: 'blog' | 'service' | 'product' | 'page';
  label_en: string;
  label_ar?: string;
  url: string;
  slug?: string;
  badge?: string;
}

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  dir?: 'ltr' | 'rtl';
  label?: string;
  internalLinks?: InternalLinkOption[];
  autoInterlinkOnPaste?: boolean;
  onAutoInterlink?: (matched: InternalLinkOption[], count: number) => void;
}

const FONT_COLORS = [
  '#ffffff', '#e2e8f0', '#94a3b8', '#64748b',
  '#f87171', '#fb923c', '#fbbf24', '#a3e635',
  '#34d399', '#22d3ee', '#60a5fa', '#a78bfa',
  '#000000', '#1e293b', '#0f172a', '#166534',
];

const HIGHLIGHT_COLORS = [
  { color: '#fef08a', label: 'Yellow' },
  { color: '#bbf7d0', label: 'Green' },
  { color: '#bfdbfe', label: 'Blue' },
  { color: '#fecaca', label: 'Red' },
  { color: '#e9d5ff', label: 'Purple' },
  { color: '#fed7aa', label: 'Orange' },
];

const btnBase =
  'flex h-7 w-7 items-center justify-center rounded text-xs transition hover:bg-white/10 disabled:opacity-40';
const btnActive = 'bg-corematrix-green700/60 text-corematrix-green400';

export function RichTextEditor({
  value,
  onChange,
  placeholder = 'Write content here...',
  dir = 'ltr',
  label,
  internalLinks = [],
  autoInterlinkOnPaste = true,
  onAutoInterlink,
}: RichTextEditorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const editorRef = useRef<Editor | null>(null);
  const internalLinksRef = useRef<InternalLinkOption[]>(internalLinks);
  const onAutoInterlinkRef = useRef(onAutoInterlink);
  const onChangeRef = useRef(onChange);
  const [autoLinkBadge, setAutoLinkBadge] = useState<string | null>(null);
  const [showLinkPicker, setShowLinkPicker] = useState(false);

  useEffect(() => {
    internalLinksRef.current = internalLinks;
  }, [internalLinks]);

  useEffect(() => {
    onAutoInterlinkRef.current = onAutoInterlink;
  }, [onAutoInterlink]);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);
  const [linkMode, setLinkMode] = useState<'internal' | 'custom'>('internal');
  const [linkSearch, setLinkSearch] = useState('');
  const [linkTypeFilter, setLinkTypeFilter] = useState<'all' | 'blog' | 'service' | 'product' | 'page'>('all');
  const [customUrl, setCustomUrl] = useState('');
  const [anchorText, setAnchorText] = useState('');
  const [openInNewTab, setOpenInNewTab] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      Underline,
      Image.configure({ inline: false, allowBase64: true }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-corematrix-green400 underline underline-offset-2 hover:text-corematrix-green300',
        },
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class: 'prose prose-invert max-w-none min-h-[220px] p-4 outline-none text-corematrix-textPrimary',
        dir,
      },
      handlePaste: (_view, event) => {
        if (!autoInterlinkOnPaste || internalLinksRef.current.length === 0) {
          return false;
        }
        const pastedText =
          event.clipboardData?.getData('text/plain') ||
          event.clipboardData?.getData('text/html') ||
          '';
        if (pastedText.length < 80) {
          return false;
        }
        // Let TipTap insert pasted content first, then safely apply automatic internal links
        setTimeout(() => {
          const activeEditor = editorRef.current;
          if (!activeEditor) return;
          const currentHtml = activeEditor.getHTML();
          const result = applyAutoInterlinks(currentHtml, internalLinksRef.current, {
            maxLinks: 6,
            dir,
          });
          if (result.linksInserted > 0 && result.html !== currentHtml) {
            activeEditor.commands.setContent(result.html, { emitUpdate: false });
            onChangeRef.current(result.html);
            setAutoLinkBadge(`Auto-linked ${result.linksInserted} site ${result.linksInserted === 1 ? 'resource' : 'resources'}`);
            setTimeout(() => setAutoLinkBadge(null), 5000);
            const matchedOptions = result.matchedResources.filter(
              (r): r is InternalLinkOption =>
                r.type === 'blog' || r.type === 'service' || r.type === 'product' || r.type === 'page'
            );
            onAutoInterlinkRef.current?.(matchedOptions, result.linksInserted);
          }
        }, 80);
        return false;
      },
    },
    onUpdate({ editor }) {
      onChange(editor.getHTML());
    },
  });

  // Sync external value changes (e.g. when editing an existing post)
  useEffect(() => {
    editorRef.current = editor ?? null;
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '', { emitUpdate: false });
    }
  }, [value, editor]);

  const handleImageUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file || !editor) return;
      const reader = new FileReader();
      reader.onload = () => {
        editor.chain().focus().setImage({ src: reader.result as string }).run();
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    },
    [editor]
  );

  const setImageUrl = useCallback(() => {
    const url = window.prompt('Enter image URL:');
    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  const filteredInternalLinks = useMemo(() => {
    const q = linkSearch.trim().toLowerCase();
    return internalLinks.filter((item) => {
      if (linkTypeFilter !== 'all' && item.type !== linkTypeFilter) return false;
      if (!q) return true;
      return (
        item.label_en.toLowerCase().includes(q) ||
        (item.label_ar || '').toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
      );
    });
  }, [internalLinks, linkSearch, linkTypeFilter]);

  const applyLink = useCallback(
    (href: string, fallbackText?: string, blank = false) => {
      if (!editor || !href.trim()) return;
      const cleanHref = href.trim();
      const { from, to, empty } = editor.state.selection;
      const textToUse = (anchorText.trim() || fallbackText || cleanHref);

      const linkAttrs = blank
        ? { href: cleanHref, target: '_blank', rel: 'noopener noreferrer' }
        : { href: cleanHref, target: null, rel: null };

      if (!empty) {
        const selected = editor.state.doc.textBetween(from, to, ' ').trim();
        if (anchorText.trim() && anchorText.trim() !== selected) {
          editor
            .chain()
            .focus()
            .deleteSelection()
            .insertContent({
              type: 'text',
              text: textToUse,
              marks: [{ type: 'link', attrs: linkAttrs }],
            })
            .run();
        } else {
          editor.chain().focus().extendMarkRange('link').setLink(linkAttrs).run();
        }
      } else if (editor.isActive('link')) {
        editor.chain().focus().extendMarkRange('link').setLink(linkAttrs).run();
      } else {
        editor
          .chain()
          .focus()
          .insertContent([
            {
              type: 'text',
              text: textToUse,
              marks: [{ type: 'link', attrs: linkAttrs }],
            },
            { type: 'text', text: ' ' },
          ])
          .run();
      }

      setShowLinkPicker(false);
      setLinkSearch('');
      setCustomUrl('');
      setAnchorText('');
    },
    [editor, anchorText]
  );

  const openLinkPicker = useCallback(() => {
    if (!editor) return;
    if (showLinkPicker) {
      setShowLinkPicker(false);
      return;
    }
    const existingHref = editor.getAttributes('link').href ?? '';
    const { from, to, empty } = editor.state.selection;
    const selectedText = empty ? '' : editor.state.doc.textBetween(from, to, ' ').trim();
    setAnchorText(selectedText);
    setCustomUrl(existingHref);
    setOpenInNewTab(/^https?:\/\//i.test(existingHref));
    setLinkMode(internalLinks.length > 0 && !/^https?:\/\//i.test(existingHref) ? 'internal' : 'custom');
    setShowLinkPicker(true);
  }, [editor, showLinkPicker, internalLinks.length]);

  const removeLink = useCallback(() => {
    if (!editor) return;
    editor.chain().focus().extendMarkRange('link').unsetLink().run();
    setShowLinkPicker(false);
  }, [editor]);

  if (!editor) return null;

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <div className="mb-1 flex items-center justify-between gap-2">
          <label className="block text-xs font-semibold text-corematrix-textMuted uppercase tracking-wider">
            {label}
          </label>
          {autoLinkBadge && (
            <span className="rounded-full border border-corematrix-green500/40 bg-corematrix-green900/50 px-2 py-0.5 text-[10px] font-semibold text-corematrix-green300">
              🔗 {autoLinkBadge}
            </span>
          )}
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-0.5 rounded-t-xl border border-corematrix-border bg-[#0d1f14] px-2 py-1.5">
        {/* Headings */}
        <select
          className="h-7 rounded bg-transparent px-1.5 text-xs text-corematrix-textSecondary focus:outline-none hover:bg-white/10 cursor-pointer"
          onChange={(e) => {
            const val = e.target.value;
            if (val === 'p') editor.chain().focus().setParagraph().run();
            else editor.chain().focus().toggleHeading({ level: parseInt(val) as 1 | 2 | 3 }).run();
          }}
          value={
            editor.isActive('heading', { level: 1 }) ? '1'
            : editor.isActive('heading', { level: 2 }) ? '2'
            : editor.isActive('heading', { level: 3 }) ? '3'
            : 'p'
          }
        >
          <option value="p">Paragraph</option>
          <option value="1">H1</option>
          <option value="2">H2</option>
          <option value="3">H3</option>
        </select>

        <div className="mx-1 h-5 w-px bg-corematrix-border" />

        {/* Bold / Italic / Underline / Strike */}
        <button type="button" title="Bold" onClick={() => editor.chain().focus().toggleBold().run()} className={`${btnBase} ${editor.isActive('bold') ? btnActive : 'text-corematrix-textSecondary'}`}>
          <b>B</b>
        </button>
        <button type="button" title="Italic" onClick={() => editor.chain().focus().toggleItalic().run()} className={`${btnBase} ${editor.isActive('italic') ? btnActive : 'text-corematrix-textSecondary'}`}>
          <i>I</i>
        </button>
        <button type="button" title="Underline" onClick={() => editor.chain().focus().toggleUnderline().run()} className={`${btnBase} ${editor.isActive('underline') ? btnActive : 'text-corematrix-textSecondary'}`}>
          <u className="text-xs">U</u>
        </button>
        <button type="button" title="Strikethrough" onClick={() => editor.chain().focus().toggleStrike().run()} className={`${btnBase} ${editor.isActive('strike') ? btnActive : 'text-corematrix-textSecondary'}`}>
          <s className="text-xs">S</s>
        </button>

        <div className="mx-1 h-5 w-px bg-corematrix-border" />

        {/* Text Color */}
        <div className="relative group">
          <button type="button" title="Text Color" className={`${btnBase} text-corematrix-textSecondary flex-col gap-0`}>
            <span className="text-[10px] font-bold leading-none">A</span>
            <span
              className="mt-0.5 h-1 w-5 rounded-sm"
              style={{ background: editor.getAttributes('textStyle').color ?? '#34d399' }}
            />
          </button>
          <div className="absolute top-full left-0 z-50 mt-1 hidden group-hover:flex flex-wrap w-36 gap-1 rounded-xl border border-corematrix-border bg-corematrix-card2 p-2 shadow-2xl">
            {FONT_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                title={c}
                onClick={() => editor.chain().focus().setColor(c).run()}
                className="h-5 w-5 rounded border border-white/10 hover:scale-110 transition"
                style={{ background: c }}
              />
            ))}
          </div>
        </div>

        {/* Highlight / BG Color */}
        <div className="relative group">
          <button type="button" title="Highlight" className={`${btnBase} text-corematrix-textSecondary`}>
            <span className="text-[10px] font-bold leading-none px-0.5 rounded" style={{ background: '#fef08a', color: '#000' }}>
              H
            </span>
          </button>
          <div className="absolute top-full left-0 z-50 mt-1 hidden group-hover:flex flex-wrap w-36 gap-1 rounded-xl border border-corematrix-border bg-corematrix-card2 p-2 shadow-2xl">
            <button type="button" title="Remove highlight" onClick={() => editor.chain().focus().unsetHighlight().run()} className="w-full text-left text-[10px] text-corematrix-textDim hover:text-red-400">
              ✕ Remove
            </button>
            {HIGHLIGHT_COLORS.map(({ color, label: l }) => (
              <button
                key={color}
                type="button"
                title={l}
                onClick={() => editor.chain().focus().setHighlight({ color }).run()}
                className="h-5 w-5 rounded border border-white/10 hover:scale-110 transition"
                style={{ background: color }}
              />
            ))}
          </div>
        </div>

        <div className="mx-1 h-5 w-px bg-corematrix-border" />

        {/* Lists */}
        <button type="button" title="Bullet List" onClick={() => editor.chain().focus().toggleBulletList().run()} className={`${btnBase} ${editor.isActive('bulletList') ? btnActive : 'text-corematrix-textSecondary'}`}>
          <span className="text-[11px]">≡</span>
        </button>
        <button type="button" title="Ordered List" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`${btnBase} ${editor.isActive('orderedList') ? btnActive : 'text-corematrix-textSecondary'}`}>
          <span className="text-[11px]">1.</span>
        </button>
        <button type="button" title="Blockquote" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={`${btnBase} ${editor.isActive('blockquote') ? btnActive : 'text-corematrix-textSecondary'}`}>
          <span className="text-[11px]">"</span>
        </button>
        <button type="button" title="Code Block" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={`${btnBase} ${editor.isActive('codeBlock') ? btnActive : 'text-corematrix-textSecondary'}`}>
          <span className="font-mono text-[10px]">{'{}'}</span>
        </button>

        <div className="mx-1 h-5 w-px bg-corematrix-border" />

        {/* Alignment */}
        <button type="button" title="Align Left" onClick={() => editor.chain().focus().setTextAlign('left').run()} className={`${btnBase} ${editor.isActive({ textAlign: 'left' }) ? btnActive : 'text-corematrix-textSecondary'}`}>
          <span className="text-[11px]">⬅</span>
        </button>
        <button type="button" title="Align Center" onClick={() => editor.chain().focus().setTextAlign('center').run()} className={`${btnBase} ${editor.isActive({ textAlign: 'center' }) ? btnActive : 'text-corematrix-textSecondary'}`}>
          <span className="text-[11px]">☰</span>
        </button>
        <button type="button" title="Align Right" onClick={() => editor.chain().focus().setTextAlign('right').run()} className={`${btnBase} ${editor.isActive({ textAlign: 'right' }) ? btnActive : 'text-corematrix-textSecondary'}`}>
          <span className="text-[11px]">➡</span>
        </button>

        <div className="mx-1 h-5 w-px bg-corematrix-border" />

        {/* Link / Smart Interlink Picker */}
        <button
          type="button"
          title="Insert Internal or External Link"
          onClick={openLinkPicker}
          className={`flex h-7 items-center gap-1 rounded px-2 text-[11px] font-medium transition hover:bg-white/10 cursor-pointer ${
            editor.isActive('link') || showLinkPicker ? btnActive : 'text-corematrix-textSecondary'
          }`}
        >
          <span>🔗</span>
          <span className="hidden sm:inline">Link</span>
        </button>

        {/* Image from URL */}
        <button type="button" title="Insert Image URL" onClick={setImageUrl} className={`${btnBase} text-corematrix-textSecondary`}>
          <span className="text-[11px]">🖼</span>
        </button>

        {/* Image upload */}
        <button
          type="button"
          title="Upload Image"
          onClick={() => fileInputRef.current?.click()}
          className={`${btnBase} text-corematrix-textSecondary`}
        >
          <span className="text-[11px]">📁</span>
        </button>
        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />

        <div className="mx-1 h-5 w-px bg-corematrix-border" />

        {/* Undo / Redo */}
        <button type="button" title="Undo" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} className={`${btnBase} text-corematrix-textSecondary`}>
          ↩
        </button>
        <button type="button" title="Redo" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} className={`${btnBase} text-corematrix-textSecondary`}>
          ↪
        </button>
      </div>

      {/* Inline Internal / Custom Link Picker Panel */}
      {showLinkPicker && (
        <div className="border-x border-b border-corematrix-green700/40 bg-[#0b1610] p-3 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setLinkMode('internal');
                  setOpenInNewTab(false);
                }}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  linkMode === 'internal'
                    ? 'bg-corematrix-green700 text-white'
                    : 'bg-corematrix-card2 text-corematrix-textMuted hover:text-white'
                }`}
              >
                Internal Pages ({internalLinks.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setLinkMode('custom');
                  setOpenInNewTab(true);
                }}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  linkMode === 'custom'
                    ? 'bg-corematrix-green700 text-white'
                    : 'bg-corematrix-card2 text-corematrix-textMuted hover:text-white'
                }`}
              >
                Custom URL
              </button>
            </div>
            <div className="flex items-center gap-2">
              {editor.isActive('link') && (
                <button
                  type="button"
                  onClick={removeLink}
                  className="text-[11px] font-semibold text-red-400 hover:text-red-300 cursor-pointer"
                >
                  Unlink
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowLinkPicker(false)}
                className="text-corematrix-textDim hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr,auto] gap-2 items-center">
            <input
              type="text"
              value={anchorText}
              onChange={(e) => setAnchorText(e.target.value)}
              placeholder="Anchor text (auto-uses highlighted text or page title)"
              className="rounded-lg border border-corematrix-border bg-corematrix-card2 px-3 py-1.5 text-xs text-corematrix-textPrimary outline-none focus:border-corematrix-green700"
            />
            <label className="inline-flex items-center gap-1.5 text-[11px] text-corematrix-textMuted cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={openInNewTab}
                onChange={(e) => setOpenInNewTab(e.target.checked)}
                className="accent-emerald-500"
              />
              New tab
            </label>
          </div>

          {linkMode === 'internal' ? (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-1.5">
                <input
                  type="text"
                  value={linkSearch}
                  onChange={(e) => setLinkSearch(e.target.value)}
                  placeholder="Search blogs, services, products, pages..."
                  className="flex-1 min-w-[160px] rounded-lg border border-corematrix-border bg-corematrix-card2 px-3 py-1.5 text-xs text-corematrix-textPrimary outline-none focus:border-corematrix-green700"
                />
                <select
                  value={linkTypeFilter}
                  onChange={(e) => setLinkTypeFilter(e.target.value as any)}
                  className="rounded-lg border border-corematrix-border bg-corematrix-card2 px-2 py-1.5 text-[11px] text-corematrix-textPrimary outline-none"
                >
                  <option value="all">All</option>
                  <option value="blog">Blogs</option>
                  <option value="service">Services</option>
                  <option value="product">Products</option>
                  <option value="page">Pages</option>
                </select>
              </div>
              <div className="max-h-44 overflow-y-auto rounded-lg border border-corematrix-border bg-corematrix-card2/70 divide-y divide-corematrix-border/50">
                {filteredInternalLinks.slice(0, 40).map((item) => {
                  const displayTitle = dir === 'rtl' ? (item.label_ar || item.label_en) : item.label_en;
                  const typeColor =
                    item.type === 'blog'
                      ? 'text-blue-300 bg-blue-950/50 border-blue-500/20'
                      : item.type === 'service'
                        ? 'text-corematrix-green400 bg-corematrix-green900/40 border-corematrix-green700/30'
                        : item.type === 'product'
                          ? 'text-purple-300 bg-purple-950/50 border-purple-500/20'
                          : 'text-slate-300 bg-slate-800/60 border-slate-600/30';
                  return (
                    <button
                      key={`${item.type}-${item.url}`}
                      type="button"
                      onClick={() => applyLink(item.url, displayTitle, openInNewTab)}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left hover:bg-corematrix-green900/25 transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-corematrix-textPrimary truncate">
                          {displayTitle}
                        </div>
                        <div className="text-[10px] font-mono text-corematrix-textDim truncate">
                          {item.url}
                        </div>
                      </div>
                      <span className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-bold uppercase ${typeColor}`}>
                        {item.type}
                      </span>
                    </button>
                  );
                })}
                {filteredInternalLinks.length === 0 && (
                  <p className="py-4 text-center text-[11px] text-corematrix-textDim">
                    No matching internal pages found.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="url"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://example.com or /contact"
                className="flex-1 rounded-lg border border-corematrix-border bg-corematrix-card2 px-3 py-1.5 text-xs text-corematrix-textPrimary outline-none focus:border-corematrix-green700"
              />
              <button
                type="button"
                onClick={() => applyLink(customUrl, anchorText || customUrl, openInNewTab)}
                disabled={!customUrl.trim()}
                className="rounded-lg bg-corematrix-green700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-corematrix-green500 disabled:opacity-40 cursor-pointer"
              >
                Insert
              </button>
            </div>
          )}
        </div>
      )}

      {/* Editor Body */}
      <div className="rounded-b-xl border border-t-0 border-corematrix-border bg-corematrix-card2 focus-within:border-corematrix-green700 transition">
        <EditorContent editor={editor} />
        {!editor.getText() && (
          <p className="pointer-events-none absolute mt-[-2.5rem] px-4 text-sm text-corematrix-textDim">
            {placeholder}
          </p>
        )}
      </div>
    </div>
  );
}

export default RichTextEditor;
