import Link from 'next/link';
import { AUTHOR } from '@/lib/site';

/** Named author strip with photo, shown near the end of service, place and case study pages. */
export default function Author({ updated }: { updated?: string }) {
  return (
    <section className="lp author">
      {AUTHOR.photo && <img src={AUTHOR.photo} alt={AUTHOR.name} width={72} height={72} loading="lazy" />}
      <p>
        Written by <Link className="ulink" href={AUTHOR.page}>{AUTHOR.name}</Link>, co-founder of Aperture Studio.
        {AUTHOR.linkedin && <> <a className="ulink" href={AUTHOR.linkedin} target="_blank" rel="noopener me">LinkedIn</a>.</>}
        {updated && <> Last updated {updated}.</>}
      </p>
    </section>
  );
}

export { FROZEN } from '@/lib/frozen';
