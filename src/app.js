const path = require("path")
require("dotenv").config({ path: path.join(__dirname, "../.env") })

const express = require("express")
const hbs = require("hbs")
const geocode = require("./tools/geocode")
const forecast = require("./tools/forecast")

const app = express()
const port = process.env.PORT || 3000

// static files
app.use(express.static(path.join(__dirname, "../public")))

// handlebars
app.set("view engine", "hbs")
app.set("views", path.join(__dirname, "../Temp1/views"))

app.get("/", (req, res) => {
    res.render("index", { title: "Weather App" })
})

// /weather?address=egypt
app.get("/weather", (req, res) => {
    const address = (req.query.address || "").trim()
    if (!address) {
        return res.send({ error: "You must provide a country name" })
    }

    geocode(address, (error, geoData) => {
        if (error) {
            return res.send({ error })
        }
        forecast(geoData.latitude, geoData.longitude, (error, weatherData) => {
            if (error) {
                return res.send({ error })
            }
            res.send({
                country: address,
                latitude: geoData.latitude,
                longitude: geoData.longitude,
                temperature: weatherData.temperature,
                condition: weatherData.condition
            })
        })
    })
})

app.get("*", (req, res) => {
    res.status(404).send("404 Page Not Found")
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
})