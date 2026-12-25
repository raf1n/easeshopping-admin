import { FaPlus, FaTrash } from 'react-icons/fa';
import { Button, IconButton } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import type { SocialLink } from '../socialLinks';

interface SocialLinksFieldProps {
  links: SocialLink[];
  onChange: (links: SocialLink[]) => void;
}

export function SocialLinksField({ links, onChange }: SocialLinksFieldProps) {
  const edit = (index: number, change: Partial<SocialLink>) =>
    onChange(links.map((link, position) => (position === index ? { ...link, ...change } : link)));

  return (
    <fieldset className="space-y-3">
      <legend className="mb-1.5 font-semibold">Links to your other pages</legend>
      {links.map(({ name, url }, index) => (
        <div key={index} className="flex items-end gap-2">
          <TextField label="Name" value={name} maxLength={50} onChange={(event) => edit(index, { name: event.target.value })} />
          <TextField
            label="Address"
            type="url"
            placeholder="https://"
            value={url}
            onChange={(event) => edit(index, { url: event.target.value })}
          />
          <IconButton
            label={`Remove link ${index + 1}`}
            tone="danger"
            onClick={() => onChange(links.filter((_link, position) => position !== index))}
          >
            <FaTrash aria-hidden />
          </IconButton>
        </div>
      ))}
      <Button variant="outline" onClick={() => onChange([...links, { name: '', url: '' }])}>
        <FaPlus aria-hidden /> Add a link
      </Button>
    </fieldset>
  );
}
