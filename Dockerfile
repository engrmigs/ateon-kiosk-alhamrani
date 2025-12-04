# build stage
FROM node:lts-alpine3.15 as build-stage

# Install dependencies required by sharp/node-gyp
RUN apk add --no-cache \
    python3 \
    make \
    g++ \
    bash


WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm install @rollup/rollup-linux-x64-musl
RUN npm run build

# serve stage
FROM fabiocicerchia/nginx-lua:1.25.1-alpine-compat

RUN apk add nodejs --repository=http://dl-cdn.alpinelinux.org/alpine/v3.16/main
RUN apk add --update npm
RUN node --version && npm --version
RUN rm /etc/nginx/nginx.conf
COPY --from=build-stage /app/server/nginx.conf /etc/nginx/nginx.conf
COPY --from=build-stage /app/server /etc/nginx/server
COPY --from=build-stage /app/.env.dev /etc/nginx/server/.env
WORKDIR /etc/nginx/server
RUN npm install

COPY --from=build-stage /app/dist /etc/nginx/html

RUN node index.js

RUN chown -R nginx /etc/nginx
RUN chmod -R 0775 /etc/nginx
RUN chmod +x /etc/nginx/server/nginxReloader.sh



EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
