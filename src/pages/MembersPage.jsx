import { useState } from 'react';
import { getLessonTypes } from '../services/lessonType.service.js';
import { createMember, getMembers } from '../services/member.service.js';
import useApi from '../hooks/useApi.js';
import { initial } from '../utils/format.js';
import AsyncState from '../components/AsyncState.jsx';
import Icon from '../components/Icon.jsx';
import MemberDetail from '../components/MemberDetail.jsx';
import NameForm from '../components/NameForm.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { navigate } from '../router/navigation.js';

// Üyeler → MemberService, MemberLessonService, MembershipFeeService (+ LessonTypeService)
// Liste: getMembers. Seçili üye: getMemberLessons, getMemberMonthlyFee, getMemberDue/{dönem}.
// id adresten gelir (/uyeler/5): App.jsx → matchRoute. Raporlar ve katılımcı listesi de buraya bağlanır.
export default function MembersPage({ id }) {
  const members = useApi(getMembers);
  const lessonTypes = useApi(getLessonTypes);
  const [query, setQuery] = useState('');

  const list = members.data ?? [];
  const search = query.trim().toLocaleLowerCase('tr-TR');
  const filtered = list.filter((member) =>
    member.name.toLocaleLowerCase('tr-TR').includes(search)
  );
  const selected = (id ? list.find((member) => member.id === id) : list[0]) ?? null;

  async function handleCreate(name) {
    const created = await createMember(name);
    setQuery('');
    members.reload();
    navigate(`/uyeler/${created.id}`);
  }

  return (
    <>
      <PageHeader
        title="Üyeler"
        description={
          members.data
            ? `${members.data.length} kayıtlı üye`
            : members.error
              ? 'Üye listesi alınamadı'
              : 'Üye listesi yükleniyor'
        }
      />

      <div className="split">
        <section className="panel list-panel" aria-label="Üye listesi">
          <NameForm
            label="Yeni üye"
            placeholder="Ad Soyad"
            submitLabel="Üye ekle"
            rule="fullName"
            onSave={handleCreate}
          />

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
                        onClick={() => navigate(`/uyeler/${member.id}`)}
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
            <MemberDetail
              key={selected.id}
              member={selected}
              lessonTypes={lessonTypes.data}
              onRenamed={members.reload}
              onDeleted={() => {
                members.reload();
                navigate('/uyeler');
              }}
            />
          ) : (
            <p className="state state-empty">
              {members.loading
                ? 'Üye yükleniyor…'
                : id && members.data
                  ? `${id} numaralı üye bulunamadı; silinmiş olabilir.`
                  : 'Ayrıntılarını görmek için bir üye seçin.'}
            </p>
          )}
        </section>
      </div>
    </>
  );
}
