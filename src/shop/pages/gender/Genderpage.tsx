import { useParams } from "react-router";


export const Genderpage = () => {

  const { gender } = useParams();

  const normalizeGenderName = (name: string): string => {
    switch (name) {
      case 'men':
        return 'Hombres';
      case 'women':
        return 'Mujeres';
      default:
        return 'Niños';
    }
  }

  return (
    <div className="flex-1">
      Genderpage: { normalizeGenderName(gender ||'') }
    </div>
  )
}
