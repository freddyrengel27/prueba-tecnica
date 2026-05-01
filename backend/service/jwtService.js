import jwt from 'jsonwebtoken';

const options = {
    expiresIn: '48h'
};

const jwtService = {

    generateToken: (payload) => {
        return jwt.sign(payload, process.env.JWT_SECRET_KEY, options);
    },

    verifyToken: (token) => {
        return jwt.verify(token, process.env.JWT_SECRET_KEY, options);
    }

};
export default jwtService;