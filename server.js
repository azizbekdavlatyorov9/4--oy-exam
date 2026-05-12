const express = require("express")
const cors = require("cors")
const exerciseRouter = require("./Router/exercise.routes")
require('dotenv').config()


const app = express()
const PORT = process.env.PORT || 3000
app.use(cors())
app.use(express.json())

// Router
app.use(exerciseRouter)


app.listen(PORT)