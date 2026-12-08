const mongoose = require('mongoose');

let memoryServer = null;

const connectDB = async () => {
  const primaryUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tourhub';

  try {
    console.log(`[Database] Attempting connection to MongoDB at: ${primaryUri}`);
    // Set a 3.5s timeout for initial local connection attempt
    await mongoose.connect(primaryUri, {
      serverSelectionTimeoutMS: 3500,
    });
    console.log(`[Database] Successfully connected to MongoDB (${mongoose.connection.host})`);
  } catch (primaryErr) {
    console.warn(`[Database] Primary MongoDB unreachable (${primaryErr.message}).`);
    console.log('[Database] Initializing high-speed in-memory MongoDB fallback for seamless zero-config demo...');

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      memoryServer = await MongoMemoryServer.create({
        instance: {
          dbName: 'tourhub_demo'
        }
      });
      const memoryUri = memoryServer.getUri();
      await mongoose.connect(memoryUri);
      console.log(`[Database] Embedded in-memory MongoDB connected successfully at: ${memoryUri}`);
    } catch (fallbackErr) {
      console.error('[Database] Failed to initialize in-memory database:', fallbackErr.message);
      throw fallbackErr;
    }
  }
};

const closeDB = async () => {
  try {
    await mongoose.disconnect();
    if (memoryServer) {
      await memoryServer.stop();
    }
  } catch (err) {
    console.error('[Database] Error closing DB:', err);
  }
};

module.exports = { connectDB, closeDB };
