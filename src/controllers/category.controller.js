import { getAllCategories } from "../services/category.service.js" 

/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
export const getCategories = async ( req, res) => {
    try{
        const lCategories = await getAllCategories()
        res.status(200).json( lCategories )
    }
    catch( error ){
        res.status( 500 ).json({ status: 'error', message: 'Error interno del servidor' });
    }
} 
