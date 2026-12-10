# Build: Angular rendert alle Seiten vorab zu statischem HTML (outputMode "static").
FROM node:24.15.0-alpine AS build
WORKDIR /app

COPY .npmrc package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npx ng build --configuration production \
 && node scripts/generate-sitemap.mjs dist/mircosteinau/browser \
 && node scripts/check-csp-hashes.mjs dist/mircosteinau/browser docker/nginx.conf

# Auslieferung: nur Nginx und die fertigen Dateien.
FROM nginx:1.29-alpine AS runtime
COPY --from=build /app/dist/mircosteinau/browser /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1/healthz || exit 1
