import { Helmet } from 'react-helmet-async';

import BanhDaHomepage from 'src/sections/banh-da/banh-da-homepage';

// ----------------------------------------------------------------------

const metadata = {
  title: 'Bếp Lành — Bánh đa, bánh tráng và chuyện làng nghề',
  description:
    'Bánh đa, bánh tráng và những câu chuyện nhỏ từ căn bếp Việt — mộc mạc, gần gũi, luôn có cách để ngon hơn.',
};

export default function BanhDaPage() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
      </Helmet>

      <BanhDaHomepage />
    </>
  );
}
