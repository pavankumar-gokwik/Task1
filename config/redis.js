import { createClient } from 'redis';

const redisClient = createClient({
    socket: {
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT
    },
    password: process.env.REDIS_PASSWORD,
});



redisClient.on('error', err => console.log('Redis Client Error', err)); 

export const connectRedis = async () => {
    if(!redisClient.isOpen){
        await redisClient.connect();
        console.log("Redis Connecred");
    }
}

export default redisClient;
