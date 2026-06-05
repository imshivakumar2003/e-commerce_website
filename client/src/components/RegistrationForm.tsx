import { FormEvent, useState } from 'react';
import { Home, Mail, MapPin, Phone, UserRound } from 'lucide-react';
import { indianStatesAndUnionTerritories } from '../data/indianRegions';
import { useAuth } from '../context/AuthContext';
import { useGlobalStore } from '../context/GlobalStoreContext';
import { useToast } from '../context/ToastContext';
import { Button } from './ui/Button';
import { Input } from './ui/Input';

type RegistrationFormProps = {
  onSuccess: () => void;
};

const initialForm = {
  fullName: '',
  mobile: '',
  email: '',
  state: '',
  district: '',
  taluk: '',
  area: '',
  pincode: '',
  address: ''
};

export function RegistrationForm({ onSuccess }: RegistrationFormProps) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const { registerUser } = useGlobalStore();
  const { register } = useAuth();
  const { showToast } = useToast();

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function validate() {
    if (!form.fullName.trim()) return 'Full name is required.';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return 'Mobile number must be a valid 10 digit Indian number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Enter a valid email address.';
    if (!form.state) return 'Please select your state or union territory.';
    if (!form.district.trim() || !form.taluk.trim() || !form.area.trim()) return 'District, taluk, and area/village are required.';
    if (!/^\d{6}$/.test(form.pincode)) return 'Pincode must be exactly 6 digits.';
    if (form.address.trim().length < 10) return 'House address should be at least 10 characters.';
    return '';
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    registerUser(form);
    register({ name: form.fullName, email: form.email, password: form.mobile });
    showToast('Registration saved successfully');
    setForm(initialForm);
    onSuccess();
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2">
          Full Name
          <span className="relative">
            <UserRound className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input className="w-full pl-11" value={form.fullName} onChange={(event) => updateField('fullName', event.target.value)} placeholder="Enter full name" />
          </span>
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Mobile Number
          <span className="relative">
            <Phone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input className="w-full pl-11" inputMode="numeric" maxLength={10} value={form.mobile} onChange={(event) => updateField('mobile', event.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="9876543210" />
          </span>
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-700">
          Email
          <span className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input className="w-full pl-11" type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" />
          </span>
        </label>
      </div>

      <div className="rounded-3xl bg-slate-50 p-4">
        <div className="mb-4 flex items-center gap-2 text-sm font-black uppercase text-blue-600">
          <MapPin size={17} />
          Address details
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2">
            State / Union Territory
            <select className="max-h-60 min-h-12 overflow-y-auto rounded-full border border-slate-200 bg-white px-5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100" value={form.state} onChange={(event) => updateField('state', event.target.value)}>
              <option value="">Select state or union territory</option>
              {indianStatesAndUnionTerritories.map((state) => <option key={state} value={state}>{state}</option>)}
            </select>
          </label>

          <Input placeholder="District" value={form.district} onChange={(event) => updateField('district', event.target.value)} />
          <Input placeholder="Taluk" value={form.taluk} onChange={(event) => updateField('taluk', event.target.value)} />
          <Input placeholder="Area / Village" value={form.area} onChange={(event) => updateField('area', event.target.value)} />
          <Input inputMode="numeric" maxLength={6} placeholder="Pincode" value={form.pincode} onChange={(event) => updateField('pincode', event.target.value.replace(/\D/g, '').slice(0, 6))} />
          <label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2">
            House Address
            <span className="relative">
              <Home className="pointer-events-none absolute left-4 top-4 text-slate-400" size={18} />
              <textarea className="min-h-28 w-full rounded-3xl border border-slate-200 bg-white px-5 py-4 pl-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100" value={form.address} onChange={(event) => updateField('address', event.target.value)} placeholder="House number, street, landmark" />
            </span>
          </label>
        </div>
      </div>

      {error && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">{error}</p>}
      <Button className="h-13 w-full text-base" type="submit">Create Account</Button>
    </form>
  );
}
