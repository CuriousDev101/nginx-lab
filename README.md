# Nginx Request Map

A small interactive demo of Nginx as a reverse proxy with HTTPS, load balancing, caching and rate limiting.

    Browser -> Nginx (https://demo.test:8444) -> Node servers on 4001, 4002, 4003

## Requirements

Node.js, Nginx, mkcert and curl.

    # Ubuntu / Debian / WSL
    sudo apt update
    sudo apt install nginx nodejs mkcert libnss3-tools curl unzip

## Run

1. Add the local domain (once):

       echo "127.0.0.1 demo.test" | sudo tee -a /etc/hosts

2. From the `nginx-demo` folder:

       ./start.sh

3. Open https://demo.test:8444. Press Ctrl+C to stop.

The first run creates a certificate with mkcert.

### WSL with a Windows browser

- Add `127.0.0.1 demo.test` to `C:\Windows\System32\drivers\etc\hosts` (as administrator).
- Copy `rootCA.pem` from the folder shown by `mkcert -CAROOT` to your Windows Downloads folder.
- In an administrator PowerShell, run:

      certutil -addstore -f Root "$env:USERPROFILE\Downloads\rootCA.pem"

- Restart the browser. Never share `rootCA-key.pem`.

## Experiments

Pick one in the sidebar and press **Run experiment**.

| Experiment | What you should see | Nginx setting |
|---|---|---|
| Load balancing | Different servers answer | `upstream` |
| Failover | One server stops, the others keep answering | `max_fails`, `fail_timeout` |
| Caching | `MISS`, then `HIT` for 10 seconds | `proxy_cache` |
| Rate limiting | Some logins get `429` | `limit_req` |
| Forwarded headers | Client IP and protocol reach Node | `proxy_set_header` |
| Compression | Fewer bytes sent | `gzip` |
| Upload limit | 5 KB passes, 50 KB gets `413` | `client_max_body_size` |
| Timeout | `504` after about 3 seconds | `proxy_read_timeout` |

To restore stopped servers, press Ctrl+C and run `./start.sh` again.

## Files

| File | Purpose |
|---|---|
| `nginx.conf` | Nginx configuration |
| `server.js` | Node backend |
| `index.html` | Request map page |
| `start.sh` | Starts the certificate setup, backends and Nginx |

HTTP on port 8088 redirects to HTTPS on port 8444.

## Troubleshooting

- **Domain not found:** check the hosts file entry.
- **Certificate warning:** run `mkcert -install` and restart the browser.
- **Address already in use:** stop the earlier copy of the demo.
- **502 Bad Gateway:** all backends are down. Restart with `./start.sh`.
- **Check the config:** `nginx -p "$PWD" -c nginx.conf -t`

This is a teaching demo. The stop-server endpoint must not be used in a real app.
