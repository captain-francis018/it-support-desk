
# ==========================================
# STAGE 1 : Construction de l'application React
# ==========================================

FROM node:22-alpine AS build

WORKDIR /app

# Copier les fichiers de dépendances
COPY frontend-react/package*.json ./

# Installer les dépendances
RUN npm ci

# Copier le code source React
COPY frontend-react/ ./

# Compiler l'application pour la production
RUN npm run build


# ==========================================
# STAGE 2 : Serveur web Nginx
# ==========================================

FROM nginx:1.28-alpine

# Copier uniquement les fichiers compilés de React
COPY --from=build /app/dist/ /usr/share/nginx/html/

# Copier la configuration Nginx
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
