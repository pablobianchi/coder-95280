import { Schema, model } from 'mongoose';
import { EVENT_STATUS } from '../constants/event-status.js';

const eventSchema = new Schema({
    title: {
        type: String,
        required: [true, 'El título del evento es obligatorio.'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'La descripción es obligatoria.'],
        trim: true,
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: 'categories',
        required: [true, 'La categoría del evento es obligatoria.'],
    },
    date: {
        type: Date,
        required: [true, 'La fecha del evento es obligatoria.'],
    },
    // Una ubicación física ('Buenos Aires', 'Córdoba') o 'Online'
    location: {
        type: String,
        required: [true, 'La ubicación del evento es obligatoria.'],
        trim: true,
    },
    // Cupo: mínimo 1
    capacity: {
        type: Number,
       // required: [true, 'La capacidad del evento es obligatoria.'],
        default: 1,
        min: [1, 'La capacidad tiene que ser al menos 1.'],
    },
    // Precio: mínimo 0 (gratuito)
    price: {
        type: Number,
        default: 0,
        min: [0, 'El precio no puede ser negativo.'],
    },
    status: {
        type: String,
        emun: EVENT_STATUS,
        default: EVENT_STATUS.DRAFT,
    },
    organizer: {
        type: Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'El organizador del evento es obligatorio.'],
    },
    },
    {
    timestamps: true
});

export const EventModel = model('events', eventSchema);
