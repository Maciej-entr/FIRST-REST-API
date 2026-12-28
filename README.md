# First REST API

A small REST API for managing users, written while learning Node.js and Express.
Users are kept in memory, so they are gone after a restart.

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/users` | List all users |
| POST | `/users` | Add a user; the id is created for you |
| GET | `/users/:id` | Show one user |
| PATCH | `/users/:id` | Change `name`, `lastname` or `age` |
| DELETE | `/users/:id` | Remove a user |

## Run it

Needs Node.js.

```
npm install
npm start
```

The API runs on http://localhost:5000. To add a user:

```
curl -X POST localhost:5000/users -H "Content-Type: application/json" -d '{"name":"Anna","lastname":"Nowak","age":30}'
```

`node_modules/` is stored in this repository. The code is in `index.js`, `routes/` and `controllers/`.

**Built with:** Node.js, Express
