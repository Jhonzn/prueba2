import React from "react";
import {ReactComponent as Check} from "../../../assets/check.svg";
import {ReactComponent as Delete} from "../../../assets/delete.svg";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, updateDoc, deleteDoc} from "firebase/firestore"; 
import firebaseConfig from "../../firebase";
import "./Task.scss";


const app = initializeApp(firebaseConfig);
const db = getFirestore(app); 

export default function Task(props) {
    const {task, setReloadTask } = props;

    

    const completeTask = () => {
        const taskRef = doc(db, "tasks", task.id); // Referencia al documento específico
    
        updateDoc(taskRef, { completed: !task.completed }) // Actualiza el campo 'completed'
          .then(() => {
            setReloadTask(true) // Dispara la recarga de tareas
          })
          .catch((error) => {
            console.error("Error al actualizar la tarea:", error);
          });
    };

    const deleteTask = () => {
        const taskRef = doc(db, "tasks", task.id); // Referencia al documento específico
    
        deleteDoc(taskRef)
          .then(() => {
            setReloadTask(true) // Dispara la recarga de tareas
          })
          .catch((error) => {
            console.error("Error al actualizar la tarea:", error);
          });
        
    }
    
    

    return (
        <div className="task">
            <div>
                <Check 
                className={task.completed ? "completed" : ""} 
                onClick={completeTask}/>
            </div>



            <div>{task.task}</div>

            <div>
                <Delete onClick={deleteTask}/>
            </div>

        </div>
    );
}