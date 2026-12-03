export interface UserInterface {
    id: string;
    name: string;
    email: string;
    cpf: string;
    created_at: string;
    updated_at: string
};

export type UserContextType = {
    user: UserInterface | null;
    setUser: React.Dispatch<React.SetStateAction<UserInterface | null>>;
};