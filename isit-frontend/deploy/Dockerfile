FROM node:22

RUN apt-get update && apt-get upgrade -y

RUN apt-get install nginx -y
RUN rm -f /etc/nginx/sites-enabled/default
COPY /deploy/nginx.conf /etc/nginx/sites-enabled/nginx.conf

WORKDIR /front

COPY package*.json ./

RUN npm i

COPY . .

RUN npm run build

RUN cp -rf /front/.next /usr/share/nginx/html

# Expose the default nginx port
EXPOSE 80
EXPOSE 3000

CMD ["sh", "-c", "nginx && npm start"]
