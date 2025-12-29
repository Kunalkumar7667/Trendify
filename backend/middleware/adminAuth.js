import jwt from 'jsonwebtoken'


const adminAuth = async (req, res, next) => {

    try {

            const { token } = req.headers
            if(!token){
                return res.json({success: false , message: 'User is not authenticated'})
            }
            const token_decod = jwt.verify(token, process.env.JWT_SECRET);
            if(token_decod !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD ){
                return res.json({success: false , message: 'User is not authenticated'})
            }
            next()

        
    } catch (error) {

        console.log(error);
        return res.json({success: false , message:error.message})
        
        
    }
}

export default adminAuth;  // export the middleware function  // export the middleware function  // export the middlewar