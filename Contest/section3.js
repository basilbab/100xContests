// Q1
import fs from 'fs'
// let emails = ''
// fs.readFile('user.json', 'utf-8', function (err, data) {
//     const jsonObject = JSON.parse(data);
//     for (let i = 0; i < jsonObject.length; i++) {
//         if (jsonObject[i].email) {
//             fs.appendFile('email.txt', jsonObject[i].email + '\n', (err) => {

//             });

//         }
//     }



// })

//Q2
let marks=[]
let total=0
let master_string=''
 fs.readFile('marks.json', 'utf-8', function (err, data) {
    const jsonObject = JSON.parse(data);
    for (let i = 0; i < jsonObject.length; i++) {
        if (jsonObject[i].marks) {
            marks.push(jsonObject[i].marks)           

        }
                  
    }
    marks.sort((a,b)=>a-b)
    let min_mark=marks[0]
    master_string+='Minimum Marks:'+min_mark+'\n'
   
    let max_mark=marks[marks.length-1]
    master_string+='Maximum Marks:'+max_mark+'\n'
    for(let j=0;j<marks.length;j++)
        total+=marks[j]
    let avg=total/marks.length
    master_string+='Average Marks:'+avg
    fs.writeFile('report.txt', master_string, (err) => {

    });
})