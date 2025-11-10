const constants = require("../constants");

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  console.log(statusCode);
  switch (statusCode) {
    case constants.VALIDATION_ERROR:
      res.status(statusCode).json({
        title: "Validation Error",
        message: err.message,
        stackTree: err.stack,
      });
      break;
    case constants.UNAUTHORIZED_ERROR:
      res.status(statusCode).json({
        title: "Unauthorized Error",
        message: err.message,
        stackTree: err.stack,
      });
      break;
    case constants.FORBIDDEN:
      res.status(statusCode).json({
        title: "Forbidden",
        message: err.message,
        stackTree: err.stack,
      });
      break;
    case constants.NOT_FOUND:
      res.status(statusCode).json({
        title: "Not Found",
        message: err.message,
        stackTree: err.stack,
      });
      break;
    case constants.SERVER_ERROR:
      res.status(statusCode).json({
        title: "Server Error",
        message: err.message,
        stackTree: err.stack,
      });
      break;
    default:
      res.status(statusCode).json({
        title: "Unknown Error",
        message: err.message,
        stackTree: err.stack,
      });
      break;
  }
};

module.exports = errorHandler;

//-----------------------------------------------------------------------------------------------------
// const errorHandler = (err,req,res,next)=>{
//     const statusCode = res.statusCode? res.statusCode :500;
//     res.status(statusCode).json({title: "validation err",message:err.message })

// }

// module.exports= errorHandler;
