/**
 *
 * CartList
 *
 */

import React from 'react';

import { Link } from 'react-router-dom';

import { TrashLine } from '../../Common/Icon/Line';

const POUND = '£';

const CartList = props => {
  const { cartItems, handleRemoveFromCart, toggleCart } = props;

  return (
    <ul className='bag-list'>
      {cartItems.map((item, index) => (
        <li key={item._id || index} className='bag-item' style={{ '--i': index }}>
          <Link
            to={`/product/${item.slug}`}
            className='bag-item__media'
            onClick={toggleCart}
            tabIndex={-1}
            aria-hidden='true'
          >
            <img
              src={item.img ? item.img : '/images/placeholder-image.png'}
              alt=''
            />
          </Link>

          <div className='bag-item__body'>
            <Link
              to={`/product/${item.slug}`}
              className='bag-item__name'
              onClick={toggleCart}
            >
              {item.name}
            </Link>
            <dl className='bag-item__meta'>
              {item.size && (
                <div>
                  <dt>Size</dt>
                  <dd>{item.size}</dd>
                </div>
              )}
              <div>
                <dt>Qty</dt>
                <dd>{item.quantity}</dd>
              </div>
            </dl>
            <p className='bag-item__price'>
              {POUND}
              {item?.totalPrice}
            </p>
          </div>

          <button
            type='button'
            className='icon-btn bag-item__remove'
            aria-label={`Remove ${item.name} from bag`}
            onClick={() => handleRemoveFromCart(item)}
          >
            <TrashLine size={18} />
          </button>
        </li>
      ))}
    </ul>
  );
};

export default CartList;
