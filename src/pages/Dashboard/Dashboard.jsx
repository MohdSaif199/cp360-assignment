import { useEffect, useState } from "react";
import { getUserService } from "../../services/users";
import Loader from "../../components/Loader/Loader";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      setLoading(true);
      const response = await getUserService();
      console.log(response);
      if (response?.status == 200) {
        setLoading(false);
      }
    } catch (err) {
      setLoading(false);
      console.log("Error :", err?.message);
    }
  };
  return (
    <>{loading ? <Loader /> : <div className="dashboard-container"></div>}</>
  );
};

export default Dashboard;
