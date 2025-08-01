import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import CrudTable from "./crudTable/CRUDTable";
import Spinner from "./spinner/Spinner";

function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);

  const crud_url = "http://localhost:8000/api/products/";

  const [validationErrors, setValidationErrors] = useState({});
  const options_available = ["outdoor", "fitness equipment", "team sports"];

  const columns = useMemo(
    () => [
      {
        accessorKey: "id",
        header: "ID",
        size: 50,
        enableEditing: false,
      },
      {
        accessorKey: "name",
        header: "Name",
        muiEditTextFieldProps: {
          required: true,
          error: !!validationErrors?.name,
          helperText: validationErrors?.name,
          onFocus: () =>
            setValidationErrors({
              ...validationErrors,
              name: undefined,
            }),
        },
      },
      {
        accessorKey: "description",
        header: "Description",
        muiEditTextFieldProps: {
          required: true,
          error: !!validationErrors?.description,
          helperText: validationErrors?.description,
          onFocus: () =>
            setValidationErrors({
              ...validationErrors,
              description: undefined,
            }),
        },
      },
      {
        accessorKey: "category",
        header: "Category",
        editVariant: "select",
        editSelectOptions: options_available,
        muiEditTextFieldProps: {
          select: true,
          error: !!validationErrors?.category,
          helperText: validationErrors?.category,
        },
      },

      {
        accessorKey: "price",
        header: "Price in PHP",
        muiEditTextFieldProps: {
          required: true,
          error: !!validationErrors?.price,
          helperText: validationErrors?.price,
          onFocus: () =>
            setValidationErrors({
              ...validationErrors,
              price: undefined,
            }),
        },
      },

      {
        accessorKey: "quantity",
        header: "Quantity",
        muiEditTextFieldProps: {
          required: true,
          error: !!validationErrors?.quantity,
          helperText: validationErrors?.quantity,
          onFocus: () =>
            setValidationErrors({
              ...validationErrors,
              quantity: undefined,
            }),
        },
      },
    ],
    [validationErrors]
  );

  const validateLength = (value, field, lowest) => {
    if (value.length === 0) {
      return `${field} cannot be empty`;
    } else if (value.length < lowest) {
      return `A minimum of ${lowest} Characters is required`;
    } else {
      return "";
    }
  };

  const validateSelect = (value, options) => {
    return options.includes(value);
  };

  const validateMinNumber = (value, minimum) => {
    return value > minimum;
  };

  function validateData(data) {
    return {
      name: validateLength(data.name, "Name", 6),
      Description: validateLength(data.description, "Description", 6),
      category: !validateSelect(data.category, options_available)
        ? "Option Unavailable"
        : "",
      price: !validateMinNumber(data.price, 0)
        ? "Price cannot be less than 0"
        : "",
      quantity: !validateMinNumber(data.quantity, 0)
        ? "Quantity cannot be less than 0"
        : "",
    };
  }

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(crud_url);
      setData(response.data);
      setIsLoading(false);
      console.log(response.data);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="App">
      {isLoading ? (
        <Spinner />
      ) : data.length === 0 ? (
        <p>No Data Found</p>
      ) : (
        <CrudTable
          data={data}
          fetchData={fetchData}
          setValidationErrors={setValidationErrors}
          columns={columns}
          crud_url={crud_url}
          validateData={validateData}
        />
      )}
    </div>
  );
}

export default Home;
