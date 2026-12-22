import { useState } from "react";
import type {
  ChangeEventHandler,
  FormEventHandler,
  ReactNode,
} from "react";

type AssignmentStatus = "To do" | "In progress" | "Done";
type Priority = "High" | "Medium" | "Low";
type StatusFilter = "All" | AssignmentStatus;

interface Assignment {
  id: string;
  title: string;
  course: string;
  dueDate: string;
  priority: Priority;
  status: AssignmentStatus;
}

type AssignmentDraft = Omit<Assignment, "id" | "status">;

interface AssignmentCardProps {
  assignment: Assignment;
  onStatusChange: (id: string, status: AssignmentStatus) => void;
  onDelete: (id: string) => void;
}

interface AssignmentFormProps {
  onAdd: (assignment: AssignmentDraft) => void;
}

interface FilterButtonProps {
  label: StatusFilter;
  count: number;
  active: boolean;
  onSelect: (filter: StatusFilter) => void;
}

interface StatCardProps {
  label: string;
  value: number;
  detail: string;
  accent: "green" | "yellow" | "lavender";
}

const statuses: readonly AssignmentStatus[] = ["To do", "In progress", "Done"];
const priorities: readonly Priority[] = ["High", "Medium", "Low"];
const statusOrder: Record<AssignmentStatus, AssignmentStatus> = {
  "To do": "In progress",
  "In progress": "Done",
  Done: "To do",
};

function dateOffset(days: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + days);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const initialAssignments: Assignment[] = [
  {
    id: "assignment-1",
    title: "Research paper outline",
    course: "Environmental Science",
    dueDate: dateOffset(1),
    priority: "High",
    status: "In progress",
  },
  {
    id: "assignment-2",
    title: "Chapter 08 problem set",
    course: "Applied Mathematics",
    dueDate: dateOffset(2),
    priority: "Medium",
    status: "To do",
  },
  {
    id: "assignment-3",
    title: "Modernism reading notes",
    course: "Art History",
    dueDate: dateOffset(4),
    priority: "Low",
    status: "To do",
  },
  {
    id: "assignment-4",
    title: "Group presentation slides",
    course: "Media & Society",
    dueDate: dateOffset(6),
    priority: "High",
    status: "Done",
  },
];

function isPriority(value: string): value is Priority {
  return priorities.some((priority) => priority === value);
}

function formatDueDate(value: string): string {
  const dueDate = new Date(`${value}T12:00:00`);
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (dueDate.toDateString() === today.toDateString()) {
    return "Due today";
  }
  if (dueDate.toDateString() === tomorrow.toDateString()) {
    return "Due tomorrow";
  }
  return `Due ${new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
  }).format(dueDate)}`;
}

function FilterButton({
  label,
  count,
  active,
  onSelect,
}: FilterButtonProps) {
  return (
    <button
      className={`filter-button${active ? " is-active" : ""}`}
      type="button"
      aria-pressed={active}
      onClick={() => onSelect(label)}
    >
      <span>{label}</span>
      <span className="filter-count">{count}</span>
    </button>
  );
}

function StatCard({ label, value, detail, accent }: StatCardProps) {
  return (
    <article className={`stat-card stat-${accent}`}>
      <span className="stat-label">{label}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-detail">{detail}</span>
    </article>
  );
}

function AssignmentCard({
  assignment,
  onStatusChange,
  onDelete,
}: AssignmentCardProps) {
  const nextStatus = statusOrder[assignment.status];

  return (
    <article className="assignment-card">
      <div className={`course-mark course-${assignment.priority.toLowerCase()}`}>
        {assignment.course.slice(0, 1)}
      </div>
      <div className="assignment-info">
        <p className="assignment-course">{assignment.course}</p>
        <h3>{assignment.title}</h3>
        <div className="assignment-meta">
          <span className="due-date">{formatDueDate(assignment.dueDate)}</span>
          <span className={`priority priority-${assignment.priority.toLowerCase()}`}>
            {assignment.priority} priority
          </span>
        </div>
      </div>
      <div className="assignment-actions">
        <span className={`status-pill status-${assignment.status.toLowerCase().replace(" ", "-")}`}>
          {assignment.status}
        </span>
        <button
          className="icon-button"
          type="button"
          aria-label={`Move ${assignment.title} to ${nextStatus}`}
          title={`Move to ${nextStatus}`}
          onClick={() => onStatusChange(assignment.id, nextStatus)}
        >
          <span aria-hidden="true">↗</span>
        </button>
        <button
          className="icon-button delete-button"
          type="button"
          aria-label={`Delete ${assignment.title}`}
          title="Delete assignment"
          onClick={() => onDelete(assignment.id)}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </article>
  );
}

function AssignmentForm({ onAdd }: AssignmentFormProps) {
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [dueDate, setDueDate] = useState(dateOffset(3));
  const [priority, setPriority] = useState<Priority>("Medium");

  const handleTitleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setTitle(event.currentTarget.value);
  };
  const handleCourseChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setCourse(event.currentTarget.value);
  };
  const handleDateChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setDueDate(event.currentTarget.value);
  };
  const handlePriorityChange: ChangeEventHandler<HTMLSelectElement> = (event) => {
    const value = event.currentTarget.value;
    if (isPriority(value)) {
      setPriority(value);
    }
  };
  const handleSubmit: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    onAdd({ title: title.trim(), course: course.trim(), dueDate, priority });
    setTitle("");
    setCourse("");
    setDueDate(dateOffset(3));
    setPriority("Medium");
  };

  return (
    <form className="assignment-form" onSubmit={handleSubmit}>
      <label htmlFor="assignment-title">Assignment name</label>
      <input
        id="assignment-title"
        name="title"
        type="text"
        value={title}
        onChange={handleTitleChange}
        placeholder="e.g. Lab report"
        maxLength={70}
        required
      />
      <label htmlFor="assignment-course">Course</label>
      <input
        id="assignment-course"
        name="course"
        type="text"
        value={course}
        onChange={handleCourseChange}
        placeholder="e.g. Biology 101"
        maxLength={50}
        required
      />
      <div className="form-row">
        <div>
          <label htmlFor="assignment-due">Due date</label>
          <input
            id="assignment-due"
            name="dueDate"
            type="date"
            value={dueDate}
            onChange={handleDateChange}
            required
          />
        </div>
        <div>
          <label htmlFor="assignment-priority">Priority</label>
          <select
            id="assignment-priority"
            name="priority"
            value={priority}
            onChange={handlePriorityChange}
          >
            {priorities.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button className="primary-button add-submit" type="submit">
        Add assignment <span aria-hidden="true">+</span>
      </button>
    </form>
  );
}

function PanelHeading({
  title,
  accessory,
}: {
  title: string;
  accessory?: ReactNode;
}) {
  return (
    <div className="panel-heading">
      <h2>{title}</h2>
      {accessory}
    </div>
  );
}

export default function Question3() {
  const [assignments, setAssignments] =
    useState<Assignment[]>(initialAssignments);
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All");
  const [searchText, setSearchText] = useState("");

  const counts: Record<StatusFilter, number> = {
    All: assignments.length,
    "To do": assignments.filter((item) => item.status === "To do").length,
    "In progress": assignments.filter((item) => item.status === "In progress")
      .length,
    Done: assignments.filter((item) => item.status === "Done").length,
  };
  const visibleAssignments = assignments.filter((assignment) => {
    const matchesStatus =
      activeFilter === "All" || assignment.status === activeFilter;
    const query = searchText.trim().toLowerCase();
    const matchesSearch =
      query.length === 0 ||
      `${assignment.title} ${assignment.course}`.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });
  const completedCount = counts.Done;
  const dueSoonCount = assignments.filter((assignment) => {
    const remainingDays =
      (new Date(`${assignment.dueDate}T12:00:00`).getTime() - Date.now()) /
      86_400_000;
    return assignment.status !== "Done" && remainingDays >= 0 && remainingDays < 3;
  }).length;

  const handleSearchChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    setSearchText(event.currentTarget.value);
  };
  const handleAddAssignment = (draft: AssignmentDraft) => {
    setAssignments((current) => [
      { ...draft, id: crypto.randomUUID(), status: "To do" },
      ...current,
    ]);
  };
  const handleStatusChange = (id: string, status: AssignmentStatus) => {
    setAssignments((current) =>
      current.map((assignment) =>
        assignment.id === id ? { ...assignment, status } : assignment,
      ),
    );
  };
  const handleDelete = (id: string) => {
    setAssignments((current) =>
      current.filter((assignment) => assignment.id !== id),
    );
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#home" aria-label="TaskNest home">
          <span className="brand-icon" aria-hidden="true">t</span>
          <span>task<span className="brand-accent">nest</span></span>
        </a>
        <p className="sidebar-caption">YOUR WORKSPACE</p>
        <nav className="filter-list" aria-label="Filter assignments">
          {(["All", ...statuses] as const).map((filter) => (
            <FilterButton
              key={filter}
              label={filter}
              count={counts[filter]}
              active={activeFilter === filter}
              onSelect={setActiveFilter}
            />
          ))}
        </nav>
        <div className="sidebar-tip">
          <span className="tip-spark" aria-hidden="true">✦</span>
          <p className="tip-label">A GENTLE REMINDER</p>
          <p>Progress is progress, even when it’s one small step.</p>
        </div>
        <div className="profile-card">
          <span className="profile-avatar">S</span>
          <span><strong>Student account</strong><small>Keep showing up.</small></span>
          <span className="profile-menu" aria-hidden="true">···</span>
        </div>
      </aside>

      <div className="main-column" id="home">
        <header className="topbar">
          <p>My workspace <span aria-hidden="true">/</span> <strong>Assignments</strong></p>
          <div className="topbar-right">
            <span className="today-label">
              {new Intl.DateTimeFormat("en", {
                weekday: "short",
                month: "short",
                day: "numeric",
              }).format(new Date())}
            </span>
            <span className="topbar-avatar" aria-label="Student account">S</span>
          </div>
        </header>

        <main className="dashboard">
          <section className="welcome-row">
            <div>
              <p className="welcome-kicker">MONDAY MOTIVATION <span aria-hidden="true">✳</span></p>
              <h1>A little progress<br />goes a <em>long way.</em></h1>
              <p className="welcome-copy">Your plans are taking shape. Let’s keep things moving, one assignment at a time.</p>
            </div>
            <div className="welcome-illustration" aria-hidden="true">
              <div className="illustration-sun"></div>
              <div className="illustration-leaf leaf-one"></div>
              <div className="illustration-leaf leaf-two"></div>
              <span>✦</span>
            </div>
          </section>

          <section className="stats-grid" aria-label="Assignment summary">
            <StatCard
              label="ALL ASSIGNMENTS"
              value={assignments.length}
              detail="You’ve got this"
              accent="lavender"
            />
            <StatCard
              label="COMPLETED"
              value={completedCount}
              detail="Look at you go"
              accent="green"
            />
            <StatCard
              label="DUE SOON"
              value={dueSoonCount}
              detail="Next 3 days"
              accent="yellow"
            />
          </section>

          <section className="workspace-grid">
            <div className="assignment-panel">
              <PanelHeading
                title="Your assignments"
                accessory={
                  <span className="assignment-total">
                    {visibleAssignments.length} {visibleAssignments.length === 1 ? "item" : "items"}
                  </span>
                }
              />
              <label className="search-field">
                <span className="search-icon" aria-hidden="true">⌕</span>
                <span className="visually-hidden">Search assignments</span>
                <input
                  type="search"
                  value={searchText}
                  onChange={handleSearchChange}
                  placeholder="Search by assignment or course"
                />
                <span className="search-shortcut" aria-hidden="true">⌘ K</span>
              </label>
              <div className="mobile-filters" aria-label="Filter assignments">
                {(["All", ...statuses] as const).map((filter) => (
                  <FilterButton
                    key={filter}
                    label={filter}
                    count={counts[filter]}
                    active={activeFilter === filter}
                    onSelect={setActiveFilter}
                  />
                ))}
              </div>
              <div className="assignment-list" aria-live="polite">
                {visibleAssignments.length > 0 ? (
                  visibleAssignments.map((assignment) => (
                    <AssignmentCard
                      key={assignment.id}
                      assignment={assignment}
                      onStatusChange={handleStatusChange}
                      onDelete={handleDelete}
                    />
                  ))
                ) : (
                  <div className="empty-state">
                    <span aria-hidden="true">✳</span>
                    <h3>Nothing on this list yet</h3>
                    <p>Try another filter or add an assignment to get started.</p>
                  </div>
                )}
              </div>
            </div>

            <aside className="add-panel">
              <PanelHeading title="Add something new" />
              <p className="add-panel-copy">Get it out of your head and into your plan.</p>
              <AssignmentForm onAdd={handleAddAssignment} />
              <div className="add-panel-foot"><span aria-hidden="true">✦</span> Little steps count, too.</div>
            </aside>
          </section>
          <footer className="dashboard-footer">
            <span>One thing at a time.</span>
            <span>Made for your kind of semester <b aria-hidden="true">♡</b></span>
          </footer>
        </main>
      </div>
    </div>
  );
}
