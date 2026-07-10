import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateSettingDto {
    @IsNotEmpty()
    @IsNumber()
    userId: number;

    @IsNotEmpty()
    @IsNumber()
    notificationInterval: number;

    @IsNotEmpty()
    startQuietHour: string;

    @IsNotEmpty()
    endQuietHour: string;
}
