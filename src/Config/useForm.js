import { useState } from "react";

function useForm(initialValue = false, callback) {
  const [fromData, setFromData] = useState(initialValue);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFromData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (callback) {
      callback(fromData);
    }
  };

  return { fromData, handleChange, handleSubmit };
}

export default useForm;
