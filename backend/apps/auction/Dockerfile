FROM node:23-alpine

WORKDIR /backend

RUN corepack enable

COPY package*.json ./
COPY yarn.lock ./

RUN yarn install --frozen-lockfile

COPY . .

RUN yarn add @css-inline/css-inline-linux-x64-musl

RUN yarn build auction
EXPOSE 3001
CMD ["yarn", "start", "auction"] 