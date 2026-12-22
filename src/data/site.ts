/**
 * Every fact about the foundation that appears in more than one place.
 * Change it here and it changes across the whole site.
 */
export const site = {
  name: 'Rescue Heart Africa Foundation',
  tagline: 'Africa without extreme poverty',
  description:
    'Rescue Heart Africa Foundation is a non-profit providing food, clothing, health support, counselling and education to people living in poverty.',
  phone: { display: '+234 705 550 7255', e164: '+2347055507255' },
  bank: {
    name: 'Guaranty Trust Bank (GTBank)',
    accountName: 'Rescue Heart Africa Foundation',
    accountNumber: '0227976273',
  },

  // Not yet supplied by the foundation. Each one appears on the site
  // (contact page and footer) as soon as it is filled in here.
  email: '',
  address: '',
  registrationNumber: '',
};

export const nav = [
  { label: 'About', href: '/about/' },
  { label: 'What we do', href: '/what-we-do/' },
  { label: 'Get involved', href: '/get-involved/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

/** A WhatsApp link, optionally with the first message already written. */
export function whatsapp(message?: string) {
  const base = `https://wa.me/${site.phone.e164.slice(1)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const needs = [
  { motif: 'bowl', title: 'Food', text: 'Meals and food supplies for people who go without.' },
  { motif: 'shirt', title: 'Clothing', text: 'Donated clothes, passed on to people who need them.' },
  { motif: 'heart', title: 'Health', text: 'Support with basic health needs for people who are sick.' },
  { motif: 'talk', title: 'Counselling', text: 'Someone to listen, and to care for the whole person.' },
  { motif: 'book', title: 'Education', text: 'Learning and vocational training that opens a way forward.' },
] as const;

export const testimonials = [
  {
    quote:
      'The generosity of this organization makes it possible for my children to continue having education opportunities, food and emotional [support] after I lost my husband.',
    name: 'Itoro John',
  },
  {
    quote:
      'I joined Rescue Heart Africa Foundation to visit the special needs children at Sagamu, Ogun State. Wonderful job with those kids that need us and people from various places all over the world. I will continue to donate and volunteer for charity outreaches.',
    name: 'Dr Ngozi Otuonye',
  },
];
