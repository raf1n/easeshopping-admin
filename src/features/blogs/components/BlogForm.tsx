'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CheckField, SelectField, StatusField, TextArea, TextField } from '@/components/ui/Field';
import { FormPage, FormSection } from '@/components/ui/FormPage';
import { ImageField } from '@/features/uploads/components/ImageField';
import { usePanel } from '@/features/auth/PanelContext';
import { optionsFrom, withCurrent } from '@/lib/options';
import type { Blog, BlogCategory, BlogInput, Status } from '@/types/api';
import { useCreateBlogMutation, useUpdateBlogMutation } from '../blogsApi';
import { RichTextEditor } from './RichTextEditor';

export function BlogForm({ blog, categories }: { blog?: Blog; categories: BlogCategory[] }) {
  const router = useRouter();
  const { user } = usePanel();
  const [create] = useCreateBlogMutation();
  const [update] = useUpdateBlogMutation();
  const [text, setText] = useState(blog?.longDescription ?? '');

  const save = (values: Record<string, string>) => {
    const body: BlogInput = {
      title: values.title ?? '',
      categorySlug: values.categorySlug || null,
      imageURL: values.imageURL,
      description: values.description,
      longDescription: text,
      isShowHomepage: values.isShowHomepage === 'on',
      seoTitle: values.seoTitle,
      seoDescription: values.seoDescription,
      postBy: values.postBy,
      status: values.status as Status,
    };
    return blog ? update({ slug: blog.slug, body }).unwrap() : create(body).unwrap();
  };

  return (
    <FormPage save={save} onSaved={() => router.push('/admin/blogs')}>
      <FormSection title="Post">
        <TextField label="Title" name="title" defaultValue={blog?.title} maxLength={300} required />
        <TextArea label="Summary" name="description" defaultValue={blog?.description ?? ''} maxLength={2000} required />
        <RichTextEditor label="Text" initialValue={text} onChange={setText} />
      </FormSection>
      <FormSection title="Picture and place">
        <ImageField label="Picture" name="imageURL" defaultValue={blog?.imageURL} />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Category"
            name="categorySlug"
            emptyLabel="None"
            options={withCurrent(
              optionsFrom(categories, ({ slug }) => slug, ({ name }) => name),
              blog?.categorySlug,
            )}
            defaultValue={blog?.categorySlug ?? ''}
          />
          <TextField label="Author" name="postBy" defaultValue={blog?.postBy ?? user.fullName} maxLength={200} />
        </div>
        <CheckField label="Show on the home page" name="isShowHomepage" defaultChecked={blog?.isShowHomepage} />
        <StatusField defaultValue={blog?.status} />
      </FormSection>
      <FormSection title="Search engines">
        <TextField label="Title" name="seoTitle" defaultValue={blog?.seoTitle ?? ''} maxLength={300} />
        <TextField label="Description" name="seoDescription" defaultValue={blog?.seoDescription ?? ''} maxLength={1000} />
      </FormSection>
    </FormPage>
  );
}
