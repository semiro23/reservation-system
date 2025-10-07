# Deployment Guide

## Production Deployment Options

---

## Option 1: Deploy to Heroku + Vercel

### Backend (Heroku)

1. **Install Heroku CLI**
```bash
curl https://cli-assets.heroku.com/install.sh | sh
```

2. **Login to Heroku**
```bash
heroku login
```

3. **Create Heroku App**
```bash
cd backend
heroku create your-hotel-api
```

4. **Set Environment Variables**
```bash
heroku config:set MONGO_URI="your-mongodb-atlas-uri"
heroku config:set JWT_SECRET="your-secret-key"
heroku config:set NODE_ENV="production"
```

5. **Deploy**
```bash
git init
git add .
git commit -m "Deploy backend"
git push heroku main
```

### Frontend (Vercel)

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Update API URL**
Edit `frontend/src/services/api.js`:
```javascript
const API_URL = process.env.VITE_API_URL || "https://your-hotel-api.herokuapp.com/api";
```

3. **Deploy**
```bash
cd frontend
vercel --prod
```

4. **Set Environment Variable**
In Vercel dashboard, add:
```
VITE_API_URL=https://your-hotel-api.herokuapp.com/api
```

---

## Option 2: Deploy to Railway

### Backend + Frontend on Railway

1. **Create Railway Account**
- Go to https://railway.app
- Sign up with GitHub

2. **Deploy Backend**
- Click "New Project" → "Deploy from GitHub"
- Select your repository
- Add environment variables:
  - `MONGO_URI`
  - `JWT_SECRET`
  - `PORT=5000`

3. **Deploy Frontend**
- Create another service
- Set build command: `cd frontend && npm install && npm run build`
- Set start command: `cd frontend && npm run preview`
- Add environment variable:
  - `VITE_API_URL=https://your-backend.railway.app/api`

---

## Option 3: VPS Deployment (DigitalOcean, AWS, etc.)

### 1. Setup Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org
sudo systemctl start mongod
sudo systemctl enable mongod

# Install Nginx
sudo apt install -y nginx

# Install PM2
sudo npm install -g pm2
```

### 2. Clone and Setup Application

```bash
cd /var/www
git clone https://github.com/yourusername/hreservation.git
cd hreservation

# Backend setup
cd backend
npm install
cp .env.example .env
nano .env  # Configure environment

# Frontend setup
cd ../frontend
npm install
npm run build
```

### 3. Configure PM2 for Backend

```bash
cd /var/www/hreservation/backend
pm2 start server.js --name hotel-api
pm2 save
pm2 startup
```

### 4. Configure Nginx

Create `/etc/nginx/sites-available/hotel-reservation`:

```nginx
# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/hreservation/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/hotel-reservation /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 5. Setup SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com -d api.yourdomain.com
```

---

## Option 4: Docker Deployment

### 1. Create Dockerfile for Backend

`backend/Dockerfile`:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
```

### 2. Create Dockerfile for Frontend

`frontend/Dockerfile`:
```dockerfile
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### 3. Create docker-compose.yml

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:6
    volumes:
      - mongo-data:/data/db
    environment:
      MONGO_INITDB_DATABASE: hotel-reservation

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      MONGO_URI: mongodb://mongodb:27017/hotel-reservation
      JWT_SECRET: ${JWT_SECRET}
    depends_on:
      - mongodb

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongo-data:
```

### 4. Deploy with Docker

```bash
docker-compose up -d
```

---

## MongoDB Atlas Setup (Recommended for Production)

1. **Create Account**
- Go to https://www.mongodb.com/cloud/atlas
- Sign up for free tier

2. **Create Cluster**
- Choose cloud provider and region
- Select M0 (free tier)

3. **Setup Database Access**
- Create database user
- Set username and password

4. **Setup Network Access**
- Add IP address (0.0.0.0/0 for all, or specific IPs)

5. **Get Connection String**
- Click "Connect" → "Connect your application"
- Copy connection string
- Replace `<password>` with your password

6. **Update Environment Variables**
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hotel-reservation?retryWrites=true&w=majority
```

---

## Environment Variables Checklist

### Backend
```env
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-super-secret-key-min-32-chars
PORT=5000
NODE_ENV=production
```

### Frontend
```env
VITE_API_URL=https://your-backend-url.com/api
```

---

## Post-Deployment Checklist

- [ ] Backend is accessible
- [ ] Frontend is accessible
- [ ] Database connection works
- [ ] User registration works
- [ ] User login works
- [ ] Hotels are loading
- [ ] Bookings can be created
- [ ] Wishlist works
- [ ] Reviews can be submitted
- [ ] Admin panel accessible
- [ ] SSL certificate installed (HTTPS)
- [ ] CORS configured correctly
- [ ] Environment variables set
- [ ] Database backups configured
- [ ] Monitoring setup (optional)

---

## Monitoring & Maintenance

### PM2 Monitoring
```bash
pm2 monit
pm2 logs hotel-api
```

### Database Backups
```bash
# MongoDB backup
mongodump --uri="your-mongodb-uri" --out=/backups/$(date +%Y%m%d)

# Restore
mongorestore --uri="your-mongodb-uri" /backups/20231201
```

### Update Application
```bash
cd /var/www/hreservation
git pull
cd backend && npm install
cd ../frontend && npm install && npm run build
pm2 restart hotel-api
```

---

## Security Recommendations

1. **Use strong JWT_SECRET** (min 32 characters)
2. **Enable HTTPS** (Let's Encrypt)
3. **Restrict MongoDB access** (IP whitelist)
4. **Use environment variables** (never commit secrets)
5. **Enable rate limiting** (add express-rate-limit)
6. **Sanitize user inputs** (already using express-validator)
7. **Keep dependencies updated** (`npm audit fix`)
8. **Setup firewall** (UFW on Ubuntu)

---

## Performance Optimization

1. **Enable gzip compression** (Nginx)
2. **Add caching headers** (Nginx)
3. **Use CDN for static assets** (Cloudflare)
4. **Database indexing** (already configured)
5. **Image optimization** (compress images)
6. **Enable HTTP/2** (Nginx)

---

## Troubleshooting Deployment

### Backend Issues
- Check logs: `pm2 logs hotel-api`
- Verify environment variables
- Test MongoDB connection
- Check firewall rules

### Frontend Issues
- Verify API URL is correct
- Check CORS configuration
- Clear browser cache
- Check Nginx configuration

### Database Issues
- Verify connection string
- Check IP whitelist (MongoDB Atlas)
- Test connection: `mongosh "your-uri"`

---

## Support & Resources

- **MongoDB Atlas**: https://docs.atlas.mongodb.com
- **Heroku Docs**: https://devcenter.heroku.com
- **Vercel Docs**: https://vercel.com/docs
- **Nginx Docs**: https://nginx.org/en/docs
- **PM2 Docs**: https://pm2.keymetrics.io/docs

---

**Your application is ready for production! 🚀**
