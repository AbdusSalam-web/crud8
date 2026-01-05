import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const { id } = useParams();
  const [editData, setEditData] = useState({
    name: "",
    age: "",
    sex: "",
    "join year": "",
  });
  const navigate = useNavigate();
  const getDataByID = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/employee/${id}`);
      if (response.status === 200) {
        setEditData({
          name: response.data[0].name,
          age: response.data[0].age,
          sex: response.data[0].sex,
          "join year": response.data[0]["join year"],
        });
        
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };
  const handleEdit = async () => {
    try {
      const response = await axios.put(
        `http://localhost:5000/employee/${id}`,
        editData,
      );
      if (response.status === 200) {
        setEditData({
          name: "",
          age: "",
          sex: "",
          "join year": "",
        });
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    handleEdit();
  };
  useEffect(() => {
    getDataByID();
  }, [id]);
  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Employee Name: </label>
          <input
            type="text"
            name="name"
            id="name"
            value={editData?.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="age">Employee Age:</label>
          <input
            type="number"
            name="age"
            value={editData?.age}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="sex">Employee Gender:</label>
          <select
            name="sex"
            id="sex"
            value={editData?.sex}
            onChange={handleChange}
          >
            <option value="">Select:</option>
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
            value={editData?.["join year"]}
            onChange={handleChange}
          />
        </div>
        <div>
          <button type="submit">Edit</button>
        </div>
      </form>
    </>
  );
};

export default Edit;
