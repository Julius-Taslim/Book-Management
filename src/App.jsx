import { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

export default function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  // Modal states
  const [showModal, setShowModal] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [writer, setWriter] = useState("");
  const [year, setYear] = useState("");

  // Validation state
  const [validated, setValidated] = useState(false);

  const handleClose = () => {
    setTitle("");
    setWriter("");
    setYear("");
    setShowModal(false);
    setValidated(false);
  };

  const handleShow = () => setShowModal(true);

  const addBook = (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    const newBook = {
      id: Date.now(),
      title,
      writer,
      year
    };

    setBooks([...books, newBook]);
    setTitle("");
    setWriter("");
    setYear("");
    setValidated(false);
    handleClose();
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Book Management</h1>

      {/* Search + Add Button */}
      <div className="d-flex mb-4">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search by Title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button className="px-4" variant="primary" onClick={handleShow}>
          + 
        </Button>
      </div>

      {/* Book List */}
      <div className="card">
        <div className="card-body">
          {filteredBooks.length > 0 ? (
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Writer</th>
                  <th>Year</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map((book) => (
                  <tr key={book.id}>
                    <td>{book.id}</td>
                    <td>{book.title}</td>
                    <td>{book.writer}</td>
                    <td>{book.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-muted text-center  ">No books found.</p>
          )}
        </div>
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Book</Modal.Title>
        </Modal.Header>
        <Form noValidate validated={validated} onSubmit={addBook}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter a title.
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Writer</Form.Label>
              <Form.Control
                type="text"
                value={writer}
                onChange={(e) => setWriter(e.target.value)}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter the writer's name.
              </Form.Control.Feedback>
            </Form.Group>
            <Form.Group>
              <Form.Label>Year Published</Form.Label>
              <Form.Control
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter a valid year.
              </Form.Control.Feedback>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Add Book
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}
