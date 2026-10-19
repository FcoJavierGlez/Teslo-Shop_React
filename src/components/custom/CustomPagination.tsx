import { Button } from "@/components/ui/button";
import { ChevronLeft, MoreHorizontal, ChevronRight } from "lucide-react";
import { useSearchParams } from "react-router";

interface Props {
    totalPages: number;
    limit?: number;
}



export const CustomPagination = ({ totalPages }: Props) => {

    const [ searchParams, setSearchParams ] = useSearchParams();
    const page = Number(searchParams.get('page') ?? '1');

    const previousPage = () => {
        if (page <= 1) return;

        setSearchParams(prev => {
            prev.set('page',`${Number(page) - 1}`);
            return prev;
        });
    }

    const nextPage = () => {
        if (page >= totalPages) return;

        setSearchParams(prev => {
            prev.set('page',`${Number(page) + 1}`);
            return prev;
        });
    }

    const setPage = (newPage: number) => {
        if ( isNaN(newPage) ) return;

        if (newPage > totalPages || newPage < 1) {
            setSearchParams(prev => {
                prev.set('page','1');
                return prev;
            });
            return;
        }

        setSearchParams(prev => {
            prev.set('page',`${newPage}`);
            return prev;
        });
    }
    
    return (
        <div className="flex items-center justify-center space-x-2">
            {
                totalPages != undefined && totalPages > 1 && (
                    <Button 
                        variant="outline" 
                        size="sm" 
                        disabled={ page == 1 }
                        onClick={previousPage}
                    >
                        <ChevronLeft className="h-4 w-4" />
                        Anteriores
                    </Button>
                )
            }

            {
                Array.from( {length: totalPages} ).map( (_, index) => (
                    <Button 
                        key={ index }
                        variant={ page === index + 1 ? "default" : "outline" }
                        size="sm"
                        onClick={ () => setPage(index + 1) }
                    >
                        { index + 1 }
                    </Button>
                ))
            }

            {/* Puntos suspensivos */}
            {/* <Button variant="ghost" size="sm" disabled>
                <MoreHorizontal className="h-4 w-4" />
            </Button> */}

            {
                totalPages != undefined && totalPages > 1 && (
                    <Button 
                        variant="outline" 
                        size="sm" 
                        disabled={ page === totalPages }
                        onClick={nextPage}
                    >
                        Siguientes
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                )
            }
        </div>
    )
}