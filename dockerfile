# Utiliza una imagen base de Node.js versión 14
FROM node:14

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de la aplicación
COPY package*.json ./

# Instala las dependencias (primero copia solo los archivos de dependencias para aprovechar la caché de Docker)
RUN npm install --only=prod

# Copia el resto de los archivos (para aprovechar la caché de Docker)
COPY . .

# Copia el script de entrada al directorio /usr/src/app/
COPY docker-entrypoint.sh /usr/local/bin/

# Expone el puerto en el que la aplicación se ejecutará
EXPOSE 5000

# Comando para iniciar la aplicación utilizando el script de entrada
CMD ["/usr/src/app/docker-entrypoint.sh", "node", "app.js"]
