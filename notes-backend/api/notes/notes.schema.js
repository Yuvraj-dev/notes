import mongoose from 'mongoose'

const schema = {
    title: { type: String, required: true },
    description: {type: String }
}

const options = {
    timestamps: true,
    versionKey: false,
    toObject: { getters: true, setters: true },
    toJSON: { getters: true, setters: true },
    runSettersOnQuery: true,

}

const notesSchema = new mongoose.Schema(schema, options)

export default notesSchema