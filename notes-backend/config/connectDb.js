import mongoose from 'mongoose'

async function connectDb() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/notes')
        console.log('database connected successfully')
    } catch (error) {
        console.error('database initial connection error')
        process.exit(1)
    }
}

mongoose.connection.on('disconnected', () => {
    console.log('database disconnected')
})

export default connectDb