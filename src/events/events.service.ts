import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, Between } from 'typeorm';
import { Event } from './entities/event.entity';
import { EventRegistration } from './entities/event-registration.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { QueryEventDto } from './dto/query-event.dto';
import { User } from '../users/entities/user.entity';
import { EventStatus } from '../common/enums/event-status.enum';
import { PaginationOptions, PaginatedResult } from '../common/interfaces/pagination.interface';
import { createPaginatedResult } from '../common/utils/pagination.util';
import {
  EventNotFoundException,
  EventFullException,
  AlreadyRegisteredException,
} from '../common/exceptions/custom-exceptions';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private eventRepository: Repository<Event>,
    @InjectRepository(EventRegistration)
    private registrationRepository: Repository<EventRegistration>,
  ) {}

  async create(createEventDto: CreateEventDto, user: User): Promise<Event> {
    console.log('📥 Incoming createEventDto:', createEventDto);
    console.log('👤 Current user:', user);

    const startDate = new Date(createEventDto.startDate);
    const endDate = new Date(createEventDto.endDate);

    console.log('📅 Parsed startDate:', startDate);
    console.log('📅 Parsed endDate:', endDate);

    if (startDate >= endDate) {
      console.error('❌ Validation failed: Start date is after or equal to end date');
      throw new BadRequestException('Start date must be before end date');
    }

    if (startDate <= new Date()) {
      console.error('❌ Validation failed: Start date is in the past');
      throw new BadRequestException('Start date must be in the future');
    }

    const event = this.eventRepository.create({
      ...createEventDto,
      creatorId: user.id,
      status: createEventDto.status || EventStatus.UPCOMING,
    });

    console.log('🛠️ Event entity to be saved:', event);

    try {
      const savedEvent = await this.eventRepository.save(event);
      console.log('✅ Event saved successfully:', savedEvent);
      return savedEvent;
    } catch (error) {
      console.error('❌ Error saving event to DB:', error);
      throw error;
    }
  }


  async findAll(
    queryDto: QueryEventDto,
    options: PaginationOptions,
  ): Promise<PaginatedResult<Event>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const queryBuilder = this.eventRepository.createQueryBuilder('event')
      .leftJoinAndSelect('event.creator', 'creator')
      .leftJoinAndSelect('event.registrations', 'registrations');

    if (queryDto.search) {
      queryBuilder.andWhere('event.title ILIKE :search OR event.description ILIKE :search', {
        search: `%${queryDto.search}%`,
      });
    }

    if (queryDto.status) {
      queryBuilder.andWhere('event.status = :status', { status: queryDto.status });
    }

    if (queryDto.location) {
      queryBuilder.andWhere('event.location ILIKE :location', {
        location: `%${queryDto.location}%`,
      });
    }

    if (queryDto.isPrivate !== undefined) {
      queryBuilder.andWhere('event.isPrivate = :isPrivate', { isPrivate: queryDto.isPrivate });
    }

    if (queryDto.startDate || queryDto.endDate) {
      const startDate = queryDto.startDate ? new Date(queryDto.startDate) : new Date('1970-01-01');
      const endDate = queryDto.endDate ? new Date(queryDto.endDate) : new Date('2099-12-31');
      queryBuilder.andWhere('event.startDate BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      });
    }

    // For public access, only show public events
    if (queryDto.isPrivate === undefined) {
      queryBuilder.andWhere('event.isPrivate = :isPrivate', { isPrivate: false });
    }

    queryBuilder
      .orderBy('event.startDate', 'ASC')
      .skip(skip)
      .take(limit);

    const [events, total] = await queryBuilder.getManyAndCount();

    return createPaginatedResult(events, total, options);
  }

  async findOne(id: string): Promise<Event> {
    const event = await this.eventRepository.findOne({
      where: { id },
      relations: ['creator', 'registrations', 'registrations.user'],
    });

    if (!event) {
      throw new EventNotFoundException(id);
    }

    return event;
  }

  async update(id: string, updateEventDto: UpdateEventDto, user: User): Promise<Event> {
    const event = await this.findOne(id);

    if (event.creatorId !== user.id) {
      throw new ForbiddenException('You can only update your own events');
    }

    if (updateEventDto.startDate || updateEventDto.endDate) {
      const startDate = updateEventDto.startDate ? new Date(updateEventDto.startDate) : event.startDate;
      const endDate = updateEventDto.endDate ? new Date(updateEventDto.endDate) : event.endDate;

      if (startDate >= endDate) {
        throw new BadRequestException('Start date must be before end date');
      }
    }

    Object.assign(event, updateEventDto);
    return this.eventRepository.save(event);
  }

  async remove(id: string, user: User): Promise<void> {
    const event = await this.findOne(id);

    if (event.creatorId !== user.id) {
      throw new ForbiddenException('You can only delete your own events');
    }

    await this.eventRepository.remove(event);
  }

  async joinEvent(eventId: string, user: User): Promise<EventRegistration> {
    const event = await this.findOne(eventId);

    const existingRegistration = await this.registrationRepository.findOne({
      where: { eventId, userId: user.id },
    });

    if (existingRegistration) {
      throw new AlreadyRegisteredException();
    }

    if (event.startDate <= new Date()) {
      throw new BadRequestException('Cannot register for past events');
    }

    if (event.isAtCapacity) {
      throw new EventFullException();
    }

    const registration = this.registrationRepository.create({
      eventId,
      userId: user.id,
    });

    return this.registrationRepository.save(registration);
  }

  async leaveEvent(eventId: string, user: User): Promise<void> {
    const registration = await this.registrationRepository.findOne({
      where: { eventId, userId: user.id },
    });

    if (!registration) {
      throw new NotFoundException('You are not registered for this event');
    }

    await this.registrationRepository.remove(registration);
  }

  async getEventAttendees(eventId: string, user: User): Promise<EventRegistration[]> {
    const event = await this.findOne(eventId);

    if (event.creatorId !== user.id) {
      throw new ForbiddenException('You can only view attendees of your own events');
    }

    return this.registrationRepository.find({
      where: { eventId },
      relations: ['user'],
      order: { registeredAt: 'DESC' },
    });
  }

  async markAttendance(eventId: string, userId: string, creatorUser: User): Promise<void> {
    const event = await this.findOne(eventId);

    if (event.creatorId !== creatorUser.id) {
      throw new ForbiddenException('You can only mark attendance for your own events');
    }

    const registration = await this.registrationRepository.findOne({
      where: { eventId, userId },
    });

    if (!registration) {
      throw new NotFoundException('User is not registered for this event');
    }

    registration.attended = true;
    registration.attendedAt = new Date();
    await this.registrationRepository.save(registration);
  }

  async getUserEvents(user: User): Promise<{
    createdEvents: Event[];
    registeredEvents: Event[];
    attendedEvents: Event[];
  }> {
    const createdEvents = await this.eventRepository.find({
      where: { creatorId: user.id },
      relations: ['registrations'],
      order: { startDate: 'DESC' },
    });

    const registrations = await this.registrationRepository.find({
      where: { userId: user.id },
      relations: ['event', 'event.creator'],
      order: { registeredAt: 'DESC' },
    });

    const registeredEvents = registrations.map((reg) => reg.event);
    const attendedEvents = registrations
      .filter((reg) => reg.attended)
      .map((reg) => reg.event);

    return { createdEvents, registeredEvents, attendedEvents };
  }

  async getUpcomingEvents(options: PaginationOptions): Promise<PaginatedResult<Event>> {
    const { page, limit } = options;
    const skip = (page - 1) * limit;

    const [events, total] = await this.eventRepository.findAndCount({
      where: { status: EventStatus.UPCOMING, isPrivate: false },
      relations: ['creator', 'registrations'],
      order: { startDate: 'ASC' },
      skip,
      take: limit,
    });

    return createPaginatedResult(events, total, options);
  }
}