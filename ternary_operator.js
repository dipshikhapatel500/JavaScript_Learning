const username=5>2 ? 'deep' : 'procoder'
const gender='F'
debugger
// const userMessage =`${gender==='f'? 'she':'He'} is a college student.`
// const userMessage=`${gender.toLowerCase()==='F' ? 'she' : 'he'} is a clg stu`
// const userMessage=`${gender.toLocaleLowerCase()==='F' ? 'she' : 'he'} is a clg stu`
const userMessage=`${gender.toUpperCase()==='F' ? 'she' : 'he'} is a clg stu`
console.log(userMessage)

// here null return false value so return shik  then shik is true so finally it will return 10
const result =null ? 'deep':'shik'?'10':0 
console.log(result)


// here null return false value so return shik  then shik is empty string it means false value then return 0. 
const reslt =null ? 'deep':''?'10':0 
console.log(reslt)