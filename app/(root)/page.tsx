import SayHelloForm from '@/components/home/SayHelloForm';
import { Spinner } from '@/components/ui/spinner';
import prisma from '@/lib/prisma';
import Image from 'next/image';
import { Suspense } from 'react';

const ViewHome = async () => {
  const messages = await prisma.helloMessage.findMany();

  return (
    <div className='page-wrapper my-5 flex flex-1 flex-col'>
      <div className='grid w-full flex-1 items-center gap-8 lg:grid-cols-2 lg:gap-12'>
        <div className='flex flex-col items-center text-center lg:items-start lg:text-left'>
          <h1 className='font-heading text-3xl font-bold'>
            Do you remember BeetleJz?
          </h1>
          <p className='mb-4'>
            If you played here in the past say hi and let us know you are still
            kicking.
          </p>
          <Image
            src='/assets/images/rtcw-image.jpeg'
            alt='Return to Castle Wolfenstein'
            height={800}
            width={600}
            sizes='(max-width: 1024px) 100vw, 50vw'
            className='h-auto w-full max-w-lg'
          />
        </div>

        <div className='flex flex-col items-center gap-4 lg:items-end'>
          <SayHelloForm />
          <div className='flex w-full max-w-lg flex-col gap-2'>
            {messages.map((message) => (
              <div key={message.id}>
                <p>{message.gamerName}</p>
                <p>{message.message}</p>
                <hr />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <Suspense
      fallback={
        <div>
          <Spinner />
        </div>
      }
    >
      <ViewHome />
    </Suspense>
  );
};

export default Home;
