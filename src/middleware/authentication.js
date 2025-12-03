import jwt from 'jsonwebtoken';
import 'dotenv/config';
const secret_key = process.env.JWT_SECRET_KEY || "b0d4582360ba8ba55e74bb2fc866cfc2";
// Middleware para verificar el token JWT
/* 
export const authentication = (req, res, next) => {
    const token = req.headers['authorization'].split(" ")[1]; 
    if (!token) return res.sendStatus(401);
    jwt.verify(token, secret_key, (err) => {
        if (err) return res.sendStatus(403);
        next();
    });
}

*/
export const authentication = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    if (!authHeader) {
        return res.status(401).json({ message: "Token requerido" });
    }

    const token = authHeader.split(" ")[1]; 

    if (!token) {
        return res.status(401).json({ message: "Formato de token inválido" });
    }

    jwt.verify(token, secret_key, (err) => {
        if (err) return res.status(403).json({ message: "Token inválido" });
        next();
    });
};