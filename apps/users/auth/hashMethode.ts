import * as bcrypt from 'bcrypt';


export async function Hash(password:string) :Promise<string>{
    const saltOrRounds = 10; 
    return  await bcrypt.hash(password, saltOrRounds);
}


export async function IsMatch(password:string , hash:string) :Promise<Boolean>{
    return await bcrypt.compare(password ,hash);
}