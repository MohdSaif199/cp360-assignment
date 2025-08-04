import "./TableComp.css";
import { useMemo, useState } from "react";

const columns = [
  { label: "Id", key: "id", sortable: true },
  { label: "Name", key: "name", sortable: true },
  { label: "Address", key: "address", sortable: false },
  { label: "Company Name", key: "company", sortable: false },
];

const TableComp = ({ data }) => {
  const [sorting, setSorting] = useState({
    key: null,
    method: "ascending",
  });

  const sortedData = useMemo(() => {
    let dataForSorting = [...data];
    if (sorting?.key !== null) {
      dataForSorting.sort((a, b) => {
        const aValue = a[sorting?.key];
        const bValue = b[sorting?.key];

        if (aValue < bValue) return sorting.method === "ascending" ? -1 : 1;
        if (aValue > bValue) return sorting.method === "ascending" ? 1 : -1;

        return 0;
      });
    }
    return dataForSorting;
  }, [sorting, data]);

  const requestSorting = (key) => {
    let method = "ascending";
    if (sorting.key === key && sorting.method === "ascending") {
      method = "descending";
    }
    setSorting({ key, method });
  };

  const getSortingIcon = (isSortable) => {
    console.log("Sort !!");
    if (!isSortable) return null;
    return sorting.method === "ascending" ? " 🔼" : " 🔽";
  };

  return (
    <div className="table-container">
      <table className="main-table">
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th
                className="table-head"
                key={index}
                onClick={() => {
                  if (col.sortable) requestSorting(col.key);
                }}
                style={{ cursor: col.sortable ? "pointer" : "default" }}
              >
                {col.label} {getSortingIcon(col.sortable)}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {sortedData.map((row, index) => (
            <tr key={index}>
              <td className="table-data">{row.id}</td>
              <td className="table-data">{row.name}</td>
              <td className="table-data">
                {row.address?.city} - {row?.address?.zipcode}
              </td>
              <td className="table-data">{row?.company?.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableComp;
