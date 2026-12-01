const form = document.getElementById("form1")
const input = document.getElementById("address")
const btn = document.getElementById("btn")
const errorEl = document.getElementById("error")
const resultEl = document.getElementById("result")

const setText = (id, text) => { document.getElementById(id).textContent = text }

form.addEventListener("submit", async (e) => {
    e.preventDefault()

    const address = input.value.trim()
    errorEl.textContent = ""
    resultEl.classList.add("hidden")

    if (!address) {
        errorEl.textContent = "Please enter a country name"
        return
    }

  btn.disabled = true
btn.classList.add("loading")
btn.textContent = "Loading..."

    try {
        const res = await fetch("/weather?address=" + encodeURIComponent(address))
        const data = await res.json()

        if (data.error) {
            errorEl.textContent = data.error
        } else {
            setText("country", data.country)
            setText("latitude", data.latitude)
            setText("longitude", data.longitude)
            setText("temp", data.temperature + " °C")
            setText("condition", data.condition)
            resultEl.classList.remove("hidden")
        }
    } catch (err) {
        errorEl.textContent = "Network error: unable to reach the server"
    }

    btn.disabled = false
   btn.classList.remove("loading")
   btn.textContent = "Get Weather"
})