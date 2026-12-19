import { EventModel } from "../models/event.model.js"
import { createEvent,findEvents, updateEventStatus } from "../repositories/event.repository.js"
import { EVENT_STATUS } from '../constants/event-status.js';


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

export const updateEventStatusService = async( event, newStatus ) => {

    //TODO: AGREGAR TODAS VALIDACIONES DE REGLAS DE NEGOCIO
    /*
        1.- validar que el status que llega es un status valido ( tenemos el emun )
        2.- validar que el estado nuevo sea adminitido desde el estado actual del evento
    */
    return await updateEventStatus( event.id , newStatus )


}
