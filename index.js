/*
import express from "express"
import cors from "cors"
import { configDotenv } from "dotenv"
import rutasLog from "./src/routes/auth.routes.js"
import rutasProductos from "./src/routes/products.routes.js"

const app = express();
const PORT = process.env.PORT || 3000;

const corsConfig = {
    origin: ['http://localhost:3000', 'https://midominio.com'], 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],                  
    allowedHeaders: ['Content-Type', 'Authorization'],          
    exposedHeaders: ['Content-Length'],                         
    credentials: true,                                          
    maxAge: 600,                                                
    optionsSuccessStatus: 204                                   
}

app.use(cors(corsConfig))
app.use(express.json())

app.use(cors(corsConfig))
app.use(express.json())

app.use("/api", rutasLog)

app.use((req, res, next) => {
    console.log(`Datos received at:  ${req.method} ${req.url}`);
    next();
});

app.use("/api", rutasProductos)

app.use((req, res, next) => {
    res.status(404).send('Recurso no encontrado o ruta inválida');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

*/

import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";
import rutasLog from "./src/routes/auth.routes.js";
import rutasProductos from "./src/routes/products.routes.js";

configDotenv(); // ⬅️ Llamar a la configuración de .env al inicio
const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de CORS
const corsConfig = {
    origin: ['http://localhost:3000', 'https://midominio.com'], 
    methods: ['GET', 'POST', 'PUT', 'DELETE'], 
    allowedHeaders: ['Content-Type', 'Authorization'], 
    credentials: true,
    optionsSuccessStatus: 204
}

// 1. Middlewares globales
app.use(cors(corsConfig));
app.use(express.json()); 

// Middleware de logging (opcional, pero puede ayudar en depuración)
app.use((req, res, next) => {
    console.log(`Datos received at: ${req.method} ${req.url}`);
    next();
});

// 2. Rutas de la API
// Todas las rutas que comienzan con /api
app.use("/api", rutasLog);      // Rutas de autenticación
app.use("/api", rutasProductos); // Rutas de productos (DEBE ir ANTES del 404)

// 3. Middleware de 404 (Debe ser el ÚLTIMO en la cadena de middleware)
// Si la solicitud llega aquí, significa que ninguna ruta anterior coincidió.
app.use((req, res, next) => {
    res.status(404).send('Recurso no encontrado o ruta inválida');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});