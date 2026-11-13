/**
 *
 * Footer
 *
 */

import React from 'react';

import { Link } from 'react-router-dom';

import Newsletter from '../../../containers/Newsletter';
import {
  InstagramLine,
  FacebookLine,
  WhatsappLine,
  MailLine
} from '../Icon/Line';

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { name: 'All products', to: '/shop' },
      { name: 'Agbada', to: '/shop/brand/agbada' },
      { name: 'Kaftan', to: '/shop/brand/kaftan' },
      { name: 'Aso-oke', to: '/shop/brand/aso-oke' }
    ]
  },
  {
    title: 'Information',
    links: [
      { name: 'Our story', to: '/about' },
      { name: 'FAQs', to: '/faq' },
      { name: 'Legal', to: '/legal' },
      { name: 'Track an order', to: '/track-orders' }
    ]
  },
  {
    title: 'Help',
    links: [
      { name: 'Contact us', to: '/contact' },
      { name: 'Returns & exchanges', to: '/return' },
      { name: 'Payment options', to: '/payment' },
      { name: 'Shipping', to: '/shipping' }
    ]
  }
];

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com/eminencebygtx',
    Icon: InstagramLine
  },
  { label: 'Facebook', href: 'https://facebook.com/eminence', Icon: FacebookLine },
  { label: 'WhatsApp', href: 'https://wa.me/+447759962526', Icon: WhatsappLine },
  { label: 'Email', href: '/contact', Icon: MailLine, internal: true }
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className='site-footer'>
      <div className='site-footer__top'>
        <div className='site-footer__intro'>
          <h2 className='site-footer__headline'>Proudly African</h2>
          <p className='site-footer__copy'>
            Eminence by GTX is a leader in the field of trendy, customised
            African and international attire.
          </p>
          <p className='site-footer__copy'>
            Sign up for new arrivals and offers.
          </p>
          <div className='site-footer__newsletter'>
            <Newsletter />
          </div>
        </div>

        <div className='site-footer__columns'>
          {COLUMNS.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className='site-footer__col-title'>{col.title}</h3>
              <ul>
                {col.links.map(link => (
                  <li key={link.name}>
                    <Link to={link.to} className='underline-link'>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className='site-footer__bar'>
        <ul className='site-footer__socials'>
          {SOCIALS.map(({ label, href, Icon, internal }) => (
            <li key={label}>
              {internal ? (
                <Link to={href} aria-label={label}>
                  <Icon size={20} />
                </Link>
              ) : (
                <a
                  href={href}
                  target='_blank'
                  rel='noreferrer noopener'
                  aria-label={label}
                >
                  <Icon size={20} />
                </a>
              )}
            </li>
          ))}
        </ul>
        <p className='site-footer__legal'>
          © {year} Eminence by GTX. All rights reserved · Built by{' '}
          <a
            href='https://instagram.com/oprime.ng'
            target='_blank'
            rel='noreferrer noopener'
          >
            Oprime Tech
          </a>
        </p>
        <p className='site-footer__pay'>Visa · Mastercard · Amex · Paystack</p>
      </div>
    </footer>
  );
};

export default Footer;
