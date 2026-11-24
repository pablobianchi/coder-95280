import {UserModel} from "../models/user.model.js"
import { getUserByEmail } from "../services/user.service.js"
import { createHash, isValidPassword} from "../utils/password.utils.js"
import { generateToken } from "../utils/jwt.utils.js"
import { env } from "../config/config.js"
/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
// export const register = async ( req, res) => {
    
//     const { first_name, last_name, email, password } = req.body

//     if (!first_name || !last_name || !email || !password) {
//         return res.status(400).json({
//             status: 'error',
//             message: 'Todos los campos son obligatorios'
//         })
//     }

//     const normalizedEmail = email.toLowerCase().trim()
//     const hashedPassword = await createHash( password );

//     // Antes se consultaba el modelo directo desde el controller:
//     // const userExists = await UserModel.findOne({ email: normalizedEmail })
//     const userExists = await getUserByEmail(normalizedEmail)

//     if (userExists) {
//         return res.status(409).json({
//             status: 'error',
//             message: 'Ya existe un usuario registrado con ese email'
//         })
//     }

//     const newUser = await UserModel.create({
//             first_name:first_name,
//             last_name: last_name,
//             email: normalizedEmail,
//             password: hashedPassword,
//             role: 'user'
//     })

//     res.status(201).json({"data":newUser})
// }

export const registerResponse = async (req, res) => {
    res.status(201).json({
        status: 'success',
        message: 'Usuario registrado exitosamente',
        payload: {
            id: req.user._id,
            first_name: req.user.first_name,
            last_name: req.user.last_name,
            email: req.user.email,
            role: req.user.role
        }
    })
}

// export const login = async ( req, res) => {
//     const { email, password } = req.body

//     if (!email || !password) {
//         return res.status(400).json({
//             status: 'error',
//             message: 'Todos los campos son obligatorios'
//         })
//     }

//     try {
//         const normalizedEmail = email.toLowerCase().trim()
//         const user = await getUserByEmail(normalizedEmail)

//         if (!user) {
//             return res.status(401).json({
//                 status: 'error',
//                 message: 'Credenciales inválidas'
//             })
//         }

//         const isPasswordValid = await isValidPassword(password, user.password)

//         if (!isPasswordValid) {
//             return res.status(401).json({
//                 status: 'error',
//                 message: 'Credenciales inválidas'
//             })
//         }

//         const tokenUser = {
//             id: user._id,
//             email: user.email
//         }

//         const token = generateToken(tokenUser)
//         // res.json({ token })

//         res.cookie('currentUser', token,{
//             httpOnly: true,
//             maxAge: 60 * 60 * 1000, // 1 hora
//             sameSite: 'lax',
//             secure: env.NODE_ENV === 'production' // solo HTTPS cuando esta en producción
//         })

//         res.status(200).json({ status: 'success', message: 'Inicio de sesión exitoso' })
//     }
//     catch (error) {
//         res.status(500).json({ status: 'error', message: 'Error interno del servidoree' })
//     }
// }

export const loginResponse = async (req, res) => {
    const tokenUser = {
        id: req.user._id.toString(),
        email: req.user.email,
        role: req.user.role
    }
    // ... rest of the function

    const token = generateToken(tokenUser)

    res.cookie('currentUser', token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000, // 1 hora
        sameSite: 'lax',
        secure: env.NODE_ENV === 'production' // solo HTTPS cuando esta en producción
    })

    res.status(200).json({
        status: 'success',
        message: 'Inicio de sesión exitoso',
        payload: {
            id: req.user._id
        }
    })
}

export const current = async (req, res) => {
    res.status(200).json({ status: 'success', data: req.user })
}

export const logout = async (req, res) => {
    res.clearCookie('currentUser')
    res.status(200).json({ status: 'success', message: 'Cierre de sesión exitoso' })
}