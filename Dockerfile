# Use the latest Node LTS as the build environment
FROM node:18-alpine AS builder

WORKDIR /app

# Install dependencies (use package.json and yarn.lock/npm-lock.json for caching)
COPY package.json yarn.lock* package-lock.json* ./
RUN if [ -f yarn.lock ]; then yarn install --frozen-lockfile; else npm ci; fi

# Copy the rest of the source code
COPY . .

# Build the React app for production
RUN if [ -f yarn.lock ]; then yarn build; else npm run build; fi

# Use a lightweight web server for the final image
FROM nginx:1.25-alpine

# Copy built assets from builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom nginx config for SPA routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]