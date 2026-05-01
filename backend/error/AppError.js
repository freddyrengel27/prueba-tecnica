
class AppError extends Error {
    constructor(message, statusCode, errorList = [], typeError) {
        super(message);
        this.statusCode = statusCode;
        this.typeError = typeError;
        this.errorList = errorList;
    }
}

export default AppError;