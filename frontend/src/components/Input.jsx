import React from "react";

function Input(props) {
  return (
    <div className="col-sm-6">
      <div className="form-group">
        <input
          type={props.type || "text"}
          className={props.className || props.class}
          id={props.id}
          placeholder={props.phold}
          name={props.name}
          value={props.value}
          onChange={props.onChange}
          required={props.required}
          disabled={props.disabled}
        />
      </div>
    </div>
  );
}

export default Input;
