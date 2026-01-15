DailySync

DailySync es una herramienta simple construida con Node.js, Express y TypeScript para recibir datos desde APIs protegidas por CORS, permitiendo su consumo y sincronización mediante un backend intermedio.

🚀 Características

Servidor Express

Soporte para APIs con restricciones CORS

Consumo de APIs externas con Axios

Programación de tareas con node-cron

Variables de entorno con dotenv

Desarrollo en TypeScript

Recarga automática con Nodemon

📦 Tecnologías usadas

Node.js

Express 

TypeScript

Axios

CORS

Node-Cron

Dotenv

Nodemon
⚙️ Instalación

Clona el repositorio:

git clone https://github.com/asalcas/dailysync.git
cd dailysync


Instala las dependencias:

npm install


Compila TypeScript:

npm run typescript

▶️ Uso
Modo desarrollo

Asegúrate de que el código esté compilado en dist/ y luego ejecuta:

npm start


Esto iniciará el servidor usando nodemon para recargar automáticamente los cambios.

📜 Scripts disponibles
Script	Descripción
npm start	Ejecuta el servidor desde dist/app.js
npm run typescript	Compila TypeScript en modo watch
🔐 Variables de entorno

Crea un archivo .env en la raíz del proyecto y define tus variables, por ejemplo:

PORT=3000
API_URL=https://api.ejemplo.com

🛠 Dependencias principales

axios – Cliente HTTP

express – Framework backend

cors – Manejo de CORS

node-cron – Tareas programadas

dotenv – Variables de entorno

typescript – Tipado estático
