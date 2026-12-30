# Emerald Psychological Services — Web Frontend (2022 Archive)

Archived React + TypeScript frontend originally built in early 2022 for a small counseling practice (since permanently closed).

All personal contact details, staff names, street addresses, map embeds, and third-party keys have been removed or replaced with placeholders for archival reference, and the site has been restored to its pre-closure multi-page state (`Home`, `Services`, `Staff`, `Contact`).

## Stack
- React 17 + TypeScript (Create React App)
- React Router v6
- Bootstrap 5 / `react-bootstrap` + `styled-components`
- Axios + Google reCAPTCHA (contact form backed by `emerald-psych-server`)

## Environment Variables
Optional `.env` values for local testing:

- `REACT_APP_API_URL` (default: `http://localhost:3001/api/mail`)
- `REACT_APP_RECAPTCHA_SITE_KEY` (leave blank to omit reCAPTCHA locally)

## Local Setup
```bash
npm install
npm start
```
