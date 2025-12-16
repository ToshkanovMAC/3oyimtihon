// 2
// function engkatta(a, b, c) {
//     if (a >= b && a >= c) {
//         console.log(a);
//     } else if (b >= a && b >= c) {
//         console.log(b);
//     } else {
//         console.log(c);
//     }
// }

// engkatta(5, 12, 9);

// 5
// function sonnianiqla(son) {
//     if (son > 0) {
//         alert("Musbat");
//     } else if (son < 0) {
//         alert("Manfiy");
//     } else {
//         alert("Nol");
//     }
// }

// sonnianiqla(5);

// 6
// function juftsonlarsanasi(start, end) {
//     let count = 0;

//     for (let i = start; i <= end; i++) {
//         if (i % 2 === 0) {
//             count++;
//         }
//     }

//     console.log(count);
// }

// juftsonlarsanasi(1, 10);

// 7
// function toqyigindi(n) {
//     let a = 0;

//     for (let i = 1; i <= n; i++) {
//         if (i % 2 !== 0) {
//             a += i;
//         }
//     }

//     console.log(a);
// }

// toqyigindi(10);

// 10
// function kiyimtavsiyasi(temp) {
//     if (temp >= 25) {
//         console.log("Yengil kiyining");
//     } else if (temp >= 15 && temp < 25) {
//         console.log("Oddiy kiyining");
//     } else {
//         console.log("Issiq kiyining");
//     }
// }

// kiyimtavsiyasi(10);

// 11
// function faslnianiqla(oy_raqami) {
//     if (oy_raqami === 12 || oy_raqami === 1 || oy_raqami === 2) {
//         console.log("Qish");
//     } else if (oy_raqami >= 3 && oy_raqami <= 5) {
//         console.log("Bahor");
//     } else if (oy_raqami >= 6 && oy_raqami <= 8) {
//         console.log("Yoz");
//     } else if (oy_raqami >= 9 && oy_raqami <= 11) {
//         console.log("Kuz");
//     } else {
//         console.log("Notogri oy raqami");
//     }
// }
// faslnianiqla(4);

// 12
// function jarimahisobla(limit, tezlik) {
//     if (tezlik > limit) {
//         let oshish = tezlik - limit;

//         if (oshish >= 10 && oshish <= 20) {
//             console.log("Kichik jarima");
//         } else if (oshish > 20 && oshish <= 40) {
//             console.log("Ortacha jarima");
//         } else if (oshish > 40) {
//             console.log("Katta jarima");
//         } else {
//             console.log("Jarima yoq");
//         }
//     } else {
//         console.log("Tezlik meyorda");
//     }
// }

// jarimahisobla(60, 85);

// 14
// function chegirmalinarx(summa, status) {
//     let chegirma = 0;

//     if (status === "bronza") {
//         chegirma = 0.05;
//     } else if (status === "kumush") {
//         chegirma = 0.10;
//     } else if (status === "oltin") {
//         chegirma = 0.15;
//     } else {
//         console.log("Notogri status");
//         return;
//     }

//     let yakuniyNarx = summa - (summa * chegirma);
//     console.log(yakuniyNarx);
// }

// chegirmalinarx(100000, "kumush");


// oq rangdagi misollar
// 1-masala
// function ishora(x) {
//     if (x < 0) {
//         return -1;
//     } else if (x === 0) {
//         return 0;
//     } else {
//         return 1;
//     }
// }

// let a = -5;
// let b = 10;

// console.log(ishora(a) + ishora(b));

// 3-masala
// const P = 3.1415;

// function doira_yuzi(R) {
//     return P * R * R;
// }
// let R1 = 2;
// let R2 = 5;
// let R3 = 7;

// console.log("1-doira yuzi:", doira_yuzi(R1));
// console.log("2-doira yuzi:", doira_yuzi(R2));
// console.log("3-doira yuzi:", doira_yuzi(R3));

// 4-masala
// function daraja(n) {
//     let natija = 1;
//     for (let i = 0; i < n; i++) {
//         javob *= 2;
//     }
//     console.log("2" + n + " =", javob);
// }

// daraja(5);

// 7-masala
// function daraja(a, n) {
//     let natija = 1;
//     for (let i = 0; i < n; i++) {
//         natija *= a;
//     }
//     return natija;
// }

// console.log("2^5 =", daraja(2, 5));
// console.log("3^4 =", daraja(3, 4));
// console.log("5^0 =", daraja(5, 0)); 

// param1
// function MinElem(b) {
//     let a = b[0];
//     for (let i = 1; i < b.length; i++) {
//         if (b[i] < a) {
//             a = b[i];
//         }
//     }
//     return a;
// }

// let b = [5, 2, 9, 1, 7];
// console.log("b massividagi eng kichik element:", MinElem(b));


// param2
// function MaxElem(b) {
//     let a = b[0];
//     for (let i = 1; i < b.length; i++) {
//         if (b[i] > a) {
//             a = b[i];
//         }
//     }
//     return a;
// }

// let b = [12, 4, 8, 3];
// console.log("b massividagi eng katta element:", MaxElem(b));

