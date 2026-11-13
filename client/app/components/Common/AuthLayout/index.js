/**
 *
 * AuthLayout
 * Split editorial layout shared by login and signup.
 *
 */

import React from 'react';

const AuthLayout = ({ image, quote, eyebrow, title, subtitle, children }) => (
  <div className='auth'>
    <div className='auth__media'>
      <img src={image} alt='' />
      {quote && (
        <blockquote className='auth__quote'>
          <p className='serif'>{quote}</p>
          <cite>Eminence by GTX</cite>
        </blockquote>
      )}
    </div>
    <div className='auth__panel'>
      <div className='auth__inner'>
        {eyebrow && <p className='eyebrow auth__eyebrow'>{eyebrow}</p>}
        <h1 className='auth__title display'>{title}</h1>
        {subtitle && <p className='auth__subtitle'>{subtitle}</p>}
        {children}
      </div>
    </div>
  </div>
);

export default AuthLayout;
