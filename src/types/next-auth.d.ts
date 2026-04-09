import NextAuth, { DefaultSession, DefaultUser } from 'next-auth';
import { DefaultJWT } from 'next-auth/jwt';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role: 'ADMIN' | 'USER';
      status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'DISABLED';
      mustChangePassword?: boolean;
    } & DefaultSession['user'];
  }

  interface User extends DefaultUser {
    id: string;
    role: 'ADMIN' | 'USER';
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'DISABLED';
    mustChangePassword?: boolean;
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    id: string;
    role: 'ADMIN' | 'USER';
    status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'DISABLED';
    mustChangePassword?: boolean;
  }
}
