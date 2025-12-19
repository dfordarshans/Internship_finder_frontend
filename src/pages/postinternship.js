import React, { useState } from "react";

const PostInternship = () => {
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [duration, setDuration] = useState("");
  const [stipend, setStipend] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  const handlePost = (e) => {
    e.preventDefault();
    if (!title || !department || !workMode || !duration || !stipend || !description || !location) {
      setMessage("Please fill all fields.");
      return;
    }
    setMessage("Internship posted successfully!");
    setTimeout(() => {
      window.location.href = '/company';
    }, 2000);
  };

  return (
    <main className="main-content">
      <div style={{padding: '40px 20px', maxWidth: '600px', margin: '0 auto'}}>
        <h1 style={{textAlign: 'center', marginBottom: '30px'}}>Post New Internship</h1>
        <form onSubmit={handlePost} style={{backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
          <input
            type="text"
            placeholder="Internship Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px'}}
          />
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px'}}
          >
            <option value="">Select Department</option>
            <option>Software Development</option>
            <option>Marketing</option>
            <option>Data Science</option>
            <option>Design</option>
            <option>Finance</option>
            <option>Human Resources</option>
          </select>
          <select
            value={workMode}
            onChange={(e) => setWorkMode(e.target.value)}
            style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px'}}
          >
            <option value="">Select Work Mode</option>
            <option>Remote</option>
            <option>On-site</option>
            <option>Hybrid</option>
          </select>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px'}}
          >
            <option value="">Select Duration</option>
            <option>1-3 months</option>
            <option>3-6 months</option>
            <option>6-12 months</option>
          </select>
          <input
            type="text"
            placeholder="Location (e.g., Mumbai, India)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px'}}
          />
          <input
            type="number"
            placeholder="Stipend per month"
            value={stipend}
            onChange={(e) => setStipend(e.target.value)}
            style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px'}}
          />
          <textarea
            placeholder="Job Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
            style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '4px'}}
          ></textarea>
          <button type="submit" style={{
            width: '100%', 
            padding: '15px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            fontSize: '16px', 
            cursor: 'pointer',
            marginTop: '20px'
          }}>
            Post Internship
          </button>
        </form>
        {message && <p style={{textAlign: 'center', marginTop: '20px', color: message.includes('success') ? 'green' : 'red'}}>{message}</p>}
      </div>
    </main>
  );
};

export default PostInternship;