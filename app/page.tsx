import Image from 'next/image';
import { ArrowUp, ArrowUpLeft, MapPin, Phone } from 'lucide-react';
import { Brand, Instagram, Sprig, WhatsApp } from './brand';
import { instagram, phone, whatsapp } from './flowers';
import { Storefront } from './storefront';

export default function Home() {
  return (
    <>
      <a className="skip" href="#collection">
        رفتن به گالری گل‌ها
      </a>
      <main>
        <Storefront />
        <section id="about">
          <div className="wrap story">
            <div className="story-images">
              <Image
                unoptimized
                src="/images/nova-DanqpSMt8KW.jpg"
                alt="ترکیب ارکیده و رز هلویی در جار نُوا"
                width="480"
                height="640"
                loading="lazy"
              />
              <Image
                unoptimized
                src="/images/nova-Dbqq1Aijbm_.jpg"
                alt="گل‌های بنفش و سفید با روبان بنفش"
                width="480"
                height="640"
                loading="lazy"
              />
            </div>
            <div className="story-text">
              <p className="eyebrow">
                <Sprig /> درباره نُوا
              </p>
              <h2>از انتخاب گل تا آخرین روبان</h2>
              <p>
                برای چه کسی گل می‌فرستید؟ از رنگ‌هایی که دوست دارد و مناسبتی که
                پیش رو دارید برایمان بگویید.
              </p>
              <p>
                در باغ گل نُوا، با توجه به سلیقه و بودجه‌ی شما از میان گل‌های تازه‌ی
                فصل انتخاب می‌کنیم. می‌توانید یکی از کارهای گالری را انتخاب کنید
                یا عکس چیدمان دلخواهتان را برای ما بفرستید.
              </p>
              <a
                className="pill dark"
                href={whatsapp()}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsApp /> مشاوره برای انتخاب گل
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="contact">
            <div>
              <p className="eyebrow">
                <Sprig /> ارتباط با نُوا
              </p>
              <h2>سفارش گل در تهران</h2>
              <p>
                برای استعلام قیمت و هماهنگی زمان تحویل، پیام بدهید یا با ما تماس
                بگیرید.
              </p>
            </div>
            <div className="contacts">
              <a href={phone}>
                <Phone size={20} /> تلفن سفارش{' '}
                <span dir="ltr">۰۹۳۸ ۶۰۶ ۳۱۶۴</span>
              </a>
              <a href={whatsapp()} target="_blank" rel="noreferrer">
                <WhatsApp /> سفارش در واتس‌اپ <ArrowUpLeft size={20} />
              </a>
              <a href={instagram} target="_blank" rel="noreferrer">
                <Instagram /> اینستاگرام{' '}
                <span dir="ltr">@nova_flower_garden</span>
              </a>
            </div>
          </div>
          <div className="footer-line">
            <Brand />
            <span>
              <MapPin size={17} /> ارسال در تهران
            </span>
            <a className="circle" href="#home" aria-label="بازگشت به بالای صفحه">
              <ArrowUp size={19} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
