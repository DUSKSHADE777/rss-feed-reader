 export function EmailTest(email: string) {
    let statue:string=""
    let errorMessage:string=""
    if (!email.length) {
      statue="Required";
      errorMessage="Enter your email";
      return{statue,errorMessage};
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statue="Malformed";
      errorMessage="Enter a valid email, like you@example.com";
      return{statue,errorMessage};
    }
    statue="OK";
    errorMessage="";
    return{statue,errorMessage};
  }