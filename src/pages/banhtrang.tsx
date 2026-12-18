import { Helmet } from 'react-helmet-async';

import { BanhTrangView } from 'src/sections/banhtrang/view/banhtrang-view';

export default function BanhTrangPage() {
  return (
    <>
      <Helmet>
        <title>Bánh Tráng Làng — Hương vị quê nhà</title>
        <meta
          name="description"
          content="Bánh tráng, bánh đa từ làng nghề miền Tây: tráng tay, phơi nắng thường, giao tận nhà trên toàn quốc."
        />
      </Helmet>
      <BanhTrangView />
    </>
  );
}
