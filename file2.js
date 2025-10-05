let str = 'hello';
function foo(str)
{
    let a = '';
    let b = 0;
    let c = 0;

    for(let i = 0;str[i] != undefined;i++)
    {
         b = str.charCodeAt(i);
         b -= 32;
         c = String.fromCharCode(b);
         a += c;
    }
    return a;
}
console.log(foo(str));
