import { useState, useEffect } from 'react'
import { Container, Row, Col, Form, Button, ListGroup, Modal, Card } from 'react-bootstrap'

const initialTasks = [
  { id: 1, title: 'Learn React ⚛️', description: 'Deep dive into hooks and state management.', completed: false },
  { id: 2, title: 'Write some code 💻', description: 'Actually build the to-do list app.', completed: false },
  { id: 3, title: 'Go for a run 🏃‍♂️', description: 'Stay healthy and active!', completed: false },
]

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('todo_tasks')
    if (savedTasks) {
      // Per requirements: Forget completed tasks on refresh
      const parsedTasks = JSON.parse(savedTasks)
      return parsedTasks.filter(task => !task.completed)
    }
    return initialTasks
  })

  const [newTask, setNewTask] = useState({ title: '', description: '' })
  const [showModal, setShowModal] = useState(false)
  const [currentTask, setCurrentTask] = useState(null)

  useEffect(() => {
    localStorage.setItem('todo_tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (e) => {
    e.preventDefault()
    if (!newTask.title.trim()) return
    const task = {
      id: Date.now(),
      title: newTask.title,
      description: newTask.description,
      completed: false
    }
    setTasks([...tasks, task])
    setNewTask({ title: '', description: '' })
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const handleShowDescription = (task) => {
    setCurrentTask(task)
    setShowModal(true)
  }

  const sortedTasks = [...tasks].sort((a, b) => a.completed - b.completed)

  return (
    <Container className="py-5">
      <Row className="justify-content-md-center">
        <Col md={8}>
          <Card className="shadow-sm">
            <Card.Body>
              <h1 className="text-center mb-4">My To-Do List 📝</h1>

              <Form onSubmit={addTask} className="mb-4">
                <Form.Group className="mb-2">
                  <Form.Control
                    type="text"
                    placeholder="Task Title"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Control
                    as="textarea"
                    rows={2}
                    placeholder="Description"
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  />
                </Form.Group>
                <Button variant="primary" type="submit" className="w-100">
                  Add Task
                </Button>
              </Form>

              <ListGroup variant="flush">
                {sortedTasks.map(task => (
                  <ListGroup.Item
                    key={task.id}
                    className="d-flex align-items-center"
                    style={{ backgroundColor: task.completed ? '#f8f9fa' : 'white' }}
                  >
                    <Form.Check
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                      className="me-3"
                    />
                    <span
                      onClick={() => handleShowDescription(task)}
                      style={{
                        cursor: 'pointer',
                        textDecoration: task.completed ? 'line-through' : 'none',
                        color: task.completed ? '#6c757d' : 'inherit',
                        flexGrow: 1
                      }}
                    >
                      {task.title}
                    </span>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{currentTask?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>{currentTask?.description || 'No description provided.'}</p>
          {currentTask?.completed && (
            <span className="badge bg-secondary">Completed</span>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  )
}

export default App
