# Book Digest API App

A simple web app that takes a book title and author, injects them into a saved prompt, sends the prompt to the Perplexity API through a Node backend, previews the markdown output, and lets you export a PDF via the browser print dialog.

## Why this setup

- The API key stays on the server, never in the browser.
- The prompt stays editable.
- The document export step does not reduce text quality — it only formats for print.

## Setup (local)

This machine doesn't have Node.js installed, so these steps need to run wherever you do have Node 18+ (or install it first, e.g. `brew install node`).

1. Open this folder in a terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Set your Perplexity API key as an environment variable.

   macOS / Linux:

   ```bash
   export PERPLEXITY_API_KEY="your_api_key_here"
   ```

   Windows PowerShell:

   ```powershell
   setx PERPLEXITY_API_KEY "your_api_key_here"
   ```

4. Start the app:

   ```bash
   npm start
   ```

5. Open [http://localhost:3000/book-digest-api-app.html](http://localhost:3000/book-digest-api-app.html)

## Models

The UI is preconfigured for Perplexity's Sonar models:

- `sonar`
- `sonar-pro` (default)
- `sonar-reasoning-pro`

## Prompt handling

The master prompt supports these placeholders:

- `{{BOOK_TITLE}}`
- `{{BOOK_AUTHOR}}`

## Vercel deployment

1. Push this folder to a GitHub repo (see below).
2. In Vercel, create a new project from that repo.
3. Vercel reads `vercel.json` for routing and build configuration — no extra setup needed.
4. In Vercel project settings → Environment Variables, add:
   - Key: `PERPLEXITY_API_KEY`
   - Value: your Perplexity API key
5. Deploy. Your app will be live at your Vercel URL.

## Notes

- The frontend calls `/api/generate`, and the server forwards that request to Perplexity's chat completions endpoint.
- Never put the API key directly in the HTML or client-side JavaScript.
- PDF export uses the browser print dialog for reliable, text-first PDFs.
