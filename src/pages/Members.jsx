import { useEffect, useState } from 'react';
import { Loader2, Search, UserPlus, X } from 'lucide-react';
import MembersTable from '../components/MembersTable';
import SubscriberForm from '../components/SubscriberForm';
import MemberDetails from '../components/MemberDetails';
import ConfirmDialog from '../components/ConfirmDialog';
import {
  deleteSubscriber,
  getErrorMessage,
  getSubscriberById,
  getSubscribers,
  searchSubscribers,
  updateSubscriber,
} from '../services/subscriberService';

function sortList(list, field) {
  const sorted = [...list];
  sorted.sort((a, b) => {
    if (field === 'id') {
      return Number(a.id) - Number(b.id);
    }
    return String(a[field] ?? '').localeCompare(String(b[field] ?? ''), undefined, {
      sensitivity: 'base',
    });
  });
  return sorted;
}

export default function Members({ notify, onNavigate }) {
  const [members, setMembers] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [keyword, setKeyword] = useState('');
  const [sortField, setSortField] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const [selectedId, setSelectedId] = useState(null);
  const [details, setDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState('');

  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(searchInput.trim());
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let ignore = false;

    async function loadMembers() {
      setLoading(true);
      setError('');
      try {
        let data = keyword ? await searchSubscribers(keyword) : await getSubscribers(sortField);
        if (!Array.isArray(data)) {
          throw new Error('The server response was not a list of subscribers.');
        }
        // The search endpoint has no sort parameter, so those results are ordered in the browser.
        if (keyword && sortField) {
          data = sortList(data, sortField);
        }
        if (!ignore) {
          setMembers(data);
        }
      } catch (err) {
        if (!ignore) {
          setMembers([]);
          setError(getErrorMessage(err));
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadMembers();
    return () => {
      ignore = true;
    };
  }, [keyword, sortField, reloadKey]);

  useEffect(() => {
    if (selectedId == null) {
      return undefined;
    }

    let ignore = false;
    setDetailsLoading(true);
    setDetailsError('');
    setDetails(null);

    getSubscriberById(selectedId)
      .then((data) => {
        if (ignore) {
          return;
        }
        if (!data || Array.isArray(data)) {
          throw new Error('Subscriber details were not found.');
        }
        setDetails(data);
      })
      .catch((err) => {
        if (!ignore) {
          setDetailsError(getErrorMessage(err));
        }
      })
      .finally(() => {
        if (!ignore) {
          setDetailsLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [selectedId]);

  async function handleUpdate(values) {
    setSaving(true);
    try {
      await updateSubscriber({ id: editing.id, ...values });
      notify('success', `${values.name} was updated.`);
      setEditing(null);
      setReloadKey((value) => value + 1);
    } catch (err) {
      notify('error', getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      await deleteSubscriber(pendingDelete.id);
      notify('success', `${pendingDelete.name} was deleted.`);
      setPendingDelete(null);
      setReloadKey((value) => value + 1);
    } catch (err) {
      notify('error', getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  }

  const emptyBecauseSearch = Boolean(keyword) && members.length === 0;

  return (
    <section>
      <div className="toolbar">
        <label className="search-field">
          <Search size={16} />
          <input
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search by name, email, or plan"
            aria-label="Search members"
          />
          {searchInput && (
            <button type="button" className="clear-btn" onClick={() => setSearchInput('')} aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </label>

        <label className="sort-field">
          <select value={sortField} onChange={(event) => setSortField(event.target.value)} aria-label="Sort members">
            <option value="">Default order</option>
            <option value="id">Sort by ID</option>
            <option value="name">Sort by name</option>
            <option value="email">Sort by email</option>
            <option value="plan">Sort by plan</option>
          </select>
        </label>

        <button type="button" className="btn-primary" onClick={() => onNavigate('add')}>
          <UserPlus size={18} />
          Add member
        </button>
      </div>

      {!loading && !error && (
        <p className="results-note">
          {members.length} {members.length === 1 ? 'member' : 'members'}
          {keyword ? ` matching “${keyword}”` : ''}
        </p>
      )}

      {loading && (
        <div className="state-card">
          <Loader2 className="spin" size={28} />
          <p>Loading members...</p>
        </div>
      )}

      {!loading && error && (
        <div className="state-card error">
          <h3>Could not load members</h3>
          <p>{error}</p>
          <button type="button" className="btn-primary" onClick={() => setReloadKey((value) => value + 1)}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && members.length === 0 && (
        <div className="state-card">
          <h3>{emptyBecauseSearch ? 'No matching members' : 'No members yet'}</h3>
          <p>
            {emptyBecauseSearch
              ? 'Try a different name, email, or plan.'
              : 'Register a subscriber to start the member list.'}
          </p>
          {!emptyBecauseSearch && (
            <button type="button" className="btn-primary" onClick={() => onNavigate('add')}>
              Add member
            </button>
          )}
        </div>
      )}

      {!loading && !error && members.length > 0 && (
        <MembersTable
          members={members}
          onView={(member) => setSelectedId(member.id)}
          onEdit={(member) => setEditing({ ...member })}
          onDelete={(member) => setPendingDelete(member)}
        />
      )}

      {editing && (
        <div className="modal-backdrop" onClick={() => !saving && setEditing(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-member-title"
            onClick={(event) => event.stopPropagation()}
          >
            <SubscriberForm
              key={editing.id}
              initialValues={editing}
              title="Edit member"
              titleId="edit-member-title"
              intro={`Update ${editing.name}. The existing ID stays the same.`}
              submitLabel="Save changes"
              submitting={saving}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          </div>
        </div>
      )}

      {selectedId != null && (
        <MemberDetails
          member={details}
          loading={detailsLoading}
          error={detailsError}
          onClose={() => {
            setSelectedId(null);
            setDetails(null);
          }}
        />
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Delete member"
          message={`Delete ${pendingDelete.name}? This removes the subscriber and cannot be undone.`}
          confirmLabel="Delete member"
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => !deleting && setPendingDelete(null)}
        />
      )}
    </section>
  );
}
