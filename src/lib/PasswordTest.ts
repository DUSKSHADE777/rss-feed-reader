export function PasswordTest(password: string) {
    let statue:string=""
    let errorMessage:string=""
        
    const isPassword=password.trim()


    if (!isPassword) {
     statue="Required";
      errorMessage="Enter a password";
      return{statue,errorMessage}
    }
    if(password.length<8)
    {
    statue="Too short";
    errorMessage="Use at least 8 characters";
    return{statue,errorMessage}
    }
    if(password.length>128)
    {
    statue="Too long";
    errorMessage="Use less than 128 characters";
    return{statue,errorMessage}
    }

    statue="OK";
    errorMessage="";
    return{statue,errorMessage}
  }