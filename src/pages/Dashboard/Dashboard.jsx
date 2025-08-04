import "./Dashboard.css";
import { useEffect, useState } from "react";
import { getUserService } from "../../services/users";
import Loader from "../../components/Loader/Loader";
import TableComp from "../../components/TableComp/TableComp";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchedItem, setSearchedItem] = useState("");

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      setLoading(true);
      const response = await getUserService();
      console.log(response);
      if (response?.status == 200) {
        setUsers(response?.data);
        setLoading(false);
      }
    } catch (err) {
      setLoading(false);
      console.log("Error :", err?.message);
    }
  };
  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="dashboard-container">
          <h2>Users Dashboard</h2>

          <div className="search-bar-container">
            <input
              className="search-bar"
              onChange={(e) => setSearchedItem(e?.target?.value)}
              placeholder="Search Users"
            />
          </div>

          <div className="table-container">
            <TableComp data={users} />
          </div>
        </div>
      )}
    </>
  );
};

export default Dashboard;
