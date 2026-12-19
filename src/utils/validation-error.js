/**
 * Error de Vaidacion de Request
 *
 * Lo lanza el Controller cuando no puede validar correctamente un dato
 *
 * Uso: throw new ValidationError('La fecha del evento es obligatoria')       → 400
 */
export class ValidationError extends Error {
    /**
     * @param {string} message - Mensaje claro para el cliente.
     * @param {number} [status=400] - Código HTTP de la respuesta.
     */
    constructor(message, status = 400) {
        super(message)
        this.name = 'ValidationError'
        this.status = status
    }
}
