import React, { useState } from 'react'
import { useCourseStore } from '../store/courseStore'

export default function CourseForm() {
  const addCourse = useCourseStore((s) => s.addCourse)
  const [form, setForm] = useState({
    code: '', nameTH: '', nameEN: '', credits: '', instructor: '', grade: '',
  })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.code || !form.nameTH || !form.credits) return
    addCourse({ ...form, credits: Number(form.credits) })
    setForm({ code: '', nameTH: '', nameEN: '', credits: '', instructor: '', grade: '' })
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', alignItems: 'center' }}>
      <input name="code" value={form.code} onChange={onChange} placeholder="รหัสวิชา" />
      <input name="nameTH" value={form.nameTH} onChange={onChange} placeholder="ชื่อวิชา (ไทย)" />
      <input name="nameEN" value={form.nameEN} onChange={onChange} placeholder="ชื่อวิชา (อังกฤษ)" />
      <input name="credits" value={form.credits} onChange={onChange} placeholder="หน่วยกิต" type="number" min="0" />
      <input name="instructor" value={form.instructor} onChange={onChange} placeholder="อาจารย์ผู้สอน" />
      <input name="grade" value={form.grade} onChange={onChange} placeholder="เกรด (A, B+, ... )" />
      <div style={{ gridColumn: '1 / -1' }}>
        <button type="submit">เพิ่มรายวิชา</button>
      </div>
    </form>
  )
}
