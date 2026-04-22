import express from "express";


const app = express()


//write all the middleWare
app.use(express.json ())

app.get("/health-check",(_req,res) => {
    try {
        res.status(200).json({
            success:true,
            message: "server is healthy!",
            data: null
        })
    } catch (error:any) {
        res.status(400).json({
            success:false,
            error: error?.message
        })
        
    }
})


export {app}
