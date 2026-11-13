/**
 *
 * AccountMenu
 * Dashboard navigation: vertical list on desktop, swipeable tabs on mobile.
 *
 */

import React from 'react';

import { NavLink } from 'react-router-dom';

const AccountMenu = props => {
  const { user, links } = props;

  const isAllowed = link => {
    if (!link.provider) return true;
    const userProvider = user.provider ?? '';
    if (!userProvider) return true;
    return link.provider.includes(userProvider);
  };

  const greeting = user.firstName ? `Hello, ${user.firstName}` : 'Your account';

  return (
    <aside className='dash-nav'>
      <div className='dash-nav__head'>
        <p className='eyebrow'>Dashboard</p>
        <p className='dash-nav__greeting display'>{greeting}</p>
      </div>
      <nav aria-label='Dashboard'>
        <ul className='dash-nav__list'>
          {links.filter(isAllowed).map((link, index) => {
            const PREFIX = link.prefix ? link.prefix : '';
            return (
              <li key={index} style={{ '--i': index }}>
                <NavLink
                  to={PREFIX + link.to}
                  activeClassName='is-active'
                  exact
                  className='dash-nav__link'
                >
                  {link.name}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default AccountMenu;
