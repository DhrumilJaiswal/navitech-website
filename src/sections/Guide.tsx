import { business } from '../config/site';
import type { PageMeta } from '../types';

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2026-12-15" -> "15 December 2026". Plain string work, so the server and browser render the same text. */
const displayDate = (iso: string) => {
  const [y = 0, m = 1, d = 0] = iso.split('-').map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};

/** "By NAVITECH TECHNOLOGIES · Published <date>" (plus "Updated <date>" once the guide has been revised). */
export function GuideByline({ article }: { article: NonNullable<PageMeta['article']> }) {
  return (
    <p className="guide-meta">
      By {business.name} · Published <time dateTime={article.published}>{displayDate(article.published)}</time>
      {article.modified !== article.published && (
        <>
          {' '}
          · Updated <time dateTime={article.modified}>{displayDate(article.modified)}</time>
        </>
      )}
    </p>
  );
}
