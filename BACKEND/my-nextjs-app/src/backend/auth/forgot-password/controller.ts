import { Request, Response } from 'express';
import { ForgotPasswordService } from './service';

export class ForgotPasswordController {
    private forgotPasswordService: ForgotPasswordService;

    constructor() {
        this.forgotPasswordService = new ForgotPasswordService();
    }

    public async requestReset(req: Request, res: Response): Promise<Response> {
        const { email } = req.body;

        try {
            await this.forgotPasswordService.sendResetEmail(email);
            return res.status(200).json({ message: 'Reset email sent successfully.' });
        } catch (error) {
            return res.status(500).json({ message: 'Error sending reset email.', error: error.message });
        }
    }

    public async resetPassword(req: Request, res: Response): Promise<Response> {
        const { token, newPassword } = req.body;

        try {
            await this.forgotPasswordService.resetPassword(token, newPassword);
            return res.status(200).json({ message: 'Password reset successfully.' });
        } catch (error) {
            return res.status(500).json({ message: 'Error resetting password.', error: error.message });
        }
    }
}