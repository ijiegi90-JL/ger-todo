import React,{useState} from "react";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      input: "",
      tasks: [],
      filter: "all",
    };
  }

  handleInput = (e) => {
    this.setState({ input: e.target.value });
  };

  addTask = () => {
    if (!this.state.input.trim()) return;

    const newTask = {
      id: Date.now(),
      text: this.state.input,
      completed: false,
    };

    this.setState({
      tasks: [...this.state.tasks, newTask],
      input: "",
    });
  };

  toggleTask = (id) => {
    this.setState({
      tasks: this.state.tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    });
  };

  deleteTask = (id) => {
    this.setState({
      tasks: this.state.tasks.filter((t) => t.id !== id),
    });
  };

  clearCompleted = () => {
    this.setState({
      tasks: this.state.tasks.filter((t) => !t.completed),
    });
  };

  render() {
    let filtered = this.state.tasks;

    if (this.state.filter === "active") {
      filtered = filtered.filter((t) => !t.completed);
    } else if (this.state.filter === "completed") {
      filtered = filtered.filter((t) => t.completed);
    }

    const completedCount = this.state.tasks.filter((t) => t.completed).length;

    return (
      <div className="w-full min-h-screen flex justify-center bg-gray-100 py-10">
        <div className="bg-white shadow-md p-8 rounded-xl w-[430px]">

          <h1 className="text-2xl font-semibold text-center mb-6">To-Do list</h1>

          <div className="flex gap-3 mb-5">
            <input
              value={this.state.input}
              onChange={this.handleInput}
              placeholder="Add a new task..."
              className="flex-1 border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              onClick={this.addTask}
              className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Add
            </button>
          </div>

       
          <div className="flex gap-2 mb-5">
            {["all", "active", "completed"].map((type) => (
              <button
                key={type}
                onClick={() => this.setState({ filter: type })}
                className={`px-4 py-1 rounded-lg capitalize ${
                  this.state.filter === type
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

        
          <div className="space-y-3">
            {filtered.length === 0 && (
              <p className="text-gray-400 text-center">
                No tasks yet. Add one above!
              </p>
            )}

            {filtered.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="w-5 h-5"
                    checked={task.completed}
                    onChange={() => this.toggleTask(task.id)}
                  />

                  <span
                    className={
                      task.completed
                        ? "line-through text-gray-500"
                        : "text-gray-800"
                    }
                  >
                    {task.text}
                  </span>
                </div>

                <button
                  onClick={() => this.deleteTask(task.id)}
                  className="text-red-500 bg-red-100 px-3 py-1 rounded-lg hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

    
          <div className="flex justify-between items-center mt-6 text-gray-500">
            <p>
              {completedCount} of {this.state.tasks.length} tasks completed
            </p>

            <button
              onClick={this.clearCompleted}
              className="text-red-500 hover:underline"
            >
              Clear completed
            </button>
          </div>

          <p className="text-center text-gray-400 mt-6">
            Powered by <span className="text-blue-500">Pinecone academy</span>
          </p>
        </div>
      </div>
    );
  }
}

export default App;