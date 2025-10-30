import { User } from ".";

export interface Letter {
    id: number;
    uuid: string;
    user_id: string;
    subject: string;
    description: string;
    letter_type: string;
    file_pdf: string | null;
    
    status: string;
    university_official: string;
    approved_at: string;

    user: User;
}

export interface LetterProps {
    letters: Letter[];
    letter: Letter;
    status: string;
}