/**
 *
 * BrandsShop
 *
 */

import React from 'react';

import { connect } from 'react-redux';

import actions from '../../actions';

import ProductList from '../../components/Store/ProductList';
import ShopToolbar from '../../components/Store/ShopToolbar';
import NotFound from '../../components/Common/NotFound';
import LoadingIndicator from '../../components/Common/LoadingIndicator';

import agbada from './images/agbada.png';
import kaftan from './images/kaftan.png';
import eshiki from './images/eshiki.png';
import suit from './images/suit.png';
import senator from './images/senator.png';
import asooke from './images/asooke.JPG';

const BACKGROUNDS = {
  agbada,
  kaftan,
  eshiki,
  senator,
  'aso-oke': asooke,
  suit
};

const humanize = slug => (slug || '').replace(/-/g, ' ');

class BrandsShop extends React.PureComponent {
  componentDidMount() {
    const slug = this.props.match.params.slug;
    this.props.fetchBrandProducts(slug);
  }

  componentDidUpdate(prevProps) {
    if (this.props.match.params.slug !== prevProps.match.params.slug) {
      const slug = this.props.match.params.slug;
      this.props.fetchBrandProducts(slug);
    }
  }

  render() {
    const {
      products,
      isLoading,
      authenticated,
      updateWishlist,
      advancedFilters,
      filterProducts
    } = this.props;
    const slug = this.props.match.params.slug;
    const name = humanize(slug);
    const background = BACKGROUNDS[slug] || suit;

    return (
      <>
        <header className='brand-hero' key={slug}>
          <div
            className='brand-hero__bg'
            style={{ backgroundImage: `url(${background})` }}
            aria-hidden='true'
          />
          <div className='brand-hero__content'>
            <p className='eyebrow eyebrow--light'>Collection</p>
            <h1 className='brand-hero__title display'>{name}</h1>
            <p className='brand-hero__copy'>
              African <span className='serif'>{name}</span> styles for men and
              women — modern cuts, with simple or intricate embroidery made to
              your taste.
            </p>
          </div>
        </header>

        <ShopToolbar
          advancedFilters={advancedFilters}
          productCount={products.length}
          filterProducts={filterProducts}
        />

        {isLoading ? (
          <LoadingIndicator />
        ) : products.length > 0 ? (
          <ProductList
            products={products}
            authenticated={authenticated}
            updateWishlist={updateWishlist}
          />
        ) : (
          <NotFound message='No products found in this collection yet.' />
        )}
      </>
    );
  }
}

const mapStateToProps = state => {
  return {
    products: state.product.storeProducts,
    isLoading: state.product.isLoading,
    authenticated: state.authentication.authenticated,
    advancedFilters: state.product.advancedFilters
  };
};

export default connect(mapStateToProps, actions)(BrandsShop);
