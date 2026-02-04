let player = {
    name: "Player",
    chips: 145
}
let firstCard = 0
let secondCard = 0
let sum = 0
let cards = []
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.querySelector("#sum-el") /* Broader than getElementById */
let cardsEL = document.getElementById("cards-el")
let cardsEl2 = "Cards: "
let playerEl = document.getElementById("player-el")

/* 10:11:00 */

function startGame() {
    firstCard = getRandomCard()
    secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    isAlive = true
    hasBlackJack = false
    renderGame()
}

function renderGame() {
    playerEl.innerText = player.name + ": $" + player.chips
    sum = firstCard + secondCard 
    for (let i = 2; i < cards.length; i++){
        sum += cards[i] 
    }
    if (sum <= 20)  {
        message = "Do you want to draw a card?"
    } else if (sum === 21) {
        message = "You've got Blackjack!"
        hasBlackJack = true
    } else {
        message = "You're out of the game!"
        isAlive = false
    }
    messageEl.innerText = message
    sumEl.innerText = "Sum: " + sum
    cardsList()
}

function newCard() {
    if (isAlive === false) {
        cards = []
    } else if (isAlive === true && hasBlackJack === false) {
    cards.push(getRandomCard())
    sum = 0
    renderGame()
    }
}

function cardsList() {
    cardsEL.innerText = ""
    for (let i = 0; i < cards.length; i++){
        cardsEl2 += `${cards[i]} `
    }
    cardsEL.innerText = cardsEl2
    cardsEl2 = "Cards: "
}

function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1
    if (randomNumber > 10) {
        return 10
    } else if (randomNumber === 0) {
        return 11
    } else return randomNumber
}









