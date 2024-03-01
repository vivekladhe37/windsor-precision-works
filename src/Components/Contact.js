import React, { useState } from "react";
import "../Styles/Contact.css";
import Footer from "./Footer";

function Contact() {
  const [formData, setFormData] = useState({
    cuname: "",
    coname: "",
    conumber: "",
    cuemail: "",
    cuabout: "",
    file: null, // New state for file attachment
  });

  const [formErrors, setFormErrors] = useState({
    cuname: "",
    coname: "",
    conumber: "",
    cuemail: "",
    cuabout: "",
    file: "", // New state for file attachment error
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    // Handle file input separately
    if (e.target.name === "file") {
      setFormData({
        ...formData,
        [e.target.name]: e.target.files[0],
      });
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }

    // Clear the error message when the user starts typing
    setFormErrors({
      ...formErrors,
      [e.target.name]: "",
    });
  };

  const validateForm = () => {
    let isValid = true;
    const newFormErrors = {};

    // Basic validation, you can add more complex validation as needed
    if (formData.cuname.trim() === "") {
      newFormErrors.cuname = "Name is required";
      isValid = false;
    }

    if (formData.coname.trim() === "") {
      newFormErrors.coname = "Company name is required";
      isValid = false;
    }

    const contactNumberRegex = /^\d+$/;

    if (formData.conumber.trim() === "") {
      newFormErrors.conumber = "Contact number is required";
      isValid = false;
    } else if (!contactNumberRegex.test(formData.conumber.trim())) {
      newFormErrors.conumber = "Contact number must contain only numbers";
      isValid = false;
    } else if (formData.conumber.trim().length !== 10) {
      newFormErrors.conumber = "Contact number must be 10 digits long";
      isValid = false;
    }

    if (!formData.cuemail.trim()) {
      newFormErrors.cuemail = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.cuemail.trim())) {
      newFormErrors.cuemail = "Invalid email address";
      isValid = false;
    }

    if (formData.cuabout.trim() === "") {
      newFormErrors.cuabout = "Query is required";
      isValid = false;
    }

    // Validation for file attachment if file is selected
    if (
      formData.file &&
      !["image/jpeg", "image/png", "application/pdf"].includes(
        formData.file.type
      )
    ) {
      newFormErrors.file =
        "Invalid file type. Please select a JPG, PNG, or PDF file.";
      isValid = false;
    }

    setFormErrors(newFormErrors);

    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Assuming the Express server is running on port 3000
    const serverUrl =
      "https://rox0oo6f4k.execute-api.ca-central-1.amazonaws.com/sendEmail";

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("file", formData.file);
      formDataToSend.append("cuname", formData.cuname);
      formDataToSend.append("coname", formData.coname);
      formDataToSend.append("conumber", formData.conumber);
      formDataToSend.append("cuemail", formData.cuemail);
      formDataToSend.append("cuabout", formData.cuabout);

      const response = await fetch(serverUrl, {
        method: "POST",
        body: formDataToSend,
      });

      if (response.status === 200) {
        alert("Form submitted successfully!");

        // Clear form data after successful submission
        setFormData({
          cuname: "",
          coname: "",
          conumber: "",
          cuemail: "",
          cuabout: "",
          file: null,
        });
      } else {
        alert("Error submitting form. Please try again later.");
      }
    } catch (error) {
      console.log(error);
      alert("Network error. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`container-form ${isLoading ? "blur" : ""}`}>
      <h2>CONTACT US</h2>
      {isLoading && (
        <div className="loader-container">
          <div className="loader"></div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="form-group">
        <div className="form-field">
          <label htmlFor="cuname">Name:</label>
          <input
            type="text"
            placeholder="Enter your name"
            id="cuname"
            name="cuname"
            value={formData.cuname}
            onChange={handleChange}
          />
          {formErrors.cuname && (
            <span className="error">{formErrors.cuname}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="coname">Company Name:</label>
          <input
            type="text"
            placeholder="Company Name"
            id="coname"
            name="coname"
            value={formData.coname}
            onChange={handleChange}
          />
          {formErrors.coname && (
            <span className="error">{formErrors.coname}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="conumber">Contact Number:</label>
          <input
            type="text"
            placeholder="Enter your contact number"
            id="conumber"
            name="conumber"
            value={formData.conumber}
            onChange={handleChange}
          />
          {formErrors.conumber && (
            <span className="error">{formErrors.conumber}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="cuemail">Email Address:</label>
          <input
            type="text"
            placeholder="Enter your email address"
            id="cuemail"
            name="cuemail"
            value={formData.cuemail}
            onChange={handleChange}
          />
          {formErrors.cuemail && (
            <span className="error">{formErrors.cuemail}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="cuabout">Your Requirement:</label>
          <textarea
            placeholder="Enter your query"
            id="cuabout"
            name="cuabout"
            value={formData.cuabout}
            onChange={handleChange}
            rows={4}
          ></textarea>
          {formErrors.cuabout && (
            <span className="error">{formErrors.cuabout}</span>
          )}
        </div>

        {/* File attachment field */}
        <div className="form-field">
          <label htmlFor="file">Attachment:</label>
          <input type="file" id="file" name="file" onChange={handleChange} />
          {formErrors.file && <span className="error">{formErrors.file}</span>}
        </div>

        <input
          type="submit"
          id="cusubmit"
          name="cusubmit"
          value="Submit"
          disabled={isLoading}
        />
      </form>

      <div className="location">
        <div className="address-sec">
          <h1>CONTACT INFO</h1>
          <p>
            <strong>Windsor Precision Works</strong>
            <br />
            6240 Hawthorne Drive
            <br />
            Windsor, ON N8T 1J9
            <br />
            Canada
            <br />
            <br />
            +1 519-800-8080
            <br />
            <a href="mailTo:info@precisionworks.ca">info@precisionworks.ca</a>
          </p>
        </div>
        <div className="container-map">
          <h1>LOCATE US</h1>
          <iframe
            title="Google Maps Locator"
            height="300cm"
            width="100%"
            src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=6240%20Hawthorne%20Drive+(Windsor%20Precision%20Works)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
          ></iframe>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
