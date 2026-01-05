import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Add = () => {
  //variables part
  const [employeeDetails, setEmployeeDetails] = useState({
    name: "",
    age: "",
    sex: "",
    "join year": "",
  });
  const [success, setSuccess] = useState(false);
  const [person, setPerson] = useState({
    personeName: "",
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployeeDetails((prev) => ({ ...prev, [name]: value }));
  };
  const handleAdd = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/employee",
        employeeDetails,
      );
      if (response.status === 200) {
        {
          setSuccess(true);
          setPerson({
            personeName: employeeDetails.name,
          });
        }
        {
          console.log(employeeDetails.name);
          setEmployeeDetails({ name: "", age: "", sex: "", "join year": "" });
        }
      }
      if (response.status === 200) {
        setTimeout(() => {
          navigate("/");
        }, 2000);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    handleAdd();
  };
  return (
    <>
      <div>
        {success && (
          <div className="success">
            <p>{`Employee Added Successfully! for ${person.personeName}`} </p>
          </div>
        )}
      </div>
      <form action="" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Employee Name:</label>
          <input
            type="text"
            name="name"
            id="name"
            value={employeeDetails.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="age">Employee Age:</label>
          <input
            type="number"
            name="age"
            id="age"
            value={employeeDetails.age}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="sex">Employee Gender:</label>
          <select
            name="sex"
            id="sex"
            value={employeeDetails.sex}
            onChange={handleChange}
          >
            <option value="">Select from below:</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="others">Others</option>
          </select>
        </div>
        <div>
          <label htmlFor="join year">Join Year:</label>
          <input
            type="number"
            name="join year"
            id="join year"
            value={employeeDetails["join year"]}
            onChange={handleChange}
          />
        </div>
        <div>
          <button type="submit">Add</button>
        </div>
      </form>
    </>
  );
};

export default Add;
