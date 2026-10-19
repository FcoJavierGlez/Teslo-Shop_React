import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRef, useState, type KeyboardEvent } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { cn } from "cn";
import { CustomLogo } from "@/components/custom/CustomLogo";
import { useAuthStore } from "@/auth/store/auth.store";

export const CustomHeader = () => {
    const [cartCount] = useState(3);

    const [ , setSearchParams ] = useSearchParams();

    const { user, authStatus, isAdmin, logout } = useAuthStore();

    const inputRef = useRef<HTMLInputElement>(null);

    const { gender, idSlug } = useParams();

    const handleInputSearch = (event: KeyboardEvent<HTMLInputElement>) => {
        if( event.key != "Enter") return;

        const query = inputRef.current?.value || '';
        const newSearchParams = new URLSearchParams();

        if (!query) return;

        newSearchParams.set( 'query', query );
        setSearchParams(newSearchParams);
        inputRef.current!.value = '';
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b backdrop-blur bg-slate-50 flex items-center h-18">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <CustomLogo />

                    {/* Navigation - Desktop */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link to={'/'} className={
                                cn(
                                    `text-sm font-medium transition-colors hover:text-primary`,
                                    !gender && !idSlug ? 'underline underline-offset-4 text-purple-600' : ''
                                )
                            }
                        >
                            Todos
                        </Link>

                        <Link to="/gender/men" className={
                                `text-sm font-medium transition-colors hover:text-primary 
                                ${gender == 'men'  ? 'underline underline-offset-4 text-purple-600' : ''}
                                `
                            }
                        >
                            Hombres
                        </Link>
                        
                        <Link to="/gender/women" className={
                                `text-sm font-medium transition-colors hover:text-primary 
                                ${gender == 'women'  ? 'underline underline-offset-4 text-purple-600' : ''}
                                `
                            }
                        >
                            Mujeres
                        </Link>

                        <Link to="/gender/kid" className={
                                `text-sm font-medium transition-colors hover:text-primary 
                                ${gender == 'kid'  ? 'underline underline-offset-4 text-purple-600' : ''}
                                `
                            }
                        >
                            Niños
                        </Link>
                    </nav>

                    {/* Search and Cart */}
                    <div className="flex items-center space-x-4">
                        <div className="hidden md:flex items-center space-x-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input 
                                    ref={inputRef}
                                    placeholder="Buscar productos..." 
                                    className="pl-9 w-64 h-9" 
                                    onKeyDown={handleInputSearch}
                                />
                            </div>
                        </div>
                        
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Search className="h-5 w-5" />
                        </Button>
                        
                        

                        {
                            authStatus != 'authenticated' ? (
                                <Link to='/auth/login'>
                                    <Button 
                                        variant='default'
                                        size='sm'
                                        className='ml-2'
                                    >
                                        Login
                                    </Button>
                                </Link>
                            ) :
                            (
                                <Button 
                                    onClick={logout}
                                    variant='outline'
                                    size='sm'
                                    className='ml-2'
                                >
                                    Cerrar sesión
                                </Button>
                            )
                        }

                        {
                            isAdmin() && (
                                <Link to='/admin'>
                                    <Button 
                                        variant='destructive'
                                        size='sm'
                                        className='ml-2 bg-red-600 text-white'
                                    >
                                        Admin
                                    </Button>
                                </Link>
                            )
                        }
                        
                    </div>
                </div>
            </div>
        </header>
    );
};