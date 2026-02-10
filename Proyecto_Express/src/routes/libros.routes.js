import {Router} from 'express';
import { getLibros, getLibroById, createLibro, updateLibro, deleteLibro } from '../controllers/libros.controllers.js';       
import { validateIdParam, validateLibro } from '../../validators/libros.validators.js';

const router = Router();

// Rutas para libros        
router.get('/libros', getLibros); // Obtener todos los libros
router.get('/libros/:id', validateIdParam, getLibroById); // Obtener un libro por ID
router.post('/libros', validateLibro, createLibro); // Crear un nuevo libro
router.put('/libros/:id', validateIdParam, updateLibro); // Actualizar un libro existente
router.delete('/libros/:id', validateIdParam, deleteLibro); // Eliminar un libro por ID

export  {router as librosRoutes};