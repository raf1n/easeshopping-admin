import Image from 'next/image';
import type { ReactNode } from 'react';

export function AuthCard({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <main className="grid min-h-dvh place-items-center px-4 py-10">
      <div className="card w-full max-w-md border-t-2 border-brand p-8">
        <Image src="/easeShoppingLogo.png" alt="EaseShopping" width={140} height={140} priority className="mx-auto" />
        <h1 className="text-center text-xl font-bold">{title}</h1>
        {text && <p className="mt-2 text-center text-muted">{text}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </main>
  );
}
