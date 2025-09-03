import {Inngest} from "inngest";

export const inngest = new Inngest({
    id : "sensai",
    name: "Sensai",
    credentials: {
        gemini:{
            apikey : process.env.GEMINI_API_KEY,
        },
    },
});