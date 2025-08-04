import "./Dashboard.css";
import { useEffect, useState } from "react";
import { getUserService } from "../../services/users";
import Loader from "../../components/Loader/Loader";
import TableComp from "../../components/TableComp/TableComp";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [unchangedUsers, setUnchangedUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchedItem, setSearchedItem] = useState("");

  //   Fetching data from the API
  useEffect(() => {
    getUsers();
  }, []);

  //   Code for filtering the data on basis of name and id
  useEffect(() => {
    if (searchedItem !== "") {
      const filteredUsers = unchangedUsers.filter(
        (item) =>
          String(item?.id) === searchedItem ||
          item?.name?.toLocaleLowerCase()?.includes(searchedItem)
      );
      setUsers(filteredUsers);
    } else {
      setUsers(unchangedUsers);
    }
  }, [searchedItem]);

  //   Function to call the API
  const getUsers = async () => {
    try {
      setLoading(true);
      const response = await getUserService();
      if (response?.status == 200) {
        setUsers(response?.data);
        setUnchangedUsers(response?.data);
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

          {users?.length > 0 ? (
            <div className="table-container">
              <TableComp data={users} />
            </div>
          ) : (
            <div>
              <h3>No User Found</h3>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default Dashboard;
