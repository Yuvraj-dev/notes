import notesModel from "./notes.model.js"

const notesService = {
    getNotes,
    createNote,
    deleteNote,
    updateNote
}

async function getNotes() {
    const notes = await notesModel.find({})
    return notes
}

async function createNote(body) {
    const { title = '', description = '' } = body
    const note = await notesModel.create({ title, description })
    return note
}

async function deleteNote(id) {
    const note = await notesModel.findByIdAndDelete(id)
    if(!note) {
        throw new Error('incorrect note id')
    }
}

async function updateNote(params) {
    const { id = '', body = {} } = params
    const { title = '', description = '' } = body
    const requestBody = { title, description }
    const note = await notesModel.findByIdAndUpdate(id, requestBody, { new: true, runValidators: true })
    if(!note) {
        throw new Error('incorrect note id')
    }
    return note
}

export default notesService