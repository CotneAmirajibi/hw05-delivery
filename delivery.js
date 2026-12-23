/* პროგრამა ითვლის შეკვეთის და მიტანის საფასურს.
   თუ მყიდველი ჯგუფის წევრია ან 50 ლარზე მეტს იხდის
   მიტანა უფასოა, წინააღმდეგ შემთხვევაში 5 ლარი.
   ხოლო ყოველ 2 კმ-ზე ემატება 1 ლარი.
 */

// data
let isMember = false;
let orderPrice = 200;
let distance = 11;
let deliveryFee = 5;
let totalPrice;

// calculation
if(distance > 5) {
    deliveryFee = deliveryFee + (distance - 5)/2;
}

// decision

if (isMember === true) {
    deliveryFee = 0;
} else if (orderPrice > 50) {
    deliveryFee = 0;
}
totalPrice = deliveryFee + orderPrice;
// result 

if (isMember === true || orderPrice > 50){
    console.log(`თქვენ უნდა გადაიხადოთ ${totalPrice} ლარი, მიწოდების დანამატი თქვენ არ გეხებათ`);
} else {
    console.log(`თქვენი შეკვეთის ფასია ${orderPrice}, მიწოდების დანამატია ${deliveryFee} რადგან მკურიერმა უნდა გაიაროს ${distance}კმ`);
    console.log(`სრული გადასახადი იქნება: ${totalPrice}`);
}