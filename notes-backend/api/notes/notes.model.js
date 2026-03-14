import mongoose from 'mongoose'
import notesSchema from './notes.schema.js'

const notesModel = mongoose.model('notes', notesSchema)

export default notesModel