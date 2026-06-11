const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const dotenv = require('dotenv')
const AuthRoutes = require('./routes/AuthRoutes')

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(bodyParser.json({ limit: '10mb' }))
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }))

app.use('/api/user', AuthRoutes)

app.get('/', () => {
    console.log('Services is working');

})

module.exports = { app }

