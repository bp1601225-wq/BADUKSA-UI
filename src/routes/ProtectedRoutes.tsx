import { Navigate, Outlet } from "react-router-dom";
import { authClient } from "../Authentication/auth-client"


export const ProtectedRoutes = () => {

const {data:session, isPending, error} = authClient.useSession()

  // Wait for Better Auth to check the session
  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-[#FD7E02]/20 border-t-[#FD7E02]" />
          <p className="text-sm text-[#FD7E02]">
            verifying ...
          </p>
        </div>
      </div>
    );
  }

  if (error || !session?.user){
    return <Navigate to = "/" replace />
  }


return <Outlet />

}

