/**
 *
 * ProductsShop
 *
 */

import React from 'react';

import { connect } from 'react-redux';

import actions from '../../actions';

import ProductList from '../../components/Store/ProductList';
import ShopToolbar from '../../components/Store/ShopToolbar';
import NotFound from '../../components/Common/NotFound';
import LoadingIndicator from '../../components/Common/LoadingIndicator';
import Pagination from '../../components/Common/Pagination';

class ProductsShop extends React.PureComponent {
  componentDidMount() {
    const slug = this.props.match.params.slug;
    this.props.filterProducts(slug);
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
    const { totalPages } = advancedFilters;
    const hasProducts = products && products.length > 0;

    return (
      <>
        <header className='page-hero'>
          <h1 className='page-hero__title display'>Shop</h1>
        </header>

        <ShopToolbar
          advancedFilters={advancedFilters}
          productCount={hasProducts ? products.length : 0}
          filterProducts={filterProducts}
        />

        {isLoading && <LoadingIndicator />}
        {hasProducts && (
          <ProductList
            products={products}
            authenticated={authenticated}
            updateWishlist={updateWishlist}
          />
        )}
        {totalPages > 1 && (
          <div className='shop__pagination'>
            <Pagination totalPages={totalPages} onPagination={filterProducts} />
          </div>
        )}
        {!isLoading && !hasProducts && <NotFound message='No products found.' />}
      </>
    );
  }
}

const mapStateToProps = state => {
  return {
    products: state.product.storeProducts,
    isLoading: state.product.isLoading,
    advancedFilters: state.product.advancedFilters,
    authenticated: state.authentication.authenticated
  };
};

export default connect(mapStateToProps, actions)(ProductsShop);
