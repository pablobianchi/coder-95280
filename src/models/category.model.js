import { Schema, model } from 'mongoose'

const categorySchema = new Schema({
    name: {
        type: String,
        required: [true, 'El nombre de la categoría es obligatorio.'],
        unique: true,
        trim: true,
    },
}, {
    timestamps: true
})

export const CategoryModel = model('categories', categorySchema)
