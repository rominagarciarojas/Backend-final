
import express from "express";
import cors from "cors";
import { configDotenv } from "dotenv";
import rutasLog from "./src/routes/auth.routes.js";
import rutasProductos from "./src/routes/products.routes.js";

configDotenv(); // ⬅️ Llamar a la configuración de .env al inicio
const app = express();
const PORT = process.env.PORT || 3000;


const corsConfig = {
    origin: ['http://localhost:3000', 'https://midominio.com'], 
    methods: ['GET', 'POST', 'PUT', 'DELETE'], 
    allowedHeaders: ['Content-Type', 'Authorization'], 
    credentials: true,
    optionsSuccessStatus: 204
}


app.use(cors(corsConfig));
app.use(express.json()); 


app.use((req, res, next) => {
    console.log(`Datos received at: ${req.method} ${req.url}`);
    next();
});

app.use("/api", rutasLog);     
app.use("/api", rutasProductos); 

app.use((req, res, next) => {
    res.status(404).send('Recurso no encontrado o ruta inválida');
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});