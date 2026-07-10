import { SetMetadata } from "@nestjs/common";

export const jwtConstants = {
    secret: process.env.JWT_SECRET || 'SecretKey12345!',
}

export const IS_PUBLIC_KEY = 'isPublic';

export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
