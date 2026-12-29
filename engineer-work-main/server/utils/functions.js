exports.checkAuth = (req, res, next) => {
    if( !req.isAuthenticated() ){
        res.json({
            message: 'Not authorized!'
        });
    } else {
        next();
    }
}
