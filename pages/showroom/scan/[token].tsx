import dynamic from 'next/dynamic';
import Head from 'next/head';

const App = dynamic(() => import('../../../src/App'), { ssr: false });

export default function ShowroomScanPage() {
  return (
    <>
      <Head>
        <title>Novelle Couture | Showroom Sync</title>
        <meta name="description" content="Custom luxury seating configurator" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="w-full min-h-screen">
        <App />
      </div>
    </>
  );
}
