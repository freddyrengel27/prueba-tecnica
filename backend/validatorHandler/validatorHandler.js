
const validatorHandler = (validations) => {

    if(Object.values(validations).some(val => val.v === false)){
        const errors = Object.values(validations).filter(({v}) => !v).map(({message}) => {return{message}})
        return errors
    }

};

export default validatorHandler;