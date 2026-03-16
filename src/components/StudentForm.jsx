import { useState } from 'react';
import { useForm } from 'react-hook-form';

function StudentForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm({ mode: 'onChange' });

  const [submitted, setSubmitted] = useState(false);
  const [data, setData] = useState(null);

  const onSubmit = (values) => {
    setData(values);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div>
        <h3>Registered Successfully!</h3>
        <p>Name: {data.name}</p>
        <p>Email: {data.email}</p>
        <p>Course: {data.course}</p>
        <button onClick={() => { reset(); setSubmitted(false); }}>
          Register Another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Name:</label><br />
        <input
          placeholder="Enter name"
          {...register('name', { required: 'Name is required.' })}
        />
        {errors.name && <p style={{ color: 'red' }}>{errors.name.message}</p>}
      </div>

      <div>
        <label>Email:</label><br />
        <input
          placeholder="Enter email"
          {...register('email', {
            required: 'Email is required.',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Enter a valid email address.',
            },
          })}
        />
        {errors.email && <p style={{ color: 'red' }}>{errors.email.message}</p>}
      </div>

      <div>
        <label>Course:</label><br />
        <input
          placeholder="Enter course"
          {...register('course', { required: 'Course is required.' })}
        />
        {errors.course && <p style={{ color: 'red' }}>{errors.course.message}</p>}
      </div>

      <button type="submit" disabled={!isValid}>Submit</button>
    </form>
  );
}

export default StudentForm;