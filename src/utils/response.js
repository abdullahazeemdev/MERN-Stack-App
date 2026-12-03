const sucRes = (statusCode , status , message , res , data = []) => {
     res.status(statusCode).json({
        status,
        message,
        data
     })
}

const errRes = (statusCode , status , message , res) => {
    res.status(statusCode).json({
        status,
        message
     })
    
}

export {sucRes , errRes}