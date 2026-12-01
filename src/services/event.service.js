import { EventModel } from "../models/event.model.js"




export const getEventById = async id => {
    return await EventModel.findById(id)
}

export const createEventService = async( title, description, user ) => {

    const newEvent = await EventModel.create({
            title,
            description,
            organizer: user
    })


}

export const updateEventService = async( id, title, description ) => {

    const newEvent = await EventModel.findById(id).updateOne( {
            title,
            description
    })


}