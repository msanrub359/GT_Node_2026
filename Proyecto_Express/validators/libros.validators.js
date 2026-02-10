import { body, param, validationResult } from 'express-validator';

// Middleware reutilizable para manejar errores
const validationErrors = (req, res, next) => {
    const errores = validationResult(req);
    if (!errores.isEmpty()) {
        return res.status(400).json({
            errors: errores.array()
        });
    }
    next();
};

export const validateIdParam = [
    param('id')
        .trim()
        .isInt({ min: 1 })
        .toInt() // Convierte el valor a un entero antes de validar
        .withMessage('El id debe ser un número entero positivo'),
    validationErrors //No lleva paréntesis porque Express necesita la función en sí, no el resultado de ejecutarla. Express la ejecutará más tard
];

export const validateLibro = [
    body('titulo')
        .trim()
        .notEmpty().withMessage('El título es obligatorio')
        .isLength({ min: 2, max: 150 }).withMessage('El título debe tener entre 2 y 150 caracteres'),

    body('autor')
        .trim()
        .notEmpty().withMessage('El autor es obligatorio')
        .isLength({ max: 100 }).withMessage('El autor no puede superar los 100 caracteres')
        .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ,.\s]+$/).withMessage("El nombre solo puede contener letras y espacios"),

    body('isbn')
        .trim()
        .notEmpty().withMessage('El ISBN es obligatorio')
        .isLength({ max: 20 }).withMessage('El ISBN no puede superar los 20 caracteres'),
    body('publicacion')
        .trim()
        .optional()
        .isInt({ min: 1000, max: new Date().getFullYear() }) // El año de publicación debe ser un número entero entre 1000 y el año actual
        .toInt() // Convierte el valor a un entero antes de validar
        .withMessage(`El año de publicación debe ser un número entero entre 1000 y ${new Date().getFullYear()}`),

    body('genero')
        .trim()
        .optional()
        .isLength({ max: 50 }).withMessage('El género no puede superar los 50 caracteres'),

    body('disponible')
        .optional()
        .isBoolean().withMessage('Disponible debe ser true o false')
        .toBoolean(), // Convierte a booleano antes de validar

    validationErrors //No lleva paréntesis porque Express necesita la función en sí, no el resultado de ejecutarla. Express la ejecutará más tard
];