cd /var/www/portfolio
git pull origin main
npm install
npm run build
echo "Deployed at $(date)"