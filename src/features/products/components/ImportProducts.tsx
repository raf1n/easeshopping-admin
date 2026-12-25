import { useState } from 'react';
import { FaFileCsv } from 'react-icons/fa';
import { Button } from '@/components/ui/Button';
import { FormModal } from '@/components/ui/FormModal';
import { useGetChoicesQuery } from '@/features/categories/choicesApi';
import { useImportProductsMutation } from '../productsApi';

const COLUMNS = [
  'productName',
  'catSlug',
  'subCatSlug',
  'brandSlug',
  'price',
  'offerPrice',
  'stock',
  'weight',
  'description',
  'status',
  'imageURL',
  'seoTitle',
  'seoDescription',
  'Highlight (Top/ New/ Best/ Popular/ Featured)',
];
const TEMPLATE = `data:text/csv;charset=utf-8,${encodeURIComponent(`${COLUMNS.join(',')}\n`)}`;

export function ImportProducts() {
  const [isOpen, setIsOpen] = useState(false);
  const [file, setFile] = useState<File>();
  const [importProducts] = useImportProductsMutation();

  return (
    <>
      <Button variant="outline" onClick={() => setIsOpen(true)}>
        <FaFileCsv aria-hidden /> Import
      </Button>
      {isOpen && (
        <FormModal
          title="Import products"
          saveLabel="Import"
          savedMessage="The products are imported"
          save={() => importProducts(file!).unwrap()}
          onClose={() => setIsOpen(false)}
        >
          <p>
            Choose a CSV file of at most 2 MB, with one product in each row. Either every row is imported, or none.{' '}
            <a href={TEMPLATE} download="products.csv" className="text-brand underline">
              Download an empty file with the right columns
            </a>
            .
          </p>
          <p className="text-muted">
            Several pictures go into one cell, with commas between them and quotation marks around them. Categories,
            subcategories and brands are written with these codes:
          </p>
          <Codes />
          <input
            type="file"
            accept=".csv"
            aria-label="CSV file"
            required
            onChange={(event) => setFile(event.target.files?.[0])}
            className="w-full"
          />
        </FormModal>
      )}
    </>
  );
}

/** The codes that the file uses for categories, subcategories and brands. */
function Codes() {
  const { data } = useGetChoicesQuery();
  const groups = [
    { title: 'catSlug', rows: data?.categories.map(({ catSlug, catName }) => [catName, catSlug]) },
    { title: 'subCatSlug', rows: data?.subCategories.map(({ slug, subcatName }) => [subcatName, slug]) },
    { title: 'brandSlug', rows: data?.brands.map(({ slug, name }) => [name, slug]) },
  ];
  return groups.map(({ title, rows = [] }) => (
    <details key={title}>
      <summary className="font-semibold">{title}</summary>
      <dl className="mt-1 max-h-40 overflow-y-auto pl-4">
        {rows.map(([name, code]) => (
          <div key={code} className="flex gap-2">
            <dt className="text-muted">{name}:</dt>
            <dd className="select-all">{code}</dd>
          </div>
        ))}
      </dl>
    </details>
  ));
}
