const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB conectado");
})
.catch((err)=>{
    console.log(err);
});

const VehiculoSchema = new mongoose.Schema({

    marca:String,

    modelo:String,

    anio:Number,

    precio:Number,

    imagen:String

});

const Vehiculo =
mongoose.model(
"Vehiculo",
VehiculoSchema
);

app.get("/vehiculos", async(req,res)=>{

    const vehiculos =
    await Vehiculo.find();

    res.json(vehiculos);

});

app.post("/vehiculos", async(req,res)=>{

    const nuevoVehiculo =
    new Vehiculo(req.body);

    await nuevoVehiculo.save();

    res.json({

        mensaje:"Vehículo registrado",

        nuevoVehiculo

    });

});

const PORT =
process.env.PORT || 3000;

app.listen(PORT, ()=>{

console.log(
`Servidor activo ${PORT}`
);

});