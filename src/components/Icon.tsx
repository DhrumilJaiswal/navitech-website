import { asset } from '../services/links';
import type { IconName } from '../types';

interface IconProps {
  name: IconName;
  className?: string;
  /** Icons are decorative by default. */
  decorative?: boolean;
}

/** One symbol from the original NAVITECH icon set (public/assets/images/icons.svg). */
export function Icon({ name, className = 'icon', decorative = true }: IconProps) {
  return (
    <svg className={className} aria-hidden={decorative ? true : undefined} focusable="false">
      <use href={asset(`/assets/images/icons.svg#${name}`)} />
    </svg>
  );
}
