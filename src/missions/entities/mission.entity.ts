import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "../../users/entities/user.entity";
import { MissionStatusEnum } from "../enums/mission-status.enum";
import { MissionPriorityEnum } from "../enums/mission-priority.enum";

@Entity()
export class Mission {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: false })
    userId: number;

    @Column({ nullable: false })
    title: string;

    @Column({
        type: 'enum',
        enum: MissionStatusEnum,
        default: MissionStatusEnum.PENDING,
    })
    status: MissionStatusEnum;

    @Column({
        type: 'enum',
        enum: MissionPriorityEnum,
        default: MissionPriorityEnum.HIGH,
    })
    priority: MissionPriorityEnum;

    @Column({
        type: 'timestamp',
        nullable: true,
        default: null
    })
    nextNotificationAt: Date | null;


    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToOne(() => User, (user) => user.misions)
    user: User;
}
