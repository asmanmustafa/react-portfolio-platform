import { useState } from "react";
import { PlusIcon } from "./Icons.jsx";

const MAX_TITLE_LENGTH = 70;
const MAX_DESCRIPTION_LENGTH = 240;

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle || !cleanDescription) {
      setError("Add a title and a short description before submitting.");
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
      <div className="field">
        <div className="field-row">
          <label className="field-label" htmlFor="project-title">
            Project title
          </label>
          <span className="field-counter" aria-hidden="true">
            {title.length}/{MAX_TITLE_LENGTH}
          </span>
        </div>
        <input
          id="project-title"
          name="title"
          className="field-control"
          type="text"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (error) setError("");
          }}
          placeholder="e.g. Atlas weather app"
          maxLength={MAX_TITLE_LENGTH}
          autoComplete="off"
          required
        />
      </div>

      <div className="field">
        <div className="field-row">
          <label className="field-label" htmlFor="project-description">
            Description
          </label>
          <span className="field-counter" aria-hidden="true">
            {description.length}/{MAX_DESCRIPTION_LENGTH}
          </span>
        </div>
        <textarea
          id="project-description"
          name="description"
          className="field-control"
          value={description}
          onChange={(event) => {
            setDescription(event.target.value);
            if (error) setError("");
          }}
          placeholder="What did you build, and why does it matter?"
          rows={4}
          maxLength={MAX_DESCRIPTION_LENGTH}
          required
        />
        <span className="field-hint">
          A clear problem statement is more useful than a feature list.
        </span>
      </div>

      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="form-actions">
        <p className="form-note">New projects appear at the top of the archive.</p>
        <button className="button button-primary" type="submit">
          <PlusIcon />
          Add project
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;
