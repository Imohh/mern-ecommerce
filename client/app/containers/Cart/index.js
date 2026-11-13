/*
 *
 * Cart
 * Bag drawer content.
 *
 */

import React from 'react';

import { connect } from 'react-redux';
import { Link } from 'react-router-dom';

import actions from '../../actions';

import CartList from '../../components/Store/CartList';
import CartSummary from '../../components/Store/CartSummary';
import Checkout from '../../components/Store/Checkout';
import { BagLine, CloseLine } from '../../components/Common/Icon/Line';

const POUND = '£';
const FREE_SHIPPING_THRESHOLD = 120;

class Cart extends React.PureComponent {
  componentDidMount() {
    if (this.props.authenticated) {
      this.props.fetchAddresses();
    }
  }

  render() {
    const {
      cartItems,
      cartTotal,
      toggleCart,
      handleShopping,
      handleCheckout,
      handlePayment,
      handlePayments,
      handleRemoveFromCart,
      placeOrder,
      authenticated,
      addresses,
      order,
      user
    } = this.props;

    const count = cartItems.reduce((n, item) => n + (item.quantity || 1), 0);
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - cartTotal);
    const progress = Math.min(100, (cartTotal / FREE_SHIPPING_THRESHOLD) * 100);

    return (
      <div className='bag'>
        <div className='drawer__header'>
          <p className='bag__title'>
            Your bag <span className='bag__count'>({count})</span>
          </p>
          <button
            type='button'
            className='icon-btn'
            aria-label='Close bag'
            onClick={toggleCart}
          >
            <CloseLine />
          </button>
        </div>

        {cartItems.length > 0 ? (
          <>
            <div className='bag__shipping'>
              <p>
                {remaining > 0 ? (
                  <>
                    You're{' '}
                    <strong>
                      {POUND}
                      {remaining.toFixed(2)}
                    </strong>{' '}
                    away from free UK shipping
                  </>
                ) : (
                  <>You've unlocked free UK shipping</>
                )}
              </p>
              <div className='progress' aria-hidden='true'>
                <span style={{ transform: `scaleX(${progress / 100})` }} />
              </div>
            </div>

            <div className='bag__body'>
              <CartList
                toggleCart={toggleCart}
                cartItems={cartItems}
                handleRemoveFromCart={handleRemoveFromCart}
              />
            </div>

            <div className='bag__footer'>
              <CartSummary
                addresses={addresses}
                cartTotal={cartTotal}
                cartItems={cartItems}
                order={order}
              />
              <Checkout
                handleShopping={handleShopping}
                handleCheckout={handleCheckout}
                placeOrder={placeOrder}
                authenticated={authenticated}
                cartTotal={cartTotal}
                cartItems={cartItems}
                handlePayment={handlePayment}
                handlePayments={handlePayments}
                user={user}
              />
            </div>
          </>
        ) : (
          <div className='bag__empty'>
            <span className='bag__empty-icon'>
              <BagLine size={40} />
            </span>
            <p className='bag__empty-title display'>Your bag is empty</p>
            <p className='bag__empty-copy'>
              Pieces you add will wait for you here.
            </p>
            <Link to='/shop' className='btn btn--solid' onClick={toggleCart}>
              <span>Start shopping</span>
            </Link>
          </div>
        )}
      </div>
    );
  }
}

const mapStateToProps = state => {
  return {
    isCartOpen: state.navigation.isCartOpen,
    cartItems: state.cart.cartItems,
    cartTotal: state.cart.cartTotal,
    authenticated: state.authentication.authenticated,
    user: state.account.user
  };
};

export default connect(mapStateToProps, actions)(Cart);
