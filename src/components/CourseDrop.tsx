import React from 'react'
import { useCourseStore } from '../store/courseStore'
import { useShallow } from 'zustand/react/shallow'

export default function CourseDrop() {
  const [dropped, restore] = useCourseStore(
    useShallow((s) => [s.dropped, s.restoreCourse] as const)
  )

  if (dropped.length === 0) return <p>ยังไม่มีรายวิชาที่ถอน</p>

  return (
    <div>
      <h3>รายวิชาที่ถอน</h3>
      <ul>
        {dropped.map((c) => (
          <li key={c.id}>
            {c.code} - {c.nameTH} ({c.credits} หน่วยกิต)
            <button onClick={() => restore(c.id)} style={{ marginLeft: 8 }}>ยกเลิกถอน</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
