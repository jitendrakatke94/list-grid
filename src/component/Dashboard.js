import React, { useState, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { employeesData } from "../data";

import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';


import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);
const Dashboard = () => {
  // Column definitions
  const [columnDefs] = useState([
    { field: "id", headerName: "ID", sortable: true, filter: true, width: 90 },
    { field: "firstName", headerName: "firstName", sortable: true, filter: true, flex: 1 },
    { field: "lastName", headerName: "lastName", sortable: true, filter: true, flex: 1 },
    { field: "email", headerName: "email", sortable: true, filter: true, flex: 1 },
    { field: "department", headerName: "Department", sortable: true, filter: true, flex: 1 },
    { field: "position", headerName: "Postion", sortable: true, filter: true, flex: 1 },
    {
      field: "salary",
      headerName: "Salary ($)",
      sortable: true,
      filter: "agNumberColumnFilter",
      flex: 1,
      valueFormatter: (params) => `$${params.value.toLocaleString()}`,
    },
    {
      field: "hireData",
      headerName: "Hire Date",
      sortable: true,
      filter: "agDateColumnFilter",
      flex: 1,
      valueFormatter: (params) =>
        new Date(params.value).toLocaleDateString("en-US"),
    },
    { field: "age", headerName: "Age", sortable: true, filter: true, flex: 1 },
    { field: "location", headerName: "Location", sortable: true, filter: true, flex: 1 },
    { field: "performanceRating", headerName: "performance Rating", sortable: true, filter: true, flex: 1 },
    { field: "projectsCompleted", headerName: "projectCompleted", sortable: true, filter: true, flex: 1 },   
    { field: "isActive", headerName: "Active", sortable: true, filter: true, flex: 1 },
    { field: "skills", headerName: "Skills", sortable: true, filter: true, flex: 1 },
    { field: "manager", headerName: "Manager", sortable: true, filter: true, flex: 1 },
  ]);

  // Default column properties
  const defaultColDef = useMemo(() => ({
    resizable: true,
    filter: true,
    sortable: true,
    floatingFilter: true,
  }), []);

  return (
    <div style={{ width: "100%", height: "100vh", padding: "20px", backgroundColor: "#1f1fc2ff" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Employee Dashboard</h2>
      <div className="ag-theme-alpine" style={{ width: "100%", height: "80vh" }}>
        <AgGridReact
          rowData={employeesData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination={true}
          paginationPageSize={10}
          animateRows={true}
        />
      </div>
    </div>
  );
};

export default Dashboard;