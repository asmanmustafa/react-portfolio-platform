import { useState } from "react";

const MAX_TITLE_LENGTH = 80;
const MAX_DESCRIPTION_LENGTH = 300;

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle || !cleanDescription) {
      setError("Add a title and a description before creating your project.");
      return;
    }

    onAddProject({
      title: cleanTitle,
      description: cleanDescription,
    });

    setTitle("");
    setDescription("");
    setError("");
  }

  return (
    <form className="project-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (error) setError("");
          }}
          placeholder="e.g. Interactive Calculator"
          maxLength={MAX_TITLE_LENGTH}
          autoComplete="off"
          aria-invalid={error ? "true" : undefined}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
            if (error) setError("");
          }}
          placeholder="What did you build, and what problem does it solve?"
          rows={4}
          maxLength={MAX_DESCRIPTION_LENGTH}
          aria-invalid={error ? "true" : undefined}
          required
        />
      </div>

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="form-actions">
        <button className="button button-primary" type="submit">
          Add
        </button>
        <p className="form-note">New projects appear at the top of the list.</p>
      </div>
    </form>
  );
}

export default ProjectForm;
