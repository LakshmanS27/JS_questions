function largest(arr)
{
    let max = arr[0];
    
    for(i=0;i<arr.length;i++)
    {
        if(arr[i]>max)
        {
            max = arr[i];
        }
    }
    return console.log(max)
}

const ar = [10,2,14,1,4];
largest(ar);