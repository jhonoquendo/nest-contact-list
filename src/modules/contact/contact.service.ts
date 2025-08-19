import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { ContactEntity } from './contact.entity';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllContactByUser(
    userId: number,
  ): Promise<ContactEntity[] | undefined> {
    try {
      const contacts = await this.prisma.contacts.findMany({
        where: {
          userId,
        },
      });
      return contacts;
    } catch (error) {
      if (error instanceof Error)
        throw new InternalServerErrorException(error.message);
    }
  }

  async getContactById(contactId: number): Promise<ContactEntity | undefined> {
    try {
      const contact = await this.prisma.contacts.findUnique({
        where: {
          id: contactId,
        },
      });

      if (!contact) throw new NotFoundException('Contact not found');
      return contact;
    } catch (error) {
      if (error instanceof Error)
        throw new InternalServerErrorException(error.message);
    }
  }

  async createContact(
    userId: number,
    body: CreateContactDto,
  ): Promise<ContactEntity | undefined> {
    try {
      const newContact = await this.prisma.contacts.create({
        data: {
          name: body.name,
          lastname: body.lastname,
          email: body.email,
          phone: body.phone,
          address: body.address,
          userId,
        },
      });

      return newContact;
    } catch (error) {
      if (error instanceof Error)
        throw new InternalServerErrorException(error.message);
    }
  }

  async updateContact(
    contactId: number,
    body: CreateContactDto,
  ): Promise<ContactEntity | undefined> {
    try {
      const contact = await this.prisma.contacts.findUnique({
        where: {
          id: contactId,
        },
      });
      if (!contact) throw new NotFoundException('Contact not found');
      const updateContact = await this.prisma.contacts.update({
        where: {
          id: contactId,
        },
        data: {
          name: body.name,
          lastname: body.lastname,
          email: body.email,
          phone: body.phone,
          address: body.address,
        },
      });
      return updateContact;
    } catch (error) {
      if (error instanceof NotFoundException)
        throw new NotFoundException(error.message);
      if (error instanceof Error)
        throw new InternalServerErrorException(error.message);
    }
  }

  async deleteContact(contactId: number) {
    try {
      const contact = await this.prisma.contacts.findUnique({
        where: {
          id: contactId,
        },
      });
      if (!contact) throw new NotFoundException('Contact not found');
      const deleteContact = await this.prisma.contacts.delete({
        where: {
          id: contactId
        }
      });
      return deleteContact;
    } catch (error) {
      if (error instanceof NotFoundException)
        throw new NotFoundException(error.message);
      if (error instanceof Error)
        throw new InternalServerErrorException(error.message);
    }
  }
}
