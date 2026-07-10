import { Controller, Get, Post, Body, Patch, Param, Delete, Request } from '@nestjs/common';
import { MissionsService } from './missions.service';
import { CreateMissionDto } from './dto/create-mission.dto';
import { UpdateMissionDto } from './dto/update-mission.dto';


@Controller('missions')
export class MissionsController {
  constructor(private readonly missionsService: MissionsService) { }

  @Post()
  create(@Body() createMissionDto: CreateMissionDto, @Request() req) {
    const userId = req.user.sub;
    return this.missionsService.create(userId, createMissionDto);
  }

  @Get()
  findAll(@Request() req) {
    const userId = req.user.sub;
    return this.missionsService.findAll(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Request() req) {
    const userId = req.user.sub;
    return this.missionsService.findOne(+id, userId);
  }

  @Patch(':id/complete')
  completeMission(@Param('id') id: string, @Request() req) {
    const userId = req.user.sub;
    return this.missionsService.completeMission(+id, userId);
  }

  @Patch(':id/reactivate')
  reactivateMission(@Param('id') id: string, @Request() req) {
    const userId = req.user.sub;
    return this.missionsService.reactivateMission(+id, userId);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMissionDto: UpdateMissionDto, @Request() req) {
    const userId = req.user.sub;
    return this.missionsService.update(+id, userId, updateMissionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    const userId = req.user.sub;
    return this.missionsService.remove(+id, userId);
  }
}
