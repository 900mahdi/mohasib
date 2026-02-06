
import React from 'react';
// Added HandCoins and AlertCircle to the imported icons from lucide-react
import { Save, UserCheck, ShieldAlert, Banknote, Landmark, Box, Users, HandCoins, AlertCircle } from 'lucide-react';
import { FinancialData, UserRole } from '../types';
import VoiceInput from './VoiceInput';

interface DataEntryProps {
  data: FinancialData;
  userRole: UserRole;
  onChange: (newData: Partial<FinancialData>) => void;
  onSave: () => void;
}

const DataEntry: React.FC<DataEntryProps> = ({ data, userRole, onChange, onSave }) => {
  const isReadOnly = userRole === UserRole.ACCOUNTANT;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({ [name]: parseFloat(value) || 0 });
  };

  const InputField = ({ label, name, value, icon: Icon, color }: any) => (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-600 flex items-center gap-2">
        <Icon className={`w-4 h-4 ${color}`} />
        {label}
      </label>
      <input
        type="number"
        name={name}
        value={value}
        onChange={handleInputChange}
        disabled={isReadOnly}
        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-lg font-medium disabled:opacity-60"
        placeholder="0.00"
      />
    </div>
  );

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">إدخال البيانات السنوية</h2>
            <p className="text-slate-500">قم بتعبئة الخانات بدقة لضمان دقة التقارير المالية والزكاة.</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-slate-600 text-sm">
            {userRole === UserRole.MERCHANT ? (
              <><UserCheck className="w-4 h-4" /> صلاحية كاملة (تاجر)</>
            ) : (
              <><ShieldAlert className="w-4 h-4 text-amber-500" /> عرض فقط (محاسب)</>
            )}
          </div>
        </div>

        {!isReadOnly && (
          <div className="mb-10">
            <VoiceInput onDataParsed={onChange} />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="font-bold text-slate-400 text-xs uppercase tracking-wider">التدفق المالي (د.ج)</h3>
            <InputField label="إجمالي الدخل السنوي" name="income" value={data.income} icon={Banknote} color="text-emerald-500" />
            <InputField label="إجمالي المصاريف (شخصية وعامة)" name="expenses" value={data.expenses} icon={Landmark} color="text-red-500" />
            <InputField label="أجور العمال السنوية" name="wages" value={data.wages} icon={Users} color="text-blue-500" />
          </div>
          
          <div className="space-y-6">
            <h3 className="font-bold text-slate-400 text-xs uppercase tracking-wider">الأصول والخصوم (د.ج)</h3>
            <InputField label="قيمة المخزون الحالي" name="inventory" value={data.inventory} icon={Box} color="text-amber-500" />
            <InputField label="السيولة النقدية" name="liquidity" value={data.liquidity} icon={Banknote} color="text-emerald-500" />
            <InputField label="ديون لنا عند الآخرين" name="debtsToUs" value={data.debtsToUs} icon={HandCoins} color="text-indigo-500" />
            <InputField label="ديون علينا للآخرين" name="debtsByUs" value={data.debtsByUs} icon={AlertCircle} color="text-orange-500" />
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-100 flex justify-end gap-4">
           {!isReadOnly && (
             <button
              onClick={onSave}
              className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-all flex items-center gap-3 shadow-lg shadow-emerald-200"
             >
               <Save className="w-5 h-5" />
               حفظ الإجماليات
             </button>
           )}
        </div>
      </div>

      <div className="bg-slate-900 p-8 rounded-3xl text-white">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-white/10 rounded-xl">
               <ShieldAlert className="w-8 h-8 text-amber-400" />
             </div>
             <div>
               <h4 className="font-bold">تحديث سعر الذهب السائد</h4>
               <p className="text-slate-400 text-sm">سعر جرام الذهب عيار ٢٤ يستخدم لتحديد نصاب الزكاة.</p>
             </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
            <input 
              type="number" 
              name="goldPrice"
              value={data.goldPrice}
              onChange={handleInputChange}
              className="bg-transparent text-2xl font-black text-center w-32 outline-none"
            />
            <span className="text-slate-400">د.ج / جرام</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataEntry;
