const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        // Usar variable de entorno o local por defecto
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/spa_app';
        
        const conn = await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log(`✅ MongoDB conectado: ${conn.connection.host}`);
        console.log(`📊 Base de datos: ${conn.connection.name}`);
        
    } catch (error) {
        console.error('❌ Error conectando a MongoDB:', error.message);
        // En producción, no salir inmediatamente, intentar reconectar
        if (process.env.NODE_ENV === 'production') {
            console.log('⏳ Reintentando conexión en 5 segundos...');
            setTimeout(connectDB, 5000);
        } else {
            process.exit(1);
        }
    }
};

// Manejo de eventos de conexión
mongoose.connection.on('disconnected', () => {
    console.log('⚠️  MongoDB desconectado');
});

mongoose.connection.on('error', (err) => {
    console.error('❌ Error de MongoDB:', err);
});

module.exports = connectDB;