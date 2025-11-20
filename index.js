import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import chalk from 'chalk'
import router from './routes/index.js'
import errorHandler from './middleware/errorHandler.js'
dotenv.config()

const PORT = process.env.PORT

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api',router)
app.use(errorHandler)

app.listen(PORT,()=>{
    console.log(chalk.blueBright(`App is running on Port ${PORT}`));
});