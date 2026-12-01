import React from "react";

function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  const totCredits = selectedCourses.reduce(
    (sum, course) => sum + course.credits,
    0,
  );

  return (
    <div>
      {selectedCourses.length === 0 ? (
        <div>No courses selected yet</div>
      ) : (
        <ul>
          {selectedCourses.map((course) => (
            <li key={course.id}>
              <h3>{course.code}</h3>
              <h4>{course.title}</h4>
              <span>{course.credits}</span>
              <button type="button" onClick={() => onRemoveCourse(course.id)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <div>
        Total credits
        <strong>
          {totCredits > 16 ? (
            <div>Warning: Credit overload (exceeds 16 credits)</div>
          ) : (
            totCredits
          )}
        </strong>
      </div>
    </div>
  );
}

export default ScheduleSummary;
