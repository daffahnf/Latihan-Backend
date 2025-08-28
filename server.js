// Di dalam file server.js
const express = require('express');
const cors = require('cors');
const app = express();
const todoRoutes = require('./todoroutes'); // Impor rute baru

const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// ROUTES
app.use('/api/todos', todoRoutes); // Gunakan rute baru dengan prefix /api/todos

app.listen(PORT, () => {
  console.log(`Server berhasil berjalan di http://localhost:${PORT}`);
});