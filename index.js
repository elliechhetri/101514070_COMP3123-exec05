const path = require('path');
const fs = require('fs');
const express = require('express');
const app = express();

// Parse JSON bodies
app.use(express.json());

// Mount router example (kept from starter)
const userRouter = require('./routes/users');
app.use('/api/v1/user', userRouter);

/*
- Create new html file name home.html 
- add <h1> tag with message "Welcome to ExpressJs Tutorial"
- Return home.html page to client
*/
app.get('/home', (req, res) => {
  const homePath = path.join(__dirname, 'public', 'home.html');
  res.sendFile(homePath);
});

/*
Serving JSON Data from a User File
- Modify the route `/profile` to return all details from a `user.json` file in JSON format.
*/
app.get('/profile', (req, res, next) => {
  const jsonPath = path.join(__dirname, 'user.json');
  fs.readFile(jsonPath, 'utf-8', (err, data) => {
    if (err) return next(err);
    try {
      const obj = JSON.parse(data);
      res.json(obj);
    } catch (e) {
      next(e);
    }
  });
});

/*
Implementing User Authentication
- Modify the `/login` route to accept `username` and `password` as JSON body parameters.
- Read user data from `user.json` file.
- Return status/messages depending on validity.
*/
app.post('/login', (req, res, next) => {
  const { username, password } = req.body || {};
  const jsonPath = path.join(__dirname, 'user.json');
  fs.readFile(jsonPath, 'utf-8', (err, data) => {
    if (err) return next(err);
    try {
      const user = JSON.parse(data);
      if (username !== user.username) {
        return res.json({ status: false, message: 'User Name is invalid' });
      }
      if (password !== user.password) {
        return res.json({ status: false, message: 'Password is invalid' });
      }
      return res.json({ status: true, message: 'User Is valid' });
    } catch (e) {
      next(e);
    }
  });
});

/*
Creating a Logout Route
- Modify the `/logout` route to accept a `username` as a parameter and return HTML.
  Example response: <b>{username} successfully logged out.</b>
  Accept either /logout/:username or /logout?username=...
*/
app.get('/logout/:username?', (req, res) => {
  const username = req.params.username || req.query.username || 'User';
  res.send(`<b>${username} successfully logged out.</b>`);
});

/*
Add error handling middleware to handle below error
- Return 500 page with message "Server Error"
*/
app.use((err, req, res, next) => {
  console.error('Error handler:', err);
  res.status(500).send('Server Error');
});

const PORT = process.env.port || process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log('Web Server is listening at port ' + PORT);
});
