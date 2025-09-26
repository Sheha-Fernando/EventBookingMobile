// src/api/Api.js
import { events } from '../data/events';
import { users } from '../data/users';

const USE_BACKEND = false;

// ------------------------------
// Local in-memory auth state
// ------------------------------
let currentUser = null;

// ------------------------------
// Fetch all events
// ------------------------------
export const fetchEvents = async () => {
  if (USE_BACKEND) {
    return API.get('/events');
  } else {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ data: events }), 500);
    });
  }
};

// ------------------------------
// User login
// ------------------------------
export const loginUser = async ({ username, password }) => {
  if (USE_BACKEND) {
    return API.post('/login', { username, password });
  } else {
    return new Promise((resolve, reject) => {
      const user = users.find(
        (u) => u.username === username && u.password === password
      );
      setTimeout(() => {
        if (user) {
          currentUser = user; // save logged in user
          resolve({ data: user });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500);
    });
  }
};

// ------------------------------
// User signup
// ------------------------------
export const signupUser = async ({ username, password, email }) => {
  if (USE_BACKEND) {
    return API.post('/signup', { username, password, email });
  } else {
    return new Promise((resolve, reject) => {
      const exists = users.some((u) => u.username === username);
      setTimeout(() => {
        if (exists) {
          reject(new Error('Username already exists'));
        } else {
          const newUser = {
            id: users.length + 1,
            username,
            password,
            email,
            role: 'user',
          };
          users.push(newUser);
          currentUser = newUser; // auto login after signup
          resolve({ data: newUser });
        }
      }, 500);
    });
  }
};

// ------------------------------
// Book tickets
// ------------------------------
export const bookTicket = async ({ eventId, quantity, username }) => {
  if (USE_BACKEND) {
    return API.post('/bookings', { eventId, quantity, username });
  } else {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ data: { success: true, message: 'Ticket booked!' } });
      }, 500);
    });
  }
};

// ------------------------------
// Fetch bookings (Admin)
// ------------------------------
export const fetchBookings = async () => {
  if (USE_BACKEND) {
    return API.get('/bookings');
  } else {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: [
            { id: 1, eventId: 1, username: 'john_doe', quantity: 2, status: 'Confirmed' },
            { id: 2, eventId: 2, username: 'jane_smith', quantity: 1, status: 'Confirmed' },
          ],
        });
      }, 500);
    });
  }
};

// ------------------------------
// Get current user
// ------------------------------
export const getUser = () => {
  return currentUser;
};

// ------------------------------
// Logout user
// ------------------------------
export const logoutUser = () => {
  currentUser = null;
};