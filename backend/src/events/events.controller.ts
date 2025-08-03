import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  DefaultValuePipe,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { EventsService } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { QueryEventDto } from './dto/query-event.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorators';
import { Public } from '../common/decorators/public.decorator';
import { User } from '../users/entities/user.entity';
import { ParseUUIDPipe } from '@nestjs/common';

@ApiTags('Events')
@Controller('events')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Post('register')
  @ApiOperation({ summary: 'Create a new event' })
  @ApiResponse({ status: 201, description: 'Event created successfully' })
  create(@Body() createEventDto: CreateEventDto, @CurrentUser() user: User) {
    console.log("checking herrrrrreeeeeeeeeeeeeeeeee")
    return this.eventsService.create(createEventDto, user);
  }

  @Get('all-events')
  @Public()
  @ApiOperation({ summary: 'Get all public events' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'search', required: false, type: String })
  @ApiResponse({ status: 200, description: 'Events retrieved successfully' })
  findAll(
    @Query() queryDto: QueryEventDto,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.eventsService.findAll(queryDto, { page, limit });
  }

  @Get('upcoming')
  @Public()
  @ApiOperation({ summary: 'Get upcoming events' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  getUpcomingEvents(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.eventsService.getUpcomingEvents({ page, limit });
  }

  @Get('my-events')
  @ApiOperation({ summary: 'Get current user events' })
  getMyEvents(@CurrentUser() user: User) {
    return this.eventsService.getUserEvents(user);
  }

  // @Get(':id')
  // @Public()
  // @ApiOperation({ summary: 'Get event by ID' })
  // findOne(@Param('id') id: string) {
  //   return this.eventsService.findOne(id);
  // }

  @Get(':id')
findOne(@Param('id', new ParseUUIDPipe()) id: string) {
  return this.eventsService.findOne(id);
}

  @Patch(':id')
  @ApiOperation({ summary: 'Update event' })
  update(
    @Param('id') id: string,
    @Body() updateEventDto: UpdateEventDto,
    @CurrentUser() user: User,
  ) {
    return this.eventsService.update(id, updateEventDto, user);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete event' })
  remove(@Param('id') id: string, @CurrentUser() user: User) {
    return this.eventsService.remove(id, user);
  }

  @Post(':id/join')
  @ApiOperation({ summary: 'Join an event' })
  joinEvent(@Param('id') id: string, @CurrentUser() user: User) {
    return this.eventsService.joinEvent(id, user);
  }

  @Delete(':id/leave')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Leave an event' })
  leaveEvent(@Param('id') id: string, @CurrentUser() user: User) {
    return this.eventsService.leaveEvent(id, user);
  }

  @Get(':id/attendees')
  @ApiOperation({ summary: 'Get event attendees (creator only)' })
  getAttendees(@Param('id') id: string, @CurrentUser() user: User) {
    return this.eventsService.getEventAttendees(id, user);
  }

  @Post(':id/attendance/:userId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mark user attendance (creator only)' })
  markAttendance(
    @Param('id') eventId: string,
    @Param('userId') userId: string,
    @CurrentUser() user: User,
  ) {
    return this.eventsService.markAttendance(eventId, userId, user);
  }
}