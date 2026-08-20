// pages/AdminDashboard.jsx 

import "../styles/adminDashboard.css"
import { useState, useEffect } from "react"
import { useNavigate } from 'react-router-dom'
import { ShieldUser, BookOpen, Users, Building, LogOut, User, ArrowDownToLine } from "lucide-react"
import { PieChart, Pie, Cell } from "recharts"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"



const API_URL = import.meta.env.VITE_API_URL
export default function AdminDashboard() {
    const [totalCourse, setTotalCourse] = useState(null)
    const [totalDepartment, setTotalDepartment] = useState(null)
    const [registrations, setRegistrations] = useState([])

    const token = localStorage.getItem("token")
    // GETTING TOTAL COURSES AND DEPARTMENTS 
    useEffect(() => {
        async function getTotals() {
            const coursesTotal = await fetch(`${API_URL}/api/course/`, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            })
            const res1 = await coursesTotal.json()
            setTotalCourse(res1.length)

            const coursesDepartment = await fetch(`${API_URL}/api/department/`, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            })
            const res2 = await coursesDepartment.json()
            setTotalDepartment(res2.length)

            const reg = await fetch(`${API_URL}/api/form/`, {
                headers: {
                    "Authorization": `Token ${token}`
                }
            })
            const data = await reg.json()
            setRegistrations(data)
        }
        getTotals()
    }, [])

    const navigate = useNavigate()
    function logout() {
        localStorage.removeItem("token")
        navigate("/")
    }

    async function handleOrder(e) {
        const order = e.target.value
        const reg = await fetch(`${API_URL}/api/form/?order=${order}`, {
            headers: {
                "Authorization": `Token ${token}`
            }
        })
        const data = await reg.json()
        setRegistrations(data)
    }

    // FOR PIECHART 
    const data = [
        { name: "Courses", value: totalCourse },
        { name: "Departments", value: totalDepartment },
        { name: "Registrations", value: registrations.length }
    ]

    const COLORS = ["#a855f7", "#4ade80", "#60a5fa", "#f472b6"];


    // FOR GENERATING PDF 
    function downloadPDF() {
        const doc = new jsPDF()

        doc.setFontSize(18)
        doc.text("Student Registration System", 14, 20)

        doc.setFontSize(12);
        doc.text("Registration Report", 14, 28);

        doc.setFontSize(10);
        doc.text(
            `Total Registrations: ${registrations.length}`,
            14,
            36
        );

        const tableData = registrations.map((student) => [
            student.name,
            student.email,
            student.department,
            student.course,
            student.number,
            student.gender,
            student.nationality
        ])

        autoTable(doc, {
            startY: 45,

            head: [
                ["Name", "Email", "Department", "Course", "Phone", "Gender", "Nationality"]
            ],

            body: tableData
        });

        doc.save("student-registrations.pdf")
    };

return (
    <main className="dashboardBody fb-db">

        <nav className="dbNavBar fb-db">
            <div className="dbNav fb-db">
                <div className="fb-db">
                    <ShieldUser className="dbNavIcon" />
                </div>
                <div className="dbTitleBox fb-db">
                    <p className="dbTitle">Admin Dashboard</p>
                    <p className="dbDesc">Welcome back !</p>
                </div>
            </div>

            <div className="dbNav fb-db">
                <button className="logoutBTN fb-db" onClick={logout}>
                    Logout
                    <LogOut className="logoutIcon" />
                </button>
            </div>
        </nav>

        <section className="dbBody fb-db">
            <div className="counterBox fb-db">

                <div className="leftCounterBox fb-db">

                    <div className="counterContainerDiv fb-db">
                        <div className="dbIconContainer fb-db">
                            <div className="dbIconDecoration1 fb-db">
                                <Users className="dbIcon1" />
                            </div>
                        </div>
                        <div className="dbCounterTagBox fb-db">
                            <p className="dbCounterTag">Pending Registration</p>
                            <p className="dbCount">{registrations.length}</p>
                        </div>
                    </div>

                    <div className="counterContainerDiv fb-db">
                        <div className="dbIconContainer fb-db">
                            <div className="dbIconDecoration2 fb-db">
                                <Building className="dbIcon2" />
                            </div>
                        </div>
                        <div className="dbCounterTagBox fb-db">
                            <p className="dbCounterTag">Total Departments</p>
                            <p className="dbCount">{totalDepartment}</p>
                        </div>
                    </div>
                </div>

                <div className="rightCounterBox fb-db">

                    <div className="counterContainerDiv fb-db">
                        <div className="dbIconContainer fb-db">
                            <div className="dbIconDecoration3 fb-db">
                                <BookOpen className="dbIcon3" />
                            </div>
                        </div>
                        <div className="dbCounterTagBox fb-db">
                            <p className="dbCounterTag">Total Course</p>
                            <p className="dbCount">{totalCourse}</p>
                        </div>
                    </div>

                    <div className="counterContainerDiv fb-db">
                        <div className="dbIconContainer fb-db">
                            <div className="dbIconDecoration4 fb-db">
                                <User className="dbIcon4" />
                            </div>
                        </div>
                        <div className="dbCounterTagBox fb-db">
                            <p className="dbCounterTag">Total Students</p>
                            <p className="dbCount">780</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="displayBox fb-db">

                <div className="showPendingBox fb-db">
                    <div className="showPendingHead fb-db">
                        <p className="showPendingText">Pending Registrations</p>
                        <select className="sortingBTN" onChange={handleOrder}>
                            <option value="" hidden selected>Sort By</option>
                            <option value="name" >Name</option>
                            <option value="department" >Department</option>
                        </select>
                    </div>

                    <div className="showPendingBody fb-db">
                        <div className="tableHeader fb-db">
                            <p className="tableDataField bold">Name</p>
                            <p className="tableDataField">Department</p>
                            <p className="tableDataField">Course</p>
                            <p className="tableDataField">Gender</p>
                            <p className="tableDataField">Nationality</p>
                        </div>

                        {
                            registrations ? (
                                registrations.map(form => {
                                    return (
                                        <div className="tableData fb-db" key={form.id}>
                                            <p className="tableDataField">{form.name}</p>
                                            <p className="tableDataField">{form.department}</p>
                                            <p className="tableDataField">{form.course}</p>
                                            <p className="tableDataField">{form.gender}</p>
                                            <p className="tableDataField">{form.nationality}</p>
                                        </div>
                                    )
                                })
                            ) : (
                                pass
                            )
                        }
                    </div>
                </div>

                <div className="quickFeatureBox fb-db">

                    <div className="pieChartBox fb-db">
                        <div className="pieChart fb-db">
                            <PieChart width={180} height={180}>
                                <Pie
                                    data={data}
                                    cx={"50%"}
                                    cy={"50%"}
                                    innerRadius={45}
                                    outerRadius={65}
                                    paddingAngle={2}
                                    dataKey="value"
                                >
                                    {
                                        data.map((e, index) => (
                                            <Cell key={index} fill={COLORS[index]} />
                                        ))
                                    }
                                </Pie>
                            </PieChart>
                        </div>
                        <div className="statsBox fb-db">
                            {
                                data.map((e, index) => {
                                    return (
                                        <div className="statContainer fb-db" key={index}>
                                            <div className="statColor fb-db" style={{ backgroundColor: COLORS[index] }}></div>
                                            <p className="stat fb-db">{e.name}</p>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>

                    <div className="addStudentBox fb-db">
                        {/* <div className="quickFeatureHeader fb-db"></div> */}
                        <p className="quickHeaderTitle">Quick Features</p>
                        <button className="addStudentBTN fb-db btn-dimensions" onClick={() => navigate("/")}>
                            <User className="featureIcon" />
                            Add New Registration
                        </button>
                        <button className="generatePDFBTN fb-db btn-dimensions" onClick={downloadPDF}>
                            <ArrowDownToLine className="featureIcon" />
                            Export as PDF
                        </button>
                    </div>



                </div>

            </div>
        </section>

    </main>
)
}