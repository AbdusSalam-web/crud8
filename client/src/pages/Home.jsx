import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
const Home = () => {
  const [employeeData, setEmployeeData] = useState([]);
  const getBackendAPI = async () => {
    try {
      const response = await axios.get("http://localhost:5000/employee");
      if (response.status === 200) {
        setEmployeeData(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(
        `http://localhost:5000/employee/${id}`,
      );
      if (response.status === 200) {
        getBackendAPI();
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getBackendAPI();
  }, []);

  return (
    <>
      <div></div>
      <div class="flex w-100 flex-col gap-6 overflow-hidden rounded">
        {employeeData &&
          employeeData.map((item) => {
            return (
              <div
                class="bg-amber-300 px-6 py-4 shadow-lg shadow-blue-500/50 flex flex-col gap-5 "
                key={item.id}
              >
                <div>
                  <p class="mb-2 text-xl font-bold text-gray-500">
                    Employee Name: {item.name}{" "}
                  </p>
                  <p class="text-base font-bold text-gray-700">
                    Employee Age: {item.age}
                  </p>
                  <p class="text-base font-bold text-gray-700">
                    Employee Gender: {item.sex}{" "}
                  </p>
                  <p class="text-base font-bold text-gray-700">
                    Join Year: {item[`join year`]}{" "}
                  </p>
                </div>
                <div  class=' flex items-center  gap-5 '  >
                  <button class="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700  cursor-pointer ">
                    <NavLink to={`/edit/${item.id}`}>Edit</NavLink>
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    class="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700  cursor-pointer "
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </>
  );
};

export default Home;
