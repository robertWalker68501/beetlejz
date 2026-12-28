'use client';

import { cn } from 'cn';
import Image from 'next/image';
import Link from 'next/link';

type SiteLogoProps = {
  href: string;
  classNames?: string;
  onClick?: () => void;
  imgScr?: string;
  imgAlt?: string;
  imgHeight?: number;
  imgWidth?: number;
  text?: string;
};

const SiteLogo = ({
  href,
  classNames,
  onClick,
  imgScr = '/assets/images/logo.png',
  imgAlt = 'BeetleJz Logo',
  imgHeight = 40,
  imgWidth = 40,
  text = 'BeetleJz',
}: SiteLogoProps) => {
  return (
    <Link
      href={href}
      className={cn(
        'font-heading flex items-center gap-2 text-2xl font-semibold',
        classNames
      )}
      onClick={onClick}
    >
      <Image
        src={imgScr}
        alt={imgAlt}
        height={imgHeight}
        width={imgWidth}
      />
      {text}
    </Link>
  );
};

export default SiteLogo;
