import React, { Fragment, lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';

import 'materialize-css';
import './sass/global';

import { BodyContentLoader, FooterContentLoader, HeaderContentLoader } from 'components/ContentLoader';
import Footer from 'components/Footer';
import Header from 'components/Header';

const HomePage = lazy(() => import(/* webpackChunkName: "home-page" */ 'pages/HomePage'));
const NotFoundPage = lazy(() => import(/* webpackChunkName: "not-found-page" */ 'pages/NotFoundPage'));
const ParallaxPage = lazy(() => import(/* webpackChunkName: "parallax-page" */ 'pages/ParallaxPage'));
const ReactPage = lazy(() => import(/* webpackChunkName: "react-page" */ 'pages/ReactPage'));

export default (
  <Fragment>
    <Suspense fallback={<HeaderContentLoader />}>
      <Header />
    </Suspense>
    <Suspense fallback={<BodyContentLoader />}>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/react' element={<ReactPage />} />
        <Route path='/parallax' element={<ParallaxPage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </Suspense>
    <Suspense fallback={<FooterContentLoader />}>
      <Footer />
    </Suspense>
  </Fragment>
);
