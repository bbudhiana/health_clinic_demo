# Lumière Aesthetic Clinic

A full-stack website and admin studio for a fictional aesthetic-medicine clinic in Ginza, Tokyo.

The public site is an editorial, image-led experience (ivory, ink and gold, Cormorant Garamond + Jost) with treatments, physicians, testimonials, FAQs, an appointment form and an AI concierge. Every piece of copy and imagery on the site is editable from a password-protected admin panel that also manages the catalogue and reads enquiries and chatbot conversations.

## Stack

| Layer    | Technology                         |
| -------- | ---------------------------------- |
| Backend  | Laravel 13 (PHP 8.3+)              |
| Frontend | Inertia v3 + React 19 + TypeScript |
| Styling  | Tailwind CSS v4                    |
| Database | MariaDB 10.6+ / 11                 |
| Build    | Vite (`vp build`)                  |
| Tests    | Pest                               |

## Getting started

Requirements: PHP 8.3+, Composer, Node.js 20+ and npm, MariaDB.

```bash
# 1. Install PHP dependencies
composer install

# 2. Create the environment file and application key
cp .env.example .env
php artisan key:generate

# 3. Create a database and point .env at it
mysql -u root -p -e "CREATE DATABASE health_and_beauty CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

Then replace the database settings in `.env`:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=health_and_beauty
DB_USERNAME=root
DB_PASSWORD=your-password
```

```bash
# 4. Create the schema and load all seed data
php artisan migrate --seed

# 5. Install and build the frontend
npm install
npm run build

# 6. Serve the application
php artisan serve
```

Then open the URL printed by `php artisan serve` (by default <http://127.0.0.1:8000>). Set `APP_URL` to match the address you actually use.

### Running inside the existing Docker container

This project is also mounted at `/var/www/html/health_and_beauty` and served by the `frankenphp` container through Caddy on <http://localhost:7002>.

- The container cannot reach MariaDB through `127.0.0.1` (that points at the container itself). Use `DB_HOST=host.docker.internal` in `.env`; this is already configured.
- Run database or Artisan commands from inside the container:

    ```bash
    docker exec frankenphp sh -lc 'cd /var/www/html/health_and_beauty && php artisan migrate --seed'
    ```

- After changing React/CSS, rebuild assets on the host with `npm run build`. No `npm run dev` process is required.

## URLs and access

| Area           | URL                                 | Credentials                           |
| -------------- | ----------------------------------- | ------------------------------------- |
| Public website | <http://localhost:7002>             | —                                     |
| Admin studio   | <http://localhost:7002/admin/login> | `admin@lumiere.test` / `Lumiere2026!` |

Change the password after the first login (or edit `database/seeders/AdminUserSeeder.php` before deploying).

## Using the admin studio

- **Dashboard** — key metrics, enquiry chart, recent activity and the latest enquiries/chats.
- **Content** — grouped editors for the Homepage, About page, Contact & visit, Site settings and AI concierge. Change any headline, paragraph, button label, opening hours, address, social link or image and save; the public site updates immediately.
- **Collections** — create, edit, reorder, publish/unpublish or delete Treatments, Physicians, Testimonials and FAQs. Treatments and physicians accept image uploads.
- **Inbox** — read appointment requests, move them through `new → contacted → confirmed → closed`, delete them, and review chatbot conversations.

Uploaded images are stored in `public/uploads`.

## AI concierge

The chat widget is rendered in the bottom-right corner when **AI concierge → Chatbot enabled** is switched on.

- To use a hosted model, set `OPENAI_API_KEY` (and optionally `OPENAI_BASE_URL`, `OPENAI_MODEL`) in `.env` and clear the config cache.
- Without a key the concierge still answers using a built-in assistant that searches your treatments, prices, FAQs and contact details. It is fully functional offline.
- Every exchange is stored in `chat_messages` and shown in the admin inbox.

## Resetting the demo

Because the site will be opened to the public for testing, a reset command restores everything to the state produced by the first `migrate --seed`.

It deletes all appointments, chatbot conversations, content changes, catalogue edits and uploaded images, then re-runs the seeders.

```bash
# Interactive (asks for confirmation)
php artisan demo:reset

# Non-interactive
php artisan demo:reset --force

# In Docker
docker exec frankenphp sh -lc 'cd /var/www/html/health_and_beauty && php artisan demo:reset --force'
```

The seeders are the source of truth for that initial state:

| Seeder            | Content                                                          |
| ----------------- | ---------------------------------------------------------------- |
| `AdminUserSeeder` | Admin account                                                    |
| `ContentSeeder`   | Every editable field, using the defaults in `config/content.php` |
| `CatalogSeeder`   | Treatments, physicians, testimonials and FAQs                    |
| `DemoSeeder`      | Sample enquiries and chatbot conversations                       |

### Scheduling the automatic reset

A scheduled task runs `demo:reset --force` on the cron expression in `DEMO_RESET_CRON` (default `0 4 * * *`, i.e. daily at 04:00 in the app timezone, which is UTC unless you change `timezone` in `config/app.php`).

Configuration in `.env`:

```dotenv
DEMO_RESET_ENABLED=true
DEMO_RESET_CRON="0 4 * * *"
```

Disable it with `DEMO_RESET_ENABLED=false`. Use any standard five-field cron expression, for example `0 * * * *` to reset hourly (sensible for an open public demo).

Laravel still needs something to trigger the scheduler every minute. Choose one:

**Option A — host crontab (recommended for the Docker setup).** Run `crontab -e` on the host and add:

```cron
* * * * * docker exec frankenphp sh -lc 'cd /var/www/html/health-clinic.indoez.com && php artisan schedule:run' >> /tmp/health-clinic-scheduler.log 2>&1
```

For the local container, replace the path with `/var/www/html/health_and_beauty`.

**Option B — a long-running worker.** Keep `php artisan schedule:work` running in a terminal or process manager (Supervisor, systemd, etc.).

Verify the registration and the next run time:

```bash
docker exec frankenphp sh -lc 'cd /var/www/html/health-clinic.indoez.com && php artisan schedule:list'
```

The output should include `0 4 * * *  php artisan demo:reset --force`.

> A reset is destructive: any enquiry, chat, content edit or upload made before it runs is discarded. Keep this in mind when demonstrating the admin panel and warn testers.

## Deployment

Production site: <https://health-clinic.indoez.com>, deployed to `/var/www/html/health-clinic.indoez.com`.

`.github/workflows/deploy.yml` deploys on every push to `main`, and can be started manually from **Actions → Deploy to VPS → Run workflow**.

Required repository secrets: `SSH_HOST`, `SSH_PORT`, `SSH_USER`, `SSH_KEY`, `REPO_TOKEN`, `APP_ENV`, `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`.

Server prerequisites:

- PHP 8.3+, Composer, Node.js/npm and git available to the SSH user (an nvm install is detected automatically).
- A MariaDB database and user matching the `DB_*` secrets, with privileges granted to that database (`GRANT ALL PRIVILEGES ON health_and_beauty.* TO 'bana'@'%';`). Without the grant the deploy fails with `1044 Access denied ... to database`.
- A Caddy site block for `health-clinic.indoez.com` with `root * /var/www/html/health-clinic.indoez.com/public`, followed by `php_server` and `file_server`.
- The SSH user can write to the deploy path and run `/home/baban/restart_caddy_services.sh`.

On the first run the workflow clones the repository, creates `.env` from `.env.example` with the production database and app settings, generates `APP_KEY` once, installs PHP and JS dependencies, builds assets, runs migrations and seeds the database once. A marker at `storage/app/.initial_seeded` prevents reseeding on later deploys. Every successful deployment finishes by restarting Caddy. Add the scheduler cron from the section above on production as well if the demo should reset itself.

## Tests

```bash
php artisan test
```

The suite covers public pages, appointment validation and storage, the chatbot (catalogue answers, offline mode, validation), admin authentication and roles, content saving, image uploads, collection CRUD, inbox status changes, the demo reset command and the seeders. Feature tests run against an in-memory SQLite database, so they do not touch your MariaDB data.

## Project layout

```
app/
  Console/Commands/DemoReset.php     demo:reset command
  Http/Controllers/                  public + admin controllers
  Http/Middleware/                   admin guard, Inertia shared props
  Models/                            Setting, Treatment, Doctor, ...
  Support/Content.php                content defaults + settings merge
config/
  content.php                        every editable field and default
  admin.php                          generic admin resource schemas
  demo.php                           reset schedule configuration
database/seeders/                    initial state (admin, content, catalogue, demo)
resources/js/pages/                  Inertia pages (public + admin)
resources/css/app.css                Tailwind v4 design tokens
routes/web.php                       public and admin routes
routes/console.php                   scheduled demo reset
```

## Troubleshooting

- **“Unable to locate file in Vite manifest”** — run `npm run build` (or `npm run dev` while developing).
- **Database connection refused from the container** — use `DB_HOST=host.docker.internal`, not `127.0.0.1`.
- **Chat answers are generic** — set `OPENAI_API_KEY`; otherwise the offline assistant is expected behaviour.
- **Admin shows a 403** — the logged-in account does not have administrator access. Sign in with an `is_admin` user.
