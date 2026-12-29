import { IsEmail, IsEmpty, IsNotEmpty, IsString, MinLength } from "class-validator"


export class SignupDto{
    @IsString()
    @IsNotEmpty()
    name: string

    @IsEmail()
    @IsString()
    email: string

    @MinLength(8)
    @IsNotEmpty()
    password: string
}