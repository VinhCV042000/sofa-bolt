import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import InputBase from '@mui/material/InputBase';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

import { BANHTRANG_PRODUCTS, BANHTRANG_VILLAGES, BANHTRANG_NEWS, BANHTRANG_RECIPES, BANHTRANG_IMAGES, BANHTRANG_COLORS } from '../banhtrang-data';
import { fetchBanhTrangHome, type BanhTrangHomeContent } from '../banhtrang-cms-client';

const headingSx = {
  color: BANHTRANG_COLORS.ink,
  fontWeight: 600,
  fontFamily: 'Georgia, "Times New Roman", serif',
  letterSpacing: '-.03em',
  lineHeight: 1.15,
};

function SectionHeading({
  eyebrow,
  title,
  note,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  note?: string;
  light?: boolean;
}) {
  return (
    <Stack spacing={1.5} sx={{ maxWidth: 680, mb: { xs: 4, md: 5 } }}>
      <Typography
        variant="overline"
        sx={{ color: light ? BANHTRANG_COLORS.gold : BANHTRANG_COLORS.clayDeep, letterSpacing: 2.2 }}
      >
        {eyebrow}
      </Typography>
      <Typography
        variant="h2"
        sx={{
          ...headingSx,
          color: light ? 'common.white' : BANHTRANG_COLORS.ink,
          fontSize: { xs: 32, md: 48 },
        }}
      >
        {title}
      </Typography>
      {note && (
        <Typography
          sx={{
            maxWidth: 560,
            color: light ? 'rgba(255,255,255,.78)' : BANHTRANG_COLORS.inkSoft,
            fontSize: { xs: 15, md: 17 },
            lineHeight: 1.7,
          }}
        >
          {note}
        </Typography>
      )}
    </Stack>
  );
}

export function BanhTrangView() {
  const [content, setContent] = useState<BanhTrangHomeContent>({
    banner: null,
    products: BANHTRANG_PRODUCTS,
    villages: BANHTRANG_VILLAGES,
    news: BANHTRANG_NEWS,
    recipes: BANHTRANG_RECIPES,
  });

  useEffect(() => {
    let mounted = true;
    fetchBanhTrangHome().then((data) => {
      if (mounted) setContent(data);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const { products, villages, news, recipes } = content;

  return (
    <Box sx={{ bgcolor: BANHTRANG_COLORS.rice, color: BANHTRANG_COLORS.ink, overflow: 'hidden' }}>
      {/* 01 / Banner */}
      <Box
        component="section"
        sx={{
          position: 'relative',
          minHeight: { xs: 620, md: 700 },
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          bgcolor: BANHTRANG_COLORS.charcoal,
          mt: 'calc(var(--layout-header-desktop-height) * -1)',
          pt: 'var(--layout-header-desktop-height)',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(90deg, rgba(46,36,27,.92) 0%, rgba(46,36,27,.72) 45%, rgba(46,36,27,.2) 100%), url(${BANHTRANG_IMAGES.hero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Container sx={{ position: 'relative', zIndex: 1, py: { xs: 8, md: 11 } }}>
          <Stack spacing={3} sx={{ maxWidth: 700, color: 'common.white' }}>
            <Stack direction="row" spacing={1.2} alignItems="center">
              <Box sx={{ width: 34, height: 2, bgcolor: BANHTRANG_COLORS.gold }} />
              <Typography variant="overline" sx={{ color: BANHTRANG_COLORS.gold, letterSpacing: 3 }}>
                BÁNH TRÁNG LÀNG · HƯƠNG VỊ QUÊ NHÀ
              </Typography>
            </Stack>
            <Typography
              component="h1"
              sx={{
                ...headingSx,
                color: 'common.white',
                fontSize: { xs: 44, sm: 58, md: 76 },
                lineHeight: 1.05,
              }}
            >
              Trắng ngắt hương gạo,
              <br />
              <Box component="span" sx={{ color: BANHTRANG_COLORS.gold, fontStyle: 'italic' }}>
                nồng nàn quê mẹ.
              </Box>
            </Typography>
            <Typography sx={{ maxWidth: 540, color: 'rgba(255,255,255,.8)', lineHeight: 1.8, fontSize: { xs: 16, md: 18 } }}>
              Bánh tráng và bánh đa từ những làng nghề miền Tây — tráng tay, phơi nắng, thơm dù bạn
              ở xa quê đến đâu.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
              <Button
                component={RouterLink}
                href="#san-pham-noi-bat"
                variant="contained"
                size="large"
                endIcon={<Iconify icon="solar:arrow-right-linear" />}
                sx={{
                  px: 3,
                  py: 1.5,
                  borderRadius: 1.5,
                  bgcolor: BANHTRANG_COLORS.clay,
                  color: 'common.white',
                  '&:hover': { bgcolor: BANHTRANG_COLORS.clayDeep },
                }}
              >
                Mua bánh ngay
              </Button>
              <Button
                component={RouterLink}
                href="#lang-nghe"
                variant="outlined"
                size="large"
                startIcon={<Iconify icon="solar:home-angle-2-bold-duotone" />}
                sx={{ borderRadius: 1.5, borderColor: 'rgba(255,255,255,.5)', color: 'common.white' }}
              >
                Khám phá làng nghề
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* 02 / Search */}
      <Box component="section" sx={{ py: { xs: 5, md: 7 }, bgcolor: BANHTRANG_COLORS.cream }}>
        <Container>
          <Stack spacing={2} alignItems="center" textAlign="center">
            <Typography variant="h4" sx={{ ...headingSx, fontSize: { xs: 24, md: 30 } }}>
              Bạn muốn tìm bánh gì hôm nay?
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                width: { xs: 1, sm: 560 },
                px: 2.5,
                py: 1.2,
                bgcolor: 'common.white',
                borderRadius: 99,
                border: `1px solid ${BANHTRANG_COLORS.line}`,
                boxShadow: '0 12px 34px rgba(58,46,35,.08)',
              }}
            >
              <InputBase
                fullWidth
                placeholder="Ví dụ: bánh tráng mè, bánh đa tôm, sầu riêng…"
                startAdornment={
                  <InputAdornment position="start">
                    <Iconify icon="solar:magnifer-linear" sx={{ color: BANHTRANG_COLORS.inkSoft }} />
                  </InputAdornment>
                }
                sx={{ fontSize: 15 }}
              />
              <Button
                variant="contained"
                sx={{
                  ml: 1.5,
                  px: 2.5,
                  borderRadius: 99,
                  bgcolor: BANHTRANG_COLORS.leaf,
                  color: 'common.white',
                  '&:hover': { bgcolor: BANHTRANG_COLORS.leafDeep },
                  whiteSpace: 'nowrap',
                }}
              >
                Tìm kiếm
              </Button>
            </Box>
            <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center">
              {['Bánh tráng mè', 'Bánh đa tôm', 'Sầu riêng', 'Trộn Thái'].map((hint) => (
                <Chip
                  key={hint}
                  label={hint}
                  size="small"
                  sx={{
                    bgcolor: 'common.white',
                    border: `1px solid ${BANHTRANG_COLORS.line}`,
                    color: BANHTRANG_COLORS.inkSoft,
                  }}
                />
              ))}
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* 03 / Featured products */}
      <Box
        id="san-pham-noi-bat"
        component="section"
        sx={{ py: { xs: 8, md: 12 }, bgcolor: BANHTRANG_COLORS.rice }}
      >
        <Container>
          <SectionHeading
            eyebrow="HƠI BÁNH MỚI RA LÒ"
            title="Sản phẩm nổi bật."
            note="Những chiếc bánh được khách mua nhiều nhất — làm đều đặn mỗi tuần, luôn còn thơm mùi gạo mới."
          />
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid key={product.slug} xs={12} sm={6} md={4}>
                <Card
                  sx={{
                    height: 1,
                    bgcolor: 'common.white',
                    borderRadius: 2,
                    boxShadow: 'none',
                    border: `1px solid ${BANHTRANG_COLORS.line}`,
                    overflow: 'hidden',
                    '&:hover .banhtrang-photo': { transform: 'scale(1.05)' },
                  }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      bgcolor: BANHTRANG_COLORS.cream,
                    }}
                  >
                    <Box
                      className="banhtrang-photo"
                      component="img"
                      src={product.image}
                      alt={product.name}
                      sx={{
                        display: 'block',
                        width: 1,
                        height: { xs: 240, md: 280 },
                        objectFit: 'cover',
                        transition: 'transform .55s',
                      }}
                    />
                    <Chip
                      label={product.tag}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 14,
                        left: 14,
                        bgcolor: BANHTRANG_COLORS.gold,
                        color: BANHTRANG_COLORS.charcoal,
                        fontWeight: 700,
                      }}
                    />
                  </Box>
                  <Stack spacing={1} sx={{ p: 2.5 }}>
                    <Typography
                      variant="caption"
                      sx={{ color: BANHTRANG_COLORS.clayDeep, letterSpacing: 1.4 }}
                    >
                      {product.category}
                    </Typography>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
                      <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {product.name}
                      </Typography>
                      <Typography sx={{ color: BANHTRANG_COLORS.leaf, fontWeight: 800, whiteSpace: 'nowrap' }}>
                        {product.price}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" sx={{ color: BANHTRANG_COLORS.inkSoft, lineHeight: 1.7 }}>
                      {product.description}
                    </Typography>
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 04 / Craft villages */}
      <Box
        id="lang-nghe"
        component="section"
        sx={{ py: { xs: 8, md: 12 }, bgcolor: BANHTRANG_COLORS.cream }}
      >
        <Container>
          <SectionHeading
            eyebrow="NƠI BÁNH RA ĐỜI"
            title="Làng nghề đồng bằng."
            note="Mỗi làng một điều đặc biệt, chung một sự tỉ mỉ: làm bánh bằng tay, bằng nắng và bằng cả sự kiên nhẫn."
          />
          <Grid container spacing={2.5}>
            {villages.map((village) => (
              <Grid key={village.name} xs={12} sm={6} md={4}>
                <Box
                  sx={{
                    position: 'relative',
                    display: 'block',
                    height: { xs: 300, md: 360 },
                    overflow: 'hidden',
                    borderRadius: 2,
                    bgcolor: BANHTRANG_COLORS.charcoal,
                    '&:hover img': { transform: 'scale(1.06)' },
                  }}
                >
                  <Box
                    component="img"
                    src={village.image}
                    alt={village.name}
                    sx={{
                      width: 1,
                      height: 1,
                      objectFit: 'cover',
                      opacity: 0.86,
                      transition: 'transform .7s',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(0deg, rgba(46,36,27,.82), transparent 65%)',
                    }}
                  />
                  <Box sx={{ position: 'absolute', bottom: 22, left: 24, right: 24, color: 'white' }}>
                    <Typography variant="overline" sx={{ color: BANHTRANG_COLORS.gold, letterSpacing: 2 }}>
                      {village.province}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700 }}>
                      {village.name}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 0.5, color: 'rgba(255,255,255,.78)', lineHeight: 1.6 }}>
                      {village.description}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 05 / News */}
      <Box component="section" sx={{ py: { xs: 8, md: 12 }, bgcolor: BANHTRANG_COLORS.rice }}>
        <Container>
          <SectionHeading
            eyebrow="CHUYỆN LÀNG NGHỀ"
            title="Tin tức & câu chuyện."
            note="Đọc thêm về nghề tráng bánh, về người làm bánh và những điều ít ai biết quanh cái bánh tráng."
          />
          <Grid container spacing={2.5}>
            {news.map((item) => (
              <Grid key={item.title} xs={12} sm={6} md={4}>
                <Box
                  sx={{
                    display: 'block',
                    textDecoration: 'none',
                    color: BANHTRANG_COLORS.ink,
                    '&:hover img': { transform: 'scale(1.04)' },
                  }}
                >
                  <Box sx={{ overflow: 'hidden', borderRadius: 2 }}>
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.title}
                      sx={{
                        width: 1,
                        height: { xs: 210, md: 240 },
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform .5s',
                      }}
                    />
                  </Box>
                  <Typography
                    variant="overline"
                    sx={{ display: 'block', mt: 1.5, color: BANHTRANG_COLORS.clayDeep, letterSpacing: 2 }}
                  >
                    {item.category}
                  </Typography>
                  <Typography variant="h6" sx={{ mt: 0.5, fontWeight: 700, lineHeight: 1.4, maxWidth: 380 }}>
                    {item.title}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: BANHTRANG_COLORS.leaf }}>
                    <Typography variant="caption" sx={{ fontWeight: 800 }}>
                      ĐỌC BÀI
                    </Typography>
                    <Iconify icon="solar:arrow-right-linear" width={16} />
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 06 / Recipes */}
      <Box
        component="section"
        sx={{ py: { xs: 8, md: 12 }, bgcolor: BANHTRANG_COLORS.charcoal, color: 'common.white' }}
      >
        <Container>
          <SectionHeading
            light
            eyebrow="NÀNG BÁNH KHÔ NÀO"
            title="Công thức chế biến."
            note="Bánh tráng không chỉ ăn không — biến nó thành món khoái khẩu cả nhà với vài bước đơn giản."
          />
          <Grid container spacing={2.5}>
            {recipes.map((recipe) => (
              <Grid key={recipe.name} xs={12} sm={6} md={4}>
                <Box
                  sx={{
                    position: 'relative',
                    display: 'block',
                    height: 260,
                    overflow: 'hidden',
                    borderRadius: 2,
                    '&:hover img': { transform: 'scale(1.05)' },
                  }}
                >
                  <Box
                    component="img"
                    src={recipe.image}
                    alt={recipe.name}
                    sx={{
                      width: 1,
                      height: 1,
                      objectFit: 'cover',
                      transition: 'transform .6s',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(0deg, rgba(46,36,27,.85), transparent 55%)',
                    }}
                  />
                  <Box sx={{ position: 'absolute', bottom: 18, left: 20, right: 20 }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ color: BANHTRANG_COLORS.gold }}>
                      <Iconify icon="solar:clock-circle-linear" width={15} />
                      <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: 1 }}>
                        {recipe.time}
                      </Typography>
                    </Stack>
                    <Typography variant="h6" sx={{ mt: 0.5, fontWeight: 700 }}>
                      {recipe.name}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 07 / CTA */}
      <Box
        component="section"
        sx={{ py: { xs: 7, md: 10 }, bgcolor: BANHTRANG_COLORS.clay, color: 'common.white' }}
      >
        <Container>
          <Grid container alignItems="center" spacing={4}>
            <Grid xs={12} md={7}>
              <Typography
                variant="overline"
                sx={{ color: 'rgba(255,255,255,.8)', letterSpacing: 2.5 }}
              >
                MỖI HỘP BÁNH MỘT CHÚT NHỚ
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  mt: 1.5,
                  ...headingSx,
                  color: 'white',
                  fontSize: { xs: 36, md: 54 },
                }}
              >
Để hương quê theo từng hộp bánh.
              </Typography>
              <Typography sx={{ mt: 1.5, maxWidth: 560, color: 'rgba(255,255,255,.85)', lineHeight: 1.8 }}>
                Chọn bánh, đóng hộp, gửi đi khắp nơi. Đặt hôm nay, vài ngày nữa là nhà bạn có thêm
                hương vị quê nhà.
              </Typography>
            </Grid>
            <Grid xs={12} md={5} sx={{ textAlign: { md: 'right' } }}>
              <Button
                component={RouterLink}
                href="#san-pham-noi-bat"
                size="large"
                endIcon={<Iconify icon="solar:cart-plus-bold-duotone" />}
                sx={{
                  px: 3.5,
                  py: 1.6,
                  borderRadius: 1.5,
                  bgcolor: 'common.white',
                  color: BANHTRANG_COLORS.ink,
                  fontWeight: 800,
                  '&:hover': { bgcolor: BANHTRANG_COLORS.gold },
                }}
              >
                Xem giỏ bánh
              </Button>
              <Typography sx={{ mt: 2, color: 'rgba(255,255,255,.82)', fontSize: 13 }}>
                Hotline đặt bánh · 1900 68 68
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
