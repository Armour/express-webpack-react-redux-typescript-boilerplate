import React, { useEffect } from 'react';
import { Translation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';

import Dropdown from 'components/Dropdown';

const styles = require('./header.scss');

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const dropdownList = ['parallax'];

  const checkActive = (urls: string[]) =>
    urls.some((url) => pathname === `/${url}`) ? 'active' : '';

  useEffect(() => {
    if (typeof M !== 'undefined' && M.Sidenav) {
      const elems = document.querySelectorAll('.sidenav');
      M.Sidenav.init(elems);
    }
  }, []);

  return (
    <Translation ns='common'>
      {(t) => (
        <div>
          <nav>
            <div className='nav-wrapper'>
              <div className='container'>
                <Link className='brand-logo' to='/'>
                  <img className={styles.logo} alt='logo' src={require('./assets/images/logo.png')} />
                </Link>
                <a href='#' data-target='nav-mobile' className='sidenav-trigger'>
                  <i className='material-icons'>menu</i>
                </a>
                <ul id='nav-desktop' className='right hide-on-med-and-down'>
                  <li className={checkActive(['react'])} key='react'>
                    <Link to='/react'>{t('header.react')}</Link>
                  </li>
                  <li className={checkActive(dropdownList)} key='materialize'>
                    <a className='dropdown-button' href='#' data-target='header-dropdown-desktop'>
                      {t('header.dropdown')}
                      <i className='material-icons right'>arrow_drop_down</i>
                    </a>
                  </li>
                  <li className={checkActive(['404'])} key='404'>
                    <Link to='/404'>{t('header.notfound')}</Link>
                  </li>
                  <Dropdown id='header-dropdown-desktop' dropdownLists={dropdownList} />
                </ul>
              </div>
            </div>
          </nav>
          <ul id='nav-mobile' className='sidenav'>
            <li className={checkActive(['react'])} key='react'>
              <Link to='/react'>{t('header.react')}</Link>
            </li>
            <li className={checkActive(dropdownList)} key='materialize'>
              <a className='dropdown-button' href='#' data-target='header-dropdown-mobile'>
                {t('header.dropdown')}
                <i className='material-icons right'>arrow_drop_down</i>
              </a>
            </li>
            <li className={checkActive(['404'])} key='404'>
              <Link to='/404'>{t('header.notfound')}</Link>
            </li>
            <Dropdown id='header-dropdown-mobile' dropdownLists={dropdownList} />
          </ul>
        </div>
      )}
    </Translation>
  );
};

export default Header;
