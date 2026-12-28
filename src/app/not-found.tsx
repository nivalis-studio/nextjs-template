import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 Page introuvable',
};

const Page = () => {
  return (
    <div className='flex h-full min-h-screen items-center justify-center'>
      <div className='flex flex-auto flex-col items-center justify-center px-4 text-center sm:flex-row'>
        <h1 className='text-2xl font-extrabold tracking-tight sm:mr-6 sm:border-r sm:pr-6 sm:text-3xl'>
          404
        </h1>
        <h2 className='text-muted-foreground mt-2 sm:mt-0'>
          Cette page est introuvable.
        </h2>
      </div>
    </div>
  );
};

export default Page;
