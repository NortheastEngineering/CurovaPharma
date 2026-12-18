# Hosting Curova Pharma on Windows Server (IIS)

The site is static: the server only serves the `dist/` folder. No Node needed on the server.

## One-time server setup (PowerShell as Administrator)
1. Install IIS:
   `Install-WindowsFeature Web-Server, Web-Static-Content, Web-Stat-Compression, Web-Dyn-Compression -IncludeManagementTools`
2. Install the **URL Rewrite** module (https://www.iis.net/downloads/microsoft/url-rewrite). Required for `web.config`.
3. Create the site folder `C:\inetpub\curovapharma` and in IIS Manager add a website:
   name `CurovaPharma`, physical path above, binding HTTP port 80, host name `www.curovapharma.com` (use the real domain).
4. Open ports 80 and 443 in Windows Firewall and on the router/cloud firewall.

## Deploy / update (on your PC, or on the server if Node 20+ is installed)
```
.\deploy\deploy.ps1 -Target 'C:\inetpub\curovapharma'
```
If building on your PC, copy the contents of `dist\` to the server folder instead (RDP, shared folder, or `robocopy`).

## Domain + HTTPS
1. Point DNS: an `A` record for `@` and `www` to the server's public IP.
2. Get a free certificate with **win-acme** (https://www.win-acme.com): run `wacs.exe`, choose the IIS site, it installs and auto-renews the certificate.
3. In `public/web.config` set the `HTTPS redirect` rule to `enabled="true"`, then redeploy.

## Before going live
- Replace `https://www.curovapharma.com` with the real domain in `src/components/Seo.jsx`, `index.html`, `public/robots.txt`, `public/sitemap.xml`.
- Replace the `EDIT:` placeholders (prices, contacts, address, WhatsApp number).
- Submit the sitemap in Google Search Console.
