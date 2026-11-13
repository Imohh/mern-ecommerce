/**
 *
 * CartSummary
 *
 */

import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateCartTotal, handlePayments } from '../../../containers/Cart/actions'

const POUND = '£';

const CartSummary = props => {
  const { cartTotal, cartItems } = props;
  const addresses = useSelector((state) => state.address.addresses);
  const order = useSelector((state) => state.order.order);
  const [ shippingFee, setShippingFee ] = useState(0);
  const [ newTotal, setNewTotal ] = useState(0);
  const dispatch = useDispatch();

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    // Calculate the shipping fee based on the country
    const country = addresses.length > 0 ? addresses[0].country.trim().toLowerCase() : ''; // Assuming the country is in the first address

    if (cartTotal >= 120) {
      setShippingFee(0)
    } else if (country === 'nigeria' || country === 'united kingdom') {
      setShippingFee(0)
    } else {
      setShippingFee(5 * totalQuantity)
    }


    // Calculate the total when shippingFee or cartTotal changes
    const total = shippingFee + cartTotal;
    setNewTotal(total);

    // Dispatch the action with the new total
    dispatch(updateCartTotal(total));

    dispatch(handlePayments(total))

    localStorage.setItem('shippingFee', shippingFee);
    localStorage.setItem('cartTotal', cartTotal);

  }, [shippingFee, cartItems, addresses, cartTotal, dispatch]);

  localStorage.setItem('shippingTotal', JSON.stringify(newTotal));

  return (
    <dl className='bag-summary'>
      <div className='bag-summary__row'>
        <dt>Subtotal</dt>
        <dd>{POUND}{cartTotal}</dd>
      </div>
      <div className='bag-summary__row'>
        <dt>Shipping</dt>
        <dd>{shippingFee === 0 ? 'Free' : `${POUND}${shippingFee}`}</dd>
      </div>
      <div className='bag-summary__row bag-summary__row--total'>
        <dt>Total</dt>
        <dd>{POUND}{newTotal}</dd>
      </div>
    </dl>
  );
};

export default CartSummary;