import notesService from "./notes.service.js"

const notesController = {
    getNotes,
    createNote,
    deleteNote,
    updateNote
}

async function getNotes(req, res, next) {
    const notes = await notesService.getNotes()
    const response = { message: 'notes fetched successfully', data: notes }
    res.status(200).json(response)
    process.nextTick(next)
}

async function createNote(req, res, next) {
    const { body = {} } = req
    const note = await notesService.createNote(body)
    const response = { message: 'note created successfully', data: note }
    res.status(201).json(response)
    process.nextTick(next)
}

async function deleteNote(req, res, next) {
    const { params = {} } = req
    const { id = '' } = params
    try {
        const note = await notesService.deleteNote(id)
        const response = { message: 'note deleted successfully' }
        res.status(200).json(response)
    }
    catch(error){
        const response = { message: error?.message }
        res.status(400).json(response)
    }
    process.nextTick(next)
}

async function updateNote(req, res, next) {
    const { params = {}, body = {} } = req
    const { id = '' } = params
    try {
        const note = await notesService.updateNote({ id, body })        
        const response = { message: 'note updated successfully', data: note }
        res.status(200).json(response)
    }
    catch(error){
        const response = { message: error?.message }
        res.status(400).json(response)
    }
    process.nextTick(next)
}

export default notesController