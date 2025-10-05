let a = 'Learning JavaScript'
let b = 'Java';
function foo(str1,str2)
{
    let index = 0;
    let res = '';
    const str1_size = str1.length;
    const str2_size = str2.length;
    for(let i = 0;i < str1_size ;i++)
    {
        if(str1[i] === str2[index])
        {
            for(let j = i; j < str1_size; j++){
            
                if(str1[j] === str2[index])
                {
                    index++;
                    res += str1[j];

                }

            }

            if(res === str2){

                return true;

            }
            
            return false;

        }
    }
}
console.log(foo(a,b));
