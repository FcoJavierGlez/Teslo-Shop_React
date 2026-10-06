import { Outlet } from "react-router"
import { CustomHeader } from "../components/CustomHeader"
import { CustomFooter } from "../components/CustomFooter"


export const ShopLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <CustomHeader />

      <Outlet />

      <CustomFooter />
    </div>
  )
}
