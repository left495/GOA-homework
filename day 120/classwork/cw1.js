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


// function calculateScores(studentName,subject,...scores){
    
//     let len = scores.length
//     let sum = scores.reduce((a,x)=>a+x)
//     let res = sum/len

//     if(res>=90){
//         console.log('Excellent');
//     }else if(res>=70){
//         console.log('Good');
//     }else{
//         console.log('Needs Improvement');
//     }
    
// }


// console.log(calculateScores('tsotne',15,90,80,70,76,100,86));
// console.log(calculateScores('irakli',20,92,84,73,79,86,100));
// console.log(calculateScores('tekla',17,92,78,98,100,99,97));






// 2)
// const students = ["Goga", "Nika", "Ana", "Luka", "Mariam", "Gio"];


// let [name,name2,...otherStudents] = students

// console.log(name,name2,otherStudents);

// otherStudents = [...otherStudents,'Saba']

// პირობები:
// 1. დესტრუქტურიზაციის გამოყენებით პირველ ცვლადში შეინახე პირველი მოსწავლის სახელი.
// 2. მეორე ცვლადში შეინახე მეორე მოსწავლის სახელი.
// 3. დანარჩენი ყველა მოსწავლის სახელი შეინახე ...otherStudents ცვლადში.
// 4. დაბეჭდე სამივე შედეგი.
// 5. otherStudents სიაში დაამატე ახალი მოსწავლე "Saba" Spread Operator-ის გამოყენებით.

// // 3)
// const employee = {
//     name: "Goga",
//     age: 22,
//     position: "Developer",
//     salary: 3000,
//     city: "Tbilisi",
//     experience: 3
// };


// let {position,name:name1,...otherInfo} = employee
// console.log(name1,position,otherInfo);

// let newObject = {...otherInfo}

// newObject.department = "IT"

// console.log(newObject);


// პირობები:
// 1. დესტრუქტურიზაციის გამოყენებით ცალკე ცვლადებში შეინახე name და position.
// 2. დანარჩენი ყველა property შეინახე ...otherInfo ცვლადში.
// 3. დაბეჭდე name და position.
// 4. დაბეჭდე otherInfo.
// 5. შექმენი ახალი ობიექტი updatedEmployee, რომელშიც Spread Operator-ის გამოყენებით გადაიტან otherInfo-ს ყველა property-ს და დაამატებ ახალ property-ს department: "IT".