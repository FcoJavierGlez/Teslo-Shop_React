import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useSearchParams } from "react-router";

export const FilterSidebar = () => {

    const [ params, setParams ] = useSearchParams();
    
    const sizeParams: string[] = params.getAll('size') ?? [];
    const priceParam: string = params.get('price') ?? 'any';

    const sizes = [
        { id: "xs", label: "XS" },
        { id: "s", label: "S" },
        { id: "m", label: "M" },
        { id: "l", label: "L" },
        { id: "xl", label: "XL" },
        { id: "xxl", label: "XXL" },
    ];

    const handleSize = (newSize: string) => {
        const arraySizes = sizeParams.at(0)?.split(",") ?? [];
        const newSizes: string[] = arraySizes.includes(`${newSize}`) ? arraySizes.filter( e => e != newSize )! : [...arraySizes, newSize];
        
        if (newSizes.length == 0) {
            setParams( prev => {
                prev.delete('size');
                prev.set('page','1');
                return prev;
            });
            return;
        }
        setParams( prev => {
            prev.set("size",`${newSizes}`);
            prev.set('page','1');
            return prev;
        });
    }

    const handlePrice = (price: string) => {
        setParams( prev => {
            prev.set("price", price);
            prev.set('page','1');
            return prev;
        });
    }

    return (
        <div className="w-64 space-y-6">
            <div>
                <h3 className="font-semibold text-lg mb-4">Filtros</h3>
            </div>

            {/* Sizes */}
            <div className="space-y-4">
                <h4 className="font-medium">Tallas</h4>
                <div className="grid grid-cols-3 gap-2">
                {
                    sizes.map((size) => (
                        <Button
                            key={size.id}
                            variant={sizeParams.at(0)?.split(",").includes(size.label) ? "default" : "outline"}
                            size="sm"
                            className="h-8"
                            onClick={ () => handleSize(size.label) }
                        >
                            {size.label}
                        </Button>
                    ))
                }
                </div>
            </div>

            <Separator />

            {/* Price Range */}
            <div className="space-y-4">
                <h4 className="font-medium">Precio</h4>
                <RadioGroup defaultValue={"any"} value={priceParam || "any"} className="space-y-3" onChange={(e) => handlePrice((e.target as HTMLInputElement).value)}>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="any" id="priceAny"/>
                        <Label htmlFor="priceAny" className={`text-sm ${priceParam == 'any' ? 'font-bold' : ''}`}>Cualquier precio</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="0-50" id="price1" />
                        <Label htmlFor="price1" className={`text-sm ${priceParam == '0-50' ? 'font-bold' : ''}`}>$0 - $50</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="50-100" id="price2" />
                        <Label htmlFor="price2" className={`text-sm ${priceParam == '50-100' ? 'font-bold' : ''}`}>$50 - $100</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="100-200" id="price3" />
                        <Label htmlFor="price3" className={`text-sm ${priceParam == '100-200' ? 'font-bold' : ''}`}>$100 - $200</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="200+" id="price4" />
                        <Label htmlFor="price4" className={`text-sm ${priceParam == '200+' ? 'font-bold' : ''}`}>$200+</Label>
                    </div>
                </RadioGroup>
            </div>
        </div>
    );
};