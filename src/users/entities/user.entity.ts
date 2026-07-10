import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Mission } from "../../missions/entities/mission.entity";
import { Setting } from "src/settings/entities/setting.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true, nullable: false })
    username: string;

    @Column({ unique: true, nullable: false })
    email: string;

    @Column({ nullable: false })
    hashPassword: string;

    @OneToMany(() => Mission, (mision) => mision.user)
    misions: Mission[];

    @OneToMany(() => Setting, (setting) => setting.user)
    settings: Setting[];
}
