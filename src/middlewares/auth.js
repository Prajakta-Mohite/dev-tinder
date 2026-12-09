const authCheck = ( req,res,next) =>{
    const token = "xyznsdjfkjdfkj";
    const authorisedToken = token === "xyz";

    if(!authorisedToken)
    {
        res.status(401).send("Unauthorized token");
    }
    next();
}

const userToken = ( req,res,next) =>{
    const token = "xyz";
    const authorisedToken = token === "xyz";

    if(!authorisedToken)
    {
        res.status(401).send("Unauthorized token");
    }
    next();
}

module.exports = {authCheck,userToken};