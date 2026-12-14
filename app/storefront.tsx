'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  Heart,
  Search,
  X,
} from 'lucide-react';
import { Hero } from './hero';
import { Instagram } from './brand';
import {
  categories,
  instagram,
  postLink,
  works,
  type Category,
  type Work,
} from './flowers';
import { Order } from './order';

type Panel = 'search' | 'saved' | 'detail' | 'order';
const storageKey = 'nova-favorites';
function readSaved() {
  if (typeof window === 'undefined') return [];
  try {
    const items: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(items))
      return works
        .filter((item) => items.includes(item.image))
        .map((item) => item.image);
  } catch {
    /* Local storage may be disabled. */
  }
  return [];
}
// Keep the initial client render identical to the static page.
const subscribe = () => () => {};

function normalize(value: string) {
  return value
    .replaceAll('ي', 'ی')
    .replaceAll('ك', 'ک')
    .replace(/[\s\u200c]/g, '');
}

export function Storefront() {
  const [category, setCategory] = useState<Category | 'همه'>('همه');
  const [expanded, setExpanded] = useState(false);
  const [saved, setSaved] = useState(readSaved);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [query, setQuery] = useState('');
  const [panel, setPanel] = useState<Panel>();
  const [origin, setOrigin] = useState<'search' | 'saved'>();
  const [selected, setSelected] = useState<Work>();
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!panel || !dialog.current) return;
    if (!dialog.current.open) dialog.current.showModal();
    dialog.current.scrollTop = 0;
    if (panel === 'search') search.current?.focus();
    else dialog.current.focus();
  }, [panel]);

  function open(next: Panel, item?: Work) {
    setSelected(item);
    setOrigin(undefined);
    setQuery('');
    setPanel(next);
  }

  function favorite(item: Work) {
    const active = hydrated && saved.includes(item.image);
    return (
      <button
        type="button"
        className="save"
        aria-pressed={active}
        aria-label={`ذخیره ${item.title}`}
        onClick={() => {
          const next = active
            ? saved.filter((image) => image !== item.image)
            : [...saved, item.image];
          setSaved(next);
          try {
            localStorage.setItem(storageKey, JSON.stringify(next));
          } catch {
            /* In-memory only. */
          }
        }}
      >
        <Heart size={20} fill={active ? 'currentColor' : 'none'} />
      </button>
    );
  }

  const collection = works.filter(
    (item) => category === 'همه' || item.category === category,
  );
  const terms = query.trim().split(/\s+/).map(normalize);
  const results =
    panel === 'saved'
      ? works.filter((item) => saved.includes(item.image))
      : works.filter((item) => {
          const text = normalize(item.title + item.colors);
          return terms.every((term) => text.includes(term) || term === 'گل');
        });
  const previous =
    panel === 'detail'
      ? origin
      : panel === 'order' && selected
        ? 'detail'
        : undefined;
  return (
    <>
      <Hero
        savedCount={hydrated ? saved.length : 0}
        onSearch={() => open('search')}
        onSaved={() => open('saved')}
        onOrder={() => open('order')}
      />
      <section
        id="collection"
        className="gallery wrap"
        aria-labelledby="gallery-title"
      >
        <div className="section-head">
          <h2 id="gallery-title">گالری گل‌های نُوا</h2>
          <fieldset className="filters" aria-label="دسته‌بندی گل‌ها">
            {(['همه', ...categories] as const).map((label) => (
              <button
                type="button"
                key={label}
                aria-pressed={label === category}
                onClick={() => {
                  setCategory(label);
                  setExpanded(false);
                }}
              >
                {label}
              </button>
            ))}
          </fieldset>
        </div>
        <div className="grid-works">
          {collection.slice(0, expanded ? collection.length : 8).map((item) => (
            <article key={item.image} className="work">
              <button
                type="button"
                className="view"
                onClick={() => open('detail', item)}
              >
                <span className="photo">
                  <Image
                    unoptimized
                    alt=""
                    src={item.image}
                    loading="lazy"
                    width="480"
                    height="640"
                  />
                </span>
                <span className="caption">
                  {item.title}
                  <ArrowUpLeft size={20} />
                </span>
              </button>
              {favorite(item)}
            </article>
          ))}
        </div>
        <div className="more">
          {collection.length > 8 && !expanded ? (
            <button
              type="button"
              className="pill bordered"
              onClick={() => setExpanded(true)}
            >
              مشاهده همه گل‌ها <ArrowLeft size={19} />
            </button>
          ) : (
            <a
              className="pill bordered"
              href={instagram}
              target="_blank"
              rel="noreferrer"
            >
              <Instagram /> گل‌های بیشتر در اینستاگرام
            </a>
          )}
        </div>
      </section>

      <dialog
        ref={dialog}
        aria-labelledby="panel-title"
        closedby="any"
        onClose={() => setPanel(undefined)}
      >
        {panel && (
          <div className="panel">
            <div className="panel-header">
              {previous && (
                <button
                  type="button"
                  className="icon"
                  aria-label="بازگشت"
                  onClick={() => setPanel(previous)}
                >
                  <ArrowRight />
                </button>
              )}
              <h2 id="panel-title">
                {
                  {
                    search: 'جست‌وجوی گل‌ها',
                    saved: 'علاقه‌مندی‌ها',
                    detail: selected?.title,
                    order: 'سفارش گل',
                  }[panel]
                }
              </h2>
              <button
                type="button"
                className="icon"
                aria-label="بستن"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            {(panel === 'search' || panel === 'saved') && (
              <>
                {panel === 'search' && (
                  <label className="searchbox">
                    <Search size={20} />
                    <input
                      ref={search}
                      type="search"
                      aria-label="نام، رنگ یا نوع گل"
                      placeholder="نام، رنگ یا نوع گل"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                    />
                  </label>
                )}
                {results.map((item) => (
                  <div key={item.image} className="result">
                    <button
                      type="button"
                      onClick={() => {
                        setOrigin(panel);
                        setSelected(item);
                        setPanel('detail');
                      }}
                    >
                      <Image
                        unoptimized
                        alt=""
                        src={item.image}
                        width="62"
                        height="66"
                      />
                      {item.title}
                    </button>
                    {favorite(item)}
                  </div>
                ))}
                {results.length === 0 && (
                  <div className="empty">
                    {panel === 'search' ? (
                      <p>گلی پیدا نشد. رنگ یا نام دیگری را امتحان کنید.</p>
                    ) : (
                      <>
                        <Heart size={35} />
                        <p>
                          برای ذخیره‌ی گل‌های دلخواهتان روی قلب کنار عکس بزنید.
                        </p>
                        <a
                          className="pill dark"
                          href="#collection"
                          onClick={() => dialog.current?.close()}
                        >
                          مشاهده گل‌ها <ArrowLeft size={19} />
                        </a>
                      </>
                    )}
                  </div>
                )}
              </>
            )}
            {panel === 'detail' && selected && (
              <>
                <div className="detail">
                  <Image
                    unoptimized
                    width={480}
                    height={640}
                    src={selected.image}
                    alt={selected.title}
                  />
                  {favorite(selected)}
                </div>
                <p className="colors">
                  {selected.category} · {selected.colors}
                </p>
                <p className="note">
                  نوع گل‌ها و قیمت نهایی به موجودی فصل بستگی دارد.
                </p>
                <button
                  type="button"
                  className="pill dark"
                  onClick={() => setPanel('order')}
                >
                  سفارش این مدل <ArrowLeft size={18} />
                </button>
                {selected.post && (
                  <a
                    className="post"
                    href={postLink(selected)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Instagram /> دیدن پست در اینستاگرام
                  </a>
                )}
              </>
            )}
            {panel === 'order' && <Order work={selected} />}
          </div>
        )}
      </dialog>
    </>
  );
}
