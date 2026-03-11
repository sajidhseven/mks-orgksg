import React from 'react';
import './../style.css';

const Comittee = () => {
    const officeBearers = [
        {
            id: 1,
            name: "Gandhi Bevinakoppa",
            designation: "President",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-4.png",
            bio: "Leading the Melbourne Kannada Sangha with a vision to strengthen community bonds and cultural heritage across Australia.",
            contact: "president@mks.org.au"
        },
        {
            id: 2,
            name: "Bhavya Vinay",
            designation: "Vice President",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-6.png",
            bio: "Supporting community leadership and driving key initiatives to expand the Sangha's cultural impact in Melbourne.",
            contact: "vicepresident@mks.org.au"
        },
        {
            id: 3,
            name: "Hemanth Kumar",
            designation: "Secretary",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Managing communications and operations, ensuring the Sangha runs efficiently and stays connected with its members.",
            contact: "secretary@mks.org.au"
        },
        {
            id: 4,
            name: "Sunyana Gadgoli",
            designation: "Treasurer",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-5.png",
            bio: "Overseeing the financial health of the Sangha and managing sponsorships, donations, and community funds.",
            contact: "treasurer@mks.org.au"
        },
    ];

    const committeeMembers = [
        {
            id: 5,
            name: "Anita Arun",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Actively contributes to event coordination and community engagement programs.",
            contact: "info@mks.org.au"
        },
        {
            id: 6,
            name: "Arun Kumar V",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-8.png",
            bio: "Supports logistics and venue management for Sangha's cultural festivals and gatherings.",
            contact: "info@mks.org.au"
        },
        {
            id: 7,
            name: "Avinash Adhyapak",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-9.png",
            bio: "Helps organize educational workshops and youth engagement activities for the community.",
            contact: "info@mks.org.au"
        },
        {
            id: 8,
            name: "Dileep Ramdas",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Contributes to community outreach initiatives and membership development efforts.",
            contact: "info@mks.org.au"
        },
        {
            id: 9,
            name: "Ganesh Paradi",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-10.png",
            bio: "Involved in planning and executing major cultural events and Kannada Rajyotsava celebrations.",
            contact: "info@mks.org.au"
        },
        {
            id: 10,
            name: "KB Math",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-11.png",
            bio: "Brings experience in community leadership and helps with strategic planning for the Sangha.",
            contact: "info@mks.org.au"
        },
        {
            id: 11,
            name: "Meghana Vasudev",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Assists in coordinating women-led community programs and cultural workshops.",
            contact: "info@mks.org.au"
        },
        {
            id: 12,
            name: "Narayan Swamy",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Supports festival planning and volunteer coordination for the Sangha's events.",
            contact: "info@mks.org.au"
        },
        {
            id: 13,
            name: "Neethu Kushalappa",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-12.png",
            bio: "Contributes to social media outreach and helps promote community events across Melbourne.",
            contact: "info@mks.org.au"
        },
        {
            id: 14,
            name: "Sanmath Shetty",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Assists with sponsorship relations and event management for the Sangha.",
            contact: "info@mks.org.au"
        },
        {
            id: 15,
            name: "Sreenivas Sharma",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Plays a key role in cultural programming and traditional event coordination.",
            contact: "info@mks.org.au"
        },
        {
            id: 16,
            name: "Srinivas Chinnareddy",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Helps organize community sports events and family-oriented social activities.",
            contact: "info@mks.org.au"
        },
        {
            id: 17,
            name: "Sudyesh Kumar",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-13.png",
            bio: "Supports technology and digital initiatives to improve the Sangha's online presence.",
            contact: "info@mks.org.au"
        },
        {
            id: 18,
            name: "Vikas Reddy",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Assists with venue coordination and logistics for community gatherings.",
            contact: "info@mks.org.au"
        },
        {
            id: 19,
            name: "Vikas Sudheendra",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Contributes to volunteer management and helps drive community participation.",
            contact: "info@mks.org.au"
        },
        {
            id: 20,
            name: "Srinivasa Sharma",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Supports cultural preservation initiatives and mentors younger community members.",
            contact: "info@mks.org.au"
        },
        {
            id: 21,
            name: "Hemanth Rangaramaiah",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-14.png",
            bio: "Involved in planning major Sangha events and fostering intercommunity relations.",
            contact: "info@mks.org.au"
        },
        {
            id: 22,
            name: "Satish Savanur",
            designation: "Library",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-7.png",
            bio: "Selflessly managing the Kannada library for over 20 years, growing it to 2000+ books.",
            contact: "info@mks.org.au"
        },
        {
            id: 23,
            name: "Pramath Joshi",
            designation: "Committee Member",
            photo: "https://mks.org.au/wp-content/uploads/2025/03/Untitled-design-15.png",
            bio: "Assists in organizing educational and cultural programs for the community.",
            contact: "info@mks.org.au"
        },
    ];

    return (
        <>
            {/* ================= COMMITTEE HERO SECTION ================= */}
            <section
                className="committee-hero-section"
                style={{
                    backgroundImage: "url('/Comittee.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat"
                }}
            >
                <div className="committee-hero-overlay"></div>
                <div className="committee-hero-content">
                    <h1 className="committee-hero-title">Committee Members</h1>
                </div>
            </section>

            {/* ================= OFFICE BEARERS SECTION ================= */}
            <section className="committee-list-section">
                <div className="committee-list-container">

                    <div className="committee-list-header">
                        <h2>OFFICE BEARERS 2023–2025</h2>
                        <div className="committee-list-divider"></div>
                        <p>Meet the leaders driving our community forward.</p>
                    </div>

                    <div className="committee-grid">
                        {officeBearers.map((member) => (
                            <div className="committee-card" key={member.id}>
                                <div className="committee-card-img-wrapper">
                                    <img src={member.photo} alt={member.name} className="committee-card-img" />
                                </div>
                                <div className="committee-card-content">
                                    <h3 className="committee-member-name">{member.name}</h3>
                                    <h4 className="committee-member-designation">{member.designation}</h4>
                                    <p className="committee-member-bio">{member.bio}</p>
                                    {member.contact && (
                                        <div className="committee-member-contact">
                                            <i className="fas fa-envelope"></i>
                                            <a href={`mailto:${member.contact}`}>{member.contact}</a>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ================= COMMITTEE MEMBERS SECTION ================= */}
            <section className="committee-list-section" style={{ paddingTop: '0' }}>
                <div className="committee-list-container">

                    <div className="committee-list-header">
                        <h2>COMMITTEE MEMBERS</h2>
                        <div className="committee-list-divider"></div>
                        <p>Meet the dedicated team working to serve and uplift our community.</p>
                    </div>

                    <div className="committee-grid">
                        {committeeMembers.map((member) => (
                            <div className="committee-card" key={member.id}>
                                <div className="committee-card-img-wrapper">
                                    <img src={member.photo} alt={member.name} className="committee-card-img" />
                                </div>
                                <div className="committee-card-content">
                                    <h3 className="committee-member-name">{member.name}</h3>
                                    <h4 className="committee-member-designation">{member.designation}</h4>
                                    <p className="committee-member-bio">{member.bio}</p>
                                    {member.contact && (
                                        <div className="committee-member-contact">
                                            <i className="fas fa-envelope"></i>
                                            <a href={`mailto:${member.contact}`}>{member.contact}</a>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </>
    );
};

export default Comittee;