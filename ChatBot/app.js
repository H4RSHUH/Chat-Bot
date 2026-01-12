import express from "express";
import { getAPIReply } from "./llm.js";
import cors from "cors";
const app = express();
app.use(cors())
app.use(express.json());


const conversation = {}
app.post("/chat", async (req, res)=>{
    const {message} = req.body;
    const userId= "default-user"

    if(!conversation[userId]){
        conversation[userId] = []
    }
    conversation[userId].push({role: "user", content: message})
    try{
        const reply = await getAPIReply(conversation[userId]);

        conversation[userId].push({role: "assistant", content: reply})
        res.json({reply: reply});
    }catch(error){
        console.log(error);
        res.status(500).json({message: "Something went wrong"});
    }
})

app.listen(3000);