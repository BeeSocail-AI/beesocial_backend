import { HttpException, HttpStatus } from '@nestjs/common';

export class UserNotFoundException extends HttpException {
  constructor(id?: string) {
    super(
      id ? `User with ID ${id} not found` : 'User not found',
      HttpStatus.NOT_FOUND,
    );
  }
}

export class EventNotFoundException extends HttpException {
  constructor(id?: string) {
    super(
      id ? `Event with ID ${id} not found` : 'Event not found',
      HttpStatus.NOT_FOUND,
    );
  }
}

export class EventFullException extends HttpException {
  constructor() {
    super('Event is at full capacity', HttpStatus.BAD_REQUEST);
  }
}

export class AlreadyRegisteredException extends HttpException {
  constructor() {
    super('You are already registered for this event', HttpStatus.CONFLICT);
  }
}