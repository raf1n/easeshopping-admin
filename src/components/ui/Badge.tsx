const TONES = {
  good: 'bg-good',
  wait: 'bg-brand',
  bad: 'bg-danger',
  plain: 'bg-muted',
};

export type Tone = keyof typeof TONES;

/** The state of something: a coloured dot and its name. */
export function Badge({ tone = 'plain', children }: { tone?: Tone; children: string }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span aria-hidden className={`size-2 rounded-full ${TONES[tone]}`} />
      {children}
    </span>
  );
}
