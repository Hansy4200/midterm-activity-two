import { useState } from 'react';

function StudentForm() {
  const [form, setForm] = useState({ name: '', email: '', course: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values) => {
    const errs = {};
    if (!values.name.trim()) errs.name = 'Name is required.';
    if (!values.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errs.email = 'Enter a valid email address.';
    }
    if (!values.course.trim()) errs.course = 'Course is required.';
    return errs;
  };

  const handleChange = (e) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    setForm(updated);
    setErrors(validate(updated));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  const isInvalid = Object.keys(validate(form)).length > 0;

  if (submitted) {
    return (
      <div>
        <h3>Registered Successfully!</h3>
        <p>Name: {form.name}</p>
        <p>Email: {form.email}</p>
        <p>Course: {form.course}</p>
        <button onClick={() => { setForm({ name: '', email: '', course: '' }); setSubmitted(false); }}>
          Register Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label><br />
        <input name="name" value={form.name} onChange={handleChange} placeholder="Enter name" />
        {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
      </div>

      <div>
        <label>Email:</label><br />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Enter email" />
        {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
      </div>

      <div>
        <label>Course:</label><br />
        <input name="course" value={form.course} onChange={handleChange} placeholder="Enter course" />
        {errors.course && <p style={{ color: 'red' }}>{errors.course}</p>}
      </div>

      <button type="submit" disabled={isInvalid}>Submit</button>
    </form>
  );
}

export default StudentForm;