

const errorHandler = (res, error) => {
    if(error.statusCode){
        return res.status(error.statusCode).send({
            message: error.message,
            errors: error.errorList
        });
    }else{
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

export default errorHandler;    