# Primera etapa: instala las dependencias
FROM node:24-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f AS dependencias
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

# Segunda etapa: lo que se publica, sin npm
FROM node:24-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f
# Trae los arreglos que Alpine ya publicó y la imagen base todavía no tiene
RUN apk upgrade --no-cache
RUN rm -rf /usr/local/lib/node_modules /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /opt/yarn*
WORKDIR /app
COPY --from=dependencias /app/node_modules ./node_modules
COPY . .
USER node
CMD ["node", "api/servidor.js"]
