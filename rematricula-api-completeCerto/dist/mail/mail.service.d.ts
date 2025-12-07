import { ConfigService } from '@nestjs/config';
export declare class MailService {
    private config;
    private transporter;
    constructor(config: ConfigService);
    sendMail(to: string, subject: string, html: string): Promise<any>;
}
