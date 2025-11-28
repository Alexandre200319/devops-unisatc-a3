# -------------------------------------------------------------------------
# STAGE 1: BUILDER
# -------------------------------------------------------------------------
FROM node:22-alpine AS builder

WORKDIR /opt/app

RUN npm install -g pnpm

COPY package.json pnpm-lock.yaml ./
RUN pnpm install
COPY . .

RUN pnpm run build


# -------------------------------------------------------------------------
# STAGE 2: PRODUCTION FINAL IMAGE
# -------------------------------------------------------------------------
FROM node:22-alpine

# Set the working directory
WORKDIR /opt/app

RUN npm install -g pnpm

# Set NODE_ENV to production
ENV NODE_ENV=production

# 1. Copy dependency files
COPY package.json pnpm-lock.yaml ./

# 2. Install ONLY production dependencies
RUN pnpm install --prod

# 3. Copy essential runtime files from the builder stage:
# FIX: Copy the CONTENTS of 'dist' directly to the root '/opt/app'
# This puts compiled 'config', 'src', and 'build' folders where Strapi expects them.
COPY --from=builder /opt/app/dist ./

# Copy package.json for npm scripts
COPY package.json ./

# 4. Prepare for SQLite
RUN mkdir -p .tmp

# Set ownership to the non-root 'node' user for write permissions.
RUN chown -R node:node /opt/app

# Switch to the non-root user for security
USER node

# Expose the port the app runs on
EXPOSE 1337

# --- THE ABSOLUTE FINAL FIX ---
# Now that the files are in the root 'src' folder (from the copy above),
# we run the index.js relative to the root.
CMD ["node", "src/index.js"]
