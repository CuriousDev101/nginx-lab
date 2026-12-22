#!/usr/bin/env bash
cd "$(dirname "$0")" || exit 1
getent hosts demo.test >/dev/null || { echo 'First run: echo "127.0.0.1 demo.test" | sudo tee -a /etc/hosts'; exit 1; }
if [ ! -f certs/demo.pem ]; then
  mkcert -install
  mkcert -cert-file certs/demo.pem -key-file certs/demo-key.pem demo.test || exit 1
fi
trap 'kill $(jobs -p) 2>/dev/null' EXIT
for p in 4001 4002 4003; do PORT=$p node server.js & done
echo "Open https://demo.test:8444  (Ctrl+C to stop)"
nginx -p "$PWD" -c nginx.conf
