# Simple Notes

A notes app with create, read, update and delete (with confirmation).

**Stack:** Vue 3, Node.js with Express, SQLite (built into Node)

**Live URL:** _add after deploying_

## Run locally
Needs Node.js 22.13 or newer.

    npm install
    npm start

Open http://localhost:3000

## Run with Docker
    docker build -t notes .
    docker run -p 3000:3000 notes

## API
| Method | Path | Action |
|---|---|---|
| GET | /api/notes | List notes |
| POST | /api/notes | Create a note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

## Development Process
AI (Claude) generated this app. Examples:

**1. First version**
- Prompt: screenshots of the pre-task document
- Output: Vue page, Express REST API and SQLite database
- How I checked it and why: I ran it locally and added notes to make sure they save and show correctly.

**2. Search and styling**
- Prompt: asked the AI to complete the app
- Output: search box, last-updated time, new header and hover shadow
- How I checked it and why: I ran the new version and checked the layout. I tested search to make sure it finds the right note.

  ![Notes app screenshot](screenshot.png)
