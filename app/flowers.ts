export const instagram = 'https://www.instagram.com/nova_flower_garden/';
export const phone = 'tel:+989386063164';
export function whatsapp(
  text = 'سلام، برای انتخاب و سفارش گل از نُوا راهنمایی می‌خواستم.',
) {
  return `https://wa.me/989386063164?text=${encodeURIComponent(text)}`;
}

export const categories = ['سبد و باکس گل', 'دسته گل', 'جار و گلدان'] as const;
export type Category = (typeof categories)[number];

export type Work = {
  title: string;
  category: Category;
  image: string;
  post?: string;
  colors: string;
};

function arrangement(
  post: string,
  title: string,
  category: Category,
  colors: string,
): Work {
  return { post, title, category, colors, image: `/images/nova-${post}.jpg` };
}

export const works: Work[] = [
  arrangement(
    'Db8fEkeNuFo',
    'سبد رز صورتی با مروارید',
    'سبد و باکس گل',
    'صورتی، هلویی و زرد',
  ),
  arrangement('DcJWyAxt3Ba', 'جار ارکیده سفید', 'جار و گلدان', 'سفید و سبز'),
  arrangement(
    'DbLZBw3jaMI',
    'چیدمان سرخ و صورتی',
    'جار و گلدان',
    'قرمز، زرشکی و صورتی',
  ),
  arrangement(
    'Da-np_RDcl2',
    'سبد گل آبی و کرم',
    'سبد و باکس گل',
    'آبی، یاسی و کرم',
  ),
  {
    title: 'دسته گل بنفش و سفید',
    category: 'دسته گل',
    colors: 'بنفش، سفید و سبز',
    image: '/images/b95e4d087a935dfa.jpg',
  },
  arrangement(
    'DanqpSMt8KW',
    'جار ارکیده و رز هلویی',
    'جار و گلدان',
    'صورتی، بنفش و هلویی',
  ),
  arrangement(
    'DbDxBP6DT2n',
    'باکس گل آبی و سفید',
    'سبد و باکس گل',
    'آبی و سفید',
  ),
  arrangement(
    'Dbqq1Aijbm_',
    'جار گل بنفش و سفید',
    'جار و گلدان',
    'بنفش، یاسی و سفید',
  ),
  arrangement(
    'DbYlN-nDdVE',
    'گل‌های بنفش در گلدان طلایی',
    'جار و گلدان',
    'بنفش و یاسی',
  ),
  arrangement(
    'Da41AkPDYWm',
    'جار ارکیده و گل‌های صورتی',
    'جار و گلدان',
    'صورتی و سرخابی',
  ),
  arrangement(
    'Dax8Y3atg3L',
    'پرنده بهشتی در گلدان آبی',
    'جار و گلدان',
    'نارنجی، آبی و بنفش',
  ),
];

export function postLink(work: Work) {
  return work.post ? `${instagram}p/${work.post}/` : undefined;
}
