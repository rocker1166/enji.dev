import Head from '@/components/meta/Head';

import { getBaseUrl } from '@/helpers/url';

import IndexContents from '@/contents/index';

const getHomeStructuredData = () => {
  const baseUrl = getBaseUrl();
  return JSON.stringify([
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Suman Jana',
      url: baseUrl,
      description:
        'Full-stack + AI engineer. Built Karmyug AI solo (50K+ sign-ups), founding engineer at DynoWeb, ran Yantratools (62K+ customers), co-founder & CTO at Deksie.',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Suman Jana',
      url: baseUrl,
      jobTitle: 'Full-Stack + AI Engineer',
      sameAs: [
        'https://github.com/rocker1166',
        'https://www.linkedin.com/in/suman-jana-dev',
      ],
      image: `${baseUrl}/mypic.jpg`,
    },
  ]);
};

function Index() {
  return (
    <>
      <Head
        title="Suman Jana · Full-Stack + AI Engineer"
        description="Full-stack + AI engineer. Built Karmyug AI solo (50K+ sign-ups), founding engineer at DynoWeb, ran Yantratools (62K+ customers), co-founder & CTO at Deksie."
        ogImage={`${getBaseUrl()}/assets/images/share-card-202611.jpg`}
        overrideTitle
        structuredData={getHomeStructuredData()}
      />
      <IndexContents />
    </>
  );
}

export default Index;
