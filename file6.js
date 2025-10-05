let a = 'Learning JavaScript';
let b = 'Java';
let res = '';
let index = 0;
for(let i = 0;i < a.length; i++)
{
    if(a[i] ===  b[0])
    {
        for(let k = i;k < a.length;k++)
        {
            if(a[k] === b[index])
            {
                res += a[k];
                index++;
            }
            if(res === b)
            {
                console.log(res);
                break;
            }
        }
    }
}
