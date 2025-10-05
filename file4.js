let str = 'hello'; 
function foo(str)
{
let a = '';
    for(let i = 4;i >= 0;i--)
    {
        a += str[i];
    }
    return a;
}
console.log(foo(str));
