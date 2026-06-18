#!/bin/bash

# Initialize EDRPAC with sample data
echo "Initializing EDRPAC database..."

# Create .env if doesn't exist
if [ ! -f .env ]; then
    cp .env.example .env
    echo ".env file created. Please update with your settings."
fi

# Install dependencies
echo "Installing dependencies..."
npm install

echo "Setup complete! Run 'npm run dev' to start the server."
