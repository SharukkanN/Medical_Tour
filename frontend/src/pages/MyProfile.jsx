import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import Navbar from "../components/Navbar";

const MyProfile = () => {
  const { id } = useParams();
  const [userData, setUserData] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/users/${id}`);
        const data = await res.json();
        setUserData(data);
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`http://localhost:4000/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      await res.json();
      setIsEdit(false);
    } catch (err) {
      console.error("Error saving user:", err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!userData) return <p>User not found</p>;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26]">
      <Navbar />

      <main className="flex-1 py-36 px-6 text-gray-800">
        <div className="max-w-4xl mx-auto bg-white/90 shadow-xl rounded-2xl p-8 flex flex-col gap-6 backdrop-blur">
          
          {/* Profile Header */}
          <div className="flex items-center gap-6">
            <img
              className="w-28 h-28 object-cover rounded-full shadow-md border-4 border-[#01a59f]"
              src={userData.image || assets.profile_pic}
              alt="Profile"
            />
            <div className="flex-1">
              {isEdit ? (
                <input
                  type="text"
                  value={userData.user_name || ""}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, user_name: e.target.value }))
                  }
                  className="bg-gray-50 text-2xl font-semibold w-full py-2 rounded-md border px-3"
                />
              ) : (
                <p className="text-3xl font-bold text-[#002c48]">
                  {userData.user_name}
                </p>
              )}
              <p className="text-gray-600">{userData.user_email}</p>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-[#002c48] border-b pb-2 mb-3">
              📞 Contact Information
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Phone:</span>
                <input
                  type="text"
                  value={userData.user_phone || ""}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, user_phone: e.target.value }))
                  }
                  className="bg-gray-100 rounded-md px-3 py-1 border w-48"
                  disabled={!isEdit}
                />
              </div>
            </div>
          </div>

          {/* Basic Info */}
          <div>
            <h3 className="text-lg font-semibold text-[#002c48] border-b pb-2 mb-3">
              🧾 Basic Information
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Gender:</span>
                {isEdit ? (
                  <select
                    value={userData.user_gender || ""}
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, user_gender: e.target.value }))
                    }
                    className="bg-gray-100 rounded-md px-3 py-1 border w-48"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <span>{userData.user_gender || "N/A"}</span>
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium">Age:</span>
                <input
                  type="number"
                  value={userData.user_age || ""}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, user_age: e.target.value }))
                  }
                  className="bg-gray-100 rounded-md px-3 py-1 border w-48"
                  disabled={!isEdit}
                />
              </div>
            </div>
          </div>

          {/* Edit/Save Button */}
          <div>
            <button
              onClick={() => (isEdit ? handleSave() : setIsEdit(true))}
              className="w-full border border-[#dc5d26] px-6 py-3 rounded-xl hover:bg-[#01a59f] hover:text-white transition font-semibold"
              disabled={saving}
            >
              {isEdit ? (saving ? "Saving..." : "Save Information") : "Edit"}
            </button>
          </div>

        </div>
      </main>
    </div>
  );
};

export default MyProfile;
