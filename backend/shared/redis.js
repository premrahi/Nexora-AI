import redis from "ioredis" ;


const Redis = new redis(process.env.REDIS_URL) ;

Redis.on("connect" , ()=> {
    console.log("Redis connected!  ")
})

export default Redis ;