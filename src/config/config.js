import { config } from "dotenv"

config()

export const env = {

    PORT: process.env.PORT,
    MONGO_URL: process.env.MONGO_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    EXPIRATION_TIME: process.env.EXPIRATION_TIME
}