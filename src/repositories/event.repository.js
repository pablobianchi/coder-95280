import { EventModel } from '../models/event.model.js'

export const createEvent = async eventData => {
    return await EventModel.create(eventData)
}