import "./App.css";

export default function App() {
  const notifications = [
    {
      id: 1,
      title: "Placement Drive Tomorrow",
      weight: 5,
      placement: 3,
      event: 3,
      time: "2026-07-02T10:30:00",
    },
    {
      id: 2,
      title: "Assignment Submission",
      weight: 4,
      placement: 3,
      event: 2,
      time: "2026-07-02T09:00:00",
    },
    {
      id: 3,
      title: "Exam Hall Ticket Released",
      weight: 5,
      placement: 2,
      event: 3,
      time: "2026-07-01T18:00:00",
    },
    {
      id: 4,
      title: "Library Due Reminder",
      weight: 2,
      placement: 2,
      event: 1,
      time: "2026-07-01T14:00:00",
    },
    {
      id: 5,
      title: "Hackathon Registration",
      weight: 4,
      placement: 1,
      event: 2,
      time: "2026-07-02T08:30:00",
    },
    {
      id: 6,
      title: "Fee Payment Reminder",
      weight: 3,
      placement: 2,
      event: 2,
      time: "2026-07-01T20:00:00",
    },
    {
      id: 7,
      title: "Sports Meet",
      weight: 1,
      placement: 1,
      event: 1,
      time: "2026-06-30T12:00:00",
    },
    {
      id: 8,
      title: "Internship Opportunity",
      weight: 5,
      placement: 3,
      event: 2,
      time: "2026-07-02T07:45:00",
    },
    {
      id: 9,
      title: "Workshop Registration",
      weight: 3,
      placement: 1,
      event: 3,
      time: "2026-07-01T16:30:00",
    },
    {
      id: 10,
      title: "Attendance Alert",
      weight: 4,
      placement: 2,
      event: 1,
      time: "2026-07-02T11:15:00",
    },
    {
      id: 11,
      title: "Project Review Meeting",
      weight: 5,
      placement: 3,
      event: 3,
      time: "2026-07-02T12:00:00",
    },
    {
      id: 12,
      title: "Club Event",
      weight: 2,
      placement: 1,
      event: 1,
      time: "2026-07-01T10:00:00",
    },
  ];

  const topNotifications = [...notifications]
    .sort((a, b) => {
      if (b.weight !== a.weight) return b.weight - a.weight;
      if (b.placement !== a.placement) return b.placement - a.placement;
      if (b.event !== a.event) return b.event - a.event;
      return new Date(b.time) - new Date(a.time);
    })
    .slice(0, 10);

  return (
    <div className="container">
      <h1>Priority Inbox</h1>

      <table>
        <thead>
          <tr>
            <th>Priority</th>
            <th>Notification</th>
            <th>Weight</th>
            <th>Placement</th>
            <th>Event</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>
          {topNotifications.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.title}</td>
              <td>{item.weight}</td>
              <td>{item.placement}</td>
              <td>{item.event}</td>
              <td>{new Date(item.time).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}