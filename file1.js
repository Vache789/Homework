let str = 'hellp';

function foo(str)
{
    let count = 0;
    for(let i = 0; str[i] !== undefined; i++ )
    {
      count++;
    }
    return count;
}
console.log(foo(str));
