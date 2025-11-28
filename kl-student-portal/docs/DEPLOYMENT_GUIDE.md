# KL Student Portal - Deployment Guide

## Pre-Deployment Checklist

### Code Quality
- [ ] All tests passing
- [ ] No console.log or debug code
- [ ] No hardcoded secrets
- [ ] Code reviewed and approved
- [ ] ESLint errors resolved

### Documentation
- [ ] README updated
- [ ] CHANGELOG updated
- [ ] API documentation updated
- [ ] Installation steps verified
- [ ] Known issues documented

### Version Management
- [ ] Version number updated
- [ ] Git tags created
- [ ] VERSION.json updated
- [ ] Release notes prepared

### Security
- [ ] Environment variables configured
- [ ] Secrets not in repository
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Input validation implemented

### Database
- [ ] Backup created
- [ ] Migrations tested
- [ ] Indexes created
- [ ] Connection string verified

## Deployment Environments

### Development
- Local development machine
- MongoDB running locally
- Hot reload enabled
- Debug mode enabled

### Staging
- Pre-production environment
- Mirrors production setup
- Full testing before production
- Database backup

### Production
- Live server
- HTTPS only
- Error logging enabled
- Performance monitoring
- Regular backups

## Backend Deployment

### Option 1: Heroku Deployment

#### Setup
```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create kl-student-portal-backend

# Set environment variables
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
heroku config:set JWT_SECRET=production_secret_key
heroku config:set NODE_ENV=production
```

#### Deploy
```bash
# Add Procfile in backend directory
echo "web: npm start" > Procfile

# Add start script to package.json
"start": "node src/index.js"

# Deploy
git push heroku main
```

### Option 2: AWS EC2 Deployment

#### Setup EC2 Instance
```bash
# SSH into instance
ssh -i key.pem ec2-user@your-instance.compute.amazonaws.com

# Install Node.js
curl -fsSL https://rpm.nodesource.com/setup_16.x | sudo bash -
sudo yum install -y nodejs

# Install MongoDB
sudo yum install -y mongodb-org
sudo systemctl start mongod

# Clone repository
git clone <repo-url>
cd kl-student-portal/backend
npm install
```

#### Environment Setup
```bash
# Create .env file
nano .env
# Add your environment variables

# Install PM2 for process management
sudo npm install -g pm2

# Start application
pm2 start src/index.js --name "kl-backend"
pm2 startup
pm2 save

# Setup Nginx as reverse proxy
sudo yum install -y nginx
sudo systemctl start nginx
```

### Option 3: Docker Deployment

#### Create Dockerfile
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000
CMD ["npm", "start"]
```

#### Deploy with Docker
```bash
# Build image
docker build -t kl-student-portal-backend .

# Run container
docker run -d -p 5000:5000 \
  -e MONGODB_URI=mongodb://... \
  -e JWT_SECRET=... \
  --name backend \
  kl-student-portal-backend
```

## Frontend Deployment

### Option 1: Vercel Deployment

#### Setup
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

#### vercel.json
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "env": {
    "REACT_APP_API_URL": "@api_url"
  }
}
```

### Option 2: Netlify Deployment

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Option 3: AWS S3 + CloudFront

```bash
# Build application
npm run build

# Upload to S3
aws s3 sync build/ s3://your-bucket-name

# Setup CloudFront distribution
# Configure custom domain
```

## Post-Deployment

### Verification Steps
```bash
# Check backend health
curl https://api.yourdomain.com/health

# Check frontend accessibility
curl https://yourdomain.com

# Verify database connection
# Test login endpoint
# Check error logs
```

### Monitoring Setup

#### Error Tracking (Sentry)
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production"
});
```

#### Logging (CloudWatch/Datadog)
```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

#### Performance Monitoring
- Google Analytics for frontend
- New Relic for backend
- Datadog for infrastructure

### Backup Strategy
```bash
# MongoDB backup
mongodump --uri mongodb+srv://user:pass@cluster --archive=backup.archive

# Restore backup
mongorestore --archive=backup.archive
```

### SSL/TLS Certificate

#### Let's Encrypt (Free)
```bash
# Install Certbot
sudo apt-get install certbot

# Generate certificate
sudo certbot certonly --standalone -d yourdomain.com

# Auto-renew
sudo systemctl enable certbot.timer
```

## Rollback Procedure

### If Deployment Fails

```bash
# Check deployment status
git log --oneline

# Rollback to previous version
git revert <commit-hash>
git push origin main

# Redeploy previous version
# For Heroku:
heroku releases
heroku rollback
```

## Performance Optimization

### Backend Optimization
- Enable gzip compression
- Implement caching strategies
- Optimize database queries
- Use connection pooling
- Implement rate limiting
- Async/await for non-blocking operations

### Frontend Optimization
- Code splitting
- Lazy loading
- Image optimization
- Minification
- Tree shaking
- CDN for static assets

### Database Optimization
- Create indexes
- Query optimization
- Connection pooling
- Sharding (if needed)
- Regular maintenance

## Production Checklist

### Before Going Live
- [ ] SSL certificate installed
- [ ] Monitoring configured
- [ ] Backup procedure tested
- [ ] Disaster recovery plan ready
- [ ] Load testing completed
- [ ] Security audit passed
- [ ] Performance benchmarks met
- [ ] Documentation complete
- [ ] Team trained on deployment
- [ ] Hotline setup for issues

### First Week Monitoring
- [ ] Monitor error rates
- [ ] Check performance metrics
- [ ] Monitor user feedback
- [ ] Verify backups working
- [ ] Review access logs
- [ ] Confirm monitoring alerts

## Troubleshooting

### Application Won't Start
```bash
# Check logs
pm2 logs

# Check port availability
netstat -an | grep 5000

# Verify environment variables
echo $MONGODB_URI
echo $JWT_SECRET
```

### Database Connection Issues
```bash
# Test connection
mongo mongodb+srv://user:pass@cluster

# Check MongoDB status
sudo systemctl status mongod

# Verify connection string format
```

### Performance Issues
- Monitor CPU and memory usage
- Check slow query logs
- Profile database queries
- Analyze frontend bundle size

---

**Last Updated:** November 28, 2025
