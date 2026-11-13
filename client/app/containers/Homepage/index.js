/**
 *
 * Homepage
 *
 */

import React from 'react';

import { connect } from 'react-redux';
import { Link } from 'react-router-dom';

import actions from '../../actions';

import Newsletter from '../Newsletter';
import ProductList from '../../components/Store/ProductList';
import NotFound from '../../components/Common/NotFound';
import Reveal from '../../components/Common/Reveal';
import { CloseLine } from '../../components/Common/Icon/Line';

import popupImage from './assets/20230901_030546.jpg';
import heroLeft from './assets/20230901_065504.jpg';
import heroRight from './assets/20230903_015006.jpg';
import agbadaTile from './assets/20230831_045126.jpg';
import kaftanTile from './assets/20230903_015047.jpg';
import asoOkeFeature from './assets/slider.jpg';

const POPUP_KEY = 'lastModalDisplayDate';
const POPUP_INTERVAL = 20 * 24 * 60 * 60 * 1000; // 20 days

const BESTSELLERS = [
  { name: 'Agbada', to: '/shop/brand/agbada', img: agbadaTile },
  { name: 'Kaftan', to: '/shop/brand/kaftan', img: kaftanTile }
];

class Homepage extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = { modalState: false };
  }

  componentDidMount() {
    const slug = this.props.match.params.slug;
    this.props.filterProducts(slug);
    this.checkShowModal();
  }

  componentDidUpdate(_, prevState) {
    if (prevState.modalState !== this.state.modalState) {
      document.body.classList.toggle('has-overlay', this.state.modalState);
    }
  }

  componentWillUnmount() {
    clearTimeout(this.popupTimer);
    document.body.classList.remove('has-overlay');
  }

  checkShowModal = () => {
    try {
      const last = localStorage.getItem(POPUP_KEY);
      const due = !last || Date.now() - Date.parse(last) >= POPUP_INTERVAL;
      if (due) {
        localStorage.setItem(POPUP_KEY, new Date().toISOString());
        this.popupTimer = setTimeout(
          () => this.setState({ modalState: true }),
          4000
        );
      }
    } catch (e) {
      // storage unavailable (private mode): skip the popup
    }
  };

  closeModal = () => {
    clearTimeout(this.popupTimer);
    this.setState({ modalState: false });
  };

  render() {
    const { products, isLoading, authenticated, updateWishlist } = this.props;
    const { modalState } = this.state;

    const displayProducts =
      products && products.length > 0 ? products.slice(0, 8) : [];

    return (
      <div className='home'>
        {/* HERO: photography first, the brand's own words */}
        <section className='home-hero'>
          <div className='home-hero__images'>
            <img
              src={heroLeft}
              alt='Man in a black embroidered agbada and green fila'
            />
            <img
              src={heroRight}
              alt='Man in a tailored black three-piece suit'
              className='home-hero__second'
            />
          </div>
          <div className='home-hero__text'>
            <p className='home-hero__kicker'>Custom made African prints</p>
            <h1 className='home-hero__title'>
              Explore a world of beautiful African attire, tailored for you.
            </h1>
            <Link to='/shop' className='home-link home-link--light'>
              Shop now
            </Link>
          </div>
        </section>

        {/* OUR BESTSELLERS */}
        <section className='home-section'>
          <h2 className='home-heading'>Our bestsellers</h2>
          <div className='home-pair'>
            {BESTSELLERS.map(item => (
              <Reveal key={item.name} variant='fade' className='home-tile'>
                <Link to={item.to} className='home-tile__link'>
                  <span className='home-tile__image'>
                    <img src={item.img} alt='' loading='lazy' />
                  </span>
                  <span className='home-tile__label'>
                    <span>{item.name}</span>
                    <span className='home-tile__cta'>Shop now</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ALWAYS FLY 24/7, 365 */}
        <section className='home-section'>
          <div className='home-section__head'>
            <h2 className='home-heading'>Always fly 24/7, 365</h2>
            <Link to='/shop' className='home-link'>
              View more
            </Link>
          </div>

          {isLoading && displayProducts.length === 0 ? (
            <div className='product-grid'>
              {Array.from({ length: 4 }).map((_, i) => (
                <div className='product-card' key={i}>
                  <div className='product-card__media skeleton' />
                </div>
              ))}
            </div>
          ) : displayProducts.length > 0 ? (
            <ProductList
              products={displayProducts}
              authenticated={authenticated}
              updateWishlist={updateWishlist}
            />
          ) : (
            <NotFound message='No products found.' />
          )}
        </section>

        {/* ASO-OKE EXTRAVAGANZA */}
        <section className='home-feature'>
          <Reveal variant='fade' className='home-feature__image'>
            <img
              src={asoOkeFeature}
              alt='Couple dressed in matching aso-oke'
              loading='lazy'
            />
          </Reveal>
          <div className='home-feature__text'>
            <h2 className='home-feature__title'>Aso-oke extravaganza</h2>
            <p>
              Shop different custom pieces with our colourful collection of
              aso-oke fabrics.
            </p>
            <Link to='/shop/brand/aso-oke' className='home-link home-link--light'>
              See more
            </Link>
          </div>
        </section>

        {/* NEWSLETTER POPUP */}
        <div
          className={`popup${modalState ? ' is-open' : ''}`}
          role='dialog'
          aria-modal='true'
          aria-labelledby='popup-title'
          aria-hidden={!modalState}
        >
          <div className='popup__backdrop' onClick={this.closeModal} />
          <div className='popup__card'>
            <button
              type='button'
              className='icon-btn popup__close'
              aria-label='Close'
              onClick={this.closeModal}
            >
              <CloseLine />
            </button>
            <div className='popup__media'>
              <img src={popupImage} alt='' />
            </div>
            <div className='popup__body'>
              <p className='popup__brand'>eminencebygtx</p>
              <h2 id='popup-title' className='popup__title'>
                Unlock 10% off your first order
              </h2>
              <p className='popup__copy'>
                Sign up for an instant discount, plus early access to new
                products, sales and more.
              </p>
              <Newsletter />
              <p className='popup__fine'>
                By signing up you agree to receive email marketing.
              </p>
            </div>
          </div>
        </div>
      </div>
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

export default connect(mapStateToProps, actions)(Homepage);
