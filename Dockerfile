FROM registry.seduc.ce.gov.br/dockerhub/library/node:24.13 AS build
WORKDIR /build
ARG ENV=dev
RUN echo "env: $ENV"
ADD package*.json ./
RUN npm install
COPY . .
RUN npm run build:$ENV

FROM cgr.dev/chainguard/nginx:latest
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /build/dist/pee-site-front/browser /usr/share/nginx/html
EXPOSE 8080
