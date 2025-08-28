import  { useReducer } from "react";
function genderReducer(state, action) {
  switch (action.type) {
    case "SET_GENDER":
      return { ...state, gender: action.payload };
    default:
      return state;
  }
}
export default function InputRadio() {
  const [state, dispatch] = useReducer(genderReducer, { gender: "Nam" });
  const handleChange = (e) => {
    dispatch({ type: "SET_GENDER", payload: e.target.value });
  };
  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h2>Chọn giới tính</h2>
      <label>
        <input
          type="radio"
          name="gender"
          value="Nam"
          checked={state.gender === "Nam"}
          onChange={handleChange}
        />
        Nam
      </label>
      <br />
      <label>
        <input
          type="radio"
          name="gender"
          value="Nữ"
          checked={state.gender === "Nữ"}
          onChange={handleChange}
        />
        Nữ
      </label>
      <br />
      <label>
        <input
          type="radio"
          name="gender"
          value="Khác"
          checked={state.gender === "Khác"}
          onChange={handleChange}
        />
        Khác
      </label>

      <h3>Giới tính đang chọn: {state.gender}</h3>
    </div>
  );
}
