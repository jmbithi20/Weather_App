# Weather Intelligence Dashboard

Weather Intelligence Dashboard is a production-ready full-stack application for searching global city weather, viewing forecast trends, saving favorite cities, and generating practical planning insights from live weather data.

The backend is a Django REST Framework API that integrates with a Weather API provider through a dedicated service layer. The frontend is a responsive React dashboard built with Vite, TailwindCSS, Axios, React Router, and Recharts.

## Features

- Search current weather for any city
- View country, coordinates, local time, condition, temperature, humidity, wind, pressure, visibility, and UV index when available
- Multi-day forecast with icons, rain probability, min/max temperature, humidity, and wind data
- Dynamic insight generation from forecast data
- Temperature, humidity, and rain trend charts with Recharts
- Save and remove favorite cities in localStorage
- Persistent dark mode preference
- Loading skeletons, empty states, API error messages, and 404 page
- Django service layer with timeout, unavailable API, invalid city, and malformed response handling
- Deployment-ready configuration for Render and Netlify

## Tech Stack

Backend:

- Python 3.12+
- Django
- Django REST Framework
- django-cors-headers
- requests
- python-dotenv
- gunicorn
- whitenoise

Frontend:

- React
- Vite
- React Router
- Axios
- TailwindCSS
- Recharts
- lucide-react

## Project Structure

```text
weather-intelligence-dashboard/
  backend/
    api/
    config/
    services/
    manage.py
    requirements.txt
    .env.example
  frontend/
    src/
      components/
      pages/
      services/
      hooks/
      assets/
      App.jsx
      main.jsx
    public/
    package.json
    vite.config.js
  render.yaml
  README.md
```

## Environment Variables

Backend variables are defined in `backend/.env.example`:

```env
DJANGO_SECRET_KEY=replace-with-a-secure-secret-key
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
CSRF_TRUSTED_ORIGINS=http://localhost:5173
DATABASE_URL=
DJANGO_SECURE_SSL_REDIRECT=False
WEATHER_API_KEY=your-weather-api-key
WEATHER_BASE_URL=https://api.weatherapi.com/v1
REQUEST_TIMEOUT_SECONDS=8
```

Frontend variables are defined in `frontend/.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

This implementation expects a WeatherAPI-compatible provider, using endpoints such as `current.json`, `forecast.json`, and `search.json`.

## Backend Setup

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver
```

On Windows PowerShell:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
python manage.py runserver
```

The API will run at `http://localhost:8000`.

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell:

```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

The frontend will run at `http://localhost:5173`.

## API Endpoints

- `GET /api/weather?city=Nairobi`
- `GET /api/forecast?city=Nairobi`
- `GET /api/insights?city=Nairobi`
- `GET /api/search?city=Nairobi`

## Deployment

### Render Backend

1. Create a new Render Web Service from the repository.
2. Set the root directory to `weather-intelligence-dashboard/backend`.
3. Use build command:

```bash
pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate --noinput
```

4. Use start command:

```bash
gunicorn config.wsgi:application
```

5. Add environment variables:

- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG=False`
- `DJANGO_ALLOWED_HOSTS=<your-render-host>`
- `CORS_ALLOWED_ORIGINS=<your-frontend-url>`
- `CSRF_TRUSTED_ORIGINS=<your-frontend-url>`
- `DATABASE_URL=<your-production-database-url>`
- `DJANGO_SECURE_SSL_REDIRECT=True`
- `WEATHER_API_KEY`
- `WEATHER_BASE_URL=https://api.weatherapi.com/v1`

The included `render.yaml` can also be used for Render Blueprint deployment. It creates a Render web service, provisions a free Postgres database, collects static files, runs migrations, and exposes `/api/health` for health checks.

### Netlify Frontend

1. Create a new Netlify site from the repository.
2. Set base directory to `frontend`.
3. Use build command:

```bash
npm run build
```

4. Set publish directory to:

```text
dist
```

5. Add environment variable:

- `VITE_API_BASE_URL=https://your-render-api.onrender.com/api`

The included `frontend/netlify.toml` handles SPA redirects.

After the backend is deployed, also set:

- `DJANGO_ALLOWED_HOSTS` to your backend host, for example `weather-intelligence-dashboard-api.onrender.com`
- `CORS_ALLOWED_ORIGINS` to your frontend URL, for example `https://your-site.netlify.app`
- `CSRF_TRUSTED_ORIGINS` to the same frontend URL

### Vercel Frontend

1. Import the repository in Vercel.
2. Set root directory to `frontend`.
3. Keep the Vite build defaults:

```bash
npm run build
```

4. Set output directory to `dist`.
5. Add `VITE_API_BASE_URL` with the deployed backend API URL.

## Screenshots

Add screenshots after deployment:

- Home page
- Dashboard light mode
- Dashboard dark mode
- Mobile dashboard

## Code Quality

- Backend business logic lives in `backend/services/weather_service.py`
- Views remain thin and translate service responses into HTTP responses
- Frontend API calls are centralized in `src/services/weatherApi.js`
- Reusable UI is organized under `src/components`
- LocalStorage logic is isolated in `src/hooks/useLocalStorage.js`
- ESLint configuration is included for the React app

## Future Improvements

- Add authenticated user accounts and cloud-synced favorites
- Add map visualization for searched city coordinates
- Cache repeated weather API responses
- Add backend tests with mocked weather provider responses
- Add frontend component tests with React Testing Library
- Support multiple weather providers behind the same service interface

## License

MIT
