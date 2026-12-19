import { isValidObjectId } from 'mongoose'

/**
 * Indica si un id tiene formato válido de MongoDB.
 * Sirve para responder 400 (dato inválido) en vez de 404 o 500.
 * @param {string} id
 * @returns {boolean}
 */
export const isValidId = id => isValidObjectId(id)

/**
 * Evalua un input para ver si es una Fecha válida
 * @param {*} value 
 * @returns boolean
 */
export const isValidDate = value => {
    
    const valid_date = new Date(value)

    if ( valid_date.toString() == "Invalid Date" || Number.isNaN(valid_date.getTime())) {
        return false
    }

    return true
}


//export const isValidObjectId = (id) => /^[a-f\d]{24}$/i.test(id)