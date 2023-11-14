# Utiliza una imagen base de Node.js versión 14 para amd64
FROM node:18-bullseye AS amd64

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de la aplicación
COPY package*.json ./

# Instala las dependencias (primero copia solo los archivos de dependencias para aprovechar la caché de Docker)
RUN npm install --only=prod

# Copia el resto de los archivos (para aprovechar la caché de Docker)
COPY . .

# Expone el puerto en el que la aplicación se ejecutará
EXPOSE 5000

# Comando para iniciar la aplicación utilizando el script de entrada
CMD ["npm", "start"]

# Utiliza una imagen base de Node.js versión 14 para arm64
FROM --platform=linux/arm64 node:18-bullseye AS arm64

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de la aplicación
COPY package*.json ./

# Instala las dependencias (primero copia solo los archivos de dependencias para aprovechar la caché de Docker)
RUN npm install --only=prod

# Copia el resto de los archivos (para aprovechar la caché de Docker)
COPY . .

# Expone el puerto en el que la aplicación se ejecutará
EXPOSE 5000

# Comando para iniciar la aplicación utilizando el script de entrada
CMD ["npm", "start"]
