import { Eye, Pencil, Trash2 } from 'lucide-react';
import PlanBadge from './PlanBadge';

function MemberActions({ member, onView, onEdit, onDelete }) {
  return (
    <div className="row-actions">
      <button type="button" className="icon-btn" title="View details" aria-label={`View ${member.name}`} onClick={() => onView(member)}>
        <Eye size={16} />
      </button>
      <button type="button" className="icon-btn" title="Edit member" aria-label={`Edit ${member.name}`} onClick={() => onEdit(member)}>
        <Pencil size={16} />
      </button>
      <button type="button" className="icon-btn danger" title="Delete member" aria-label={`Delete ${member.name}`} onClick={() => onDelete(member)}>
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default function MembersTable({ members, onView, onEdit, onDelete }) {
  return (
    <div className="table-card">
      <div className="table-wrap">
        <table className="members-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Plan</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td className="id-cell">{member.id}</td>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.phone}</td>
                <td>
                  <PlanBadge plan={member.plan} />
                </td>
                <td>
                  <MemberActions member={member} onView={onView} onEdit={onEdit} onDelete={onDelete} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="member-cards">
        {members.map((member) => (
          <article className="member-card" key={`card-${member.id}`}>
            <div className="member-card-top">
              <strong>{member.name}</strong>
              <PlanBadge plan={member.plan} />
            </div>
            <p>{member.email}</p>
            <p>{member.phone}</p>
            <p>ID {member.id}</p>
            <MemberActions member={member} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          </article>
        ))}
      </div>
    </div>
  );
}
