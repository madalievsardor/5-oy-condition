alert("Hozir random son chiqishni boshlaydi!")
let random = Math.floor(Math.random() * 10)
if (random >= 5) {
    alert(`Random son ${random} davom etishingiz mumkun`)
    let market = prompt("1) Non - 3000 \n2) Pepsi - 18000 \n3) Olma - 5000 \n4) Banan - 25000 \n5) Shakar - 10000")
    if (market == 1) {
        let non = prompt("Non sotib olish uchun 3000 so'm kiriting")
        if (non >= 3000) {
            console.log("Non sotib oldingiz")
        } else {
            console.log("Mablag' yetarli emas!")
        }
    } else if (market == 2) {
        let pepsi = prompt("Pepsi sotib olish uchun 18000 so'm kiriting")
        if (pepsi >= 18000) {
            console.log("Pepsi sotib oldingiz")
        } else {
            console.log("Mablag' yetarli emas!")
        }
    } else if (market == 3) {
        let olma = prompt("Olma sotib olish uchun 5000 so'm kiriting")
        if (olma >= 5000) {
            console.log("Olma sotib oldingiz");
        } else {
            console.log("Mablag' yetarli emas!")
        }
    } else if (market == 5) {
        let banan = prompt("Banan sotib olish uchun 25000 so'm kiriting")
        if (banan >= 25000) {
            console.log("Banan sotib oldingiz")
        } else {
            console.log("Mablag' yetarli emas!")
        }
    } else {
        alert("Noto'gri qiymat")
    }
} else{
    alert(`Sizda chiqdi ${random} random son 5 dan kichik bo'lgani uchun davom eta olmaysiz(`)
}