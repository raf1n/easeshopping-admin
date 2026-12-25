const TONES = {
  good: 'bg-good/10 text-good',
  wait: 'bg-wait/10 text-wait',
  bad: 'bg-danger/10 text-danger',
  plain: 'bg-line text-ink',
};

export type Tone = keyof typeof TONES;

export function Badge({ tone = 'plain', children }: { tone?: Tone; children: string }) {
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap ${TONES[tone]}`}>{children}</span>;
}
