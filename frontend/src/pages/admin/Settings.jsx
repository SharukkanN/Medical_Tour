// src/pages/admin/Settings.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTimes, FaEye, FaEdit, FaTrash } from "react-icons/fa";

const Settings = () => {
  const [fixedPackages, setFixedPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [formData, setFormData] = useState({
    f_name: "",
    f_price: "",
  });

  // Fetch fixed packages
  const fetchFixedPackages = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/fixed-packages");
      setFixedPackages(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching fixed packages:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFixedPackages();
  }, []);

  const totalPages = Math.ceil(fixedPackages.length / rowsPerPage);
  const currentData = fixedPackages.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const handleBack = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Add package
  const handleAddPackage = async () => {
    try {
      const res = await axios.post("http://localhost:4000/api/fixed-packages", formData);
      setFixedPackages([res.data, ...fixedPackages]);
      setAdding(false);
      setFormData({ f_name: "", f_price: "" });
    } catch (err) {
      console.error("Error adding package:", err);
    }
  };

  // Edit package
  const handleEditClick = (pkg) => {
    setEditing(pkg);
    setFormData({ f_name: pkg.f_name, f_price: pkg.f_price });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:4000/api/fixed-packages/${editing.f_id}`, formData);
      setFixedPackages(
        fixedPackages.map((p) =>
          p.f_id === editing.f_id ? { ...p, ...formData } : p
        )
      );
      setEditing(null);
      setFormData({ f_name: "", f_price: "" });
    } catch (err) {
      console.error("Error updating package:", err);
    }
  };

  // Delete package
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this package?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/fixed-packages/${id}`);
      setFixedPackages(fixedPackages.filter((p) => p.f_id !== id));
    } catch (err) {
      console.error("Error deleting package:", err);
    }
  };

  if (loading) return <div className="p-6 text-center">Loading fixed packages...</div>;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      

      <div className="   mb-6 flex justify-between items-center">
        <h2 className="text-2xl text-[#5F6FFF] font-semibold">Fixed Packages</h2>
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
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {currentData.map((pkg, index) => (
              <tr key={pkg.f_id} className="text-center border-b hover:bg-gray-50">
                <td className="px-4 py-3">{(currentPage - 1) * rowsPerPage + index + 1}</td>
                <td className="px-4 py-3">{pkg.f_name}</td>
                <td className="px-4 py-3">{pkg.f_price}</td>
                <td className="px-4 py-3 flex justify-center gap-4">
                  <button className="text-blue-500 hover:text-blue-700" onClick={() => setViewing(pkg)}>
                    <FaEye />
                  </button>
                  <button className="text-yellow-500 hover:text-yellow-700" onClick={() => handleEditClick(pkg)}>
                    <FaEdit />
                  </button>
                  <button className="text-red-500 hover:text-red-700" onClick={() => handleDelete(pkg.f_id)}>
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {currentData.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500 text-sm">
                  No fixed packages found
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

      {/* Modal Add/Edit */}
      {(adding || editing) && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-start overflow-auto z-50 pt-20 px-4"
          onClick={() => { setAdding(false); setEditing(null); }}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative overflow-y-auto max-h-[90vh] text-black"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => { setAdding(false); setEditing(null); }}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <FaTimes />
            </button>
            <h2 className="text-2xl font-semibold mb-4">{editing ? "Edit Package" : "Add Package"}</h2>
            <div className="space-y-3 text-sm">
              {["f_name", "f_price"].map((key) => (
                <div key={key}>
                  <label className="block mb-1 font-medium">{key === "f_name" ? "Name" : "Price"}:</label>
                  <input
                    type={key === "f_price" ? "number" : "text"}
                    className="border px-3 py-2 rounded-lg w-full"
                    value={formData[key]}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => { setAdding(false); setEditing(null); }}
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

      {/* Modal View */}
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
            <div className="space-y-2 text-black text-sm">
              <p><strong>Name:</strong> {viewing.f_name}</p>
              <p><strong>Price:</strong> {viewing.f_price}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
