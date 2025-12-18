'use client';

import dynamic from 'next/dynamic';

const ContactForm = dynamic(() => import('@/components/contact-form'), {
  ssr: false,
});

export default function ContactPage() {
  return <ContactForm />;
}
