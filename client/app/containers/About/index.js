/**
 *
 * About
 *
 */

import React from 'react';

import { Link } from 'react-router-dom';

import Reveal from '../../components/Common/Reveal';

import heroImage from '../../images/20230903_015023.jpg';
import agbadaImage from '../Homepage/assets/20230831_045126.jpg';
import asoOkeImage from '../Homepage/assets/slider.jpg';

// NOTE: this copy only states what the site already says about the brand.
// Replace it with the real Eminence by GTX story (founder, when and where it
// started) when you have it.

const CATEGORIES = [
  { name: 'Agbada', to: '/shop/brand/agbada' },
  { name: 'Kaftan', to: '/shop/brand/kaftan' },
  { name: 'Senator', to: '/shop/brand/senator' },
  { name: 'Aso-oke', to: '/shop/brand/aso-oke' },
  { name: 'Suits', to: '/shop/brand/suit' }
];

const About = () => {
  return (
    <div className='info-page'>
      <div className='info-hero'>
        <img src={heroImage} alt='Man in a black embroidered agbada' />
      </div>

      <section className='info-section info-intro'>
        <h1 className='info-title'>About Eminence by GTX</h1>
        <div className='info-copy'>
          <p className='info-lead'>
            Eminence by GTX makes trendy, customised African and international
            attire.
          </p>
          <p>
            From agbada and kaftan to senator, aso-oke and tailored suits, our
            pieces are made for the moments that matter: weddings, celebrations,
            Sunday service and everyday wear. Many are made to order, so they fit
            the way they should.
          </p>
          <p>
            We are proudly African. We ship free within the UK on orders over
            £120, and deliver internationally.
          </p>
        </div>
      </section>

      <section className='info-section'>
        <div className='info-pair'>
          <Reveal variant='fade' className='info-pair__image'>
            <img
              src={agbadaImage}
              alt='Black agbada with white embroidery'
              loading='lazy'
            />
          </Reveal>
          <Reveal variant='fade' className='info-pair__image' delay={120}>
            <img
              src={asoOkeImage}
              alt='Couple in matching aso-oke'
              loading='lazy'
            />
          </Reveal>
        </div>
      </section>

      <section className='info-section info-split'>
        <div>
          <h2 className='info-heading'>Custom orders</h2>
          <p>
            Have something specific in mind, a colour, a fabric or matching
            outfits for the family? Tell us what you need and we will make it
            for you.
          </p>
          <Link to='/contact' className='home-link'>
            Start a custom order
          </Link>
        </div>
        <div>
          <h2 className='info-heading'>Shop by category</h2>
          <ul className='info-links'>
            {CATEGORIES.map(category => (
              <li key={category.name}>
                <Link to={category.to}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default About;
