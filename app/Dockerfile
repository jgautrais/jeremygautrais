# syntax=docker/dockerfile:1

# -------------------------------------------
# Base Node image (glibc base is the most reliable for sharp prebuilts)
# -------------------------------------------
FROM node:24-bookworm-slim AS base

WORKDIR /app

# -------------------------------------------
# Install dependencies
# -------------------------------------------
FROM base AS install

COPY package.json package-lock.json* ./
RUN npm ci

# -------------------------------------------
# Local development target
# -------------------------------------------
FROM install AS local

COPY . .

EXPOSE 4321

CMD ["npm", "run", "dev"]

# -------------------------------------------
# Image variants - the slow part of the build (avif/webp/jpg encoding).
# Depends only on the illustrations and the image pipeline, so it stays cached
# until one of those changes, whatever else is edited in the project.
# -------------------------------------------
FROM install AS images

COPY scripts/build-images.mjs scripts/
COPY scripts/lib/images.mjs scripts/lib/slug.mjs scripts/lib/
COPY public/images/illustration public/images/illustration

RUN node scripts/build-images.mjs

# -------------------------------------------
# Build stage - generate the static site into dist/
# -------------------------------------------
FROM install AS build

# Contact service URL and this site's key in it (public values, set by CI).
ARG CONTACT_SITE_KEY
ARG CONTACT_URL

COPY . .

# Drop the encoded variants in place: build.mjs skips those newer than their
# source, and `cp` stamps them with the current time, so they always count as
# fresh even when the sources were checked out after the images stage was cached.
RUN --mount=type=bind,from=images,source=/app/dist/images/gallery,target=/prebuilt \
    mkdir -p dist/images && cp -r /prebuilt dist/images/gallery && npm run build

# -------------------------------------------
# Production release target with nginx
# -------------------------------------------
FROM nginx:alpine AS release

# Copy built static files
COPY --from=build /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.conf /etc/nginx/security-headers.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
