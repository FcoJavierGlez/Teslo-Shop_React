import type { User } from '@/interfaces/user.interface';
import { create } from 'zustand';
import { loginAction } from '../actions/login.action';
import { checkAuthAction } from '../actions/check-auth.action';
import { registerAction } from '../actions/register.action';

type AuthStatus = 'authenticated' | 'not-authenticated' | 'checking';

type AuthState = {
    //properties
    user: User | null;
    token: string | null;
    authStatus: AuthStatus;

    //getters
    isAdmin: () => boolean;

    //actions
    login: (email: string, password: string) => Promise<boolean>;
    register: (email: string, password: string, fullName: string) => Promise<boolean>;
    logout: () => void;
    checkAuthStatus: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()( (set, get) => ({
        user: null,
        token: null,
        authStatus: 'checking',
        isAdmin: () => get().user?.roles.includes("admin") || false,
        login: async(email: string, password: string) => {
            try {
                const data = await loginAction( { email, password } );
                localStorage.setItem('token', data.token);
                set( { user: data.user, token: data.token, authStatus: 'authenticated' } );
                return true;
            } catch (error) {
                localStorage.removeItem('token');
                set( { user: null, token: null, authStatus: 'not-authenticated' } );
                return false;
            }
        },
        register: async(email: string, password: string, fullName: string) => {
            try {
                const data = await registerAction( { email, password, fullName } );
                localStorage.setItem('token', data.token);
                set( { user: data.user, token: data.token, authStatus: 'authenticated' } );
                return true;
            } catch (error) {
                return false;
            }
        },
        logout: () => {
            localStorage.removeItem('token');
            set( { user: null, token: null, authStatus: 'not-authenticated' } );
        },
        checkAuthStatus: async () => {
            try {
                const { user, token } = await checkAuthAction();
                set({ user, token, authStatus: 'authenticated' } );
                return true;
            } catch (error) {
                set({ user: null, token: null, authStatus: 'not-authenticated' } );
                return false;
            }
        }
        // inc: () => set( state => ({ count: state.count + 1 }) ),
    })
)