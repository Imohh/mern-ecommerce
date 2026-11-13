/**
 *
 * NavigationMenu
 * Mobile menu drawer content.
 *
 */

import React from 'react';

import { connect } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';

import actions from '../../actions';

import {
  CloseLine,
  SearchLine,
  InstagramLine,
  FacebookLine,
  WhatsappLine
} from '../../components/Common/Icon/Line';

const MAIN_LINKS = [
  { name: 'Shop all', to: '/shop' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' },
  { name: 'FAQ', to: '/faq' }
];

class NavigationMenu extends React.PureComponent {
  render() {
    const { toggleMenu, brands, signOut, authenticated, onSearch } = this.props;

    const close = () => toggleMenu();

    return (
      <div className='menu-drawer'>
        <div className='drawer__header'>
          <p className='eyebrow'>Menu</p>
          <button
            type='button'
            className='icon-btn'
            aria-label='Close menu'
            onClick={close}
          >
            <CloseLine />
          </button>
        </div>

        <div className='menu-drawer__body'>
          <button
            type='button'
            className='menu-drawer__search'
            onClick={() => {
              close();
              if (onSearch) onSearch();
            }}
          >
            <SearchLine size={18} />
            <span>Search products</span>
          </button>

          <nav aria-label='Main'>
            <ul className='menu-drawer__primary'>
              {MAIN_LINKS.map((link, index) => (
                <li key={link.name} style={{ '--i': index }}>
                  <NavLink
                    to={link.to}
                    exact
                    activeClassName='is-active'
                    onClick={close}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {brands.length > 0 && (
            <nav aria-label='Collections'>
              <p className='eyebrow'>Collections</p>
              <ul className='menu-drawer__secondary'>
                {brands.map((brand, index) => (
                  <li key={brand.slug} style={{ '--i': index + 4 }}>
                    <NavLink
                      to={`/shop/brand/${brand.slug}`}
                      activeClassName='is-active'
                      exact
                      onClick={close}
                    >
                      {brand.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className='menu-drawer__account'>
            <p className='eyebrow'>Account</p>
            <ul className='menu-drawer__secondary'>
              {authenticated ? (
                <>
                  <li>
                    <Link to='/dashboard' onClick={close}>
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link to='/dashboard/wishlist' onClick={close}>
                      Wishlist
                    </Link>
                  </li>
                  <li>
                    <button
                      type='button'
                      onClick={() => {
                        close();
                        signOut();
                      }}
                    >
                      Sign out
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to='/login' onClick={close}>
                      Sign in
                    </Link>
                  </li>
                  <li>
                    <Link to='/register' onClick={close}>
                      Create account
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className='menu-drawer__footer'>
          <a
            href='https://instagram.com/eminencebygtx'
            target='_blank'
            rel='noreferrer noopener'
            aria-label='Instagram'
          >
            <InstagramLine />
          </a>
          <a
            href='https://facebook.com/eminence'
            target='_blank'
            rel='noreferrer noopener'
            aria-label='Facebook'
          >
            <FacebookLine />
          </a>
          <a
            href='https://wa.me/+447759962526'
            target='_blank'
            rel='noreferrer noopener'
            aria-label='WhatsApp'
          >
            <WhatsappLine />
          </a>
        </div>
      </div>
    );
  }
}

const mapStateToProps = state => {
  return {
    isMenuOpen: state.navigation.isMenuOpen,
    categories: state.category.storeCategories,
    brands: state.brand.storeBrands,
    authenticated: state.authentication.authenticated
  };
};

export default connect(mapStateToProps, actions)(NavigationMenu);
