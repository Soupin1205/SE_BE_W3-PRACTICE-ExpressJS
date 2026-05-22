function validateQuery(req, res, next){
    const { minCredits, maxCredits } = req.query;

    //check if minCredits ais a number
    if(minCredits && isNaN(minCredits)){
        return res.status(400).json({
            error: "minCredits must be a number"
        });
    }       

    //check if maxCredits is a number
    if(maxCredits && isNaN(maxCredits)){
        return res.status(400).json({
            error: "maxCredits must be a number"
        });
    }

    //check invalid range
    if( minCredits && maxCredits && parseInt(minCredits) > parseInt(maxCredits) ){
        return res.status(400).json({
            error: "Invalid credit range"
        });
    }

    next();
}
export default validateQuery;