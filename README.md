# Emerald Psychological Services — Web Frontend (2022 Archive)

Archived React + TypeScript frontend originally built in early 2022 for a small counseling practice (since permanently closed).

All personal contact details, staff names, street addresses, map embeds, and third-party keys have been removed or replaced with placeholders for archival reference, and the site has been restored to its pre-closure multi-page state (`Home`, `Services`, `Staff`, `Contact`).

## Stack
- React 17 + TypeScript (Create React App)
- React Router v6
- Bootstrap 5 / `react-bootstrap` + `styled-components`
- Axios + Google reCAPTCHA (contact form backed by `emerald-psych-server`)

## Environment Variables
Optional `.env` values for local testing (leave unset for static demo hosting):

- `REACT_APP_API_URL` (leave blank to disable form submissions in static demo mode)
- `REACT_APP_RECAPTCHA_SITE_KEY` (leave blank to omit reCAPTCHA)

## Local Setup
```bash
npm install
npm start
```
