# COMP3123 Exec05 - Express.js Basics with Routing

## How to Run
```bash
npm install
npm start
```
- Home page: `GET http://localhost:8081/home` (returns `home.html`)
- Profile: `GET http://localhost:8081/profile` (returns contents of `user.json`)
- Login: `POST http://localhost:8081/login`
  - Body (JSON): `{ "username": "bret", "password": "bret@123" }`
- Logout: `GET http://localhost:8081/logout/bret` (HTML bold message)
- Example Router: `GET http://localhost:8081/api/v1/user/123`

## Error Handler
Any thrown error returns HTTP 500 with `Server Error`.

## Notes
- Uses `express.Router()` in `routes/users.js` to demonstrate modular routing.
- `home.html` is served from `public/` using `res.sendFile`.
