/**
 *
 * Checkout
 *
 */

import React, {useState, useEffect} from 'react';
import { Redirect, useLocation } from 'react-router-dom';
import { PaystackButton } from 'react-paystack'
import axios from 'axios'
import { EMAIL_PROVIDER } from '../../../constants';

import Button from '../../Common/Button';


const Checkout = props => {
  const { user, authenticated, handleShopping, handleCheckout, handlePayment, handlePayments, placeOrder, cartTotal, cartItems } = props;
  const publicKey = "pk_test_7114661f512e87772aefeab61d6811334b084c85"; // PAYSTACK key
  const amount = cartTotal * 100 * 750; // Remember, set in kobo!
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("")
  const [paymentSuccess, setPaymentSuccess] = useState(false)

  const location = useLocation()

  // STRIPE PAYMENT
  useEffect(() => {
    // Check to see if this is a redirect back from Checkout
    const query = new URLSearchParams(window.location.search);

    if (query.get("success") || location.pathname === '/success') {
      setMessage("Order placed! You will receive an email confirmation.");
      setPaymentSuccess(true)
      placeOrder();
      alert("Order placed! You will receive an email confirmation.")
    }

    if (query.get("canceled")) {
      setMessage(
        "Order canceled -- continue to shop around and checkout when you're ready."
      );
    }
  }, [location.pathname]);



  // Use the paymentSuccess flag to conditionally render content
  // if (paymentSuccess) {
  //   return (
  //     <div>
  //       {message}
  //       <Redirect to="/shop" />
  //     </div>
  //   );
  // }

  return (
    <div className='bag-actions'>
      {authenticated ? (
        <button
          type='button'
          className='btn btn--solid btn--block'
          onClick={() => handlePayment(user)}
        >
          <span>Place order</span>
        </button>
      ) : (
        <button
          type='button'
          className='btn btn--solid btn--block'
          onClick={() => handleCheckout()}
        >
          <span>Proceed to checkout</span>
        </button>
      )}
      <button
        type='button'
        className='btn btn--text btn--block'
        onClick={() => handleShopping()}
      >
        <span>Continue shopping</span>
      </button>
    </div>
  );
};

export default Checkout;