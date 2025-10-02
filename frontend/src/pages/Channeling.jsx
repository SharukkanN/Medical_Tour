import React, { useState, useEffect } from "react";
import Topbar from "../components/TopBar";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import * as actions from "../store/action";

const Methods = {
  POST: "POST",
};

const Channeling = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    sessionStorage.getItem("selectedDate") || ""
  );
  const [spId, setSpId] = useState(sessionStorage.getItem("spId") || "");
  const [doctorName, setDoctorName] = useState(
    sessionStorage.getItem("doctorName") || ""
  );
  const [spList, setSpList] = useState([]);
  const [docList, setDocList] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Fetch Specialties
  const getSpList = () => {
    const URL =
      "https://nawaloka.com/nawaloka-care/care_backend/get_echannelling_speciality_list";
    const body = new FormData();
    body.append("key", "12345");

    fetch(URL, { method: Methods.POST, body })
      .then((res) => res.json())
      .then((obj) => {
        if (obj && obj.specialityList) setSpList(obj.specialityList);
      })
      .catch((err) => console.log(err));
  };

  // Fetch Doctors
  const getDoctorList = () => {
    setIsLoading(true);
    setHasSearched(true);

    sessionStorage.setItem("selectedDate", selectedDate);
    sessionStorage.setItem("spId", spId);
    sessionStorage.setItem("doctorName", doctorName);

    const URL =
      "https://nawaloka.com/nawaloka-care/care_backend/get_doctor_list/";

    const body = new FormData();
    body.append("sp_id", spId);
    body.append("date", selectedDate);
    body.append("name", doctorName);

    fetch(URL, { method: Methods.POST, body })
      .then((res) => res.json())
      .then((obj) => {
        if (obj && obj.doctort_list) setDocList(obj.doctort_list);
        else setDocList([]);
      })
      .catch((err) => console.log(err))
      .finally(() => setIsLoading(false));
  };

  // Get Doctor Sessions + Navigate
  const getDoctorSessions = (docId) => {
    const URL =
      "https://nawaloka.com/nawaloka-care/care_backend/get_doctor_sessions";
    const body = new FormData();
    body.append("doc_id", docId);

    fetch(URL, { method: Methods.POST, body })
      .then((res) => res.json())
      .then((obj) => {
        if (obj && obj.doctor) {
          dispatch(actions.getDoctorSessions({ data: obj.doctor }));
          sessionStorage.setItem("doc_id", docId);
          navigate(`/doctorprofile/${docId}`);
        }
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getSpList();
    getDoctorList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filter doctors by doctorName (case-insensitive) + specialty + date handled by API
  const filteredDoctors = docList.filter((doc) => {
    if (!doctorName) return true;
    const searchWords = doctorName.toLowerCase().split(" ").filter(Boolean);
    const docFields = `${doc.DocName} ${doc.SpecName} ${doc.Gender || ""}`.toLowerCase();
    return searchWords.every((word) => docFields.includes(word));
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#dc5d26] via-[#01a59f] to-[#dc5d26] pt-24 pb-12 px-4 sm:px-6">
      <Topbar />

      <div className="max-w-7xl mx-auto flex gap-6">
        {/* Sidebar Filters */}
        <div className="w-64 bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-md h-fit">
          <h3 className="text-lg font-bold text-white mb-4">Filters</h3>

          <input
            type="text"
            placeholder="Doctor Name"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getDoctorList()}
            className="w-full px-3 py-2 rounded-md mb-3 text-black"
          />

          <select
            value={spId}
            onChange={(e) => setSpId(e.target.value)}
            className="w-full px-3 py-2 rounded-md mb-3 text-black"
          >
            <option value="">Select Speciality</option>
            {spList.map((sp) => (
              <option key={sp.sp_id} value={sp.sp_id}>
                {sp.sp_name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full px-3 py-2 rounded-md mb-3 text-black"
          />

          <button
            onClick={getDoctorList}
            className="w-full px-4 py-2 rounded-md bg-[#0E5453] text-white font-semibold hover:bg-[#004242]"
          >
            Find Doctor
          </button>
        </div>

        {/* Doctors Grid */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-6 text-white drop-shadow-lg">
            Doctor Channeling
          </h2>

          {isLoading ? (
            <p className="text-white">Loading...</p>
          ) : filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map((doc) => (
                <div
                  key={doc.DoctorNo}
                  className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/30 shadow-xl cursor-pointer"
                  onClick={() => getDoctorSessions(doc.DoctorNo)}
                >
                  <h3 className="text-xl font-semibold text-white">{doc.DocName}</h3>
                  <p className="text-white">{doc.SpecName}</p>
                  <p className="text-white/80 text-sm">{doc.Gender}</p>
                </div>
              ))}
            </div>
          ) : hasSearched ? (
            <p className="text-white">No doctors found matching your search.</p>
          ) : (
            <p className="text-white">
              Start your search by entering a doctor name or selecting filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Channeling;
