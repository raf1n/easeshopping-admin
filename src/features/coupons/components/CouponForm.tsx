import { useState } from 'react';
import { NumberField, SelectField, StatusField, TextField } from '@/components/ui/Field';
import { FormModal } from '@/components/ui/FormModal';
import type { Coupon, CouponInput, Status } from '@/types/api';
import { useCreateCouponMutation, useUpdateCouponMutation } from '../couponsApi';

type DiscountRole = CouponInput['discount']['role'];

export function CouponForm({ coupon, onClose }: { coupon?: Coupon; onClose: () => void }) {
  const [create] = useCreateCouponMutation();
  const [update] = useUpdateCouponMutation();
  const [role, setRole] = useState<DiscountRole>(coupon?.discount.role ?? 'percent');

  const save = (values: Record<string, string>) => {
    const body: CouponInput = {
      name: values.name ?? '',
      code: values.code ?? '',
      discount: { role, value: Number(values.value) },
      itemsNumber: Number(values.itemsNumber),
      expiredDate: values.expiredDate ?? '',
      minimumPurchase: Number(values.minimumPurchase),
      status: values.status as Status,
    };
    return coupon ? update({ slug: coupon.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormModal title={coupon ? 'Edit coupon' : 'Add coupon'} save={save} onClose={onClose}>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Name" name="name" defaultValue={coupon?.name} maxLength={100} required />
        <TextField label="Code" name="code" defaultValue={coupon?.code} maxLength={50} required />
        <SelectField
          label="Discount in"
          name="role"
          options={{ percent: 'Percent', amount: 'Taka' }}
          value={role}
          onChange={(event) => setRole(event.target.value as DiscountRole)}
        />
        <NumberField
          label={role === 'percent' ? 'Discount (%)' : 'Discount (৳)'}
          name="value"
          max={role === 'percent' ? 100 : undefined}
          defaultValue={coupon?.discount.value}
          required
        />
        <NumberField label="Smallest order (৳)" name="minimumPurchase" defaultValue={coupon?.minimumPurchase ?? 0} required />
        <NumberField
          label="Can be used"
          name="itemsNumber"
          step={1}
          defaultValue={coupon?.itemsNumber}
          hint="How many times, by all customers together"
          required
        />
        <TextField
          label="Last day"
          name="expiredDate"
          type="date"
          defaultValue={coupon?.expiredDate?.slice(0, 10)}
          required
        />
        <StatusField defaultValue={coupon?.status} />
      </div>
    </FormModal>
  );
}
