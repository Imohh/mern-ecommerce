/*
 *
 * Customer
 *
 */

import React from 'react';

import { Switch, Route } from 'react-router-dom';

import AccountMenu from '../AccountMenu';
import Page404 from '../../Common/Page404';

import { isProviderAllowed } from '../../../utils/app';
import Account from '../../../containers/Account';
import AccountSecurity from '../../../containers/AccountSecurity';
import Address from '../../../containers/Address';
import Order from '../../../containers/Order';
import Wishlist from '../../../containers/WishList';

const Customer = props => {
  const { user } = props;

  return (
    <div className='dashboard'>
      <AccountMenu {...props} />
      <div className='dashboard__content panel-body'>
            <Switch>
              <Route exact path='/dashboard' component={Account} />
              {!isProviderAllowed(user.provider) && (
                <Route path='/dashboard/security' component={AccountSecurity} />
              )}
              <Route path='/dashboard/address' component={Address} />
              <Route path='/dashboard/orders' component={Order} />
              <Route path='/dashboard/wishlist' component={Wishlist} />
              <Route path='*' component={Page404} />
            </Switch>
      </div>
    </div>
  );
};

export default Customer;
