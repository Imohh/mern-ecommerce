/**
 *
 * ProductList
 *
 */

import React from 'react';

import { Link } from 'react-router-dom';

import AddToWishList from '../AddToWishList';
import Reveal from '../../Common/Reveal';

const POUND = '£';
const PLACEHOLDER = '/images/placeholder-image.png';

const ProductCard = ({ product, index, authenticated, updateWishlist }) => {
  const primary = product.img || PLACEHOLDER;
  // products can carry a second shot in `imgs`; crossfade to it on hover
  const secondary = product.imgs && product.imgs !== primary ? product.imgs : null;
  const soldOut = typeof product.quantity === 'number' && product.quantity <= 0;

  return (
    <Reveal
      as='article'
      className={`product-card${secondary ? ' has-alt' : ''}`}
      delay={(index % 4) * 90}
    >
      <div className='product-card__wish'>
        <AddToWishList
          id={product._id}
          liked={product?.isLiked ?? false}
          enabled={authenticated}
          updateWishlist={updateWishlist}
          authenticated={authenticated}
        />
      </div>

      <Link to={`/product/${product.slug}`} className='product-card__link'>
        <div className='product-card__media'>
          <img
            className='product-card__img'
            src={primary}
            alt={product.name}
            loading='lazy'
          />
          {secondary && (
            <img
              className='product-card__img product-card__img--alt'
              src={secondary}
              alt=''
              loading='lazy'
              aria-hidden='true'
            />
          )}
          {soldOut && <span className='product-card__tag'>Sold out</span>}
          <span className='product-card__cta'>View piece</span>
        </div>

        <div className='product-card__info'>
          <h3 className='product-card__name'>{product.name}</h3>
          <p className='product-card__price'>
            {POUND}
            {product.price}
          </p>
        </div>
      </Link>
    </Reveal>
  );
};

const ProductList = props => {
  const { products, updateWishlist, authenticated } = props;

  return (
    <div className='product-grid'>
      {products.map((product, index) => (
        <ProductCard
          key={product._id || index}
          product={product}
          index={index}
          authenticated={authenticated}
          updateWishlist={updateWishlist}
        />
      ))}
    </div>
  );
};

export default ProductList;
