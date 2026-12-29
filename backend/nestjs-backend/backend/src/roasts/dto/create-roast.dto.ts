import { IsArray, IsEmail, IsNotEmpty, IsNumber, IsObject, IsString, IsUUID } from "class-validator";

export class CreateRoastDto {

    @IsString()
    @IsNotEmpty()
    name: string

    @IsString()
    @IsNotEmpty()
    jobTitle: string


    @IsNumber()
    experienceYears: number

    @IsNumber()
    roastScore: number

    @IsString()
    careerStatus: string

    @IsString()
    summary: string

    @IsString()
    survivalTip: string

    @IsArray()
    categories: object[]
}