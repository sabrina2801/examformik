import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DeleteTodo, GetData, AddTodo, EditTodo, DeleteImage } from "./reducers/todoSlice";

import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";


import { Formik, Form, Field } from "formik";

const App = () => {
  const { todo } = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editInitialValues, setEditInitialValues] = useState({
    name: "",
    description: "",
    image: null,
  });
  const [open, setOpen] = useState(false);


  const [search, setSearch] = useState("");
  const [select, setSelect] = useState(""); 

  useEffect(() => {
    dispatch(GetData());
  }, [dispatch]);

  const handleAddSubmit = (values, { resetForm }) => {
    const form = new FormData();
    form.append("name", values.name);
    form.append("description", values.description);
    if (values.image) form.append("images", values.image);

    dispatch(AddTodo(form));
    setOpenAdd(false);
    resetForm();
  };

  const handleEditSubmit = (values) => {
    const form = new FormData();
    form.append("name", values.name);
    form.append("description", values.description);
    if (values.image) form.append("images", values.image);

    dispatch(EditTodo({ id: editId, obj: form }));
    setOpenEdit(false);
  };

  const openEditDialog = (todoItem) => {
    setEditId(todoItem.id);
    setEditInitialValues({
      name: todoItem.name,
      description: todoItem.description,
      image: null,
    });
    setOpenEdit(true);
  };

  const handleClickOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  const filteredTodo = todo?.filter(
    (el: any) =>
      el.name.toLowerCase().includes(search.toLowerCase()) &&
      (select === "" || String(el.isCompleted) === select)
  );

  return (
    <div className="p-2">

      <h1 className="text-center text-[45px]"><b>To Do List</b></h1>
   

      <div className="flex  justify-around mt-6">


                <Button onClick={() => setOpenAdd()} variant="contained">Contained</Button>


        <TextField
          label="Search by name"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />



        <TextField
        className="w-[200px]"
          select
          label="Status"
          variant="outlined"
          size="small"
          value={select}
          onChange={(e) => setSelect(e.target.value)}
        >
          <MenuItem value="">All</MenuItem>
          <MenuItem value="0">Activ</MenuItem>
          <MenuItem value="1">Inactiv</MenuItem>
        </TextField>


        
     

      
       
        
              
       
      </div>




      {/* /////////////////////////////////////////////////////// info*/}
      <Dialog open={open} onClose={handleClose}>
        <div className="flex justify-around gap-[50px] flex-wrap mt-[40px]">
          {filteredTodo?.slice(0, 1).map((e) => (
            <div className="w-[300px] h-[450px] bg-white rounded-2xl shadow-2xl p-4" key={e.id}>
              <h1 className="text-center"><b>ID: </b>{e.id}</h1>


              {e.images?.[0] && (
                <div className="flex flex-col items-center">
                  <img
                    className="w-[100px] h-[100px] rounded-full mt-2"
                    src={`http://37.27.29.18:8001/images/${e.images[0].imageName}`}
                    alt={e.images[0].imageName}
                  />

                  
                  <div className="flex gap-2 mt-2">
                    <Button size="small" color="error" onClick={() => dispatch(DeleteImage(e.images[0].id))}>
                      Delete Img
                    </Button>
                  </div>
                </div>
              )}
              <h1 className="text-[23px] font-bold text-center mt-2">{e.name}</h1>
              <h1 className="font-bold text-center">{e.description}</h1>
            </div>
          ))}
        </div>
      </Dialog>

      {/* /////////////////////////////////////////////// Add */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)}>
        <DialogTitle>Add New Todo</DialogTitle>
        <DialogContent className="flex flex-col gap-4 p-4">
          <Formik initialValues={{ name: "", description: "", image: null }} onSubmit={handleAddSubmit}>
            {({ setFieldValue }) => (
              <Form className="flex flex-col gap-4">
                <Field as={TextField} label="Name" name="name" />
                <Field as={TextField} label="Description" name="description" />
                <input type="file" name="image" onChange={(event) => setFieldValue("image", event.currentTarget.files[0])} />
                <Button variant="contained" type="submit">Add</Button>
              </Form>
            )}
          </Formik>
        </DialogContent>
      </Dialog>

      {/*////////////////////////////////////////////////////// Edit */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)}>
        <DialogTitle>Edit Todo</DialogTitle>
        <DialogContent className="flex flex-col gap-4 p-4">
          <Formik enableReinitialize initialValues={editInitialValues} onSubmit={handleEditSubmit}>
            {({ setFieldValue }) => (
              <Form className="flex flex-col gap-4">
                <Field as={TextField} label="Name" name="name" />
                <Field as={TextField} label="Description" name="description" />
                <input type="file" name="image" onChange={(event) => setFieldValue("image", event.currentTarget.files[0])} />
                <Button variant="contained" type="submit">Save</Button>
              </Form>
            )}
          </Formik>
        </DialogContent>
      </Dialog>

   
      <div className="flex justify-around gap-[50px] flex-wrap mt-[40px]">
        {filteredTodo?.map((e) => (
          <div key={e.id} className="w-[300px] h-[450px] bg-white rounded-2xl shadow-2xl p-4 flex flex-col items-center">
            <h1 className="text-center"><b>ID: </b>{e.id}</h1>
            {e.images?.[0] && (
              <div className="flex flex-col items-center">
                <img
                  className="w-[100px] h-[100px] rounded-full mt-2"
                  src={`http://37.27.29.18:8001/images/${e.images[0].imageName}`}
                  alt={e.images[0].imageName}
                />
              </div>
            )}
            <h1 className="text-[23px] font-bold text-center mt-2">{e.name}</h1>
            <h1 className="font-bold text-center">{e.description}</h1>

            <h1 style={{ color: e.status ? "green" : "red" }}>
  {e.status ? "Active" : "Inactive"}
</h1>

            <div className="flex flex-col gap-[8px] mt-4 w-full">
              <Button variant="outlined" color="error" onClick={() => dispatch(DeleteTodo(e.id))}>Delete</Button>
              <Button variant="outlined" style={{ border: "1px solid blue", color: "blue" }} onClick={() => openEditDialog(e)}>Edit</Button>
              <Button variant="outlined" onClick={handleClickOpen}>Info</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
