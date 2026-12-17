import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChefHat,
  ChevronRight,
  Clock3,
  Leaf,
  Menu,
  Search,
  Send,
  Wheat,
  X,
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

import { CONFIG } from 'src/config-global';

import './banh-da-home.css';

const heroImage = 'https://images.pexels.com/photos/13417795/pexels-photo-13417795.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const craftImage = 'https://images.pexels.com/photos/17703539/pexels-photo-17703539.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const featuredImage = 'https://images.pexels.com/photos/2134174/pexels-photo-2134174.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const recipeImage = 'https://images.pexels.com/photos/28201185/pexels-photo-28201185.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

type SearchItem = {
  kind: string;
  title: string;
  description: string;
  section: string;
  keywords: string;
};

const slides = [
  {
    kicker: 'TỪ HẠT GẠO QUÊ NHÀ',
    firstLine: 'Mỏng một tấm,',
    secondLine: 'đậm một miền quê.',
    description:
      'Bánh đa, bánh tráng và những câu chuyện nhỏ từ căn bếp Việt — mộc mạc, gần gũi, luôn có cách để ngon hơn.',
    image: heroImage,
    imageAlt: 'Tấm bánh tráng gạo được phơi dưới nắng nhẹ',
    note: 'Vị quê được kể bằng những điều giản dị',
    target: 'featured',
    action: 'Khám phá bánh quê',
  },
  {
    kicker: 'BÀN TAY GIỮ NGHỀ',
    firstLine: 'Một mẻ bánh,',
    secondLine: 'bao điều thân thuộc.',
    description:
      'Từ hạt gạo, làn nước đến nắng trên sân phơi — mỗi công đoạn góp một phần vào hương vị quen mà thương.',
    image: craftImage,
    imageAlt: 'Không gian làm nghề bánh truyền thống',
    note: 'Chuyện nghề bắt đầu từ hạt gạo',
    target: 'villages',
    action: 'Ghé thăm làng nghề',
  },
  {
    kicker: 'GỢI Ý MÓN NGON',
    firstLine: 'Thêm chút lửa,',
    secondLine: 'thêm chút vui.',
    description:
      'Một chiếc bánh giòn rụm, vài nguyên liệu thân quen — món ăn vặt tuổi thơ có thể bắt đầu ngay trong căn bếp nhà mình.',
    image: recipeImage,
    imageAlt: 'Món bánh tráng nướng vàng giòn vừa hoàn thành',
    note: 'Món ngon dễ làm cho buổi xế chiều',
    target: 'recipes',
    action: 'Xem công thức',
  },
];

const products = [
  {
    id: 'banh-da-gao',
    name: 'Bánh đa gạo nướng',
    note: 'Thơm giòn · dùng ăn vặt hoặc ăn kèm',
    tag: 'Bánh quê',
    price: 'Từ 35.000₫',
    image: featuredImage,
    keywords: 'bánh đa gạo nướng giòn thơm',
  },
  {
    id: 'banh-trang-mong',
    name: 'Bánh tráng mỏng',
    note: 'Mềm dai · cuốn rau, thịt và món chấm',
    tag: 'Bánh cuốn',
    price: 'Từ 29.000₫',
    image: heroImage,
    keywords: 'bánh tráng mỏng cuốn mềm dai',
  },
  {
    id: 'banh-da-me',
    name: 'Bánh đa mè rang',
    note: 'Bùi thơm · chút mè cho vị thêm vui',
    tag: 'Mè rang',
    price: 'Từ 39.000₫',
    image: craftImage,
    keywords: 'bánh đa mè rang bùi thơm',
  },
];

const stories = [
  {
    category: 'CHUYỆN NGHỀ',
    title: 'Nắng, gió và chiếc bánh nằm yên trên phên tre',
    excerpt: 'Một lát cắt nhỏ về nhịp làm bánh và những bàn tay tỉ mỉ.',
    image: craftImage,
    keywords: 'làng nghề phơi bánh nắng gió phên tre',
  },
  {
    category: 'GÓC BẾP',
    title: 'Bánh đa quê mình: ăn thế nào cũng thấy thân quen',
    excerpt: 'Từ món ăn vặt đến bữa cơm nhà, chiếc bánh có nhiều cách để góp vui.',
    image: featuredImage,
    keywords: 'bánh đa món ăn bữa cơm quê',
  },
  {
    category: 'MẸO NHỎ',
    title: 'Giữ bánh giòn lâu bằng vài thói quen đơn giản',
    excerpt: 'Cách cất bánh gọn gàng để hương vị còn nguyên sau khi mở gói.',
    image: heroImage,
    keywords: 'bảo quản bánh giòn cất giữ',
  },
];

const recipes = [
  {
    title: 'Bánh tráng nướng giòn rụm',
    subtitle: 'Món xế chiều vui miệng, dễ biến tấu theo khẩu vị nhà mình.',
    time: '15 phút',
    image: recipeImage,
    keywords: 'bánh tráng nướng trứng hành món ăn vặt',
  },
];

const searchItems: SearchItem[] = [
  ...products.map((item) => ({
    kind: 'Sản phẩm',
    title: item.name,
    description: item.note,
    section: 'featured',
    keywords: item.keywords,
  })),
  {
    kind: 'Làng nghề',
    title: 'Từ hạt gạo đến tấm bánh',
    description: 'Khám phá những công đoạn làm bánh truyền thống.',
    section: 'villages',
    keywords: 'làng nghề làm bánh gạo tráng phơi sấy thủ công',
  },
  ...stories.map((item) => ({
    kind: 'Tin & chuyện',
    title: item.title,
    description: item.excerpt,
    section: 'stories',
    keywords: item.keywords,
  })),
  ...recipes.map((item) => ({
    kind: 'Công thức',
    title: item.title,
    description: item.subtitle,
    section: 'recipes',
    keywords: item.keywords,
  })),
];

const popularSearches = ['bánh tráng nướng', 'bánh đa gạo', 'cách bảo quản'];

function normalizeText(value: string) {
  return value
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function scrollToSection(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function BanhDaHomepage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [recipeOpen, setRecipeOpen] = useState(false);
  const [interest, setInterest] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const recipeTriggerRef = useRef<HTMLButtonElement | null>(null);
  const recipeCloseRef = useRef<HTMLButtonElement | null>(null);
  const currentSlide = slides[activeSlide];

  useEffect(() => {
    if (!recipeOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    recipeCloseRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setRecipeOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      window.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = previousOverflow;
      recipeTriggerRef.current?.focus();
    };
  }, [recipeOpen]);

  const results = useMemo(() => {
    const normalizedQuery = normalizeText(query.trim());
    if (!normalizedQuery) return [];

    return searchItems
      .filter((item) =>
        normalizeText(`${item.title} ${item.description} ${item.keywords}`).includes(normalizedQuery),
      )
      .slice(0, 5);
  }, [query]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) {
      setQuery('bánh');
      setSearchFocused(true);
      return;
    }
    if (results[0]) {
      scrollToSection(results[0].section);
      setSearchFocused(false);
    }
  };

  const chooseSearchResult = (item: SearchItem) => {
    scrollToSection(item.section);
    setSearchFocused(false);
  };

  const openContactFor = (productName: string) => {
    setInterest(productName);
    scrollToSection('contact');
  };

  const handleContactSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setSendError('');

    const supabase = createClient(CONFIG.supabase.url, CONFIG.supabase.key);
    const { error } = await supabase.from('banh_da_contact_messages').insert({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      interest: interest.trim() || null,
    });

    setSending(false);
    if (error) {
      setSendError('Lời nhắn chưa gửi được. Bạn thử lại sau ít phút nhé.');
      return;
    }
    setMessageSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const openRecipe = () => {
    recipeTriggerRef.current = document.activeElement as HTMLButtonElement;
    setRecipeOpen(true);
  };

  const changeSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  const closeMenuAndScroll = (sectionId: string) => {
    setMenuOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <div className="bd-home">
      <div className="bd-announcement">
        <span className="bd-announcement-mark" aria-hidden="true">✳</span>
        <p>Chuyện bánh quê, kể từ hạt gạo đầu mùa</p>
        <button type="button" onClick={() => scrollToSection('stories')}>
          Đọc chuyện làng <ArrowUpRight size={14} />
        </button>
      </div>

      <header className="bd-header">
        <div className="bd-header-inner">
          <a className="bd-brand" href="#home" aria-label="Bếp Lành — về đầu trang">
            <span className="bd-brand-icon"><Wheat size={22} strokeWidth={1.8} /></span>
            <span className="bd-brand-type">
              <strong>BẾP LÀNH</strong>
              <small>BÁNH QUÊ · VỊ NHÀ</small>
            </span>
          </a>

          <nav className={`bd-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Điều hướng chính">
            <button type="button" onClick={() => closeMenuAndScroll('featured')}>Bánh quê</button>
            <button type="button" onClick={() => closeMenuAndScroll('villages')}>Làng nghề</button>
            <button type="button" onClick={() => closeMenuAndScroll('stories')}>Tin & chuyện</button>
            <button type="button" onClick={() => closeMenuAndScroll('recipes')}>Công thức</button>
            <button type="button" className="bd-mobile-contact" onClick={() => closeMenuAndScroll('contact')}>
              Kết nối với Bếp Lành <ArrowUpRight size={15} />
            </button>
          </nav>

          <div className="bd-header-actions">
            <button
              className="bd-header-search"
              type="button"
              onClick={() => scrollToSection('search')}
              aria-label="Tìm kiếm bánh, câu chuyện và công thức"
            >
              <Search size={18} />
              <span>Tìm kiếm</span>
            </button>
            <button
              className="bd-menu-toggle"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
            <button className="bd-contact-link" type="button" onClick={() => scrollToSection('contact')}>
              Kết nối với chúng tôi <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="bd-hero" id="home" aria-label="Banner giới thiệu">
          <div className="bd-hero-copy">
            <div className="bd-hero-copy-inner" key={currentSlide.kicker}>
              <p className="bd-eyebrow"><span />{currentSlide.kicker}</p>
              <h1>{currentSlide.firstLine}<br /><em>{currentSlide.secondLine}</em></h1>
              <p className="bd-hero-description">{currentSlide.description}</p>
              <div className="bd-hero-actions">
                <button className="bd-button bd-button-red" type="button" onClick={() => scrollToSection(currentSlide.target)}>
                  {currentSlide.action}<ArrowRight size={17} />
                </button>
                <button className="bd-text-link" type="button" onClick={() => scrollToSection('search')}>
                  Tìm điều bạn thích <ArrowDown size={15} />
                </button>
              </div>
              <div className="bd-hero-note"><span>✦</span>{currentSlide.note}</div>
            </div>
            <div className="bd-hero-stamp" aria-hidden="true">
              <span>GẠO</span><Wheat size={25} /><span>LÀNH</span>
            </div>
          </div>
          <div className="bd-hero-visual">
            <img key={currentSlide.image} src={currentSlide.image} alt={currentSlide.imageAlt} fetchPriority="high" />
            <div className="bd-hero-image-shade" />
            <div className="bd-image-caption"><span />{currentSlide.imageAlt}</div>
            <div className="bd-hero-controls" aria-label="Điều khiển banner">
              <button type="button" onClick={() => changeSlide(-1)} aria-label="Banner trước"><ArrowLeft size={17} /></button>
              <div className="bd-slide-dots" aria-label={`Banner ${activeSlide + 1} trên ${slides.length}`}>
                {slides.map((slide, index) => (
                  <button
                    key={slide.kicker}
                    type="button"
                    className={index === activeSlide ? 'is-active' : ''}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Xem banner ${index + 1}: ${slide.kicker}`}
                    aria-current={index === activeSlide ? 'true' : undefined}
                  />
                ))}
              </div>
              <button type="button" onClick={() => changeSlide(1)} aria-label="Banner tiếp theo"><ArrowRight size={17} /></button>
            </div>
            <span className="bd-hero-index">0{activeSlide + 1}<i />0{slides.length}</span>
          </div>
        </section>

        <section className="bd-values" aria-label="Tinh thần Bếp Lành">
          <div className="bd-values-inner">
            <div className="bd-value"><span className="bd-value-icon"><Wheat size={18} /></span><span><strong>Hạt gạo làm gốc</strong><small>Chọn điều gần gũi, mộc mạc</small></span></div>
            <span className="bd-value-divider" />
            <div className="bd-value"><span className="bd-value-icon"><Leaf size={18} /></span><span><strong>Vị quê trong món mới</strong><small>Gợi ý cách ăn ngon mỗi ngày</small></span></div>
            <span className="bd-value-divider" />
            <div className="bd-value"><span className="bd-value-icon"><ChefHat size={18} /></span><span><strong>Chia sẻ từ căn bếp</strong><small>Công thức giản dị, dễ thử</small></span></div>
          </div>
        </section>

        <section className="bd-search-section" id="search">
          <div className="bd-search-inner">
            <div className="bd-section-kicker"><span>01</span> TÌM ĐIỀU BẠN ĐANG THÈM</div>
            <div className="bd-search-heading">
              <h2>Một chiếc bánh,<br /><em>bao điều để tìm.</em></h2>
              <p>Tìm sản phẩm, chuyện làng nghề hay món ngon cho bữa xế — cứ gõ điều bạn đang nghĩ.</p>
            </div>
            <form className="bd-search-form" role="search" onSubmit={handleSearch}>
              <Search size={20} aria-hidden="true" />
              <label className="bd-sr-only" htmlFor="bd-home-search">Tìm bánh, làng nghề, tin tức hoặc công thức</label>
              <input
                id="bd-home-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onFocus={() => setSearchFocused(true)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setSearchFocused(false);
                }}
                placeholder="Thử tìm: bánh tráng nướng, bánh đa gạo..."
                autoComplete="off"
              />
              <button type="submit">Tìm kiếm <ArrowRight size={16} /></button>
              {searchFocused && (
                <div className="bd-search-results" role="region" aria-label="Gợi ý tìm kiếm" aria-live="polite">
                  {query.trim() ? (
                    results.length ? (
                      <>
                        <p className="bd-results-label">KẾT QUẢ GỢI Ý <span>{results.length}</span></p>
                        {results.map((item) => (
                          <button key={`${item.kind}-${item.title}`} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => chooseSearchResult(item)}>
                            <span className="bd-result-kind">{item.kind}</span>
                            <span className="bd-result-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
                            <ChevronRight size={17} />
                          </button>
                        ))}
                      </>
                    ) : <p className="bd-no-results">Chưa thấy kết quả phù hợp. Thử “bánh đa” hoặc “công thức” nhé.</p>
                  ) : (
                    <>
                      <p className="bd-results-label">MỌI NGƯỜI ĐANG TÌM</p>
                      <div className="bd-popular-searches">
                        {popularSearches.map((term) => (
                          <button key={term} type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => setQuery(term)}>
                            {term}<ArrowUpRight size={13} />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </form>
            <div className="bd-search-footnote"><span>Gợi ý nhanh</span>{popularSearches.map((term) => <button key={term} type="button" onClick={() => { setQuery(term); setSearchFocused(true); }}>{term}</button>)}</div>
          </div>
          <div className="bd-search-doodle" aria-hidden="true">TÌM MỘT CHÚT<br />VỊ QUÊ <span>↙</span></div>
        </section>

        <section className="bd-featured bd-section-pad" id="featured">
          <div className="bd-section-header">
            <div>
              <div className="bd-section-kicker"><span>02</span> MÓN QUÊ ĐƯỢC THƯƠNG</div>
              <h2>Những chiếc bánh<br /><em>đang được nhớ.</em></h2>
            </div>
            <div className="bd-section-aside">
              <p>Vài gợi ý thân quen để bạn bắt đầu hành trình qua những vị bánh Việt.</p>
              <span className="bd-handnote">Mộc mạc thôi, mà thương lâu <b>✳</b></span>
            </div>
          </div>
          <div className="bd-product-grid">
            {products.map((product, index) => (
              <article className={`bd-product-card bd-product-card-${index + 1}`} key={product.id}>
                <button className="bd-product-image" type="button" onClick={() => openContactFor(product.name)} aria-label={`Hỏi thêm về ${product.name}`}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <span className="bd-product-tag">{product.tag}</span>
                  <span className="bd-product-arrow"><ArrowUpRight size={19} /></span>
                </button>
                <div className="bd-product-info">
                  <p>{product.note}</p>
                  <div><h3>{product.name}</h3><span>{product.price}</span></div>
                  <button className="bd-product-link" type="button" onClick={() => openContactFor(product.name)}>
                    Hỏi về sản phẩm <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="bd-price-note">Tên món và giá đang là nội dung minh họa cho bản xem trước.</div>
        </section>

        <section className="bd-craft" id="villages">
          <div className="bd-craft-image-wrap">
            <img src={craftImage} alt="Không gian làm bánh và những công đoạn thủ công" loading="lazy" />
            <div className="bd-craft-image-label"><span>✳</span> CHUYỆN TỪ PHÊN BÁNH</div>
            <div className="bd-craft-image-caption">Từ gạo, nước, bàn tay và nắng.</div>
          </div>
          <div className="bd-craft-copy">
            <div className="bd-section-kicker bd-kicker-light"><span>03</span> LÀNG NGHỀ · NẾP NHÀ</div>
            <h2>Giữ một nghề,<br />giữ <em>một miền thương.</em></h2>
            <p className="bd-craft-lead">Một tấm bánh mỏng mang theo nhiều điều: mùa gạo, nhịp tay người thợ và khoảng nắng vừa đủ trên sân nhà.</p>
            <div className="bd-craft-steps">
              {[
                ['01', 'Chọn gạo', 'Bắt đầu bằng hạt gạo và cách ngâm vừa tay.'],
                ['02', 'Tráng bánh', 'Lớp bánh mỏng đều, mềm và trong.'],
                ['03', 'Hong nắng', 'Đợi bánh ráo tự nhiên trước khi cất giữ.'],
              ].map(([number, title, description]) => (
                <div className="bd-craft-step" key={number}><span>{number}</span><div><strong>{title}</strong><small>{description}</small></div><ArrowUpRight size={15} /></div>
              ))}
            </div>
            <button className="bd-button bd-button-outline" type="button" onClick={() => scrollToSection('stories')}>
              Đọc thêm chuyện nghề <ArrowRight size={16} />
            </button>
          </div>
          <div className="bd-craft-sunburst" aria-hidden="true">✳</div>
        </section>

        <section className="bd-stories bd-section-pad" id="stories">
          <div className="bd-section-header bd-stories-header">
            <div>
              <div className="bd-section-kicker"><span>04</span> TIN TỨC & CHUYỆN NHỎ</div>
              <h2>Đọc thêm một chút,<br /><em>thấy gần nhau hơn.</em></h2>
            </div>
            <button type="button" className="bd-outline-link" onClick={() => scrollToSection('contact')}>
              Gửi câu chuyện của bạn <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="bd-story-grid">
            {stories.map((story, index) => (
              <article className={`bd-story-card bd-story-card-${index + 1}`} key={story.title}>
                <button className="bd-story-image" type="button" onClick={() => openContactFor(`Câu chuyện: ${story.title}`)} aria-label={`Quan tâm câu chuyện: ${story.title}`}>
                  <img src={story.image} alt="" loading="lazy" />
                  <span><ArrowUpRight size={18} /></span>
                </button>
                <div className="bd-story-meta"><span>{story.category}</span><span>ĐỌC 3 PHÚT</span></div>
                <h3>{story.title}</h3>
                <p>{story.excerpt}</p>
                <button className="bd-story-read" type="button" onClick={() => openContactFor(`Câu chuyện: ${story.title}`)}>
                  Tìm hiểu thêm <ArrowRight size={14} />
                </button>
              </article>
            ))}
          </div>
          <p className="bd-content-note">Các bài viết trên trang này là nội dung mẫu, chưa phải tin tức đã xác minh.</p>
        </section>

        <section className="bd-recipe" id="recipes">
          <div className="bd-recipe-art">
            <img src={recipeImage} alt="Bánh tráng nướng vàng giòn với nguyên liệu thân quen" loading="lazy" />
            <span className="bd-recipe-art-note">MÓN NHÀ LÀM <i>✳</i></span>
            <span className="bd-recipe-vertical">BẾP LÀNH · SỔ TAY MÓN NGON</span>
          </div>
          <div className="bd-recipe-copy">
            <div className="bd-section-kicker"><span>05</span> CÔNG THỨC DỄ THƯƠNG</div>
            <p className="bd-recipe-script">Món xế chiều hôm nay</p>
            <h2>Bánh tráng<br /><em>nướng giòn rụm.</em></h2>
            <p className="bd-recipe-description">Một chiếc bánh, chút trứng, hành và topping bạn thích — làm nhanh, ăn nóng, vui cả nhà.</p>
            <div className="bd-recipe-stats"><span><Clock3 size={16} /> 15 phút</span><i /> <span><ChefHat size={17} /> Dễ làm</span><i /> <span>2 phần ăn</span></div>
            <button ref={recipeTriggerRef} className="bd-button bd-button-red" type="button" onClick={openRecipe}>
              Xem công thức <ArrowRight size={17} />
            </button>
            <p className="bd-recipe-footnote">Có thể thay đổi topping theo khẩu vị gia đình.</p>
          </div>
        </section>

        <section className="bd-contact" id="contact">
          <div className="bd-contact-decoration" aria-hidden="true">✳</div>
          <div className="bd-contact-copy">
            <div className="bd-section-kicker bd-kicker-light"><span>06</span> CÙNG NHAU KỂ CHUYỆN</div>
            <h2>Vị quê đi xa,<br /><em>nhờ người thương kể.</em></h2>
            <p>Bạn muốn hỏi về sản phẩm, chia sẻ câu chuyện làng nghề hay gợi ý một món ngon? Để lại lời nhắn nhé.</p>
            <div className="bd-contact-signoff"><span className="bd-contact-spark">✦</span><span>Thân tình từ<br /><strong>Bếp Lành</strong></span></div>
          </div>
          <form className="bd-contact-form" onSubmit={handleContactSubmit}>
            <div className="bd-form-heading"><span>GỬI LỜI NHẮN</span><Send size={17} /></div>
            {interest && <div className="bd-interest-chip">Đang quan tâm: <strong>{interest}</strong><button type="button" onClick={() => setInterest('')} aria-label="Xóa nội dung quan tâm"><X size={14} /></button></div>}
            <label htmlFor="bd-contact-name">Tên bạn</label>
            <input id="bd-contact-name" value={name} onChange={(event) => { setName(event.target.value); setMessageSent(false); setSendError(''); }} placeholder="Tên gọi thân thương" required />
            <label htmlFor="bd-contact-email">Email để hồi âm</label>
            <input id="bd-contact-email" type="email" value={email} onChange={(event) => { setEmail(event.target.value); setMessageSent(false); setSendError(''); }} placeholder="ban@vidu.vn" required />
            <label htmlFor="bd-contact-message">Lời nhắn của bạn</label>
            <textarea id="bd-contact-message" value={message} onChange={(event) => { setMessage(event.target.value); setMessageSent(false); setSendError(''); }} placeholder="Bạn muốn hỏi hoặc chia sẻ điều gì?" rows={3} required />
            <button className="bd-button bd-button-cream" type="submit" disabled={sending}>
              {sending ? 'Đang gửi...' : 'Gửi lời nhắn'} <ArrowRight size={16} />
            </button>
            {messageSent && <p className="bd-form-success" role="status"><Check size={16} /> Đã nhận lời nhắn của bạn. Bếp Lành sẽ hồi âm qua email sớm nhé.</p>}
            {sendError && <p className="bd-form-success" role="alert">{sendError}</p>}
            <p className="bd-form-hint">Lời nhắn được lưu lại để Bếp Lành kịp hồi âm cho bạn.</p>
          </form>
        </section>
      </main>

      <footer className="bd-footer">
        <div className="bd-footer-main">
          <a className="bd-brand bd-brand-footer" href="#home" aria-label="Bếp Lành — về đầu trang">
            <span className="bd-brand-icon"><Wheat size={22} strokeWidth={1.8} /></span>
            <span className="bd-brand-type"><strong>BẾP LÀNH</strong><small>BÁNH QUÊ · VỊ NHÀ</small></span>
          </a>
          <p>Một chút nắng, một hạt gạo,<br />một câu chuyện để nhớ.</p>
          <nav aria-label="Liên kết cuối trang">
            <button type="button" onClick={() => scrollToSection('featured')}>Bánh quê</button>
            <button type="button" onClick={() => scrollToSection('villages')}>Làng nghề</button>
            <button type="button" onClick={() => scrollToSection('stories')}>Tin & chuyện</button>
            <button type="button" onClick={() => scrollToSection('recipes')}>Công thức</button>
          </nav>
          <button type="button" className="bd-back-top" onClick={() => scrollToSection('home')} aria-label="Về đầu trang"><ArrowUpRight size={19} /></button>
        </div>
        <div className="bd-footer-bottom"><span>© BẾP LÀNH · BẢN THIẾT KẾ MINH HỌA</span><span>LÀM TỪ HẠT GẠO & TÌNH YÊU VỊ QUÊ <b>✳</b></span></div>
      </footer>

      {recipeOpen && (
        <div className="bd-modal-backdrop" role="presentation" onClick={() => setRecipeOpen(false)}>
          <section className="bd-recipe-modal" role="dialog" aria-modal="true" aria-labelledby="bd-recipe-modal-title" aria-describedby="bd-recipe-modal-description" onClick={(event) => event.stopPropagation()}>
            <button ref={recipeCloseRef} className="bd-modal-close" type="button" onClick={() => setRecipeOpen(false)} aria-label="Đóng công thức"><X size={20} /></button>
            <div className="bd-modal-kicker">SỔ TAY MÓN NGON · 15 PHÚT</div>
            <h2 id="bd-recipe-modal-title">Bánh tráng nướng<br /><em>giòn rụm.</em></h2>
            <p className="bd-modal-intro" id="bd-recipe-modal-description">Công thức gợi ý cho 2 phần ăn — gia giảm nguyên liệu tùy khẩu vị nhà mình.</p>
            <div className="bd-modal-columns">
              <div><h3>Chuẩn bị</h3><ul><li>2 miếng bánh tráng</li><li>1 quả trứng gà</li><li>Hành lá và topping tùy thích</li><li>Một chút dầu ăn, gia vị</li></ul></div>
              <div><h3>Cách làm</h3><ol><li>Làm nóng chảo hoặc vỉ nướng ở lửa nhỏ.</li><li>Đặt bánh tráng lên, thêm trứng và dàn đều.</li><li>Rắc hành, topping; nướng đến khi bánh giòn.</li><li>Gấp bánh lại, dùng nóng cùng nước chấm yêu thích.</li></ol></div>
            </div>
            <p className="bd-modal-note">Lưu ý: thời gian nướng có thể thay đổi theo dụng cụ và độ dày bánh.</p>
            <button className="bd-button bd-button-red" type="button" onClick={() => setRecipeOpen(false)}>Đã rõ, vào bếp thôi <Check size={16} /></button>
          </section>
        </div>
      )}
    </div>
  );
}