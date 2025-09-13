import React from 'react'
import { useCourseStore } from '../store/courseStore'
import { useShallow } from 'zustand/react/shallow'
import DropButton from './DropButton'

export default function CourseList() {
  const [courses] = useCourseStore(useShallow((s) => [s.courses] as const))

  if (courses.length === 0) return <p>ยังไม่มีรายวิชาที่ลงทะเบียน</p>

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th align="left">รหัส</th>
          <th align="left">ชื่อวิชา (TH)</th>
          <th align="left">ชื่อวิชา (EN)</th>
          <th align="right">หน่วยกิต</th>
          <th align="left">อาจารย์</th>
          <th align="left">เกรด</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {courses.map((c) => (
          <tr key={c.id}>
            <td>{c.code}</td>
            <td>{c.nameTH}</td>
            <td>{c.nameEN}</td>
            <td align="right">{c.credits}</td>
            <td>{c.instructor}</td>
            <td>{c.grade}</td>
            <td><DropButton id={c.id} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
