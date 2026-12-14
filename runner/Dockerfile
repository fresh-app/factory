FROM node:26.15.0-bookworm
RUN apt-get update && apt-get install -y bash curl git jq sudo unzip
RUN echo 'node ALL=(ALL) NOPASSWD: ALL' >> /etc/sudoers
# Node.js 25+ no longer ships Corepack, so install it from npm.
RUN npm install --global --force corepack@latest
RUN corepack enable
RUN corepack install --global pnpm@latest
ENV PNPM_HOME="/pnpm-bin"
ENV PATH="/pnpm-bin/bin:${PATH}"
RUN mkdir /pnpm-bin && chown node:node /pnpm-bin
USER node
WORKDIR /workspace
RUN pnpm install --global http-server