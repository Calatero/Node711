const express = require("express");

const router = express.Router();

let movies = [
  {id: 1, title:'Jhon Wick', year: 2014, category:"Accion"},
  {id: 2, title:'Deadpool', year: 2016, category:"Accion"},
  {id: 3, title:'lalaland', year: 2016, category:"Romance"},
  {id: 4, title:'Intelestellar', year: 2014, category:"sci-fi"},
  {id: 5, title:'Se7en', year: 2014, category:"Terror"},
  {id: 6, title:'Up', year: 2009, category:"Animada"}
];

// Obtener todas
router.get("/", (req, res) => {
  res.json(movies);
});

// Obtener por id
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const movie = movies.find(m => m.id == id);
  if (movie) {
    res.json(movie);
  } else {
    res.status(404).json({ message: "Movie not found" });
  }
});

// Crear una pelicula
router.post('/', (req, res) => {
  const { title, year, category } = req.body;
  const newMovie = {
    id: movies.length + 1,
    title,
    year,
    category
  };
  movies.push(newMovie);
  res.status(201).json({
    message: "created",
    data: newMovie
  });
});

// Actualizar pelicula
router.patch("/:id", (req, res) => {
  const { id } = req.params;
  const { title, year, category } = req.body;
  const movie = movies.find(m => m.id == id);
  if (movie) {
    if (title) movie.title = title;
    if (year) movie.year = year;
    if (category) movie.category = category;
    res.json({
      message: "updated",
      data: movie
    });
  } else {
    res.status(404).json({ message: "Movie not found" });
  }
});

// Eliminar pelicula
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const movieIndex = movies.findIndex(m => m.id == id);
  if (movieIndex !== -1) {
    movies.splice(movieIndex, 1)
    res.json({
      message: "deleted",
      id
    });
  } else {
    res.status(404).json({ message: "Movie not found" });
  }
});

module.exports = router;
