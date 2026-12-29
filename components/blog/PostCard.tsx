'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/types/blog';

type PostCardProps = {
  post: BlogPost;
  index?: number;
};

type CardTheme = {
  card: string;
  header: string;
  topLine: string;
  badge: string;
  tag: string;
  titleHover: string;
  readLink: string;
  icon: string;
};

const CARD_THEMES: CardTheme[] = [
  {
    // Emerald
    card: 'border-emerald-500/25 bg-gradient-to-b from-emerald-950/35 via-[#071510] to-[#060f0c] hover:border-emerald-400/60 hover:shadow-[0_12px_32px_rgba(16,185,129,0.18)]',
    header: 'border-emerald-500/20 bg-gradient-to-br from-emerald-900/50 via-emerald-950/40 to-[#060f0c]',
    topLine: 'via-emerald-400',
    badge: 'border-emerald-400/35 bg-emerald-950/80 text-emerald-300',
    tag: 'border-emerald-500/25 bg-emerald-950/40 text-emerald-300/90',
    titleHover: 'group-hover:text-emerald-300',
    readLink: 'text-emerald-400',
    icon: 'text-emerald-400/60',
  },
  {
    // Blue
    card: 'border-blue-500/25 bg-gradient-to-b from-blue-950/35 via-[#07101c] to-[#050b14] hover:border-blue-400/60 hover:shadow-[0_12px_32px_rgba(59,130,246,0.18)]',
    header: 'border-blue-500/20 bg-gradient-to-br from-blue-900/50 via-blue-950/40 to-[#050b14]',
    topLine: 'via-blue-400',
    badge: 'border-blue-400/35 bg-blue-950/80 text-blue-300',
    tag: 'border-blue-500/25 bg-blue-950/40 text-blue-300/90',
    titleHover: 'group-hover:text-blue-300',
    readLink: 'text-blue-400',
    icon: 'text-blue-400/60',
  },
  {
    // Purple
    card: 'border-purple-500/25 bg-gradient-to-b from-purple-950/35 via-[#11081c] to-[#0a0612] hover:border-purple-400/60 hover:shadow-[0_12px_32px_rgba(168,85,247,0.18)]',
    header: 'border-purple-500/20 bg-gradient-to-br from-purple-900/50 via-purple-950/40 to-[#0a0612]',
    topLine: 'via-purple-400',
    badge: 'border-purple-400/35 bg-purple-950/80 text-purple-300',
    tag: 'border-purple-500/25 bg-purple-950/40 text-purple-300/90',
    titleHover: 'group-hover:text-purple-300',
    readLink: 'text-purple-400',
    icon: 'text-purple-400/60',
  },
  {
    // Amber
    card: 'border-amber-500/25 bg-gradient-to-b from-amber-950/35 via-[#171106] to-[#0f0b04] hover:border-amber-400/60 hover:shadow-[0_12px_32px_rgba(245,158,11,0.18)]',
    header: 'border-amber-500/20 bg-gradient-to-br from-amber-900/45 via-amber-950/40 to-[#0f0b04]',
    topLine: 'via-amber-400',
    badge: 'border-amber-400/35 bg-amber-950/80 text-amber-300',
    tag: 'border-amber-500/25 bg-amber-950/40 text-amber-300/90',
    titleHover: 'group-hover:text-amber-300',
    readLink: 'text-amber-400',
    icon: 'text-amber-400/60',
  },
  {
    // Rose
    card: 'border-rose-500/25 bg-gradient-to-b from-rose-950/35 via-[#1a080f] to-[#11050a] hover:border-rose-400/60 hover:shadow-[0_12px_32px_rgba(244,63,94,0.18)]',
    header: 'border-rose-500/20 bg-gradient-to-br from-rose-900/45 via-rose-950/40 to-[#11050a]',
    topLine: 'via-rose-400',
    badge: 'border-rose-400/35 bg-rose-950/80 text-rose-300',
    tag: 'border-rose-500/25 bg-rose-950/40 text-rose-300/90',
    titleHover: 'group-hover:text-rose-300',
    readLink: 'text-rose-400',
    icon: 'text-rose-400/60',
  },
  {
    // Cyan
    card: 'border-cyan-500/25 bg-gradient-to-b from-cyan-950/35 via-[#061419] to-[#040d11] hover:border-cyan-400/60 hover:shadow-[0_12px_32px_rgba(6,182,212,0.18)]',
    header: 'border-cyan-500/20 bg-gradient-to-br from-cyan-900/45 via-cyan-950/40 to-[#040d11]',
    topLine: 'via-cyan-400',
    badge: 'border-cyan-400/35 bg-cyan-950/80 text-cyan-300',
    tag: 'border-cyan-500/25 bg-cyan-950/40 text-cyan-300/90',
    titleHover: 'group-hover:text-cyan-300',
    readLink: 'text-cyan-400',
    icon: 'text-cyan-400/60',
  },
  {
    // Indigo
    card: 'border-indigo-500/25 bg-gradient-to-b from-indigo-950/35 via-[#0a0b1d] to-[#070814] hover:border-indigo-400/60 hover:shadow-[0_12px_32px_rgba(99,102,241,0.18)]',
    header: 'border-indigo-500/20 bg-gradient-to-br from-indigo-900/50 via-indigo-950/40 to-[#070814]',
    topLine: 'via-indigo-400',
    badge: 'border-indigo-400/35 bg-indigo-950/80 text-indigo-300',
    tag: 'border-indigo-500/25 bg-indigo-950/40 text-indigo-300/90',
    titleHover: 'group-hover:text-indigo-300',
    readLink: 'text-indigo-400',
    icon: 'text-indigo-400/60',
  },
  {
    // Orange
    card: 'border-orange-500/25 bg-gradient-to-b from-orange-950/35 via-[#180d06] to-[#100904] hover:border-orange-400/60 hover:shadow-[0_12px_32px_rgba(249,115,22,0.18)]',
    header: 'border-orange-500/20 bg-gradient-to-br from-orange-900/45 via-orange-950/40 to-[#100904]',
    topLine: 'via-orange-400',
    badge: 'border-orange-400/35 bg-orange-950/80 text-orange-300',
    tag: 'border-orange-500/25 bg-orange-950/40 text-orange-300/90',
    titleHover: 'group-hover:text-orange-300',
    readLink: 'text-orange-400',
    icon: 'text-orange-400/60',
  },
];

function getThemeIndex(slug: string, index?: number): number {
  if (typeof index === 'number' && index >= 0) {
    return index % CARD_THEMES.length;
  }
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return hash % CARD_THEMES.length;
}

export function PostCard({ post, index }: PostCardProps) {
  const [imgError, setImgError] = useState(false);
  const theme = CARD_THEMES[getThemeIndex(post.slug, index)];
  const imageUrl = post.coverImage
    ? (post.coverImage.startsWith('http') ? post.coverImage : `${post.coverImage}`)
    : null;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${theme.card}`}
    >
      <div className={`relative h-40 flex-shrink-0 overflow-hidden border-b ${theme.header}`}>
        {imageUrl && !imgError ? (
          <img
            src={imageUrl}
            alt={post.title}
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <i
            className={`fas fa-newspaper text-3xl ${theme.icon} absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2`}
            aria-hidden
          />
        )}
        <span
          className={`absolute top-3 left-3 z-10 rounded-full border px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-wider backdrop-blur-sm ${theme.badge}`}
        >
          {post.categoryLabel}
        </span>
        <div
          className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-transparent ${theme.topLine} to-transparent opacity-60 transition-opacity group-hover:opacity-100`}
          aria-hidden
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className={`line-clamp-2 font-display text-base font-bold leading-snug text-corematrix-textPrimary transition-colors ${theme.titleHover}`}>
          {post.title}
        </h3>
        {post.excerpt && (
          <p className="mt-2 line-clamp-3 text-sm font-light leading-relaxed text-corematrix-textMuted">
            {post.excerpt}
          </p>
        )}
        {/* {post.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className={`rounded border px-2 py-0.5 font-mono text-[0.65rem] ${theme.tag}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )} */}
        <div className="mt-auto flex items-center gap-2 pt-4 text-xs text-corematrix-textDim">
          <span>{post.author.name}</span>
          <span aria-hidden>·</span>
          <span>{post.readTime} min read</span>
          <span className={`ml-auto flex items-center gap-1.5 font-semibold transition-all group-hover:gap-3 ${theme.readLink}`}>
            Read →
          </span>
        </div>
      </div>
    </Link>
  );
}
