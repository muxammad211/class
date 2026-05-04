let day = prompt ("Bugun haftani nechinchi kuni?")
switch(Number (day)) {
    case 1:
        console.log("Dushanba");
        break
    case 2:
        console.log("Seshanba");
        break
    case 3:
        console.log("Chorshanba");
        break   
    case 4:
        console.log("Payshanba");
        break
    case 5:
        console.log("Juma");
        break
    case 6:
        console.log("Shanba");
        break
    case 7:
        console.log("Yakshanba");
        break    
    default:
        console.log("Siz manimcha marsda yashaysiz");        
}

// Ternary ? :
let user = 16 
console.log(user >= 16 ? "hello" : "Bye");

let guess = prompt ("brain or love")
console.log(guess === "brain" ? "🧠" : "❤️");
