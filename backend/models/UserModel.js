// Importa la conexión 'db' que configuramos previamente en el archivo de base de datos.
import { db } from '../config/db.js';

// Exporta una función que recibe el nombre y lo inserta en la tabla 'users'.
export const createUser = async (name) => { 
    
    // Define la consulta SQL. El signo '?' es un marcador de posición (placeholder) 
    // que sirve para evitar ataques de seguridad llamados "Inyección SQL".
    const sql = 'INSERT INTO users (name) VALUES (?)'; 
    
    // Ejecuta la consulta usando la conexión de la base de datos.
    // Pasamos [name] en un arreglo para que el sistema reemplace el '?' de forma segura.
    // 'await' espera a que la base de datos termine de escribir el registro.
    const [result] = await db.execute(sql, [name]); 
    
    // Retorna el resultado de la operación (como el ID generado o filas afectadas).
    return result; 
};