# Deploying the Magallanes website and Magi

The system has four parts:

| Part | What it is | Where it runs now |
|---|---|---|
| Website | The React site in `src/`, built with `npm run build` into `dist/` | Vercel (free): https://magallanes-lgu.vercel.app |
| Chat server | `server/index.js`, the Express server between the site and Dialogflow | Render (free): https://magallanes-chat-6881.onrender.com (health check: `/api/health`) |
| Database | Supabase: content, downloadable forms, chatbot responses, chat logs and admin accounts | Supabase project `tayoismpxxedyyepaodf` |
| Chatbot agent | Dialogflow ES agent | Google Cloud project `web-chatbot-m9uv` |

The database and the chatbot agent stay where they are whichever host runs the website and the chat server.

The website and the chat server can run on Vercel and Render (sections 1 to 5) or on the LGU's own server and
domain (section 6). Either way, deploy the chat server first: the website needs its address.

## Before you start

- Deploy from the `main` branch of the GitHub repository. Release `v1.0` is the version turned over to the LGU.
- Have these values ready. Take them from the dashboards, or from a local `.env` file and `credentials/` folder.
  **Never commit them to GitHub.**
  - The Dialogflow service-account key: a JSON file. Google Cloud Console → **IAM & Admin → Service Accounts →**
    `api-client@web-chatbot-m9uv.iam.gserviceaccount.com` **→ Keys → Add key → JSON**.
  - `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, for the chat server. Supabase → **Project Settings → API Keys**.
  - `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`, for the website. They come from the same page.

## 1. Chat server on Render

1. Sign in at render.com with GitHub, then **New → Blueprint** and choose the repository. Render reads `render.yaml`
   and proposes the `magallanes-chat` web service.
2. Fill in the secret values it asks for:
   - `GOOGLE_CREDENTIALS_JSON`: open the service-account JSON file and paste its whole content.
   - `SUPABASE_URL`, `SUPABASE_SECRET_KEY`: from Supabase.
   - `ALLOWED_ORIGINS`: leave it empty for now; you fill it in during step 3.
3. Click **Apply**. When the deploy finishes, open `https://<your-service>.onrender.com/api/health`. It should show
   `"status":"ok"` and `"credentialsConfigured":true`.

## 2. Website on Vercel

1. Sign in at vercel.com with GitHub, then **Add New → Project** and import the repository. Vercel detects Vite and
   uses `vercel.json`.
2. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`: from Supabase.
   - `VITE_API_URL`: the Render address from step 1, for example `https://magallanes-chat-6881.onrender.com`, with
     no trailing slash.
   - `VITE_OFFICIAL_SITE`: `false` (see "Making it the official site" below).
3. Click **Deploy**. Vercel gives an address such as `https://magallanes-lgu.vercel.app`.

## 3. Connect the two

1. In Render, set `ALLOWED_ORIGINS` to the Vercel address, for example `https://magallanes-lgu.vercel.app`. To allow
   several addresses, such as a custom domain later, separate them with commas. Save; Render redeploys.
2. Setting it also turns on the limit of 20 chat messages a minute per visitor, which protects the Dialogflow quota.
3. Set `SITE_URL` on Render to the website's address. Magi uses it in links when a question does not come from the
   website itself. If you leave it empty, it defaults to `https://magallanes-lgu.vercel.app`.

## 4. Keep the chat server awake

Render's free server sleeps after 15 minutes without visits. The first reply after that takes 20 to 40 seconds, and
sometimes up to a minute. The website already pings the server when a page loads. Before a demonstration:

- Open the site a minute early, or
- Create a free monitor at uptimerobot.com that requests `https://<your-service>.onrender.com/api/health` every
  10 minutes. This keeps the server awake around the clock.

## 5. Check it works

On a phone, open the website address and confirm the following:

- The pages load, including a direct link such as `/officials`. Refresh that page too.
- **Ask Magi** answers in English and Bisaya, for example "Kinsa ang mayor sa Magallanes?".
- The Admin portal signs in and its lists load.
- **Forgot password** on the Admin sign-in page sends an email whose link opens this site.

If Magi says it can't reach the assistant, check three things: `VITE_API_URL` on the website (rebuild or redeploy
after changing it), `ALLOWED_ORIGINS` on the chat server, and `/api/health`.

## 6. Hosting on the LGU's own server and domain

### Website

The website is a static site: once built, any web server can serve it.

1. On a computer with Node.js 22, put the website's values in a `.env.production` file in the project folder:
   `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_API_URL` (the chat server's address) and
   `VITE_OFFICIAL_SITE`. The build writes these values into the site. **If you change one, run the build again and
   upload the new files.**
2. Run `npm ci`, then `npm run build`.
3. Upload the **contents** of the `dist/` folder to the web root of the domain.
4. Make every unknown path serve `index.html`. Without this, a link such as `/officials` gives a 404 error when it
   is opened directly or refreshed.
   - On Apache or cPanel hosting, put a file named `.htaccess` in the web root that contains:

     ```apache
     <IfModule mod_rewrite.c>
       RewriteEngine On
       RewriteBase /
       RewriteCond %{REQUEST_FILENAME} !-f
       RewriteCond %{REQUEST_FILENAME} !-d
       RewriteRule . /index.html [L]
     </IfModule>
     ```

   - On nginx, use `try_files $uri $uri/ /index.html;` in the site's `location /` block.
5. Serve the site over HTTPS.

### Chat server

The chat server needs **Node.js 22**. A plain PHP or cPanel hosting plan without Node.js support cannot run it.
Use a VPS, a host that supports Node.js, or keep it on Render under the LGU's own account (section 1).

1. Run `npm ci --omit=dev`, then start it with `node server/index.js`. Keep it running with a process manager such
   as `pm2` or a systemd service, and put it behind HTTPS, for example with an nginx reverse proxy.
2. Set these environment variables:
   - `DIALOGFLOW_PROJECT_ID=web-chatbot-m9uv`
   - `GOOGLE_CREDENTIALS_JSON`: the service-account JSON on one line. Alternatively, set
     `GOOGLE_APPLICATION_CREDENTIALS` to the path of the key file on the server. Keep that file outside the web root.
   - `SUPABASE_URL`, `SUPABASE_SECRET_KEY`
   - `ALLOWED_ORIGINS`: the website's address, for example `https://magallanes.gov.ph`
   - `SITE_URL`: the same address
   - `PORT`: optional; the default is 3001
   - `ADMIN_EMAILS`: optional. If set, only these admin accounts (comma-separated) can train Magi from the admin panel.
3. Check that `https://<chat-server-address>/api/health` shows `"status":"ok"`.

### Supabase sign-in on the new domain

In Supabase, go to **Authentication → URL Configuration**:

- Set **Site URL** to the new address.
- Add `https://<new-domain>/**` to **Redirect URLs**.

If you skip this, the password-reset email cannot send the admin back to the site.

### After the move

Run the checks in section 5 on the new address. When everything works, delete the old Vercel and Render deployments
so that only one copy of the site and one chat server are running. The old copy still calls itself a capstone
project, and both copies would share the Dialogflow quota.

## Updating the site

On Vercel and Render, push to the deployed branch: both rebuild automatically. On the LGU's own server, build the
site again and upload `dist/` (section 6), and restart the chat server after updating its code.

After changing Dialogflow intents, run `npm run dialogflow:build` and import `dialogflow/magallanes-intents.zip` in
the Dialogflow console. Use **Import from ZIP**, not **Restore**.

## Making it the official site

Until the LGU formally adopts the site, keep `VITE_OFFICIAL_SITE=false`. The site then says it is a capstone project
in the top bar and footer, and asks search engines not to index it, so a shared link is never mistaken for the
municipality's official website.

When the LGU adopts it:

1. The LGU registers a `.gov.ph` domain through DICT and points it at the website: section 6, or **Settings →
   Domains** on Vercel.
2. Add the domain to `ALLOWED_ORIGINS` and set `SITE_URL` on the chat server.
3. Add the domain to Supabase **Authentication → URL Configuration**.
4. Set `VITE_OFFICIAL_SITE=true` and rebuild the website.
5. Upgrade the Dialogflow agent from the Trial edition to the Essentials edition. The trial allows about 180 chat
   queries a minute for the whole site, which a town-wide audience can exceed.
