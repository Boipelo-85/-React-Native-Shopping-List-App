//User variables interface
export interface User {
  id: string;
  name: string;
  surname: string;
  email: string;
  photo?: string;
  accessToken?: string;
  passwordSalt?: string;
  passwordHash?: string;
}
