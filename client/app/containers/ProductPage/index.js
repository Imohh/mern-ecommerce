/**
 *
 * ProductPage
 *
 */

import React from 'react';

import { connect } from 'react-redux';
import { Link } from 'react-router-dom';

import actions from '../../actions';

import LoadingIndicator from '../../components/Common/LoadingIndicator';
import NotFound from '../../components/Common/NotFound';
import ProductReviews from '../../components/Store/ProductReviews';
import SocialShare from '../../components/Store/SocialShare';
import {
  PlusLine,
  MinusLine,
  BagLine,
  ArrowLine
} from '../../components/Common/Icon/Line';

const POUND = '£';
const SIZES = ['S', 'M', 'L', 'XL'];

class ProductPage extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = { sizeError: false, activeImage: 0 };
    this.galleryRef = React.createRef();
  }

  componentDidMount() {
    const slug = this.props.match.params.slug;
    this.props.fetchStoreProduct(slug);
    this.props.fetchProductReviews(slug);
    document.body.classList.add('product-page');
  }

  componentDidUpdate(prevProps) {
    if (this.props.match.params.slug !== prevProps.match.params.slug) {
      const slug = this.props.match.params.slug;
      this.props.fetchStoreProduct(slug);
      this.props.fetchProductReviews(slug);
      this.setState({ sizeError: false, activeImage: 0 });
    }
  }

  componentWillUnmount() {
    document.body.classList.remove('product-page');
  }

  // mobile gallery: track which slide is in view for the progress dots
  onGalleryScroll = () => {
    const el = this.galleryRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index !== this.state.activeImage) this.setState({ activeImage: index });
  };

  selectSize = size => {
    this.props.productShopChange('size', size);
    this.setState({ sizeError: false });
  };

  addToBag = () => {
    const { productShopData, handleAddToCart, product } = this.props;
    if (!productShopData.size) {
      this.setState({ sizeError: true });
      return;
    }
    handleAddToCart(product);
  };

  render() {
    const {
      isLoading,
      product,
      productShopData,
      shopFormErrors,
      itemInCart,
      productShopChange,
      handleRemoveFromCart,
      addProductReview,
      reviewsSummary,
      reviews,
      reviewFormData,
      reviewChange,
      reviewFormErrors
    } = this.props;
    const { sizeError, activeImage } = this.state;

    if (isLoading) return <LoadingIndicator />;
    if (Object.keys(product).length === 0) {
      return <NotFound message='No product found.' />;
    }

    const images = [product.img, product.imgs, product.imgss].filter(Boolean);
    if (images.length === 0) images.push('/images/placeholder-image.png');

    const outOfStock = product.inventory <= 0 && !shopFormErrors['quantity'];

    return (
      <div className='pdp'>
        <nav className='breadcrumb' aria-label='Breadcrumb'>
          <Link to='/'>Home</Link>
          <span aria-hidden='true'>/</span>
          <Link to='/shop'>Shop</Link>
          {product.brand && (
            <>
              <span aria-hidden='true'>/</span>
              <Link to={`/shop/brand/${product.brand.slug}`}>
                {product.brand.name}
              </Link>
            </>
          )}
        </nav>

        <div className='pdp__layout'>
          <div className='pdp__gallery'>
            <div
              className='pdp__images'
              ref={this.galleryRef}
              onScroll={this.onGalleryScroll}
            >
              {images.map((src, i) => (
                <figure
                  className='pdp__image'
                  key={src + i}
                  style={{ '--i': i }}
                >
                  <img
                    src={src}
                    alt={i === 0 ? product.name : `${product.name}, view ${i + 1}`}
                  />
                </figure>
              ))}
            </div>
            {images.length > 1 && (
              <div className='pdp__dots' aria-hidden='true'>
                {images.map((_, i) => (
                  <span
                    key={i}
                    className={i === activeImage ? 'is-active' : undefined}
                  />
                ))}
              </div>
            )}
          </div>

          <aside className='pdp__panel'>
            <div className='pdp__sticky'>
              {product.brand && (
                <Link
                  to={`/shop/brand/${product.brand.slug}`}
                  className='eyebrow pdp__brand'
                >
                  {product.brand.name}
                </Link>
              )}
              <h1 className='pdp__name display'>{product.name}</h1>

              <div className='pdp__price-row'>
                <p className='pdp__price'>
                  {POUND}
                  {product.price}
                </p>
                <span
                  className={`stock-pill${outOfStock ? ' is-out' : ' is-in'}`}
                >
                  {outOfStock ? 'Out of stock' : 'In stock'}
                </span>
              </div>

              <div className='pdp__option'>
                <div className='pdp__option-head'>
                  <span className='pdp__label'>Size</span>
                  <a href='#size-fit' className='pdp__guide'>
                    Size guide
                  </a>
                </div>
                <div
                  className={`size-picker${sizeError ? ' has-error' : ''}`}
                  role='radiogroup'
                  aria-label='Select a size'
                >
                  {SIZES.map(size => (
                    <button
                      key={size}
                      type='button'
                      role='radio'
                      aria-checked={productShopData.size === size}
                      className={`size-picker__option${
                        productShopData.size === size ? ' is-selected' : ''
                      }`}
                      onClick={() => this.selectSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p className='field-error' aria-live='polite'>
                  {sizeError ? 'Please choose a size to continue.' : ''}
                </p>
              </div>

              <div className='pdp__option'>
                <span className='pdp__label'>Quantity</span>
                <div className='stepper'>
                  <button
                    type='button'
                    aria-label='Decrease quantity'
                    disabled={productShopData.quantity <= 1}
                    onClick={() =>
                      productShopChange('quantity', productShopData.quantity - 1)
                    }
                  >
                    <MinusLine size={16} />
                  </button>
                  <span className='stepper__value' aria-live='polite'>
                    {productShopData.quantity}
                  </span>
                  <button
                    type='button'
                    aria-label='Increase quantity'
                    disabled={product.inventory <= 0}
                    onClick={() => {
                      if (productShopData.quantity < product.inventory) {
                        productShopChange(
                          'quantity',
                          productShopData.quantity + 1
                        );
                      }
                    }}
                  >
                    <PlusLine size={16} />
                  </button>
                </div>
              </div>

              {itemInCart ? (
                <button
                  type='button'
                  className='btn btn--ghost btn--block'
                  disabled={outOfStock}
                  onClick={() => handleRemoveFromCart(product)}
                >
                  <span>Remove from bag</span>
                </button>
              ) : (
                <button
                  type='button'
                  className='btn btn--solid btn--block btn--add'
                  disabled={
                    product.quantity <= 0 && !shopFormErrors['quantity']
                  }
                  onClick={this.addToBag}
                >
                  <BagLine size={18} />
                  <span>Add to bag</span>
                </button>
              )}

              <p className='pdp__assurance'>
                Free UK shipping over {POUND}120 · Made to measure on request
              </p>

              <div className='details-list'>
                <details open>
                  <summary>Details</summary>
                  <div className='details-list__body'>
                    <p>{product.description}</p>
                  </div>
                </details>
                <details id='size-fit'>
                  <summary>Size &amp; fit</summary>
                  <div className='details-list__body'>
                    <img src='/images/cloth.webp' alt='Size chart' />
                  </div>
                </details>
                <details>
                  <summary>Shipping &amp; returns</summary>
                  <div className='details-list__body'>
                    <p>
                      Free UK shipping on orders over {POUND}120. See our{' '}
                      <Link to='/shipping'>shipping</Link> and{' '}
                      <Link to='/return'>returns</Link> policies for details.
                    </p>
                  </div>
                </details>
              </div>

              <div className='pdp__share'>
                <SocialShare product={product} />
              </div>

              <Link to='/contact' className='link-arrow pdp__custom'>
                Want it customised? Talk to our tailors <ArrowLine size={16} />
              </Link>
            </div>
          </aside>
        </div>

        <section className='pdp__reviews'>
          <ProductReviews
            reviewFormData={reviewFormData}
            reviewFormErrors={reviewFormErrors}
            reviews={reviews}
            reviewsSummary={reviewsSummary}
            reviewChange={reviewChange}
            addReview={addProductReview}
          />
        </section>
      </div>
    );
  }
}

const mapStateToProps = state => {
  const itemInCart = state.cart.cartItems.find(
    item => item._id === state.product.storeProduct._id
  )
    ? true
    : false;

  return {
    product: state.product.storeProduct,
    productShopData: state.product.productShopData,
    shopFormErrors: state.product.shopFormErrors,
    isLoading: state.product.isLoading,
    reviews: state.review.productReviews,
    reviewsSummary: state.review.reviewsSummary,
    reviewFormData: state.review.reviewFormData,
    reviewFormErrors: state.review.reviewFormErrors,
    itemInCart
  };
};

export default connect(mapStateToProps, actions)(ProductPage);
