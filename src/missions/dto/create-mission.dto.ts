import { IsNotEmpty, IsString } from 'class-validator';

export class CreateMissionDto {
    @IsNotEmpty()
    @IsString()
    title: string;
}
