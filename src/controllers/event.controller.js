import { createEventService, updateEventService } from "../services/event.service.js" 
import { env } from "../config/config.js"
/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export const getEvents = async ( req, res) => {
    try{
        res.status(200).json({data:['123', '456']})
    }
    catch( error ){
        res.status( 500 ).json({ status: 'error', message: 'Error interno del servidor' });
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

        //TODO: VALIDAR DATOS DE ENTRADA

        const { title, description } = req.body

        const newEvent = await createEventService(title, description, req.user._id )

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