# express-webpack-react-redux-typescript-boilerplate

[![CI](https://github.com/Armour/express-webpack-react-redux-typescript-boilerplate/actions/workflows/ci.yml/badge.svg)](https://github.com/Armour/express-webpack-react-redux-typescript-boilerplate/actions/workflows/ci.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat)](http://makeapullrequest.com)
[![Tested with jest](https://img.shields.io/badge/tested_with-jest-99424f.svg)](https://jestjs.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Template from jarvis](https://img.shields.io/badge/Hi-Jarvis-ff69b4.svg)](https://github.com/Armour/Jarvis)

## Example

* [Demo Page](https://express-react-typescript-seven.vercel.app/) - contains classic todo list, async server call, and 404 page with random [moe images](https://github.com/Armour/express-webpack-react-redux-typescript-boilerplate/tree/master/frontend/src/pages/NotFoundPage/assets/images). (Support multi-language, currently English, Chinese, and Japanese)

  ![Home Page](https://user-images.githubusercontent.com/5276065/44188928-402d7800-a0d5-11e8-8445-0c0dece815c2.png)

  ![React Page](https://user-images.githubusercontent.com/5276065/44188929-402d7800-a0d5-11e8-8580-f9a330765f6a.png)

  ![404 Page](https://user-images.githubusercontent.com/5276065/44188930-402d7800-a0d5-11e8-919c-a4baa2c969ab.png)

## Stack

* [x] [yarn](https://github.com/yarnpkg/yarn) - dependency manager
* [x] [express 4](http://expressjs.com/) - Node.js web framework for backend (with optional PostgreSQL + Redis and built-in in-memory fallback for zero-config dev/demos)
* [x] [postgresql](https://www.postgresql.org/) - advanced open source database
* [x] [materialize](http://materializecss.com/) - a modern responsive front-end framework based on Material Design
* [x] [sass](https://github.com/sass/sass) (Dart Sass) - CSS pre-processor
* [x] [postcss](https://github.com/postcss/postcss) - CSS post-processor
* [x] [css-modules](https://github.com/css-modules/css-modules) - scoped/local CSS
* [x] [typescript 5](https://www.typescriptlang.org/) - typed superset of JavaScript
* [x] [webpack 5](https://github.com/webpack/webpack) - module bundler with filesystem caching
* [x] [webpack-dev-server 5](https://github.com/webpack/webpack-dev-server) - development server with React Fast Refresh
* [x] [babel 7](https://babeljs.io/) - JavaScript/TypeScript compiler
* [x] [react 18](https://react.dev/) - UI library
* [x] [react-router 6](https://reactrouter.com/) - declarative routing for React
* [x] [redux toolkit](https://redux-toolkit.js.org/) + [react-redux 9](https://react-redux.js.org/) - official Redux state management with slices & `createAsyncThunk`
* [x] [react-i18next 15](https://react.i18next.com/) - internationalization (`en`, `zh`, `jp`)
* [x] [eslint 9](https://eslint.org/) + `typescript-eslint` - unified JS/TS linting
* [x] [jest 29](https://jestjs.io/) + [React Testing Library](https://testing-library.com/) + [Supertest](https://github.com/ladjs/supertest) - frontend & backend testing
* [x] [husky 9](https://github.com/typicode/husky) + [commitlint](https://commitlint.js.org/) - git hooks
* [x] [GitHub Actions](https://github.com/features/actions) - CI for typecheck, lint, test, and production build
* [x] [Vercel](https://vercel.com/) (`vercel.json` + `/api/index.js`) & [Docker](https://github.com/docker/docker) - deployment ready

## How to run the sample code

### Prerequisite

* `yarn` or `npm`
* (optional) `docker` with `docker-compose`

### Quickest way

The easiest way to run the example project is to use `docker-compose`:

```bash
docker-compose up --build
```

that's it :)

You can also follow instructions below if you want to customize it.

### Install project dependencies

Go to project root directory:

```bash
yarn install
```

If you find permission problem when trying to install yarn globally, check [this](https://github.com/yarnpkg/yarn/issues/1060#issuecomment-268160528) out.

### Setup database and session store

You can either

* setup `postgresql` and `redis` using docker images:

```bash
docker-compose up -d postgres redis
```

or

* maintain it by yourself, if so, make sure you set the right config in `backend/config.json`.

### Build & Run

On development (with hot reload):

```bash
yarn dev
```

On production (with [terser](https://github.com/terser-js/terser) and other optimazitions):

```bash
yarn prod
```

## Profile assets bundle

Thanks to [webpack-bundle-analyzer](https://github.com/webpack-contrib/webpack-bundle-analyzer), assets bundle can be analyzed and optimized through [DLL Plugin](https://webpack.js.org/plugins/dll-plugin/).

```bash
yarn profile
```

## Run test

```bash
yarn test
```

## Code coverage

```bash
yarn coverage
```

## Deployment

Every push on master branch will trigger [Github Actions](.github/main.workflow) for heroku deployment.

## Contributing

See [CONTRIBUTING.md](https://github.com/Armour/express-webpack-react-redux-typescript-boilerplate/blob/master/.github/CONTRIBUTING.md)

## License

[MIT License](https://github.com/Armour/express-webpack-react-redux-typescript-boilerplate/blob/master/LICENSE)
