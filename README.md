# Project Dashboard

[![Build](https://github.com/iamasadabbas/client/actions/workflows/build.yml/badge.svg)](https://github.com/iamasadabbas/client/actions/workflows/build.yml)

React and TypeScript dashboard for managing projects, tasks and resolution tickets, with different screens for admins, moderators and users. It talks to the API in [iamasadabbas/task-server](https://github.com/iamasadabbas/task-server).

![Task list as a moderator sees it](docs/tasks.png)

## What each role gets

- **Admins** manage every project, task and account, and see system-wide analytics.
- **Moderators** create projects, assign tasks to users, and verify or reject tickets.
- **Users** see their own tasks, update the status, and file a ticket when the work is done.

The menu and pages follow the role, but the API makes the real access decision. Hiding a button is not security.

![Analytics for an admin](docs/analytics.png)

## Run it locally

Start [task-server](https://github.com/iamasadabbas/task-server) first, then:

```bash
git clone https://github.com/iamasadabbas/client.git
cd client
npm install
cp .env.example .env
npm run dev               # http://localhost:3000
```

`VITE_API_BASE_URL` is the address of the API. The default is `http://localhost:5000/api`.

## Built with

React 18, TypeScript, Vite, Material UI, TanStack Query for server data, Zustand for the login session, React Router and Recharts.

## Known limits

- The login token is kept in `localStorage`, which is simple but readable by any script on the page. An `httpOnly` cookie would be safer.
- There are no automated frontend tests yet; the build checks types.
