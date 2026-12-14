'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  Heart,
  Menu,
  Search,
  Truck,
  X,
} from 'lucide-react';
import { Brand, Sprig, WhatsApp } from './brand';
import { whatsapp } from './flowers';

const slides = [
  ['peonies', 'گل صدتومانی صورتی و رز هلویی'],
  ['lilies', 'لیلیوم و ارکیده سفید'],
  ['roses', 'رز سرخ و کوکب زرشکی'],
];

type HeroProps = {
  onSearch: () => void;
  onSaved: () => void;
  onOrder: () => void;
  savedCount: number;
};

export function Hero({ onSaved, onSearch, onOrder, savedCount }: HeroProps) {
  const [slide, setSlide] = useState(0);
  const [menu, setMenu] = useState(false);
  const touch = useRef({ x: 0, y: 0 });
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menu) return;
    function closeOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setMenu(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenu(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [menu]);
  const move = (offset: number) =>
    setSlide((current) => (current + slides.length + offset) % slides.length);

  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="headline"
      onTouchStart={(event) => {
        touch.current = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
        };
      }}
      onTouchEnd={(event) => {
        const { clientX, clientY } = event.changedTouches[0];
        const distance = clientX - touch.current.x;
        if (Math.abs(clientY - touch.current.y) > Math.abs(distance)) return;
        if (Math.abs(distance) > 65) move(distance > 0 ? 1 : -1);
      }}
    >
      <div className="scenery" aria-hidden="true">
        {slides.map(([image, alt], index) => (
          <Image
            unoptimized
            width={1860}
            height={846}
            loading="eager"
            key={image}
            className={index === slide ? 'current' : ''}
            src={`/images/${image}.webp`}
            alt={alt}
            fetchPriority={index === 0 ? 'high' : 'low'}
          />
        ))}
      </div>
      <div className="wrap hero-inner">
        <header ref={header} className="header">
          <button
            type="button"
            className="menu-toggle icon"
            aria-label={menu ? 'بستن فهرست' : 'باز کردن فهرست'}
            aria-controls="nav"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <Brand />
          <nav id="nav" className={menu ? 'open' : ''} aria-label="منوی اصلی">
            <a
              onClick={() => setMenu(false)}
              href="#home"
              aria-current="location"
            >
              خانه
            </a>
            <a onClick={() => setMenu(false)} href="#collection">
              گالری گل‌ها
            </a>
            <a onClick={() => setMenu(false)} href="#about">
              درباره نُوا
            </a>
            <a onClick={() => setMenu(false)} href="#contact">
              تماس با ما
            </a>
          </nav>
          <div className="tools">
            <button
              type="button"
              className="icon"
              aria-label="جست‌وجوی گل‌ها"
              onClick={() => {
                setMenu(false);
                onSearch();
              }}
            >
              <Search />
            </button>
            <button
              type="button"
              className="icon"
              aria-label="علاقه‌مندی‌ها"
              onClick={() => {
                setMenu(false);
                onSaved();
              }}
            >
              <Heart />
              {savedCount > 0 && (
                <span className="count">
                  {savedCount.toLocaleString('fa-IR')}
                </span>
              )}
            </button>
            <button
              type="button"
              className="pill order"
              onClick={() => {
                setMenu(false);
                onOrder();
              }}
            >
              سفارش گل <ArrowUpLeft size={19} />
            </button>
          </div>
        </header>
        <div className="hero-copy">
          <p className="eyebrow">
            <Sprig /> استودیوی گل‌آرایی نُوا
          </p>
          <h1 id="headline">
            بعضی حس‌ها
            <br />
            با <em>گل</em> زیباترند<span>.</span>
          </h1>
          <p className="intro">
            دسته‌گل، سبد و باکس با گل‌های تازه‌ی فصل، به سلیقه‌ی شما
          </p>
          <div className="actions">
            <a className="pill blush" href="#collection">
              مشاهده گل‌ها <ArrowLeft size={21} />
            </a>
            <a
              className="consult"
              href={whatsapp()}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsApp /> مشاوره در واتس‌اپ
            </a>
            <button
              type="button"
              className="mobile-order pill"
              onClick={onOrder}
            >
              سفارش گل <ArrowUpLeft size={18} />
            </button>
          </div>
        </div>
        <div className="hero-foot">
          <span className="shipping">
            <Truck size={21} /> ارسال در تهران
          </span>
          <fieldset className="slides" dir="ltr" aria-label="تصاویر گل‌ها">
            <button
              type="button"
              className="circle"
              onClick={() => move(-1)}
              aria-label="تصویر قبلی"
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              className="circle"
              onClick={() => move(1)}
              aria-label="تصویر بعدی"
            >
              <ArrowRight size={20} />
            </button>
            <span className="meter" aria-hidden="true">
              0{slide + 1}
              <span className="track">
                <span style={{ transform: `translateX(${slide * 100}%)` }} />
              </span>
              <span>0{slides.length}</span>
            </span>
            <span className="sr-only" aria-live="polite">
              {slides[slide][1]}
            </span>
          </fieldset>
        </div>
      </div>
    </section>
  );
}
