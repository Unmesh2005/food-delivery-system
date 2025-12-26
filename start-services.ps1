$env:RESTAURANT_SERVICE_URL="http://localhost:4001"
$env:DELIVERY_SERVICE_URL="http://localhost:4003"

Write-Host "Starting Restaurant Service on Port 4001..."
Start-Process -NoNewWindow -FilePath "node" -ArgumentList "restaurant-service/server.js"

Write-Host "Starting Delivery Service on Port 4003..."
Start-Process -NoNewWindow -FilePath "node" -ArgumentList "delivery-service/server.js"

Write-Host "Starting Order Service on Port 4002..."
Start-Process -NoNewWindow -FilePath "node" -ArgumentList "order-service/server.js"

Write-Host "All services started!"
