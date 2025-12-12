function reverseString(str) 
{

  let new_str = "";
  
  for (let i = str.length - 1; i >= 0; i--) {
    
    new_str += str[i];
  }

  return new_str;
}

const original = "Lakshman";
const reversed = reverseString(original);
console.log(reversed);