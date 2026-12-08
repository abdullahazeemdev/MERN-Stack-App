const sucRes = (statusCode , status , message , res , data = [],token) => {
     res.status(statusCode).json({
        status,
        message,
        data,
        token
     })
}

const errRes = (statusCode , status , message , res) => {
    res.status(statusCode).json({
        status,
        message
     })
    
}

export {sucRes , errRes}