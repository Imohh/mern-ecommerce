/**
 *
 * Navigation
 *
 */

import React from 'react';

import { connect } from 'react-redux';
import { Link, NavLink, withRouter } from 'react-router-dom';
import Autosuggest from 'react-autosuggest';
import AutosuggestHighlightMatch from 'autosuggest-highlight/match';
import AutosuggestHighlightParse from 'autosuggest-highlight/parse';

import actions from '../../actions';

import {
  SearchLine,
  UserLine,
  HeartLine,
  BagLine,
  MenuLine,
  CloseLine,
  ArrowLine
} from '../../components/Common/Icon/Line';
import logo from '../../images/logo.png';
import man from '../../images/man.png';
import woman from '../../images/woman.png';
import Menu from '../NavigationMenu';
import Cart from '../Cart';

const POUND = '£';

const PRIMARY_LINKS = [
  { name: 'Shop', to: '/shop' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' }
];

const FEATURED_LINKS = [
  { name: 'Female aso-oke suits', to: '/shop/brand/aso-oke' },
  { name: 'Sheikh agbada & cap', to: '/shop/brand/agbada' },
  { name: "D' men dem collection", to: '/shop' },
  { name: 'Matching family fits', to: '/shop' }
];

class Navigation extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      isMegaOpen: false,
      isSearchOpen: false,
      isHidden: false,
      isScrolled: false
    };
    this.lastScrollY = 0;
    this.ticking = false;
  }

  componentDidMount() {
    this.props.fetchStoreBrands();
    this.props.fetchStoreCategories();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    document.addEventListener('keydown', this.onKeyDown);
  }

  componentDidUpdate(prevProps, prevState) {
    // close transient panels whenever the route changes
    if (prevProps.location.pathname !== this.props.location.pathname) {
      this.setState({ isMegaOpen: false, isSearchOpen: false });
    }

    const overlayOpen =
      this.state.isSearchOpen || this.props.isCartOpen || this.props.isMenuOpen;
    document.body.classList.toggle('has-overlay', overlayOpen);

    if (!prevState.isSearchOpen && this.state.isSearchOpen) {
      // wait for the overlay transition to start before focusing
      setTimeout(() => {
        const input = document.querySelector('.search-overlay input');
        if (input) input.focus();
      }, 120);
    }
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.onScroll);
    document.removeEventListener('keydown', this.onKeyDown);
    document.body.classList.remove('has-overlay');
  }

  onScroll = () => {
    if (this.ticking) return;
    this.ticking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY;
      const goingDown = y > this.lastScrollY;
      this.setState({
        isScrolled: y > 8,
        // only hide once we're past the header and not while a panel is open
        isHidden: goingDown && y > 160 && !this.state.isMegaOpen
      });
      this.lastScrollY = y;
      this.ticking = false;
    });
  };

  onKeyDown = e => {
    if (e.key !== 'Escape') return;
    if (this.state.isSearchOpen || this.state.isMegaOpen) {
      this.setState({ isSearchOpen: false, isMegaOpen: false });
    }
    if (this.props.isCartOpen) this.props.toggleCart();
    if (this.props.isMenuOpen) this.props.toggleMenu();
  };

  toggleMega = () => {
    this.setState(prev => ({ isMegaOpen: !prev.isMegaOpen }));
  };

  closeMega = () => this.setState({ isMegaOpen: false });

  openSearch = () => this.setState({ isSearchOpen: true, isMegaOpen: false });

  closeSearch = () => this.setState({ isSearchOpen: false });

  toggleMenu() {
    this.props.fetchStoreCategories();
    this.props.toggleMenu();
  }

  getSuggestionValue(suggestion) {
    return suggestion.name;
  }

  renderSuggestion(suggestion, { query }) {
    const matches = AutosuggestHighlightMatch(suggestion.name, query);
    const parts = AutosuggestHighlightParse(suggestion.name, matches);

    return (
      <div className='suggestion'>
        <img
          className='suggestion__image'
          alt=''
          src={suggestion.img ? suggestion.img : '/images/placeholder-image.png'}
        />
        <div className='suggestion__body'>
          <span className='suggestion__name'>
            {parts.map((part, index) => (
              <span
                key={index}
                className={part.highlight ? 'suggestion__match' : undefined}
              >
                {part.text}
              </span>
            ))}
          </span>
          <span className='suggestion__price'>
            {POUND}
            {suggestion.price}
          </span>
        </div>
        <ArrowLine size={18} className='suggestion__arrow' />
      </div>
    );
  }

  render() {
    const {
      history,
      authenticated,
      cartItems,
      brands,
      signOut,
      isMenuOpen,
      isCartOpen,
      toggleCart,
      toggleMenu,
      searchValue,
      suggestions,
      onSearch,
      onSuggestionsFetchRequested,
      onSuggestionsClearRequested
    } = this.props;

    const { isMegaOpen, isSearchOpen, isHidden, isScrolled } = this.state;
    const cartCount = cartItems.length;

    const inputProps = {
      placeholder: 'Search agbada, kaftan, aso-oke…',
      value: searchValue,
      'aria-label': 'Search products',
      onChange: (_, { newValue }) => {
        onSearch(newValue);
      }
    };

    const headerClass = [
      'site-header',
      isHidden ? 'is-hidden' : '',
      isScrolled ? 'is-scrolled' : '',
      isMegaOpen ? 'is-mega-open' : ''
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <>
        <div className='announcement'>
          <p>Free shipping on orders over £120 in the UK</p>
        </div>

        <header className={headerClass}>
          <div className='site-header__inner'>
            <div className='site-header__left'>
              <button
                type='button'
                className='icon-btn site-header__menu-btn'
                aria-label='Open menu'
                aria-expanded={isMenuOpen}
                onClick={() => this.toggleMenu()}
              >
                <MenuLine />
              </button>

              <nav className='primary-nav' aria-label='Primary'>
                <button
                  type='button'
                  className={`primary-nav__link primary-nav__trigger${
                    isMegaOpen ? ' is-active' : ''
                  }`}
                  aria-expanded={isMegaOpen}
                  aria-controls='mega-menu'
                  onClick={this.toggleMega}
                >
                  Collections
                  <span className='primary-nav__caret' aria-hidden='true' />
                </button>
                {PRIMARY_LINKS.map(link => (
                  <NavLink
                    key={link.name}
                    to={link.to}
                    className='primary-nav__link'
                    activeClassName='is-active'
                  >
                    {link.name}
                  </NavLink>
                ))}
              </nav>
            </div>

            <Link to='/' className='site-header__logo' aria-label='Eminence home'>
              <img src={logo} alt='Eminence' />
            </Link>

            <div className='site-header__actions'>
              <button
                type='button'
                className='icon-btn'
                aria-label='Search'
                onClick={this.openSearch}
              >
                <SearchLine />
              </button>

              <div className='account-menu'>
                <Link
                  to={authenticated ? '/dashboard' : '/login'}
                  className='icon-btn'
                  aria-label={authenticated ? 'Your account' : 'Sign in'}
                >
                  <UserLine />
                </Link>
                <div className='account-menu__panel' role='menu'>
                  {authenticated ? (
                    <>
                      <Link role='menuitem' to='/dashboard'>
                        Dashboard
                      </Link>
                      <Link role='menuitem' to='/dashboard/orders'>
                        Orders
                      </Link>
                      <button role='menuitem' type='button' onClick={signOut}>
                        Sign out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link role='menuitem' to='/login'>
                        Sign in
                      </Link>
                      <Link role='menuitem' to='/register'>
                        Create account
                      </Link>
                    </>
                  )}
                </div>
              </div>

              <Link
                to={authenticated ? '/dashboard/wishlist' : '/login'}
                className='icon-btn hide-mobile'
                aria-label='Wishlist'
              >
                <HeartLine />
              </Link>

              <button
                type='button'
                className='icon-btn bag-btn'
                aria-label={
                  cartCount > 0
                    ? `Bag, ${cartCount} item${cartCount > 1 ? 's' : ''}`
                    : 'Bag, empty'
                }
                onClick={toggleCart}
              >
                <BagLine />
                {cartCount > 0 && (
                  <span className='bag-btn__count' key={cartCount}>
                    {cartCount >= 99 ? '99+' : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* COLLECTIONS MEGA MENU */}
          <div
            id='mega-menu'
            className={`mega-menu${isMegaOpen ? ' is-open' : ''}`}
            aria-hidden={!isMegaOpen}
          >
            <div className='mega-menu__inner'>
              <div className='mega-menu__col'>
                <p className='eyebrow'>All categories</p>
                <ul className='mega-menu__list'>
                  {brands.map((brand, index) => (
                    <li key={brand.slug} style={{ '--i': index }}>
                      <Link
                        to={`/shop/brand/${brand.slug}`}
                        onClick={this.closeMega}
                        tabIndex={isMegaOpen ? 0 : -1}
                      >
                        {brand.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className='mega-menu__col'>
                <p className='eyebrow'>Featured</p>
                <ul className='mega-menu__list'>
                  {FEATURED_LINKS.map((link, index) => (
                    <li key={link.name} style={{ '--i': index }}>
                      <Link
                        to={link.to}
                        onClick={this.closeMega}
                        tabIndex={isMegaOpen ? 0 : -1}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to='/shop/brand/aso-oke'
                className='mega-menu__feature'
                onClick={this.closeMega}
                tabIndex={isMegaOpen ? 0 : -1}
              >
                <span className='mega-menu__image'>
                  <img src={woman} alt='Woman in aso-oke' />
                </span>
                <span className='mega-menu__caption'>Female aso-oke suits</span>
              </Link>
              <Link
                to='/shop/brand/agbada'
                className='mega-menu__feature'
                onClick={this.closeMega}
                tabIndex={isMegaOpen ? 0 : -1}
              >
                <span className='mega-menu__image'>
                  <img src={man} alt='Man in agbada' />
                </span>
                <span className='mega-menu__caption'>Sheikh agbada & cap</span>
              </Link>
            </div>
          </div>
        </header>

        <div
          className={`scrim${isMegaOpen ? ' is-visible' : ''}`}
          onClick={this.closeMega}
          aria-hidden='true'
        />

        {/* SEARCH OVERLAY */}
        <div
          className={`search-overlay${isSearchOpen ? ' is-open' : ''}`}
          role='dialog'
          aria-modal='true'
          aria-label='Search'
          aria-hidden={!isSearchOpen}
        >
          <div className='search-overlay__inner'>
            <div className='search-overlay__top'>
              <p className='eyebrow'>Search</p>
              <button
                type='button'
                className='icon-btn'
                aria-label='Close search'
                onClick={this.closeSearch}
              >
                <CloseLine />
              </button>
            </div>
            <div className='search-overlay__field'>
              <SearchLine size={34} />
              <Autosuggest
                suggestions={suggestions}
                onSuggestionsFetchRequested={onSuggestionsFetchRequested}
                onSuggestionsClearRequested={onSuggestionsClearRequested}
                getSuggestionValue={this.getSuggestionValue}
                renderSuggestion={this.renderSuggestion}
                inputProps={inputProps}
                onSuggestionSelected={(_, item) => {
                  this.closeSearch();
                  history.push(`/product/${item.suggestion.slug}`);
                }}
              />
            </div>
            <div className='search-overlay__hints'>
              <span>Popular:</span>
              {['agbada', 'kaftan', 'aso-oke', 'senator'].map(term => (
                <button
                  key={term}
                  type='button'
                  className='chip'
                  onClick={() => onSearch(term)}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CART DRAWER */}
        <div
          className={`drawer drawer--right${isCartOpen ? ' is-open' : ''}`}
          aria-hidden={!isCartOpen}
        >
          <div className='drawer__panel' role='dialog' aria-label='Shopping bag'>
            <Cart />
          </div>
          <div className='drawer__backdrop' onClick={toggleCart} />
        </div>

        {/* MOBILE MENU DRAWER */}
        <div
          className={`drawer drawer--left${isMenuOpen ? ' is-open' : ''}`}
          aria-hidden={!isMenuOpen}
        >
          <div className='drawer__panel' role='dialog' aria-label='Menu'>
            <Menu brands={brands} onSearch={this.openSearch} />
          </div>
          <div className='drawer__backdrop' onClick={toggleMenu} />
        </div>
      </>
    );
  }
}

const mapStateToProps = state => {
  return {
    isMenuOpen: state.navigation.isMenuOpen,
    isCartOpen: state.navigation.isCartOpen,
    isBrandOpen: state.navigation.isBrandOpen,
    cartItems: state.cart.cartItems,
    brands: state.brand.storeBrands,
    categories: state.category.storeCategories,
    authenticated: state.authentication.authenticated,
    user: state.account.user,
    searchValue: state.navigation.searchValue,
    suggestions: state.navigation.searchSuggestions
  };
};

export default connect(mapStateToProps, actions)(withRouter(Navigation));
