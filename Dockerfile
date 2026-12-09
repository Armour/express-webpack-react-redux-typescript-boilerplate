FROM node:22-alpine

ARG PORT=3003
ENV PORT=${PORT}
ENV NODE_ENV=production

WORKDIR /usr/src/app
COPY package.json yarn.lock ./
RUN corepack enable && yarn install --frozen-lockfile

COPY . ./
RUN yarn build

EXPOSE ${PORT}

CMD ["node", "backend/server.js"]
