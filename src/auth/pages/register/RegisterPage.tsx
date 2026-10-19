import { CustomLogo } from "@/components/custom/CustomLogo";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import logo from '@/assets/placeholder.svg';
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";
import { useAuthStore } from "@/auth/store/auth.store";


const capitalize = (name: string) => {
    return name.split(" ")
                .map( word => `${word.charAt(0).toUpperCase()}${word.substring(1, word.length)}` )
                .join(" ");
}

export const RegisterPage = () => {

    const { register } = useAuthStore();
    const navigate = useNavigate();
    
    const handleRegister = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        const formData = new FormData( event.target );
        const fullName: string = capitalize(formData.get('fullName') as string);
        const email: string    = formData.get('email') as string;
        const password: string = formData.get('password') as string;

        const result = await register( email, password, fullName );

        if (result) {
            toast.success("You have registered successfully");
            navigate('/');
            return;
        }

        toast.error("An error has occurred");
        
    }

    return (
        <div className={"flex flex-col gap-6"}>
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form className="p-6 md:p-8" onSubmit={handleRegister}>
                        <div className="flex flex-col gap-6">
                        <div className="flex flex-col items-center text-center">
                            <CustomLogo />
                            <p className="text-balance text-muted-foreground">Crear cuenta en la aplicación</p>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Nombre</Label>
                            <Input id="fullName" name="fullName" type="text" placeholder="Nombre" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Correo</Label>
                            <Input id="email" name="email" type="email" placeholder="mail@google.com" required />
                        </div>
                        <div className="grid gap-2">
                            <div className="flex items-center">
                                <Label htmlFor="password">Contraseña</Label>
                            </div>
                            <Input id="password" name="password" type="password" placeholder="Contraseña" required />
                        </div>
                        <Button type="submit" className="w-full">
                            Registrar
                        </Button>
                        <div className="text-center text-sm">
                            ¿Ya tienes cuenta?{" "}
                            <Link to="/auth/login" className="underline underline-offset-4">
                                Ingresar ahora
                            </Link>
                        </div>
                        </div>
                    </form>
                    <div className="relative hidden bg-muted md:block">
                        <img
                            src={logo}
                            alt="Image"
                            className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                        />
                    </div>
                </CardContent>
            </Card>
            <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
                Haciendo click estás de acuerdo con <a href="#">términos de servicio</a> y <a href="#">políticas de privacidad</a>.
            </div>
        </div>
    )
}
