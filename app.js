import express from 'express'
import bcrypt from 'bcrypt'

const app = express()
const port = 3001

const users = []

app.use(express.json())

app.post("/register" , async(req , res)=> {
    try {
        const {name , email , password} = req.body

        const userFind = users.find((data) => email == data.email)
        if(userFind){
            res.status(400).json({message: "Wrong user or password !"})
        }
        const hashedPassword = await bcrypt.hash(password , 10)
        users.push({name , email , password:hashedPassword})
        res.status(201).json({message: "User registered successfully"})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})

app.post("/login" , async (req , res) => {
    try {
        const {email , password } = req.body
        const userFind = users.find((data) => email == data.email)
        if(!userFind){
            res.status(400).json({message: "Wrong user or password !"})
        }
        const matchPassword = bcrypt.compare(password , userFind.password)
        if(matchPassword){
            res.status(200).send("logged in successfully")
        }else{res.status(400).json({message: "Wrong user or password !"})}
    } catch (error) {
        res.status(500).json({message:error.message})
    }
})

app.listen(port , ()=> {
    console.log(`server is started on port ${port}`)
})