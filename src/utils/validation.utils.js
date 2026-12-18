import { isValidObjectId } from 'mongoose'

/**
 * Indica si un id tiene formato válido de MongoDB.
 * Sirve para responder 400 (dato inválido) en vez de 404 o 500.
 * @param {string} id
 * @returns {boolean}
 */
export const isValidId = id => isValidObjectId(id)



export const isValidObjectId = (id) => /^[a-f\d]{24}$/i.test(id)