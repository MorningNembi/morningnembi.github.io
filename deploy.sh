#!/bin/bash
set -e

# Restore the clean Vite template (root index.html is the deployed build output)
cp index.template.html index.html

# Build the project
npm run build

# Copy dist contents to root
cp dist/index.html ./
rm -rf assets
cp -r dist/assets ./assets
cp public/404.html ./

echo "Deployment prepared. Root index.html and assets/ now match dist/."
echo "You can now commit and push to deploy."
