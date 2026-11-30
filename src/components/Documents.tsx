import type { ReactNode } from 'react'
import { FUR, PERMITS } from '../game/data'
import type { Cat } from '../game/types'
import { formatAge, formatDate } from '../game/util'
import { CatAvatar } from './CatAvatar'

function Field({ label, value, mono }: { label: string; value: ReactNode; mono?: boolean }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <span className={`field-value ${mono ? 'mono' : ''}`}>{value}</span>
    </div>
  )
}

export function IdCardDoc({ cat }: { cat: Cat }) {
  const { card } = cat
  return (
    <article className="doc id-card" aria-label="Paw ID card">
      <header className="id-head">
        <span>🐾 FELINE REPUBLIC</span>
        <span className="id-type">PAW ID</span>
      </header>
      <div className="id-body">
        <div className="id-photo">
          <CatAvatar fur={card.fur} pattern={cat.pattern} eyes={cat.eyes} animated={false} />
        </div>
        <div className="id-fields">
          <Field label="Name" value={card.name} />
          <Field label="Fur" value={FUR[card.fur].label} />
          <Field label="Age" value={formatAge(card.age)} />
          <Field label="Length" value={`${card.length} cm`} />
          <Field label="Expires" value={formatDate(card.expires)} mono />
        </div>
      </div>
      <footer className="id-foot mono">{card.idNo}</footer>
    </article>
  )
}

export function FormDoc({ cat, stamp }: { cat: Cat; stamp: 'approve' | 'deny' | null }) {
  const { form } = cat
  const permit = PERMITS[form.permit]
  return (
    <article className="doc form-doc" aria-label="Permit application">
      <header className="form-head">
        <strong>FORM 27-B/MEOW</strong>
        <span>Application for Household Mischief Permit</span>
      </header>
      <Field label="Applicant" value={form.name} />
      <Field label="Permit" value={`${permit.emoji} ${permit.label}`} />
      <Field label="Location" value={form.location} />
      <Field label="Duration" value={`${form.hours} hours`} />
      {form.permit === 'box' && <Field label="Box size" value={`${form.boxSize} cm`} />}
      <div className="field checkbox-row">
        <span className={`checkbox ${form.hatDeclared ? 'ticked' : ''}`}>{form.hatDeclared ? '✔' : ''}</span>
        <span className="field-label">Hat declared</span>
      </div>
      <div className="form-bottom">
        <div className="signature">
          <span className="paw-sig">🐾</span>
          <span className="field-label">Signature</span>
        </div>
        {form.sealed ? (
          <div className="seal" title="Ministry of Naps seal">
            <span>MINISTRY<br />OF NAPS</span>
          </div>
        ) : (
          <div className="seal missing">
            <span>seal</span>
          </div>
        )}
      </div>
      {stamp && (
        <div className={`ink-stamp ${stamp}`} aria-live="polite">
          {stamp === 'approve' ? 'APPROVED' : 'DENIED'}
        </div>
      )}
    </article>
  )
}

export function VetDoc({ cat }: { cat: Cat }) {
  if (!cat.vet) return null
  return (
    <article className="doc vet-doc" aria-label="Vet clumsiness waiver">
      <header className="vet-head">
        <span className="vet-cross">✚</span>
        <strong>CLUMSINESS WAIVER</strong>
      </header>
      <p>
        This certifies that <strong className="underline">{cat.vet.name}</strong> is medically clumsy and may knock objects
        off surfaces without malice.
      </p>
      <p className="vet-sign">— {cat.vet.doctor}</p>
    </article>
  )
}
