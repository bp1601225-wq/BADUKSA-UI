import { useEffect } from "react";
import { useAuthStore } from "../../components/ZustandShare/AuthZuts";

function DashboardSummary() {
  const { GetSession, CurrentUser } = useAuthStore();

  useEffect(() => {
    GetSession();
  }, [GetSession]);

  useEffect(() => {
    console.log("CURRENT USER:", CurrentUser);
  
  }, [CurrentUser]);

  return (
    <div>
      This is a dashboard
    </div>
  );
}

export default DashboardSummary;