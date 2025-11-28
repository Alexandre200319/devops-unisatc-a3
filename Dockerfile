FROM node:22-alpine

WORKDIR /opt/app

RUN npm install -g pnpm

ENV NODE_ENV=production

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --prod

COPY . .

RUN pnpm build

EXPOSE 1337

CMD ["pnpm", "start"]
