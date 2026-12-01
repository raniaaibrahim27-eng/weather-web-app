const request = require("request")

const geocode = (address, callback) => {
    const url = "https://api.mapbox.com/geocoding/v5/mapbox.places/" +
        encodeURIComponent(address) + ".json?limit=1&access_token=" + process.env.MAPBOX_TOKEN

    request({ url, json: true }, (error, response) => {
        if (error) {
            callback("Unable to connect to geocode service", undefined)
        } else if (response.body.message) {
            callback("Geocode API error: " + response.body.message, undefined)
        } else if (!response.body.features || response.body.features.length === 0) {
            callback("Country not found, try another name", undefined)
        } else {
            callback(undefined, {
                longitude: response.body.features[0].center[0],
                latitude: response.body.features[0].center[1]
            })
        }
    })
}

module.exports = geocode