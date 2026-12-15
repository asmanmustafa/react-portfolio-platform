import { useState } from "react";
import Button from "./Button.jsx";

const MAX_TITLE_LENGTH = 80;
const MAX_DESCRIPTION_LENGTH = 300;

function ProjectForm({
  onSubmit,
  initialValues = { title: "", description: "" },
  submitLabel = "Add",
  note = "New projects appear at the top of the list.",
  onCancel,
  resetOnSubmit = true,
  idPrefix = "project",
}) {
  const [title, setTitle] = useState(initialValues.title);
  const [description, setDescription] = useState(initialValues.description);
  const [error, setError] = useState("");

  const titleId = `${idPrefix}-title`;
  const descriptionId = `${idPrefix}-description`;

  function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle || !cleanDescription) {
      setError("Add a title and a description before creating your project.");
      return;
    }

    onSubmit({
      title: cleanTitle,
      description: cleanDescription,
    });

    if (resetOnSubmit) {
      setTitle("");
      setDescription("");
    }

    setError("");
  }

  return (
    <form className="project-form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor={titleId}>Title</label>
        <input
          id={titleId}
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
        <label htmlFor={descriptionId}>Description</label>
        <textarea
          id={descriptionId}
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
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
        {onCancel ? (
          <Button variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
        {note ? <p className="form-note">{note}</p> : null}
      </div>
    </form>
  );
}

export default ProjectForm;
