function sum_all(arr)
{   
    let sum = 0;

    for(i=0;i<arr.length;i++)
    {
        sum += arr[i];
    }
    return console.log(sum);
}

const ar = [1,2,3,4];
sum_all(ar);