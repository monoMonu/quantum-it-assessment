import { Outlet } from "react-router"

export const AuthLayout = () => {
  return (
    <section
      className="min-h-screen bg-linear-to-b from-[#086461] to-[#3ef5ff] flex items-center justify-center"
    >
      <Outlet />
    </section>
  )
}
