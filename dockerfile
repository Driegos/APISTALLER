# Utiliza una imagen base de Node.js versión 14
FROM node:14

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de la aplicación
COPY package*.json ./
COPY . .

# Copia el archivo docker-entrypoint.sh al directorio /usr/local/bin/
COPY docker-entrypoint.sh /usr/local/bin/

# Instala las dependencias
RUN npm install

# Expone el puerto en el que la aplicación se ejecutará
EXPOSE 5000

# Comando para iniciar la aplicación
CMD ["npm", "start"]
