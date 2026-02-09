-- Eliminar la base de datos si existe y crearla de nuevo
DROP DATABASE IF EXISTS librerias;
CREATE DATABASE librerias;
USE librerias;

-- Crear la tabla libros
CREATE TABLE libros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  autor VARCHAR(100) NOT NULL,
  isbn VARCHAR(20) UNIQUE,
  year_publicacion INT,
  genero VARCHAR(50),
  disponible BOOLEAN DEFAULT true
);

-- Insertar 15 registros de libros
INSERT INTO libros (titulo, autor, isbn, year_publicacion, genero, disponible) VALUES
('Cien años de soledad', 'Gabriel García Márquez', '978-0-06-088328-7', 1967, 'Realismo mágico', true),
('Don Quijote de la Mancha', 'Miguel de Cervantes', '978-0-14-243723-0', 1605, 'Novela', true),
('1984', 'George Orwell', '978-0-452-28423-4', 1949, 'Distopía', true),
('El principito', 'Antoine de Saint-Exupéry', '978-0-15-646537-1', 1943, 'Fábula', false),
('Crimen y castigo', 'Fiódor Dostoyevski', '978-0-14-044913-0', 1866, 'Novela psicológica', true),
('Orgullo y prejuicio', 'Jane Austen', '978-0-14-143951-8', 1813, 'Romance', true),
('El señor de los anillos', 'J.R.R. Tolkien', '978-0-618-64015-7', 1954, 'Fantasía épica', false),
('Harry Potter y la piedra filosofal', 'J.K. Rowling', '978-0-439-70818-8', 1997, 'Fantasía', true),
('La sombra del viento', 'Carlos Ruiz Zafón', '978-0-14-303490-8', 2001, 'Novela gótica', true),
('Rayuela', 'Julio Cortázar', '978-0-394-75284-4', 1963, 'Ficción experimental', true),
('Los juegos del hambre', 'Suzanne Collins', '978-0-439-02348-1', 2008, 'Ciencia ficción', false),
('El código Da Vinci', 'Dan Brown', '978-0-307-47492-7', 2003, 'Thriller', true),
('La casa de los espíritus', 'Isabel Allende', '978-1-5011-1746-6', 1982, 'Realismo mágico', true),
('El alquimista', 'Paulo Coelho', '978-0-06-112241-5', 1988, 'Ficción', true),
('Dune', 'Frank Herbert', '978-0-441-17271-9', 1965, 'Ciencia ficción', false);

