import React from 'react';
import PropTypes from 'prop-types';
import './FormField.css'; // Import file CSS nếu có

const FormField = ({ label, type, placeholder, className, options, readonly, disabled,...rest }) => (
  <div className={`form_p ${className}`}>
    {/* <form action="" className='form'>
      <label className="label">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="input"
        {...rest}
      />
    </form> */}
    <form action="" className='form'>
    <label className="label">{label}</label>
    {type === 'select' ? (
      <select className="input_form" {...rest}>
        {options && options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        className="input_form"
        readonly = {readonly}
        disabled={disabled} 
        {...rest}
      />
    )}
    </form>
  </div>
);

FormField.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  className: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    })
  ),
};

export default FormField;
