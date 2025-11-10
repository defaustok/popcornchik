#!/bin/bash

echo "🧪 Testing CORS configuration..."
echo ""

# Test OPTIONS request (preflight)
echo "1. Testing OPTIONS preflight request:"
curl -X OPTIONS \
  -H "Origin: https://popcornchik.<domain>" \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: Content-Type" \
  -v \
  https://popcornchik-api.<domain>/api/auth/login

echo ""
echo "2. Testing actual POST request:"
curl -X POST \
  -H "Origin: https://popcornchik.<domain>" \
  -H "Content-Type: application/json" \
  -d '{"password":"test"}' \
  -v \
  https://popcornchik-api.<domain>/api/auth/login

echo ""
echo "3. Testing health endpoint:"
curl -H "Origin: https://popcornchik.<domain>" \
  -v \
  https://popcornchik-api.<domain>/api/health
