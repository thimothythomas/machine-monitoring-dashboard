#!/bin/bash

# Machine Monitoring Dashboard - API Test Script
echo "🏭 Testing Machine Monitoring Dashboard API"
echo "=============================================="

BASE_URL="http://localhost:3001/api"

echo
echo "1. 🔐 Testing Authentication - Login"
echo "------------------------------------"

# Login and get JWT token
LOGIN_RESPONSE=$(curl -s -X POST ${BASE_URL}/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@company.com","password":"password123"}')

echo "Response: $LOGIN_RESPONSE"

# Extract JWT token (using jq if available, otherwise manual parsing)
if command -v jq &> /dev/null; then
    TOKEN=$(echo $LOGIN_RESPONSE | jq -r '.access_token')
else
    TOKEN=$(echo $LOGIN_RESPONSE | sed -n 's/.*"access_token":"\([^"]*\)".*/\1/p')
fi

echo "JWT Token: $TOKEN"

echo
echo "2. 📊 Testing Machine Endpoints"
echo "-------------------------------"

echo
echo "2a. Get All Machines:"
curl -s -X GET ${BASE_URL}/machines \
  -H "Authorization: Bearer $TOKEN" | head -c 500
echo "..."

echo
echo
echo "2b. Get Specific Machine (ID: 1):"
curl -s -X GET ${BASE_URL}/machines/1 \
  -H "Authorization: Bearer $TOKEN"

echo
echo
echo "2c. Update Machine (ID: 1) - Increase Temperature:"
curl -s -X POST ${BASE_URL}/machines/1/update \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"temperature":85,"status":"Running"}'

echo
echo
echo "2d. Verify Update - Get Machine 1 Again:"
curl -s -X GET ${BASE_URL}/machines/1 \
  -H "Authorization: Bearer $TOKEN"

echo
echo
echo "3. 🛡️ Testing Protected Route Without Token:"
echo "--------------------------------------------"
curl -s -X GET ${BASE_URL}/machines

echo
echo
echo "✅ API Tests Complete!"
echo "📝 Check the server logs for WebSocket activity (automatic temperature updates every 5 seconds)"
echo
echo "🌐 WebSocket Test (using browser or Socket.IO client):"
echo "   Connect to: ws://localhost:3001"
echo "   Events: 'machines-data', 'temperature-update', 'machine-updated'"