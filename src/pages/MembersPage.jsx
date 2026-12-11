import { useState } from 'react';
import { createMember, getLessonTypes, getMembers } from '../api/studioApi.js';
import useApi from '../hooks/useApi.js';
import { initial } from '../utils/format.js';
import AsyncState from '../components/AsyncState.jsx';
import Icon from '../components/Icon.jsx';
import MemberDetail from '../components/MemberDetail.jsx';
import PageHeader from '../components/PageHeader.jsx';

// Üyeler → MemberService, MemberLessonService, MembershipFeeService (+ LessonTypeService)
// Liste: getMembers. Seçili üye: getMemberLessons, getMemberMonthlyFee, getMemberDue/{dönem}.
export default function MembersPage() {
  const members = useApi(getMembers);
  const lessonTypes = useApi(getLessonTypes);
  const [selectedId, setSelectedId] = useState(null);
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const list = members.data ?? [];
  const search = query.trim().toLocaleLowerCase('tr-TR');
  const filtered = list.filter((member) =>
    member.name.toLocaleLowerCase('tr-TR').includes(search)
  );
  const selected =
    list.find((member) => member.id === selectedId) ?? list[0] ?? null;

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setFormError('Üye adı en az 2 karakter olmalı.');
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      const created = await createMember(trimmed);
      setName('');
      setQuery('');
      setSelectedId(created.id);
      members.reload();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Üyeler"
        description={
          members.data ? `${members.data.length} kayıtlı üye` : 'Üye listesi yükleniyor'
        }
      />

      <div className="split">
        <section className="panel list-panel" aria-label="Üye listesi">
          <form className="inline-form" onSubmit={handleSubmit} noValidate>
            <label className="field grow">
              <span>Yeni üye</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ad Soyad"
                maxLength={100}
                aria-invalid={formError ? 'true' : undefined}
              />
            </label>
            <button type="submit" className="btn btn-primary" disabled={saving} aria-busy={saving}>
              {saving && <span className="spinner" aria-hidden="true" />}
              {saving ? 'Ekleniyor…' : 'Üye ekle'}
            </button>
            {formError && (
              <p className="form-error" role="alert">
                {formError}
              </p>
            )}
          </form>

          <label className="field">
            <span>Ara</span>
            {/* Başında ikon olan arama alanı; uiverse.io/ozgeozkaraa01 input'undan uyarlandı. */}
            <span className="input-icon">
              <Icon name="search" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Üye adı"
              />
            </span>
          </label>

          <AsyncState
            state={members}
            isEmpty={(data) => data.length === 0}
            emptyText="Henüz kayıtlı üye yok. Yukarıdaki formla ilk üyeyi ekleyin."
            lines={5}
          >
            {() =>
              filtered.length === 0 ? (
                <p className="state state-empty">“{query}” ile eşleşen üye yok.</p>
              ) : (
                <ul className="pick-list">
                  {filtered.map((member, index) => (
                    <li key={member.id}>
                      <button
                        type="button"
                        className="pick"
                        aria-pressed={member.id === selected?.id}
                        onClick={() => setSelectedId(member.id)}
                      >
                        <span className={`avatar tone-${index % 3}`} aria-hidden="true">
                          {initial(member.name)}
                        </span>
                        <span>{member.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )
            }
          </AsyncState>
        </section>

        <section className="panel" aria-label="Üye ayrıntısı">
          {selected ? (
            <MemberDetail key={selected.id} member={selected} lessonTypes={lessonTypes.data} />
          ) : (
            <p className="state state-empty">Ayrıntılarını görmek için bir üye seçin.</p>
          )}
        </section>
      </div>
    </>
  );
}
