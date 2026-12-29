import { useEffect, useState } from 'react';
import { profileService } from '../../services/profile.service';
import { getErrorMessage } from '../student/errors';
import type { Skill, StudentSkill } from '../../types/profile.types';

function MySkills({ token }: { token: string }) {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [mine, setMine] = useState<StudentSkill[]>([]);
  const [selected, setSelected] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    Promise.all([profileService.getSkills(token), profileService.getMySkills(token)])
      .then(([all, my]) => {
        if (ignore) return;
        setSkills(all);
        setMine(my);
      })
      .catch((reason: unknown) => {
        if (!ignore) setError(getErrorMessage(reason));
      });
    return () => {
      ignore = true;
    };
  }, [token]);

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (reason) {
      setError(getErrorMessage(reason));
    } finally {
      setBusy(false);
    }
  };

  const add = () =>
    run(async () => {
      const added = await profileService.addSkill(Number(selected), token);
      setMine((list) => [...list, added]);
      setSelected('');
    });

  const remove = (id: number) =>
    run(async () => {
      await profileService.removeSkill(id, token);
      setMine((list) => list.filter((s) => s.skillId !== id));
    });

  return (
    <section className="card">
      <h2>مهاراتي</h2>
      <label>
        إضافة مهارة
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="">اختر مهارة</option>
          {skills
            .filter((s) => !mine.some((m) => m.skillId === s.id))
            .map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
        </select>
      </label>
      <button type="button" className="btn" disabled={!selected || busy} onClick={add}>إضافة</button>
      {mine.map((s) => (
        <div key={s.skillId} className="item">
          <span>{s.skillName}</span>
          <button type="button" className="btn-link" disabled={busy} onClick={() => remove(s.skillId)}>حذف</button>
        </div>
      ))}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}

export default MySkills;
