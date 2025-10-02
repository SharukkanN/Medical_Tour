// src/pages/admin/Packages.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaTimes, FaEye } from "react-icons/fa";

const AdminPackages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [formData, setFormData] = useState({
    package_title: "",
    package_age: "",
    package_gender: "",
    package_includes: "",
    package_price: "",
  });

  // Fetch all packages
  const fetchPackages = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/packages");
      setPackages(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching packages:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const totalPages = Math.ceil(packages.length / rowsPerPage);
  const currentData = packages.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handleBack = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Delete package
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this package?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/packages/${id}`);
      setPackages(packages.filter((p) => p.package_id !== id));
    } catch (err) {
      console.error("Error deleting package:", err);
    }
  };

  // Edit package
  const handleEditClick = (pkg) => {
    setEditing(pkg);
    setFormData({ ...pkg });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://localhost:4000/api/packages/${editing.package_id}`,
        formData
      );
      setPackages(
        packages.map((p) =>
          p.package_id === editing.package_id ? { ...formData, package_id: p.package_id } : p
        )
      );
      setEditing(null);
    } catch (err) {
      console.error("Error updating package:", err);
    }
  };

  // Add package
  const handleAddPackage = async () => {
    try {
      const res = await axios.post("http://localhost:4000/api/packages", formData);
      setPackages([res.data, ...packages]);
      setAdding(false);
      setFormData({
        package_title: "",
        package_age: "",
        package_gender: "",
        package_includes: "",
        package_price: "",
      });
    } catch (err) {
      console.error("Error adding package:", err);
    }
  };

  if (loading)
    return <div className="p-6 text-center">Loading packages...</div>;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-[#5F6FFF]">Packages</h1>
        <button
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          onClick={() => setAdding(true)}
        >
          Add Package
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-lg p-6 overflow-x-auto">
        <table className="min-w-full table-auto border-collapse text-sm">
          <thead>
            <tr className="bg-[#5F6FFF] text-white text-left text-base text-center">
              <th className="px-4 py-2">No.</th>
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Age</th>
              <th className="px-4 py-2">Gender</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {currentData.map((pkg, index) => (
              <tr
                key={pkg.package_id}
                className="text-center border-b hover:bg-gray-50"
              >
                <td className="px-4 py-3">
                  {(currentPage - 1) * rowsPerPage + index + 1}
                </td>
                <td className="px-4 py-3">{pkg.package_title}</td>
                <td className="px-4 py-3">{pkg.package_age}</td>
                <td className="px-4 py-3">{pkg.package_gender}</td>
                <td className="px-4 py-3">{pkg.package_price}</td>
                <td className="px-4 py-3 flex justify-center gap-2">
                  <button
                    className="text-green-500 hover:text-green-700"
                    onClick={() => setViewing(pkg)}
                    title="View Package"
                  >
                    <FaEye />
                  </button>
                  <button
                    className="text-blue-500 hover:text-blue-700"
                    onClick={() => handleEditClick(pkg)}
                    title="Edit Package"
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="text-red-500 hover:text-red-700"
                    onClick={() => handleDelete(pkg.package_id)}
                    title="Delete Package"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {currentData.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4 text-gray-500 text-sm">
                  No packages found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-between mt-6 items-center">
          <button
            onClick={handleBack}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
          >
            Back
          </button>
          <span className="text-gray-700 font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {/* Modal for Add/Edit */}
{(adding || editing) && (
  <div
    className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start overflow-auto z-50 pt-20 px-4"
    onClick={() => {
      setAdding(false);
      setEditing(null);
    }}
  >
    <div
      className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative overflow-y-auto max-h-[90vh] text-black"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => {
          setAdding(false);
          setEditing(null);
        }}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
      >
        <FaTimes />
      </button>
      <h2 className="text-2xl font-semibold mb-4 border-b pb-2">
        {editing ? "Edit Package" : "Add Package"}
      </h2>

      {/* Form Fields */}
      <div className="space-y-3 text-sm">
        {[
          { label: "Title", key: "package_title" },
          { label: "Age", key: "package_age" },
          { label: "Gender", key: "package_gender" },
          { label: "Includes", key: "package_includes" },
          { label: "Price", key: "package_price", type: "number" },
        ].map((field) => (
          <div key={field.key}>
            <label className="block mb-1 font-medium text-black">{field.label}:</label>
            <input
              type={field.type || "text"}
              className="border px-3 py-2 rounded-lg w-full text-black"
              value={formData[field.key]}
              onChange={(e) =>
                setFormData({ ...formData, [field.key]: e.target.value })
              }
            />
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4 mt-6">
        <button
          onClick={() => {
            setAdding(false);
            setEditing(null);
          }}
          className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
        >
          Cancel
        </button>
        <button
          onClick={editing ? handleUpdate : handleAddPackage}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          {editing ? "Update" : "Add"}
        </button>
      </div>
    </div>
  </div>
)}


      {/* Modal for View */}
{viewing && (
  <div
    className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start overflow-auto z-50 pt-20 px-4"
    onClick={() => setViewing(null)}
  >
    <div
      className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative overflow-y-auto max-h-[90vh] text-black"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setViewing(null)}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
      >
        <FaTimes />
      </button>
      <h2 className="text-2xl font-semibold mb-4 border-b pb-2">Package Details</h2>

      <div className="space-y-3 text-sm">
        <p><strong>Title:</strong> {viewing.package_title}</p>
        <p><strong>Age:</strong> {viewing.package_age}</p>
        <p><strong>Gender:</strong> {viewing.package_gender}</p>
        <div>
          <strong>Includes:</strong>
          <ul className="list-disc list-inside mt-1 pl-2">
            {viewing.package_includes
              ? viewing.package_includes.split(",").map((item, idx) => (
                  <li key={idx}>{item.trim()}</li>
                ))
              : "N/A"}
          </ul>
        </div>
        <p><strong>Price:</strong> {viewing.package_price}</p>
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default AdminPackages;
