import React, { memo } from "react";
import {
  FiAward,
  FiBookOpen,
  FiEdit3,
  FiHome,
  FiMail,
  FiMapPin,
  FiPhone,
  FiShield,
  FiUser,
  FiUsers,
} from "react-icons/fi";

const student = {
  name: "Tanishka Sharma",
  rollNo: "CS23-1042",
  program: "B.Tech Computer Science and Engineering",
  semester: "VI",
  section: "A",
  batch: "2023 - 2027",
  status: "Active",
  email: "tanishka.sharma@university.edu",
  phone: "+91 98765 43210",
  address: "Jaipur, Rajasthan, India",
  mentor: "Dr. Meera Iyer",
  cgpa: "8.72",
  attendance: "91.8%",
  credits: "124 / 180",
  libraryId: "LIB-CS-1042",
};

const academicDetails = [
  ["Department", "Computer Science and Engineering"],
  ["Admission Type", "Regular"],
  ["Enrollment No.", "UNI-CSE-2023-1042"],
  ["Current Semester", "Semester VI"],
  ["Academic Advisor", "Dr. Meera Iyer"],
  ["Hostel", "Block B, Room 412"],
];

const guardianDetails = [
  ["Guardian Name", "Rajesh Sharma"],
  ["Relationship", "Father"],
  ["Phone", "+91 99887 77665"],
  ["Email", "rajesh.sharma@email.com"],
  ["Emergency Contact", "+91 91234 56780"],
  ["Occupation", "Business Owner"],
];

const achievements = [
  "Dean’s List - Semester IV",
  "Winner, Smart Campus Hackathon",
  "Core member, Coding Club",
  "AWS Cloud Foundations Certificate",
];

function StudentProfilePage() {
  return (
    <div className="studentProfilePage">
      <section className="studentProfileHero">
        <div className="profileAvatarBlock">
          <div className="profileAvatar">TS</div>
          <div>
            <p className="eyebrow">Student Profile</p>
            <h1 className="pageTitle">{student.name}</h1>
            <p className="pageSubtitle">
              {student.program} • Semester {student.semester} • Section {student.section}
            </p>
          </div>
        </div>

        <button className="primaryActionButton" type="button">
          <FiEdit3 /> Edit Profile
        </button>
      </section>

      <section className="profileStatsGrid">
        <article className="profileStatCard">
          <FiAward />
          <span>CGPA</span>
          <strong>{student.cgpa}</strong>
        </article>
        <article className="profileStatCard">
          <FiShield />
          <span>Attendance</span>
          <strong>{student.attendance}</strong>
        </article>
        <article className="profileStatCard">
          <FiBookOpen />
          <span>Credits</span>
          <strong>{student.credits}</strong>
        </article>
        <article className="profileStatCard">
          <FiUser />
          <span>Status</span>
          <strong>{student.status}</strong>
        </article>
      </section>

      <section className="studentProfileGrid">
        <article className="studentPanel profileMainCard">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Personal Information</p>
              <h2 className="sectionTitle">Student record</h2>
            </div>
          </div>

          <div className="profileInfoList">
            <div>
              <FiUser />
              <span>Roll Number</span>
              <strong>{student.rollNo}</strong>
            </div>
            <div>
              <FiMail />
              <span>Email</span>
              <strong>{student.email}</strong>
            </div>
            <div>
              <FiPhone />
              <span>Phone</span>
              <strong>{student.phone}</strong>
            </div>
            <div>
              <FiMapPin />
              <span>Address</span>
              <strong>{student.address}</strong>
            </div>
            <div>
              <FiUsers />
              <span>Mentor</span>
              <strong>{student.mentor}</strong>
            </div>
            <div>
              <FiHome />
              <span>Batch</span>
              <strong>{student.batch}</strong>
            </div>
          </div>
        </article>

        <article className="studentIdCard">
          <div className="idCardTop">
            <div className="idLogo">U</div>
            <div>
              <strong>University ERP</strong>
              <span>Digital Student ID</span>
            </div>
          </div>

          <div className="idAvatar">TS</div>

          <div className="idCardDetails">
            <h3>{student.name}</h3>
            <p>{student.rollNo}</p>
            <span>{student.program}</span>
          </div>

          <div className="idCardFooter">
            <span>Library ID</span>
            <strong>{student.libraryId}</strong>
          </div>
        </article>
      </section>

      <section className="studentProfileGrid">
        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Academics</p>
              <h2 className="sectionTitle">Academic details</h2>
            </div>
          </div>

          <div className="detailsGrid">
            {academicDetails.map(([label, value]) => (
              <div className="detailItem" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="studentPanel">
          <div className="panelHeader">
            <div>
              <p className="eyebrow">Guardian</p>
              <h2 className="sectionTitle">Emergency details</h2>
            </div>
          </div>

          <div className="detailsGrid">
            {guardianDetails.map(([label, value]) => (
              <div className="detailItem" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="studentPanel">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Recognition</p>
            <h2 className="sectionTitle">Achievements and certificates</h2>
          </div>
        </div>

        <div className="achievementGrid">
          {achievements.map((achievement) => (
            <div className="achievementCard" key={achievement}>
              <FiAward />
              <span>{achievement}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default memo(StudentProfilePage);