import express from 'express'
import notesController from './notes.controller.js'
const notesRouter = express.Router()
const { getNotes, createNote, deleteNote, updateNote } = notesController

notesRouter.get('/', getNotes)
notesRouter.post('/create', createNote)
notesRouter.delete('/:id', deleteNote)
notesRouter.put('/:id', updateNote)

export default notesRouter