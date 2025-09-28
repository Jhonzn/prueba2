import React, { useState } from "react";
import "./AddTask.scss";
import { isEmpty } from "lodash";
import { ReactComponent as Send } from "../../../assets/send.svg";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore"; 
import {Form, Button} from "react-bootstrap";
import firebaseConfig from "../../../utils/firebase";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app); 

export default function AddTask(props) {
  const {setReloadTask} = props;

  const [task, setTask] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!isEmpty(task)) {
      try {
        await addDoc(collection(db, "tasks"), { 
          task: task, 
          completed: false 
        });
        setReloadTask(true)
        setTask(""); 
      } catch (error) {
        console.error("Error al agregar tarea: ", error);
      }
    }
  };

  return (
    <Form onSubmit={onSubmit} className="add-task">
      <input 
        type="text" 
        placeholder="nueva tarea..." 
        value={task} 
        onChange={(e) => setTask(e.target.value)} 
      />
      <Button type="submit">
        <Send />
      </Button>
    </Form>
  );
}