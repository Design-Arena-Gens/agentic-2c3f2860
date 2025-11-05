import dynamic from 'next/dynamic';
import Head from 'next/head';

const IranMap = dynamic(() => import('../components/IranMap'), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>Iran GeoJSON</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Exact real-world Iran GeoJSON from Natural Earth" />
      </Head>
      <main style={{ maxWidth: 960, margin: '0 auto', padding: 16 }}>
        <h1 style={{ fontFamily: 'system-ui, Arial, sans-serif' }}>Iran GeoJSON</h1>
        <p>
          Download the GeoJSON: <a href="/iran.geojson">iran.geojson</a>
        </p>
        <IranMap />
      </main>
    </>
  );
}
