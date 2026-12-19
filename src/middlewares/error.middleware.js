import { ValidationError } from '../utils/validation-error.js'

/**
 * Manejo CENTRALIZADO de errores.
 * Los controllers solo hacen next(error) y acá se decide el código de respuesta.
 *
 * El 500 queda SOLO para fallas reales del servidor:
 * los problemas de acceso se responden antes con 401 / 403, y los de datos con 400 / 404.
 */

export const errorHandler = (error, req, res, next) => {
  
    if (error instanceof ValidationError) {
        return res.status(error.status).json({ status: 'error', message: error.message })
    }

    //Mongoose rechazó el dato (required, min, enum, tipo inválido...)
    if (error.name === 'ValidationError' || error.name === 'CastError') {
        return res.status(400).json({ status: 'error', message: error.message })
    }

    //El body no es un JSON válido (lo detecta express.json())
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ status: 'error', message: 'El body no es un JSON válido' })
    }

    //Cualquier otra cosa: falla real del servidor
    console.error(error)
    res.status(500).json({ status: 'error', message: 'Error interno del servidor' })
}
