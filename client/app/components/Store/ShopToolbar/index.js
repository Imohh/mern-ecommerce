/**
 *
 * ShopToolbar
 * Result count + sort, shared by every product listing.
 *
 */

import React from 'react';

import { sortOptions } from '../../../utils/store';

const ShopToolbar = ({ advancedFilters = {}, productCount = 0, filterProducts }) => {
  const { count = 0, order = 0 } = advancedFilters;
  const total = count || productCount;

  return (
    <div className='shop-toolbar'>
      <p className='shop-toolbar__count'>
        <strong>{total}</strong> {total === 1 ? 'piece' : 'pieces'}
      </p>
      {filterProducts && (
        <div className='shop-toolbar__sort' role='group' aria-label='Sort by'>
          <span className='shop-toolbar__label'>Sort</span>
          {sortOptions.map(option => (
            <button
              key={option.value}
              type='button'
              className={`chip${order === option.value ? ' is-active' : ''}`}
              aria-pressed={order === option.value}
              onClick={() => filterProducts('sorting', option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ShopToolbar;
