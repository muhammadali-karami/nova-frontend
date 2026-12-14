import Image from 'next/image';
import { useState } from 'react';
import { WhatsApp } from './brand';
import { categories, phone, postLink, whatsapp, type Work } from './flowers';

export function Order({ work }: { work?: Work }) {
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [budget, setBudget] = useState('');
  const [notes, setNotes] = useState('');
  const message = [
    'سلام، برای سفارش گل از نُوا و استعلام قیمت پیام می‌دهم.',
    work ? `مدل انتخابی: ${work.title}` : category,
    work && postLink(work),
    date.trim() && `زمان تحویل: ${date.trim()}`,
    budget.trim() && `بودجه به تومان: ${budget.trim()}`,
    notes.trim(),
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="order-form">
      {work ? (
        <div className="chosen">
          <Image unoptimized alt="" src={work.image} width="62" height="66" />
          {work.title}
        </div>
      ) : (
        <label>
          نوع گل‌آرایی
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">هنوز انتخاب نکرده‌ام</option>
            {categories.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      )}
      <label>
        تاریخ و ساعت تحویل
        <input
          placeholder="مثلاً پنجشنبه ساعت ۴ عصر"
          maxLength={70}
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </label>
      <label>
        بودجه (تومان)
        <input
          inputMode="numeric"
          placeholder="مبلغ تقریبی"
          maxLength={25}
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
        />
      </label>
      <label>
        توضیحات
        <textarea
          rows={3}
          placeholder="مناسبت، رنگ دلخواه یا متن کارت"
          maxLength={500}
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
        />
      </label>
      <p className="note">
        تکمیل این موارد اختیاری است. پیام آماده را در واتس‌اپ ارسال کنید تا قیمت
        و زمان تحویل با نُوا هماهنگ شود.
      </p>
      <a
        className="pill dark"
        href={whatsapp(message)}
        target="_blank"
        rel="noreferrer"
      >
        <WhatsApp /> ادامه در واتس‌اپ
      </a>
      <a className="post" href={phone}>
        تماس با نُوا <span dir="ltr">۰۹۳۸ ۶۰۶ ۳۱۶۴</span>
      </a>
    </div>
  );
}
