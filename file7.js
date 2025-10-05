let arr = [3,6,9,12];
let index = 0;
    for(let i = 0;i < arr.length;i++)
    {
       if(arr[i] === 9)
        {
            index += i;
        }
    
    }
console.log(index);
