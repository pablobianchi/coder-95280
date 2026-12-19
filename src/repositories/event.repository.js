import { EventModel } from '../models/event.model.js'

export const createEvent = async eventData => {
    return await EventModel.create(eventData)
}

/**
 * Actualiza solo los campos recibidos y devuelve el evento actualizado (con populate).
 * runValidators: true → también se respetan min, enum, required del modelo.
 */
export const updateEventStatus = async (id, status) => {
//TODO: que retorne un DTO

    return await EventModel.findByIdAndUpdate(
        id,
        {
            status: status,
        },
        { returnDocument: 'after', runValidators: true }
    )
        .populate('category', 'name')
        .populate('organizer', 'first_name last_name')
        .lean()
}

/**
 * Lista eventos con filtros, paginación y orden.
 * Devuelve la página pedida y el total (sin paginar) para armar los metadatos.
 */
export const findEvents = async (filters, { page, limit, sort }) => {

    
    const filter = {}

    // Coincidencia exacta
    if (filters.status) filter.status = filters.status
    
    if (filters.category) filter.category = filters.category

    // Coincidencia parcial sin distinguir mayúsculas: 'buenos' encuentra 'Buenos Aires'
    if (filters.location) {
        filter.location = { $regex: filters.location, $options: 'i' }
    }

    // Rango de fechas: $gte (mayor o igual) y $lte (menor o igual)
    if (filters.dateFrom || filters.dateTo) {
        filter.date = {}
        if (filters.dateFrom) filter.date.$gte = filters.dateFrom
        if (filters.dateTo) filter.date.$lte = filters.dateTo
    }

    // Búsqueda por texto en title O description
    if (filters.search) {
        const textRegex = { $regex: filters.search, $options: 'i' }
        filter.$or = [{ title: textRegex }, { description: textRegex }]
    }
 
    
    const skip = (page - 1) * limit

    // Las dos consultas son independientes: las lanzamos en paralelo
    const [events, total] = await Promise.all([
        EventModel.find(filter)
            .populate('category', "name")
            .populate('organizer', "first_name last_name")
            .sort(sort)
            .skip(skip)
            .limit(limit)
            .lean(),
            EventModel.countDocuments(filter)
    ])

    //TODO: Armar un dto para la respuesta
    return { events, total }
}