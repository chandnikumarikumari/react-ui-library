import React, { useState } from "react";
import { Button, Card, Alert, Input, Modal } from "./components";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-6 p-6">
      
      {/* Alerts */}
      <Alert type="success" message="This is a success alert!" />
      <Alert type="error" message="This is an error alert!" />
      <Alert type="warning" message="This is a warning alert!" />

      {/* Buttons */}
      <div className="flex gap-3">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
      </div>

      {/* Card */}
      <Card title="My Card" footer={<Button>Action</Button>}>
        <p>This is inside the card component.</p>
      </Card>

      {/* Input */}
      <Input label="Enter your name" placeholder="Type here..." />

      {/* Modal */}
      <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 className="text-xl font-bold">Hello from Modal</h2>
        <p>This is a reusable modal component.</p>
      </Modal>
    </div>
  );
}

export default App;
