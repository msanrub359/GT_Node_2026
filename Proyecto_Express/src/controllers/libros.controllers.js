import { pool } from '../data/db.js';
// Obtener todos los libros
export const getLibros = async (req, res) => {
    try {
        const [libros] = await pool.query('SELECT * FROM libros');
        if (libros.length == 0) { //para mostrar datos en tabulator
            return res.status(200).json({ data: [] });
        }
        console.log(libros);
        res.status(200).json({ data: libros });
    } catch (error) {
        console.error('Error al obtener los libros:', error);
        res.status(500).json({ message: 'Error al obtener los libros' });
    }

};
// Obtener un libro por ID
export const getLibroById = async (req, res) => {
    const { id } = req.params;
    try {

        const [libro] = await pool.query('SELECT * FROM libros WHERE id = ?', [id]);
        if (libro.length === 0) {
            return res.status(404).json({ message: 'Libro no encontrado' });
        }
        res.status(200).json({ data: libro[0] });
    } catch (error) {
        console.error(`Error al obtener el libro con id ${id}:`, error);
        res.status(500).json({ message: 'Error al obtener el libro' });
    }

};
// Crear un nuevo libro     

export const createLibro = async (req, res) => {
    const { titulo, autor, isbn, publicacion, genero, disponible } = req.body;
    try {
        const [result] = await pool.query(
            'INSERT INTO libros (titulo, autor, isbn, año_publicacion, genero, disponible) VALUES (?, ?, ?, ?, ?, ?)',
            [titulo, autor, isbn, publicacion, genero, disponible]
        );
        
        res.status(201).json({ id: result.insertId, message: 'Libro creado correctamente' });
    } catch (error) {
        console.error('Error al crear el libro:', error);
        if (error.errno === 1062) { // Código de error para clave duplicada en MySQL
            return res.status(400).json({ message: 'El ISBN ya existe. Debe ser único.' });
        }
        res.status(500).json({ message: `Error al crear el libro. ${error.sqlMessage}` });
    }
};
// Actualizar un libro existente        
export const updateLibro = async (req, res) => {
    const { id } = req.params;
    const { titulo, autor, isbn, publicacion, genero, disponible } = req.body;
    try {

        const [result] = await pool.query(
            'UPDATE libros SET titulo = ?, autor = ?, isbn = ?, year_publicacion = COALESCE(?, year_publicacion), genero = COALESCE(?, genero), disponible = COALESCE(?, disponible) WHERE id = ?',
            [titulo, autor, isbn, publicacion, genero, disponible, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Libro no encontrado' });
        }
        res.status(200).json({ message: 'Libro actualizado correctamente' });
    } catch (error) {
        console.error(`Error al actualizar el libro con id ${id}:`, error);
        res.status(500).json({ message: 'Error al actualizar el libro' });
    }

};
// Eliminar un libro por ID 
export const deleteLibro = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM libros WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Libro no encontrado' });
        }
        res.status(200).json({ message: 'Libro eliminado correctamente' });
    }
    catch (error) {
        console.error(`Error al eliminar el libro con id ${id}:`, error);
        res.status(500).json({ message: 'Error al eliminar el libro' });
    }
};  