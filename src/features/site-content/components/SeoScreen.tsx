'use client';

import { TextArea, TextField } from '@/components/ui/Field';
import { FormCard } from '@/components/ui/FormCard';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { useGetSeoQuery, useUpdateSeoMutation } from '../siteContentApi';

/** What search engines show for the shop's main pages. */
export function SeoScreen() {
  const [update] = useUpdateSeoMutation();
  return (
    <>
      <PageTitle title="Search engines" />
      <Query of={useGetSeoQuery()}>
        {(pages) => (
          <div className="grid items-start gap-6 xl:grid-cols-2">
            {pages.map(({ id, topic, seoTitle, seoDescription }) => (
              <FormCard key={id} title={topic} save={(body) => update({ topic, body }).unwrap()}>
                <TextField label="Title" name="seoTitle" defaultValue={seoTitle ?? ''} />
                <TextArea label="Description" name="seoDescription" rows={3} defaultValue={seoDescription ?? ''} />
              </FormCard>
            ))}
          </div>
        )}
      </Query>
    </>
  );
}
