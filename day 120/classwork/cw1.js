// 1)შექმენი ფუნქცია calculateScores(), რომელსაც ექნება შემდეგი პარამეტრები:
//   studentName — მოსწავლის სახელი.
//   subject — საგანი.
//   ...scores — მოსწავლის ყველა მიღებული ქულა.

// პირობები:
// 1. ფუნქციამ უნდა დაითვალოს ქულების ჯამი.
// 2. გამოთვალოს ქულების საშუალო არითმეტიკული.
// 3. თუ საშუალო ქულა 90 ან მეტია, დააბრუნოს "Excellent".
// 4. თუ საშუალო ქულა 70 ან მეტია, დააბრუნოს "Good".
// 5. სხვა შემთხვევაში დააბრუნოს "Needs Improvement".

// გამოიყენეთ for of ლუპი და resttt ოპპერატორიი.

// გამოიძახეთ ფუნქცია სამჯერ სხვადასხვა არგუმენტებით და ნახე კონსოლი


function calculateScores(studentName,subject,...scores){
    
    let len = scores.length
    let sum = scores.reduce((a,x)=>a+x)
    let res = sum/len

    if(res>=90){
        console.log('Excellent');
    }else if(res>=70){
        console.log('Good');
    }else{
        console.log('Needs Improvement');
    }
    
}


console.log(calculateScores('tsotne',15,90,80,70,76,100,86));
console.log(calculateScores('irakli',20,92,84,73,79,86,100));
console.log(calculateScores('tekla',17,92,78,98,100,99,97));



