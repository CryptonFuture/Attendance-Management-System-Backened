const { app } = require('./app.js')
const { connectMongoDB } = require('./mongodb_connection/connection.js')

connectMongoDB()

const port = process.env.PORT

app.listen(port, () => {
    console.log(`listening on port: ${port}`);
})