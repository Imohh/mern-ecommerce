/**
 *
 * Page404
 *
 */

import React from 'react';

import { Link } from 'react-router-dom';

const Page404 = () => {
  return (
    <section className='page-404'>
      <p className='page-404__code'>404</p>
      <h1 className='page-404__title'>Page not found</h1>
      <p className='page-404__copy'>
        The page you are looking for was not found.
      </p>
      <Link to='/shop' className='btn btn--solid'>
        <span>Back to the shop</span>
      </Link>
    </section>
  );
};

export default Page404;
