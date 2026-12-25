'use client';

import type { Column } from '@/components/ui/DataTable';
import { NumberField, StatusField, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import { ImageField } from '@/features/uploads/components/ImageField';
import { ListPage } from '@/components/ui/ListPage';
import { StatusToggle } from '@/components/ui/StatusToggle';
import { PictureName } from '@/components/ui/PictureName';
import { useListState } from '@/hooks/useListState';
import type { Slider, Status } from '@/types/api';
import {
  useCreateSliderMutation,
  useDeleteSliderMutation,
  useGetSlidersQuery,
  useUpdateSliderMutation,
} from '../slidersApi';

const nameOf = ({ titleOne, titleTwo, slug }: Slider) => [titleOne, titleTwo].filter(Boolean).join(' ') || slug;

export function SlidersScreen() {
  const list = useListState();
  const [update] = useUpdateSliderMutation();
  const [remove] = useDeleteSliderMutation();

  const columns: Column<Slider>[] = [
    { title: 'Position', sortKey: 'serial', cell: ({ serial }) => serial },
    {
      title: 'Title',
      sortKey: 'titleOne',
      cell: (slider) => <PictureName src={slider.image}>{nameOf(slider)}</PictureName>,
    },
    { title: 'Link', cell: ({ productLink }) => <span className="break-all">{productLink}</span> },
    {
      title: 'Status',
      sortKey: 'status',
      cell: (slider) => (
        <StatusToggle
          name={nameOf(slider)}
          status={slider.status}
          onChange={(status) => update({ slug: slider.slug, body: { status } }).unwrap()}
        />
      ),
    },
  ];

  return (
    <ListPage
      title="Sliders"
      list={list}
      result={useGetSlidersQuery(list.query)}
      columns={columns}
      nameOf={nameOf}
      searchLabel="title"
      form={{ addLabel: 'Add slider', render: (slider, onClose) => <SliderForm slider={slider} onClose={onClose} /> }}
      onDelete={({ slug }) => remove(slug).unwrap()}
    />
  );
}

function SliderForm({ slider, onClose }: { slider?: Slider; onClose: () => void }) {
  const [create] = useCreateSliderMutation();
  const [update] = useUpdateSliderMutation();

  const save = ({ serial, status, ...texts }: Record<string, string>) => {
    const body = { ...texts, serial: Number(serial), status: status as Status };
    return slider ? update({ slug: slider.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={slider ? 'Edit slider' : 'Add slider'} save={save} onClose={onClose}>
      <ImageField label="Picture" name="image" defaultValue={slider?.image} />
      <TextField label="First line" name="titleOne" defaultValue={slider?.titleOne ?? ''} maxLength={200} required />
      <TextField label="Second line" name="titleTwo" defaultValue={slider?.titleTwo ?? ''} maxLength={200} />
      <TextField label="Label" name="badge" defaultValue={slider?.badge ?? ''} maxLength={100} />
      <TextField
        label="Link"
        name="productLink"
        defaultValue={slider?.productLink ?? ''}
        hint="A page of the shop, such as /products?categories=phones"
      />
      <NumberField label="Position" name="serial" step={1} defaultValue={slider?.serial ?? 1} required />
      <StatusField defaultValue={slider?.status} />
    </FormModal>
  );
}
