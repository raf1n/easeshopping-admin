'use client';

import { skipToken } from '@reduxjs/toolkit/query';
import { ButtonLink } from '@/components/ui/Button';
import { PageTitle } from '@/components/ui/PageTitle';
import { Query } from '@/components/ui/Query';
import { usePanel } from '@/features/auth/PanelContext';
import { useGetChoicesQuery } from '@/features/categories/choicesApi';
import { useGetProductQuery } from '../productsApi';
import { ProductForm } from './ProductForm';

/** Edits a product, or adds one when there is no slug. */
export function ProductScreen({ slug }: { slug?: string }) {
  const { base } = usePanel();
  const choices = useGetChoicesQuery();
  const product = useGetProductQuery(slug ?? skipToken);

  return (
    <>
      <PageTitle title={slug ? 'Edit product' : 'Add product'}>
        <ButtonLink variant="outline" href={`${base}/products`}>
          All products
        </ButtonLink>
      </PageTitle>
      <Query of={choices}>
        {(loaded) =>
          slug ? (
            <Query of={product}>{(data) => <ProductForm key={data.slug} product={data} choices={loaded} />}</Query>
          ) : (
            <ProductForm choices={loaded} />
          )
        }
      </Query>
    </>
  );
}
