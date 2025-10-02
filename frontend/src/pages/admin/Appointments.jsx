// src/pages/admin/Appointments.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash, FaEye, FaTimes } from "react-icons/fa";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [editForm, setEditForm] = useState({ status: "" });

  const rowsPerPage = 10;

  // Fetch all bookings
  const fetchAppointments = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/bookings/all");
      setAppointments(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching appointments:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  // Pagination
  const totalPages = Math.ceil(appointments.length / rowsPerPage);
  const currentData = appointments.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
  const handleBack = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  // Edit
  const handleEditClick = (appt) => {
    setEditing(appt);
    setEditForm({ status: appt.booking_status });
  };

  const handleUpdate = async () => {
    try {
      const payload = { booking_status: editForm.status };
      await axios.put(
        `http://localhost:4000/api/bookings/update/${editing.booking_id}`,
        payload
      );
      setAppointments((prev) =>
        prev.map((a) =>
          a.booking_id === editing.booking_id ? { ...a, ...payload } : a
        )
      );
      setEditing(null);
    } catch (err) {
      console.error("Error updating appointment:", err);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?")) return;
    try {
      await axios.delete(`http://localhost:4000/api/bookings/delete/${id}`);
      setAppointments((prev) => prev.filter((a) => a.booking_id !== id));
    } catch (err) {
      console.error("Error deleting appointment:", err);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading appointments...
      </div>
    );
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-[#5F6FFF] text-center">
        Appointments Dashboard
      </h1>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-lg p-6 overflow-x-auto">
        <table className="min-w-full table-auto border-collapse text-sm">
          <thead>
            <tr className="bg-[#5F6FFF] text-white text-left text-base">
              <th className="px-6 py-3">No.</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Package Name</th>
              <th className="px-6 py-3">Optional Test</th>
              <th className="px-6 py-3">Fees</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
                  No appointments found
                </td>
              </tr>
            ) : (
              currentData.map((appt, index) => (
                <tr
                  key={appt.booking_id}
                  className="border-b hover:bg-gray-50 transition-all text-gray-700"
                >
                  <td className="px-6 py-4">{(currentPage - 1) * rowsPerPage + index + 1}</td>
                  <td className="px-6 py-4">{appt.user_name}</td>
                  <td className="px-6 py-4">{appt.package_title}</td>
                  <td className="px-6 py-4">
                    {Array.isArray(appt.f_name)
                      ? appt.f_name.map((f) => f.name).join(", ")
                      : appt.f_name}
                  </td>
                  <td className="px-6 py-4">Rs. {appt.booking_fees}</td>
                  <td className="px-6 py-4">{appt.booking_status}</td>
                  <td className="px-6 py-4 text-center flex gap-3 justify-center">
                    <button
                      className="text-green-500 hover:text-green-700"
                      onClick={() => setViewing(appt)}
                    >
                      <FaEye />
                    </button>
                    <button
                      className="text-blue-500 hover:text-blue-700"
                      onClick={() => handleEditClick(appt)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="text-red-500 hover:text-red-700"
                      onClick={() => handleDelete(appt.booking_id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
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

      {/* View Modal */}
      {viewing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative overflow-y-auto">
            <button
              onClick={() => setViewing(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-lg"
            >
              <FaTimes />
            </button>
            <h2 className="text-2xl font-semibold mb-6 text-[#5F6FFF] text-center">
              Booking Details
            </h2>

            <div className="flex flex-col gap-3 text-gray-800 text-sm">
              <div><span className="font-semibold">Name:</span> {viewing.user_name}</div>
              <div><span className="font-semibold">Email:</span> {viewing.user_email}</div>
              <div><span className="font-semibold">Mobile:</span> {viewing.user_mobile}</div>
              <div><span className="font-semibold">Country:</span> {viewing.user_country}</div>
              <div><span className="font-semibold">Passport:</span> {viewing.user_passport}</div>
              <div><span className="font-semibold">Package:</span> {viewing.package_title}</div>
              <div>
                <span className="font-semibold">F_Name:</span>{" "}
                {Array.isArray(viewing.f_name)
                  ? viewing.f_name.map((f) => f.name).join(", ")
                  : viewing.f_name}
              </div>
              <div><span className="font-semibold">Fees:</span> Rs. {viewing.booking_fees}</div>
              <div><span className="font-semibold">Status:</span> {viewing.booking_status}</div>
              {viewing.booking_link && (
                <div>
                  <span className="font-semibold">Link:</span>{" "}
                  <a
                    className="text-blue-600 underline hover:text-blue-800"
                    href={viewing.booking_link}
                    target="_blank"
                  >
                    {viewing.booking_link}
                  </a>
                </div>
              )}
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setViewing(null)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 relative overflow-y-auto">
            <button
              onClick={() => setEditing(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-lg"
            >
              <FaTimes />
            </button>
            <h2 className="text-2xl font-semibold mb-6 text-[#5F6FFF] text-center">
              Edit Appointment Status
            </h2>

            <div className="flex flex-col gap-4 text-gray-700">
              <label className="font-semibold">Status</label>
              <select
                className="border border-gray-300 px-4 py-2 rounded-lg w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={editForm.status}
                onChange={(e) =>
                  setEditForm({ ...editForm, status: e.target.value })
                }
              >
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Link">Link</option>
              </select>
            </div>

            <div className="flex justify-end gap-4 mt-6">
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointments;
