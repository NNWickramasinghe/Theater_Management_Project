function validation(values) {
  let error = {};

  if (!values.name) {
    error.name = "Name should not be empty";
  } else {
    error.name = "";
  }

  if (!values.date) {
    error.date = "Date should not be empty";
  } else {
    error.date = "";
  }

  if (!values.time) {
    error.time = "Time should not be empty";
  } else {
    error.time = "";
  }

  if (!values.image) {
    error.image = "Image should not be empty";
  } else {
    error.image = "";
  }

  if (!values.description) {
    error.description = "Description should not be empty";
  } else {
    error.description = "";
  }

  if (!values.price) {
    error.price = "Price should not be empty";
  } else {
    error.price = "";
  }

  if (!values.qty) {
    error.qty = "Available Qty should not be empty";
  } else {
    error.qty = "";
  }

  
}

export default validation;
