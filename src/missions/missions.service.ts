import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateMissionDto } from './dto/create-mission.dto';
import { UpdateMissionDto } from './dto/update-mission.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Mission } from './entities/mission.entity';
import { LessThanOrEqual, Repository } from 'typeorm';
import { MissionStatusEnum } from './enums/mission-status.enum';
import { Setting } from '../settings/entities/setting.entity';
import { MissionPriorityEnum } from './enums/mission-priority.enum';

@Injectable()
export class MissionsService {
  constructor(
    @InjectRepository(Mission)
    private readonly missionRepository: Repository<Mission>,
    @InjectRepository(Setting)
    private readonly settingRepository: Repository<Setting>,
  ) { }

  async create(userId: number, createMissionDto: CreateMissionDto): Promise<Mission> {
    const setting = await this.settingRepository.findOneBy({ userId });

    if (!setting) {
      throw new NotFoundException(`Setting with ID ${userId} not found`);
    }

    const nextNotificationAt = new Date(Date.now() + setting.notificationInterval * 60 * 1000);

    const mission = this.missionRepository.create({
      ...createMissionDto,
      nextNotificationAt: nextNotificationAt,
      priority: MissionPriorityEnum.HIGH,
      status: MissionStatusEnum.PENDING,
      userId: userId,
    });

    return this.missionRepository.save(mission);
  }

  findAll(userId?: number): Promise<Mission[]> {
    if (userId) {
      return this.missionRepository.find({ where: { userId } });
    }
    return this.missionRepository.find();
  }

  findOne(id: number, userId?: number): Promise<Mission | null> {
    return this.missionRepository.findOneBy({ id, userId });
  }

  findNextMissionToNotify(): Promise<Mission | null> {
    return this.missionRepository.findOne({
      where: {
        nextNotificationAt: LessThanOrEqual(new Date()),
        status: MissionStatusEnum.PENDING,
      },
      order: {
        nextNotificationAt: 'ASC',
      },
    });
  }

  async completeMission(id: number, userId: number) {
    const mission = await this.missionRepository.findOneBy({ id, userId });

    if (!mission) {
      throw new NotFoundException(`Mission with ID ${id} not found`);
    }

    if (mission.status !== MissionStatusEnum.PENDING) {
      throw new BadRequestException(`Mission with ID ${id} is not in a pending state`);
    }

    mission.status = MissionStatusEnum.COMPLETED;
    mission.priority = MissionPriorityEnum.UNDEFINED;
    mission.nextNotificationAt = null;

    return this.missionRepository.save(mission);
  }

  async reactivateMission(id: number, userId: number) {
    const mission = await this.missionRepository.findOneBy({ id, userId });

    if (!mission) {
      throw new NotFoundException(`Mission with ID ${id} not found`);
    }

    if (mission.status !== MissionStatusEnum.ARCHIVED) {
      throw new BadRequestException(`Mission with ID ${id} is not in a snoozed state`);
    }

    const setting = await this.settingRepository.findOneBy({ userId: mission.userId });

    if (!setting) {
      throw new NotFoundException(`Setting with ID ${mission.userId} not found`);
    }

    mission.status = MissionStatusEnum.PENDING;
    mission.priority = MissionPriorityEnum.HIGH;
    mission.nextNotificationAt = new Date(Date.now() + setting.notificationInterval * 60 * 1000);

    return this.missionRepository.save(mission);
  }

  async markAsNotified(id: number) {
    const mission = await this.missionRepository.findOneBy({ id });

    if (!mission) {
      throw new NotFoundException(`Mission with ID ${id} not found`);
    }

    if (mission.status !== MissionStatusEnum.PENDING) {
      throw new BadRequestException(`Mission with ID ${id} is not in a pending state`);
    }

    if (mission.priority === MissionPriorityEnum.UNDEFINED) {
      throw new BadRequestException(`Mission with ID ${id} is not in a state to be notificated, please update the priority`);
    }

    const setting = await this.settingRepository.findOneBy({ userId: mission.userId });

    if (!setting) {
      throw new NotFoundException(`Setting with ID ${mission.userId} not found`);
    }

    if (mission.priority == MissionPriorityEnum.HIGH) {
      mission.priority = MissionPriorityEnum.MEDIUM;
      mission.nextNotificationAt = new Date(Date.now() + setting.notificationInterval * 2 * 60 * 1000);

    } else if (mission.priority == MissionPriorityEnum.MEDIUM) {
      mission.priority = MissionPriorityEnum.LOW;
      mission.nextNotificationAt = new Date(Date.now() + setting.notificationInterval * 4 * 60 * 1000);

    } else if (mission.priority == MissionPriorityEnum.LOW) {
      mission.priority = MissionPriorityEnum.UNDEFINED;
      mission.status = MissionStatusEnum.ARCHIVED;
    }

    return this.missionRepository.save(mission);
  }

  async update(id: number, userId: number, updateMissionDto: UpdateMissionDto) {
    const mission = await this.missionRepository.findOneBy({ id, userId });
    if (!mission) {
      throw new NotFoundException(`Mission with ID ${id} not found`);
    }
    return this.missionRepository.update(id, updateMissionDto);
  }

  async remove(id: number, userId: number) {
    const mission = await this.missionRepository.findOneBy({ id, userId });
    if (!mission) {
      throw new NotFoundException(`Mission with ID ${id} not found`);
    }
    return this.missionRepository.delete(id);
  }
}
