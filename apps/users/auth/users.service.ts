import { User } from '../src/user.entity';
import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';


@Injectable()
export class UsersService{
    constructor(private readonly userRepository:Repository<User>){}
    

    async findUsers(email:string) :Promise<User|null>{
        return await this.userRepository.findOneBy({email});
    }
}