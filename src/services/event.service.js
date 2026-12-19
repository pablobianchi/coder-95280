import { EventModel } from "../models/event.model.js"
import { createEvent,findEvents } from "../repositories/event.repository.js"
import { EVENT_STATUS } from '../constants/event-status.js';


/*
const toMongoFilter = ({ status, category, location, dateFrom, dateTo, search }) => {
    const filter = {}

    // Coincidencia exacta
    if (status) filter.status = status
    if (category) filter.category = category

    // Coincidencia parcial sin distinguir mayúsculas: 'buenos' encuentra 'Buenos Aires'
    if (location) {
        filter.location = { $regex: escapeRegex(location), $options: 'i' }
    }

    // Rango de fechas: $gte (mayor o igual) y $lte (menor o igual)
    if (dateFrom || dateTo) {
        filter.date = {}
        if (dateFrom) filter.date.$gte = dateFrom
        if (dateTo) filter.date.$lte = dateTo
    }

    // Búsqueda por texto en title O description
    if (search) {
        const textRegex = { $regex: escapeRegex(search), $options: 'i' }
        filter.$or = [{ title: textRegex }, { description: textRegex }]
    }

    return filter
}
*/

const toMongoFilter = ({ status, category, search }) => {
    const filter = {}

    // Coincidencia exacta
    if (status) filter.status = status
    if (category) filter.category = category
     
    // Búsqueda por texto en title O description
    if (search) {
        const textRegex = { $regex: search, $options: 'i' }
        filter.$or = [{ title: textRegex }, { description: textRegex }]
    }

    return filter
}

export const getAllEvents = async (filters, pagination ) => {

    //TODO: Validar reglas de negocio en filters y pagination

    const { events, total } = await findEvents(filters, pagination)

    return {
        data: events,
        page: pagination.page,
        limit: pagination.limit,
        total,
        totalPages: Math.ceil(total / pagination.limit)
    }

                    

}

export const getEventById = async id => {
    return await EventModel.findById(id)
}

export const createEventService = async( title, description, category, date, location, capacity, price , user ) => {

    //TODO: AGREGAR TODAS VALIDACIONES DE REGLAS DE NEGOCIO

    //EJ:

    const valid_date = new Date(date)

    if ( valid_date.toString() == "Invalid Date" || Number.isNaN(valid_date.getTime())) {
        throw new Error('La fecha del evento no es válida')
    }

    if (valid_date <= new Date()) {
        throw new Error('La fecha del evento tiene que ser futura')
    }

    return await createEvent ({
            title:title,
            description:description,
            category:category,
            date:valid_date,
            location:location,
            capacity:capacity,
            price:price,
            status: EVENT_STATUS.DRAFT,
            organizer: user
    })


}

export const updateEventService = async( id, title, description ) => {

    const newEvent = await EventModel.findById(id).updateOne( {
            title,
            description
    })


}