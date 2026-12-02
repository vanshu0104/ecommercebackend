const dotenv = require('dotenv')
dotenv.config()                       

const express = require('express')
const cors = require('cors')
const colors = require('colors')
const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const categoryRoutes = require('./routes/categoryRoutes')
const productRoutes = require('./routes/productRoutes')

const app = express()

app.use(express.json())
app.use(cors())

connectDB()

app.get("/", (req, res) => {
    res.send("E-commerce API is running")
})

app.use("/auth", authRoutes)
app.use("/category", categoryRoutes)
app.use("/product", productRoutes)

const port = process.env.PORT || 5000

app.listen(port, () => {
    console.log(`Server is running on the port ${port}`.bgMagenta)
})
