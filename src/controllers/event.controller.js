import { createEventService, updateEventService, getAllEvents } from "../services/event.service.js" 
import { EVENT_STATUS } from "../constants/event-status.js"
import { isValidId, isValidDate } from "../utils/validation.utils.js"
import { ValidationError } from "../utils/validation-error.js";

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export const getEvents = async ( req, res) => {
    try{

        //SACO LOS FILTROS DE LOS QUERY PARAMS
        const filters = {}

        const {status, category, location, search, dateFrom, dateTo } = req.query
        
        // Si no piden estado, mostramos solo los publicados (lo que ve cualquier visitante)
        
        if (status === undefined) {
            filters.status = EVENT_STATUS.PUBLISHED
        } else if (Object.values(EVENT_STATUS).includes(status) ) {
            filters.status = status
        } else {
            throw new ValidationError(`status inválido. Valores permitidos: ${EVENT_STATUS.join(', ')}`)
        }
            
        if (category !== undefined) {
            
            if (!isValidId(category)) {
                throw new ValidationError('category tiene que ser un id válido')
            }
            filters.category = category
        }

        if (location) filters.location = String(location).trim()
        if (search) filters.search = String(search).trim()

        if (dateFrom !== undefined ){
            if( isValidDate( dateFrom ) ){

                filters.dateFrom = new Date(dateFrom)
            }
            else{
                throw new ValidationError('dateFrom no es una Fecha válida')
            }
        }
        
        if (dateTo !== undefined ){
            if( isValidDate( dateTo ) ){

                filters.dateTo = new Date(dateTo)
            }
            else{
                throw new ValidationError('dateTo no es una Fecha válida')
            }
        }

        //PAGINATION
        //TODO: validar
        const {page, limit, sort } = req.query
        const pagination = { "page":page, "limit": limit , sort: sort }

        const lEvents = await getAllEvents(filters, pagination);

        res.status(200).json({data:lEvents})
    }
    catch( error ){
        throw error
    }
} 

/**
 * Crea un evento. El organizer nunca se toma del body: siempre es el usuario
 * autenticado que hace la petición (req.user._id), dejado por la estrategia
 * 'current' de Passport y ya validado como organizer o admin por authorizeRoles.
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export const createEvent = async (req, res) => {
    try {

        const { title, description, category, date, location, capacity, price } = req.body
        //TODO: VALIDAR DATOS DE ENTRADA
        //TODO: SE PUEDE ARMAR UN OBJETO o DTO CON LA INFORMACION NECESARIA 

        const newEvent = await createEventService(title, description, category, date, location, capacity, price , req.user._id )

        res.status(201).json({ status: 'success', message: newEvent })
    }
    catch (error) {
        res.status(500).json({ error: 'Error al crear el Evento', info : error.toString() })
    }
}


/**
 * Crea un evento. El organizer nunca se toma del body: siempre es el usuario
 * autenticado que hace la petición (req.user._id), dejado por la estrategia
 * 'current' de Passport y ya validado como organizer o admin por authorizeRoles.
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export const updateEvent = async (req, res) => {
    try {

        //TODO: VALIDAR DATOS DE ENTRADA

        
        const { title, description } = req.body

        const updatedEvent = await updateEventService( req.event.id, title, description )

        res.status(200).json({ status: 'success', message: updatedEvent })
        

        
    }
    catch (error) {
        res.status(500).json({ error: 'Error al crear el Evento', info : error.toString() })
    }
}




/**
 * Actualiza el estado del Evento
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export const updateEventStatus = async (req, res) => {
    try {

        //TODO: VALIDAR DATOS DE ENTRADA

        /*

        1.- validar que el status que llega es un status valido ( tenemos el emun )
        2.- validar que el estado nuevo sea adminitido desde el estado actual del evento

        */

        /*
        
        const { title, description } = req.body

        const updatedEvent = await updateEventService( req.event.id, title, description )

        res.status(200).json({ status: 'success', message: updatedEvent })
        */
        res.status(200).json({ status: 'success', message: "" })
        
    }
    catch (error) {
        res.status(500).json({ error: 'Error al crear el Evento', info : error.toString() })
    }
}