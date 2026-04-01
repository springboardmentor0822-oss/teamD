import React, { useEffect, useState } from "react";
import "./Officials.css";

function Officials() {
    const [officials, setOfficials] = useState([]);
    const [search, setSearch] = useState("");
    const [locationSearch, setLocationSearch] = useState("");
    const [department, setDepartment] = useState("");
    const [selectedOfficial, setSelectedOfficial] = useState(null);
    const [showContact, setShowContact] = useState(false);

    useEffect(() => {
        const data = [
            {
                id: 1,
                name: "Rahul Patil",
                department: "Road",
                area: "Pune",
                email: "rahul@gov.in",
                status: "Active",
                image: "https://randomuser.me/api/portraits/men/32.jpg"
            },
            {
                id: 2,
                name: "Sneha Kulkarni",
                department: "Water",
                area: "Pune",
                email: "sneha@gov.in",
                status: "Busy",
                image: "https://randomuser.me/api/portraits/women/44.jpg"
            },
            {
                id: 3,
                name: "Amit Sharma",
                department: "Electricity",
                area: "Mumbai",
                email: "amit@gov.in",
                status: "Offline",
                image: "https://randomuser.me/api/portraits/men/12.jpg"
            },
            {
                id: 4,
                name: "Priya Deshmukh",
                department: "Healthcare",
                area: "Nagpur",
                email: "priya@gov.in",
                status: "Active",
                image: "https://randomuser.me/api/portraits/women/65.jpg"
            },
            {
                id: 5,
                name: "Vikram Joshi",
                department: "Education",
                area: "Pune",
                email: "vikram@gov.in",
                status: "Busy",
                image: "https://randomuser.me/api/portraits/men/55.jpg"
            },
            {
                id: 6,
                name: "Neha Singh",
                department: "Public Safety",
                area: "Delhi",
                email: "neha@gov.in",
                status: "Active",
                image: "https://randomuser.me/api/portraits/women/68.jpg"
            },
            {
                id: 7,
                name: "Rohit Verma",
                department: "Infrastructure",
                area: "Bangalore",
                email: "rohit@gov.in",
                status: "Offline",
                image: "https://randomuser.me/api/portraits/men/75.jpg"
            },
            {
                id: 8,
                name: "Anjali Mehta",
                department: "Environment",
                area: "Ahmedabad",
                email: "anjali@gov.in",
                status: "Active",
                image: "https://randomuser.me/api/portraits/women/25.jpg"
            }
        ];

        setOfficials(data);
    }, []);

    // 🔍 FILTER
    const filteredOfficials = officials.filter((off) => {
        return (
            off.name.toLowerCase().includes(search.toLowerCase()) &&
            off.area.toLowerCase().includes(locationSearch.toLowerCase()) &&
            (department === "" || off.department === department)
        );
    });

    // 👁 VIEW BUTTON
    const handleView = (off) => {
        alert(`Viewing petitions handled by ${off.name}`);
    };

    // 📩 CONTACT BUTTON
    const handleContact = (off) => {
        setSelectedOfficial(off);
        setShowContact(true);
    };

    return (
        <div className="officials-page">

            <h2>Officials Near You</h2>

            {/* 🔍 FILTERS */}
            <div className="officials-filters">
                <input
                    type="text"
                    placeholder="Search by name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Search by location (e.g. Pune)"
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                />

                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                >
                    <option value="">All Departments</option>
                    <option>Road</option>
                    <option>Water</option>
                    <option>Electricity</option>
                    <option>Healthcare</option>
                    <option>Education</option>
                    <option>Public Safety</option>
                </select>
            </div>

            {/* 👨‍💼 CARDS */}
            <div className="officials-grid">
                {filteredOfficials.length === 0 ? (
                    <p className="no-data">No officials found</p>
                ) : (
                    filteredOfficials.map((off) => (
                        <div key={off.id} className="official-card">

                            <img src={off.image} alt="profile" className="profile-img" />

                            <h3>{off.name}</h3>

                            <div className="details">
                                <p><span>Department:</span> {off.department}</p>
                                <p><span>Area:</span> {off.area}</p>
                                <p><span>Email:</span> {off.email}</p>
                            </div>

                            <span className={`status ${off.status.toLowerCase()}`}>
                                {off.status}
                            </span>



                        </div>
                    ))
                )}
            </div>

            {/* 📩 CONTACT MODAL */}
            {showContact && selectedOfficial && (
                <div className="modal">
                    <div className="modal-content">
                        <h3>Contact {selectedOfficial.name}</h3>
                        <input type="text" placeholder="Your message..." />
                        <button>Send</button>
                        <button onClick={() => setShowContact(false)}>Close</button>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Officials;