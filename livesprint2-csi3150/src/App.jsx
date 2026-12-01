/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  function handleAddCourse(course) {
    setSelectedCourses((prevCourse) => {
      const alreadyExists = prevCourse.find((item) => item.id === course.id);
      if (alreadyExists) {
        return prevCourse.map((item) =>
          item.id === course.id ? { ...item, course } : item,
        );
      }
      return [...prevCourse, { ...course }];
    });
  }

  function handleRemoveCourse(courseId) {
    setSelectedCourses((selectedCourses) =>
      selectedCourses.filter((course) => course.id !== courseId),
    );
  }

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />
      {/* TICKET 2: Render your ScheduleSummary component below this line */}
      <ScheduleSummary
        selectedCourses={selectedCourses}
        onRemoveCourse={handleRemoveCourse}
      />
    </main>
  );
}

export default App;
