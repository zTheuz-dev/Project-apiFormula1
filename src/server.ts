import fastify from "fastify";
import cors from "@fastify/cors";


const server= fastify ({logger:true});

server.register(cors, {
    origin: "*",
    methods: ["GET", "POST"]
});

interface driversParams {
    id:string;
}

const teams = [
    { id: 1, name: "ferrari", base: "Working, italy " },
    { id: 2, name: "Red Bull Racing" , base: "Working, UK" },
    { id: 3, name: "Mercedes", base: "Working, UK" },
];

const drivers = [
    { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
    { id: 2, name: "Lewis Hamilton", team: "Mercedes" },
    { id: 3, name: "Charles Leclerc", team: "Ferrari" },
];

server.get("/teams",async (request,response)=>{
    response.type("application/json").code(200);
    return {teams}  
});    

server.get("/drivers",async (request,response)=>{
    response.type("application/json").code(200);
    return {drivers}  
});

server.get<{Params:driversParams}>(
    "/drivers/:id",
    async (request,response)=>{

    const id = parseInt(request.params.id);
    const driver = drivers.find((driver) => driver.id === id);
    if (driver) {
        response.type("application/json").code(200);
        return { driver };
    } else {
        response.type("application/json").code(404);
        return { message: "Driver not found" };
    }
});


server.listen({port:3000}),()=>{
    console.log("Server init");
}