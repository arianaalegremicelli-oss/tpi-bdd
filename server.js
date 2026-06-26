const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Configuración de la base de datos (Asumiendo XAMPP default: root sin pass)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'votacion_db'
});

// Conectar a MySQL
db.connect((err) => {
    if (err) {
        console.error('Error conectando a la base de datos: ', err);
        return;
    }
    console.log('Conexión exitosa a la base de datos MySQL');
});

// Endpoint para obtener resultados
app.get('/resultados', (req, res) => {
    // Obtenemos los logs crudos
    db.query('SELECT * FROM votos', (err, rows) => {
        if (err) return res.status(500).json(err);
        
        // Hacemos la consulta agregada relacional para los contadores
        db.query('SELECT opcion, COUNT(*) as total FROM votos GROUP BY opcion', (err2, conteoRows) => {
            if (err2) return res.status(500).json(err2);
            
            const resultadosFormateados = { "Opción A": 0, "Opción B": 0 };
            conteoRows.forEach(row => {
                resultadosFormateados[row.opcion] = row.total;
            });
            
            res.json({
                logCrudo: rows,
                conteos: resultadosFormateados
            });
        });
    });
});

// Endpoint para registrar un voto (Dato "crudo")
app.post('/votar', (req, res) => {
    const { opcion } = req.body;
    
    // Generar datos para el log "no estructurado" convertido a tabla
    const id_transaccion = Math.random().toString(36).substring(2, 15);
    const fecha = new Date(); // En mysql será datetime

    const query = 'INSERT INTO votos (opcion, fecha, id_transaccion) VALUES (?, ?, ?)';
    
    db.query(query, [opcion, fecha, id_transaccion], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(200).json({ message: "Voto registrado exitosamente" });
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
