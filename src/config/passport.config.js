import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import bcrypt from 'bcrypt';
import {UserModel} from '../models/user.model.js';
import { getUserByEmail } from '../services/user.service.js';
import { createHash, isValidPassword } from '../utils/password.utils.js';
import {env} from './config.js';
import { getUserById } from '../services/user.service.js';

passport.use(
 'register', new LocalStrategy(
    {
        usernameField: 'email',
        passReqToCallback: true,
    },
    async (req, email, password, done) => {
        try {
            const {first_name, last_name} = req.body;

            if(!first_name || !last_name || !email || !password) {
                return done(null, false, { message: 'All fields are required', status: 400 });
            }

            const normalizedEmail = email.toLowerCase().trim();
            const existingUser = await getUserByEmail(normalizedEmail);

            if (existingUser) {
                return done(null, false, { message: 'User already exists', status: 409});
            }

            const hashedPassword = await createHash(password);

            const newUser = new UserModel({
                first_name,
                last_name,
                email: normalizedEmail,
                password: hashedPassword,
            });

            await newUser.save();
            return done(null, newUser);
        }
        catch (error) {
            return done(error);
        }
    }
    )
 )

 passport.use(
    'login', new LocalStrategy(
        {
            usernameField: 'email'
        },
    
        async (email, password, done) => {
            try{
                const normalizedEmail = email.toLowerCase().trim();
                const user = await getUserByEmail(normalizedEmail);

                if(!user){
                    return done(null, false, { message: 'Invalid credentials', status: 401 });
                }

                const isPasswordValid = await isValidPassword(password, user.password);

                if(!isPasswordValid){
                    return done(null, false, { message: 'Invalid credentials', status: 401 });
                }
                return done(null, user);
            }
            catch (error) {
                done(error);
            }
        }
    )
)


const cookieExtractor = req => {
    let token = null

    if (req && req.cookies) {
        token = req.cookies.currentUser
    }

    return token
}


passport.use(
 'current', new JwtStrategy(
    {
        jwtFromRequest: cookieExtractor,
        secretOrKey: env.JWT_SECRET,
    },
    async (jwtPayload, done) => {
        try {
            const user = await getUserById( jwtPayload.id );

            if(!user) {
                return done(null, false, { message: 'Invalid User', status: 401 });
            }
           
            return done(null, user);
        }
        catch (error) {
            return done(error);
        }
    }
    )
 )


export default passport;