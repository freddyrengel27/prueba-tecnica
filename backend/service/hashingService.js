import bcrypt from "bcrypt";


const hashingService = {

    encode: async (password) =>{
        const saltRounds = 10;
        const salt = await bcrypt.genSalt(saltRounds);
        return bcrypt.hash(password, salt)
                .then(res => res)
                .catch(error => console.log(error))
    },

    compare: (password, hash) =>{
        return bcrypt.compare(password, hash)
            .then(res => res)
            .catch(error => console.log(error))
    }

};

export default hashingService;