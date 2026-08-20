// pages/RegForm.jsx 

import "../styles/regForm.css"
import {
    X,
    UserRound,
    University,
    GraduationCap,
    Mail,
    Phone,
    CalendarFold,
    MapPin,
    VenusAndMars,
    Flag
} from "lucide-react"
import { useState, useEffect, use } from "react"

const initialFormData = {}


const API_URL = import.meta.env.VITE_API_URL
export default function RegForm({onClose, isClosing}) {
    const [form, setForm] = useState(initialFormData)
    const [courses, setCourses] = useState(null)
    const [isCourseSelected, setIsCourseSelected] = useState(false)
    const [relatedCourses, setRelatedCourse] = useState([])

    // FETCHING ALL COURSES AND RELATED DEPARTMENT 
    useEffect(() => {
        async function getAvailableCourses() {
            const res = await fetch(`${API_URL}/api/course/`)
            const course = await res.json()
            setCourses(course)
        }
        getAvailableCourses()
    }, [])

    // HANDLE COURSE SELECTION 
    function handleChangeCourse(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
        setIsCourseSelected(true)
        courses.map(item => {
            if (item.course === e.target.value) {
                setRelatedCourse(item.department)
            }
        })
    }

    // ANOTHER REST OF THE CHANGES 
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    async function handleSubmit(e){
        e.preventDefault()
        const res = await fetch(`${API_URL}/api/form/`, {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(form)
        })
    }

    return (
        <form className={`formBody flexBox-regForm ${isClosing ? "closingForm" : ""}`} onSubmit={handleSubmit}>
            <div className="formHead flexBox-regForm">

                <div className="formHeadText flexBox-regForm">
                    <p className="formHeadTitle flexBox-regForm">Student Registration</p>
                    <p className="formHeadDesc flexBox-regForm">Fill in the details below to register</p>
                </div>

                <div className="closeBTNBox flexBox-regForm">
                    <button className="closeBTN flexBox-regForm" type="button" onClick={onClose}> <X /></button>
                </div>
            </div>

            <div className="formElements flexBox-regForm">

                {/* FIRST SET OF INPUT  */}
                <div className="inputBoxSmall flexBox-regForm">

                    {/* NAME INPUT  */}
                    <div className="inputBoxContainer flexBox-regForm">
                        <p className="inputTitle felxBox-regForm">Full Name<span className="
                        requiredSign">*</span></p>
                        <div className="inputField flexBox-regForm">
                            <UserRound className="formIcons felxBox-regForm" />
                            <input
                                name="name"
                                className="inputType1"
                                type="text"
                                placeholder="Your full name"
                                required
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* DEPARTMENT INPUT  */}
                    <div className="inputBoxContainer flexBox-regForm">
                        <p className="inputTitle felxBox-regForm">Department<span className="
                        requiredSign">*</span></p>
                        <div className="inputField flexBox-regForm">
                            <University className="formIcons felxBox-regForm" />
                            <select name="department" className="dropDwon" onChange={handleChangeCourse} required>
                                <option value="" disabled selected hidden>Department</option>
                                {courses ? (
                                    courses.map(course => {
                                        return <option value={course.course} className="options" key={course.id}>{course.course}</option>
                                    })
                                ) : (<option value="" >No course found</option>)
                                }
                            </select>
                        </div>
                    </div>
                </div>

                {/* SECOND SET OF INPUT  */}
                <div className="inputBoxSmall flexBox-regForm">

                    {/* COURSE INPUT  */}
                    <div className="inputBoxContainer flexBox-regForm">
                        <p className="inputTitle felxBox-regForm">Course<span className="
                        requiredSign">*</span></p>
                        <div className="inputField flexBox-regForm">
                            <GraduationCap className="formIcons felxBox-regForm" />
                            <select name="course" className="dropDwon" onChange={handleChange} required>
                                <option value="" disabled selected hidden>Course</option>
                                {
                                    isCourseSelected ? (
                                        relatedCourses.map(item => {
                                            return <option value={item.department} key={item.id} className="options">{item.department}</option>
                                        })
                                    ) : (
                                        <option value="" >Please select the department</option>
                                    )
                                }
                            </select>
                        </div>
                    </div>

                    {/* DOB INPUT  */}
                    <div className="inputBoxContainer flexBox-regForm">
                        <p className="inputTitle felxBox-regForm">Date of Birth<span className="
                        requiredSign">*</span></p>
                        <div className="inputField flexBox-regForm">
                            <CalendarFold className="formIcons felxBox-regForm" />
                            <input
                                name="dob"
                                className="inputType1"
                                type="date"
                                placeholder="Your DOB"
                                required
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                {/* THIRD SET OF INPUT  */}
                <div className="inputBoxSmall flexBox-regForm">

                    {/* EMAIL INPUT  */}
                    <div className="inputBoxContainer flexBox-regForm">
                        <p className="inputTitle felxBox-regForm">Email<span className="
                        requiredSign">*</span></p>
                        <div className="inputField flexBox-regForm">
                            <Mail className="formIcons felxBox-regForm" />
                            <input
                                name="email"
                                className="inputType1"
                                type="email"
                                placeholder="Your email"
                                required
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* NUMBER INPUT  */}
                    <div className="inputBoxContainer flexBox-regForm">
                        <p className="inputTitle felxBox-regForm">Number<span className="
                        requiredSign">*</span></p>
                        <div className="inputField flexBox-regForm">
                            <Phone className="formIcons felxBox-regForm" />
                            <input
                                name="number"
                                className="inputType1"
                                type="number"
                                placeholder="Your phone number"
                                minLength={10}
                                required
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                {/* FOURTH SET OF INPUT  */}
                <div className="inputBoxBig flexBox-regForm">

                    <div className="containerBox flexBox-regForm">

                        {/* GENDER INPUT  */}
                        <div className="inputBoxContainerLeft flexBox-regForm">
                            <p className="inputTitle felxBox-regForm">Gender<span className="
                        requiredSign">*</span></p>
                            <div className="inputField flexBox-regForm">
                                <VenusAndMars className="formIcons felxBox-regForm" />
                                <input
                                    name="gender"
                                    className="inputType1"
                                    type="text"
                                    placeholder="Male or Female"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* NATIONALITY INPUT  */}
                        <div className="inputBoxContainerLeft flexBox-regForm">
                            <p className="inputTitle felxBox-regForm">Nationality<span className="
                        requiredSign">*</span></p>
                            <div className="inputField flexBox-regForm">
                                <Flag className="formIcons felxBox-regForm" />
                                <input
                                    name="nationality"
                                    className="inputType1"
                                    type="text"
                                    placeholder="Your nationality"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="containerBox flexBox-regForm">

                        {/* ADDRESS INPUT  */}
                        <div className="inputBoxContainerLeft flexBox-regForm">
                            <p className="inputTitle felxBox-regForm">Address<span className="
                        requiredSign">*</span></p>
                            <div className="inputFieldTextArea flexBox-regForm">
                                <MapPin className="formIcons felxBox-regForm" />
                                <textarea
                                    name="address"
                                    className="inputType2"
                                    type="text"
                                    placeholder="Permanent address"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <div className="submitBTNBox flexBox-regForm">
                <button type="submit" className="submitBTN">Submit Registration →</button>
            </div>
        </form>
    )
}