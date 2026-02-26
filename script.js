const instrument = [
    { category : "woodwins", name : "Flute", price:500 },
    { category : "woodwins", name : "Clarinet", price:200 },
    { category : "woodwins", name : "Oboe", price:4000 },
    { category : "brass", name : "Trompet", price:200 },
    { category : "brass", name : "Trombone", price:300 },
    { category : "brass", name : "French Horn", price:4300 },
    { category : "percussion", name : "Drum Set", price:500 },
    { category : "percussion", name : "Xylophone", price:4000 },
    { category : "percussion", name : "Cymbale", price:200 },
    { category : "percussion", name : "Marimba", price:3000 }
]

const filterInstruments = (instruCat) => {
    const instruments = (instruCat === "all" ? instrument :
                    instrument.filter(({category}) => category === instruCat))
    const instruFinal = instruments.map(({name, price}) => `<div class="instrument"><span class="name">${name}</span><span class="price">${price}</span></div>`)
        return instruFinal.join("")
}

const selectInstrument = document.querySelector(".combo")
const instrContainer = document.querySelector(".instruments")

selectInstrument.addEventListener("change", () => instrContainer.innerHTML = filterInstruments(selectInstrument.value))

