import React, {useState, useEffect} from "react";
import "./App.scss";
import {map, size} from "lodash";
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import AddTask from "./utils/components/AddTask";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, query, getDocs, orderBy} from "firebase/firestore"; 
import firebaseConfig from "./utils/firebase";
import Task from "./utils/components/Task";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app); 

export default function App() {

  const [tasks, setTasks] = useState(null);
  const [reloadTask, setReloadTask] = useState(false);

  useEffect(() => {
    const taskTodo = query(collection(db, "tasks"), orderBy("completed", "asc")); // Ordenar por un campo específico
    getDocs(taskTodo).then((responsive) => {
      const arrayTask = [];
      map(responsive.docs, (task) => {
        const data = task.data();
        data.id = task.id;
        arrayTask.push(data);
      });
      setTasks(arrayTask)
      
    });
    setReloadTask(false);

  }, [reloadTask]);

  return (
    <Container fluid className="app">
      <div className="title">
        <h1>Jhon Fernando Sanchez Alvarez</h1>
      </div>

      <Row className="todo">

        <Col className="todo__title"
        xs={{span: 10, offset: 1}}
        md={{span: 6, offset: 3}}>
        <h2>
          Today
        </h2>
        </Col>
        <Col className="todo__list" 
        xs={{span: 10, offset: 1}}
        md={{span: 6, offset: 3}}>
          {!tasks ? (
            <div className="loading">
              <Spinner animation="border"/>
              <span>Cargando...</span>
            </div>
          ) : size(tasks) === 0 ? (
            <h3>No hay tareas</h3>
          ) : (
            map(tasks, (task, index) => (
              <Task key = {index} task = {task} setReloadTask={setReloadTask} />
            ))
          )}
        </Col>
        <Col className="todo__input" 
        xs={{span: 10, offset: 1}}
        md={{span: 6, offset: 3}}>
        <AddTask setReloadTask={setReloadTask} />
        </Col>
        

      </Row>
    </Container>
  );
}
