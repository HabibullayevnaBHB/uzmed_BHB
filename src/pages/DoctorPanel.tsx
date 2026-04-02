import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UsersIcon,
  PlusCircleIcon,
  FileTextIcon,
  BarChart3Icon,
  FileDownIcon,
  ShieldCheckIcon,
  SearchIcon,
  XIcon,
  UserIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlusIcon,
  TrashIcon,
  SendIcon,
  StethoscopeIcon,
  ClipboardListIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  MinusIcon,
  CalendarIcon,
  ActivityIcon,
  ClockIcon,
  StarIcon } from
'lucide-react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend } from
'recharts';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { labResults, mockUsers, LabResult } from '../data/mockData';
type DoctorTab =
'patients' |
'addAnalysis' |
'writeConclusion' |
'statistics' |
'generatePdf' |
'labConfirmation';
function StatusBadge({
  status,
  t



}: {status: string;t: (k: string) => string;}) {
  const colors = {
    normal: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    high: 'bg-red-50 text-red-700 border-red-200',
    low: 'bg-amber-50 text-amber-700 border-amber-200'
  };
  const icons = {
    normal: <MinusIcon className="w-3 h-3" />,
    high: <ArrowUpIcon className="w-3 h-3" />,
    low: <ArrowDownIcon className="w-3 h-3" />
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold rounded-full border ${colors[status as keyof typeof colors] || colors.normal}`}>

      {icons[status as keyof typeof icons]}
      {t(`common.${status}`)}
    </span>);

}
export function DoctorPanel() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<DoctorTab>('patients');
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState('');
  const [analysisForm, setAnalysisForm] = useState({
    patientId: '',
    testType: '',
    labName: '',
    parameters: [
    {
      parameter: '',
      value: '',
      unit: '',
      referenceRange: ''
    }]

  });
  const [conclusionForm, setConclusionForm] = useState({
    resultId: '',
    conclusion: '',
    status: 'normal'
  });
  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'doctor' && user?.role !== 'admin')
    navigate('/login');
  }, [isAuthenticated, user, navigate]);
  const patients = useMemo(() => {
    return mockUsers.
    filter((u) => u.role === 'user').
    map((u) => {
      const results = labResults.filter((r) => r.userId === u.id);
      return {
        ...u,
        totalTests: results.length,
        lastTestDate:
        results.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        )[0]?.date || '-'
      };
    });
  }, []);
  const filteredPatients = useMemo(() => {
    if (!patientSearch) return patients;
    const q = patientSearch.toLowerCase();
    return patients.filter(
      (p) =>
      p.fullName.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q)
    );
  }, [patients, patientSearch]);
  const patientResults = useMemo(() => {
    if (!selectedPatient) return [];
    return labResults.filter((r) => r.userId === selectedPatient);
  }, [selectedPatient]);
  const testTypeStats = useMemo(() => {
    const counts: Record<string, number> = {};
    labResults.forEach((r) => {
      counts[r.testType] = (counts[r.testType] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name: name.length > 15 ? name.slice(0, 15) + '...' : name,
      value
    }));
  }, []);
  const statusStats = useMemo(() => {
    const counts = {
      normal: 0,
      high: 0,
      low: 0
    };
    labResults.forEach((r) => {
      counts[r.status as keyof typeof counts]++;
    });
    return [
    {
      name: t('common.normal'),
      value: counts.normal,
      color: '#10b981'
    },
    {
      name: t('common.high'),
      value: counts.high,
      color: '#ef4444'
    },
    {
      name: t('common.low'),
      value: counts.low,
      color: '#f59e0b'
    }];

  }, [t]);
  const pendingResults = useMemo(() => labResults.slice(0, 4), []);
  const tabs: {
    id: DoctorTab;
    labelKey: string;
    icon: React.ReactNode;
  }[] = [
  {
    id: 'patients',
    labelKey: 'doctor.patients',
    icon: <UsersIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'addAnalysis',
    labelKey: 'doctor.addAnalysis',
    icon: <PlusCircleIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'writeConclusion',
    labelKey: 'doctor.writeConclusion',
    icon: <FileTextIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'statistics',
    labelKey: 'doctor.statistics',
    icon: <BarChart3Icon className="w-4.5 h-4.5" />
  },
  {
    id: 'generatePdf',
    labelKey: 'doctor.generatePdf',
    icon: <FileDownIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'labConfirmation',
    labelKey: 'doctor.labConfirmation',
    icon: <ShieldCheckIcon className="w-4.5 h-4.5" />
  }];

  if (!user) return null;
  const showSuccessMsg = (msg: string) => {
    setShowSuccess(msg);
    setTimeout(() => setShowSuccess(''), 3000);
  };
  const addParameter = () => {
    setAnalysisForm((p) => ({
      ...p,
      parameters: [
      ...p.parameters,
      {
        parameter: '',
        value: '',
        unit: '',
        referenceRange: ''
      }]

    }));
  };
  const removeParameter = (idx: number) => {
    setAnalysisForm((p) => ({
      ...p,
      parameters: p.parameters.filter((_, i) => i !== idx)
    }));
  };
  const updateParameter = (idx: number, field: string, value: string) => {
    setAnalysisForm((p) => ({
      ...p,
      parameters: p.parameters.map((param, i) =>
      i === idx ?
      {
        ...param,
        [field]: value
      } :
      param
      )
    }));
  };
  return (
    <main id="main-content" className="min-h-screen w-full bg-gray-50">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-4rem)]">
        {/* Mobile tab bar */}
        <div className="lg:hidden flex items-center gap-1 p-3 overflow-x-auto bg-white border-b border-gray-200 sticky top-16 z-30">
          {tabs.map((tab) =>
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${activeTab === tab.id ? 'bg-teal-50 text-teal-700' : 'text-gray-500 hover:bg-gray-50'}`}>

              {tab.icon}
              {t(tab.labelKey)}
            </button>
          )}
        </div>

        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-64 flex-col bg-white border-r border-gray-200 p-4 sticky top-16 h-[calc(100vh-4rem)]">
          <div className="flex items-center gap-3 p-3 mb-4 bg-gray-50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-teal-700 flex items-center justify-center flex-shrink-0">
              <StethoscopeIcon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {user.fullName}
              </p>
              <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-teal-100 text-teal-700">
                {t(`role.${user.role}`)}
              </span>
            </div>
          </div>

          <nav className="space-y-1 flex-1">
            {tabs.map((tab) =>
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-teal-50 text-teal-700 shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'}`}>

                {tab.icon}
                {t(tab.labelKey)}
              </button>
            )}
          </nav>

          <div className="mt-4 p-3 bg-teal-50 rounded-xl border border-teal-100">
            <div className="flex items-center gap-2 mb-1">
              <UsersIcon className="w-4 h-4 text-teal-600" />
              <span className="text-xs font-semibold text-teal-800">
                {language === 'uz' ?
                'Bemorlar' :
                language === 'ru' ?
                'Пациенты' :
                'Patients'}
              </span>
            </div>
            <p className="text-2xl font-bold text-teal-700">
              {patients.length}
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          {showSuccess &&
          <motion.div
            initial={{
              opacity: 0,
              y: -8
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0
            }}
            className="mb-5 flex items-center gap-2 p-3.5 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">

              <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
              {showSuccess}
            </motion.div>
          }

          <AnimatePresence mode="wait">
            {/* TAB: Patients */}
            {activeTab === 'patients' &&
            <motion.div
              key="patients"
              initial={{
                opacity: 0,
                y: 12
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -12
              }}
              transition={{
                duration: 0.25
              }}>

                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  {t('doctor.patients')}
                </h2>

                {selectedPatient ?
              <div>
                    <button
                  onClick={() => setSelectedPatient(null)}
                  className="text-sm text-teal-600 hover:text-teal-700 font-medium mb-4 flex items-center gap-1">

                      ←{' '}
                      {language === 'uz' ?
                  'Orqaga' :
                  language === 'ru' ?
                  'Назад' :
                  'Back'}
                    </button>
                    <div className="bg-white rounded-xl border border-gray-200 p-5 mb-4 shadow-sm">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {
                    patients.find((p) => p.id === selectedPatient)?.
                    fullName
                    }
                      </h3>
                      <p className="text-sm text-gray-500">
                        {patients.find((p) => p.id === selectedPatient)?.email}
                      </p>
                    </div>
                    <div className="space-y-3">
                      {patientResults.map((result) =>
                  <div
                    key={result.id}
                    className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm flex items-center justify-between">

                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              {result.testType}
                            </p>
                            <p className="text-xs text-gray-500">
                              {result.date} · {result.labName}
                            </p>
                          </div>
                          <StatusBadge status={result.status} t={t} />
                        </div>
                  )}
                      {patientResults.length === 0 &&
                  <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                          <p className="text-gray-500 text-sm">
                            {language === 'uz' ?
                      "Natijalar yo'q" :
                      language === 'ru' ?
                      'Нет результатов' :
                      'No results'}
                          </p>
                        </div>
                  }
                    </div>
                  </div> :

              <>
                    <div className="relative mb-5">
                      <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                    type="text"
                    value={patientSearch}
                    onChange={(e) => setPatientSearch(e.target.value)}
                    placeholder={t('common.search') + '...'}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 bg-white" />

                    </div>
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                              <th className="text-left px-4 py-3 font-semibold text-gray-600">
                                {language === 'uz' ?
                            'Ism' :
                            language === 'ru' ?
                            'Имя' :
                            'Name'}
                              </th>
                              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">
                                Email
                              </th>
                              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">
                                {language === 'uz' ?
                            'Telefon' :
                            language === 'ru' ?
                            'Телефон' :
                            'Phone'}
                              </th>
                              <th className="text-left px-4 py-3 font-semibold text-gray-600">
                                {language === 'uz' ?
                            'Testlar' :
                            language === 'ru' ?
                            'Тесты' :
                            'Tests'}
                              </th>
                              <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">
                                {language === 'uz' ?
                            "So'nggi test" :
                            language === 'ru' ?
                            'Последний тест' :
                            'Last Test'}
                              </th>
                              <th className="text-right px-4 py-3 font-semibold text-gray-600">
                                {t('common.actions')}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredPatients.map((patient) =>
                        <tr
                          key={patient.id}
                          className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">

                                <td className="px-4 py-3 font-medium text-gray-800">
                                  {patient.fullName}
                                </td>
                                <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">
                                  {patient.email}
                                </td>
                                <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
                                  {patient.phone}
                                </td>
                                <td className="px-4 py-3">
                                  <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                                    {patient.totalTests}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">
                                  {patient.lastTestDate}
                                </td>
                                <td className="px-4 py-3 text-right">
                                  <button
                              onClick={() =>
                              setSelectedPatient(patient.id)
                              }
                              className="text-xs font-medium text-teal-600 hover:text-teal-700">

                                    {language === 'uz' ?
                              "Ko'rish" :
                              language === 'ru' ?
                              'Просмотр' :
                              'View'}
                                  </button>
                                </td>
                              </tr>
                        )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </>
              }
              </motion.div>
            }

            {/* TAB: Add Analysis */}
            {activeTab === 'addAnalysis' &&
            <motion.div
              key="addAnalysis"
              initial={{
                opacity: 0,
                y: 12
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -12
              }}
              transition={{
                duration: 0.25
              }}>

                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  {t('doctor.addAnalysis')}
                </h2>
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {language === 'uz' ?
                      'Bemor' :
                      language === 'ru' ?
                      'Пациент' :
                      'Patient'}
                      </label>
                      <select
                      value={analysisForm.patientId}
                      onChange={(e) =>
                      setAnalysisForm((p) => ({
                        ...p,
                        patientId: e.target.value
                      }))
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                        <option value="">
                          {language === 'uz' ?
                        'Tanlang...' :
                        language === 'ru' ?
                        'Выберите...' :
                        'Select...'}
                        </option>
                        {patients.map((p) =>
                      <option key={p.id} value={p.id}>
                            {p.fullName}
                          </option>
                      )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {language === 'uz' ?
                      'Test turi' :
                      language === 'ru' ?
                      'Тип теста' :
                      'Test Type'}
                      </label>
                      <select
                      value={analysisForm.testType}
                      onChange={(e) =>
                      setAnalysisForm((p) => ({
                        ...p,
                        testType: e.target.value
                      }))
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                        <option value="">
                          {language === 'uz' ?
                        'Tanlang...' :
                        language === 'ru' ?
                        'Выберите...' :
                        'Select...'}
                        </option>
                        <option value="blood">
                          {language === 'uz' ?
                        'Qon tahlili' :
                        language === 'ru' ?
                        'Анализ крови' :
                        'Blood Test'}
                        </option>
                        <option value="pcr">PCR</option>
                        <option value="hormonal">
                          {language === 'uz' ?
                        'Gormonal' :
                        language === 'ru' ?
                        'Гормональный' :
                        'Hormonal'}
                        </option>
                        <option value="biochemical">
                          {language === 'uz' ?
                        'Biokimyoviy' :
                        language === 'ru' ?
                        'Биохимический' :
                        'Biochemical'}
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {language === 'uz' ?
                      'Laboratoriya' :
                      language === 'ru' ?
                      'Лаборатория' :
                      'Laboratory'}
                      </label>
                      <input
                      type="text"
                      value={analysisForm.labName}
                      onChange={(e) =>
                      setAnalysisForm((p) => ({
                        ...p,
                        labName: e.target.value
                      }))
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                      placeholder="Lab name..." />

                    </div>
                  </div>

                  <h4 className="text-sm font-semibold text-gray-800 mb-3">
                    {language === 'uz' ?
                  'Parametrlar' :
                  language === 'ru' ?
                  'Параметры' :
                  'Parameters'}
                  </h4>
                  <div className="space-y-3 mb-4">
                    {analysisForm.parameters.map((param, idx) =>
                  <div
                    key={idx}
                    className="grid grid-cols-2 sm:grid-cols-5 gap-2 items-end">

                        <input
                      type="text"
                      value={param.parameter}
                      onChange={(e) =>
                      updateParameter(idx, 'parameter', e.target.value)
                      }
                      placeholder="Parameter"
                      className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                        <input
                      type="text"
                      value={param.value}
                      onChange={(e) =>
                      updateParameter(idx, 'value', e.target.value)
                      }
                      placeholder={
                      language === 'uz' ?
                      'Qiymat' :
                      language === 'ru' ?
                      'Значение' :
                      'Value'
                      }
                      className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                        <input
                      type="text"
                      value={param.unit}
                      onChange={(e) =>
                      updateParameter(idx, 'unit', e.target.value)
                      }
                      placeholder={
                      language === 'uz' ?
                      'Birlik' :
                      language === 'ru' ?
                      'Единица' :
                      'Unit'
                      }
                      className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                        <input
                      type="text"
                      value={param.referenceRange}
                      onChange={(e) =>
                      updateParameter(
                        idx,
                        'referenceRange',
                        e.target.value
                      )
                      }
                      placeholder={
                      language === 'uz' ?
                      'Norma' :
                      language === 'ru' ?
                      'Норма' :
                      'Reference'
                      }
                      className="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                        <button
                      onClick={() => removeParameter(idx)}
                      disabled={analysisForm.parameters.length <= 1}
                      className="p-2 rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-30 transition-colors self-center">

                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                  )}
                  </div>
                  <div className="flex gap-3">
                    <button
                    onClick={addParameter}
                    className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">

                      <PlusIcon className="w-4 h-4" />
                      {language === 'uz' ?
                    "Parametr qo'shish" :
                    language === 'ru' ?
                    'Добавить параметр' :
                    'Add Parameter'}
                    </button>
                    <button
                    onClick={() => {
                      showSuccessMsg(
                        language === 'uz' ?
                        "Analiz muvaffaqiyatli qo'shildi!" :
                        language === 'ru' ?
                        'Анализ успешно добавлен!' :
                        'Analysis added successfully!'
                      );
                      setAnalysisForm({
                        patientId: '',
                        testType: '',
                        labName: '',
                        parameters: [
                        {
                          parameter: '',
                          value: '',
                          unit: '',
                          referenceRange: ''
                        }]

                      });
                    }}
                    className="flex items-center gap-2 px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors text-sm">

                      <SendIcon className="w-4 h-4" />
                      {language === 'uz' ?
                    "Qo'shish" :
                    language === 'ru' ?
                    'Добавить' :
                    'Submit'}
                    </button>
                  </div>
                </div>
              </motion.div>
            }

            {/* TAB: Write Conclusion */}
            {activeTab === 'writeConclusion' &&
            <motion.div
              key="writeConclusion"
              initial={{
                opacity: 0,
                y: 12
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -12
              }}
              transition={{
                duration: 0.25
              }}>

                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  {t('doctor.writeConclusion')}
                </h2>
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {language === 'uz' ?
                      'Natijani tanlang' :
                      language === 'ru' ?
                      'Выберите результат' :
                      'Select Result'}
                      </label>
                      <select
                      value={conclusionForm.resultId}
                      onChange={(e) =>
                      setConclusionForm((p) => ({
                        ...p,
                        resultId: e.target.value
                      }))
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                        <option value="">
                          {language === 'uz' ?
                        'Tanlang...' :
                        language === 'ru' ?
                        'Выберите...' :
                        'Select...'}
                        </option>
                        {labResults.slice(0, 8).map((r) =>
                      <option key={r.id} value={r.id}>
                            {r.id} — {r.testType} ({r.date})
                          </option>
                      )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {t('common.status')}
                      </label>
                      <div className="flex gap-2">
                        {(['normal', 'high', 'low'] as const).map((s) =>
                      <button
                        key={s}
                        onClick={() =>
                        setConclusionForm((p) => ({
                          ...p,
                          status: s
                        }))
                        }
                        className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${conclusionForm.status === s ? s === 'normal' ? 'bg-emerald-50 border-emerald-300 text-emerald-700' : s === 'high' ? 'bg-red-50 border-red-300 text-red-700' : 'bg-amber-50 border-amber-300 text-amber-700' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>

                            {t(`common.${s}`)}
                          </button>
                      )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {language === 'uz' ?
                      'Xulosa' :
                      language === 'ru' ?
                      'Заключение' :
                      'Conclusion'}
                      </label>
                      <textarea
                      value={conclusionForm.conclusion}
                      onChange={(e) =>
                      setConclusionForm((p) => ({
                        ...p,
                        conclusion: e.target.value
                      }))
                      }
                      rows={5}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 resize-none" />

                    </div>
                    <button
                    onClick={() => {
                      showSuccessMsg(
                        language === 'uz' ?
                        'Xulosa saqlandi!' :
                        language === 'ru' ?
                        'Заключение сохранено!' :
                        'Conclusion saved!'
                      );
                      setConclusionForm({
                        resultId: '',
                        conclusion: '',
                        status: 'normal'
                      });
                    }}
                    className="flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors text-sm">

                      <SendIcon className="w-4 h-4" />
                      {t('common.save')}
                    </button>
                  </div>
                </div>
              </motion.div>
            }

            {/* TAB: Statistics */}
            {activeTab === 'statistics' &&
            <motion.div
              key="statistics"
              initial={{
                opacity: 0,
                y: 12
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -12
              }}
              transition={{
                duration: 0.25
              }}>

                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  {t('doctor.statistics')}
                </h2>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                        <UsersIcon className="w-4 h-4 text-blue-600" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">
                      {patients.length}
                    </p>
                    <p className="text-xs text-gray-500">
                      {language === 'uz' ?
                    'Jami bemorlar' :
                    language === 'ru' ?
                    'Всего пациентов' :
                    'Total Patients'}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center">
                        <ClipboardListIcon className="w-4 h-4 text-teal-600" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">
                      {labResults.length}
                    </p>
                    <p className="text-xs text-gray-500">
                      {language === 'uz' ?
                    'Jami testlar' :
                    language === 'ru' ?
                    'Всего тестов' :
                    'Total Tests'}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                        <ClockIcon className="w-4 h-4 text-amber-600" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">3</p>
                    <p className="text-xs text-gray-500">
                      {language === 'uz' ?
                    'Kutilmoqda' :
                    language === 'ru' ?
                    'Ожидание' :
                    'Pending'}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                        <StarIcon className="w-4 h-4 text-emerald-600" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-gray-900">4.8</p>
                    <p className="text-xs text-gray-500">
                      {language === 'uz' ?
                    "O'rtacha baho" :
                    language === 'ru' ?
                    'Средний рейтинг' :
                    'Avg Rating'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">
                      {language === 'uz' ?
                    "Test turlari bo'yicha" :
                    language === 'ru' ?
                    'По типам тестов' :
                    'By Test Type'}
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={testTypeStats}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                        dataKey="name"
                        tick={{
                          fontSize: 10
                        }}
                        stroke="#9ca3af" />

                        <YAxis
                        tick={{
                          fontSize: 12
                        }}
                        stroke="#9ca3af" />

                        <Tooltip
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #e5e7eb',
                          fontSize: '13px'
                        }} />

                        <Bar
                        dataKey="value"
                        fill="#0d9488"
                        radius={[6, 6, 0, 0]} />

                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">
                      {language === 'uz' ?
                    "Status bo'yicha" :
                    language === 'ru' ?
                    'По статусу' :
                    'By Status'}
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                        data={statusStats}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={4}
                        dataKey="value"
                        label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        labelLine={false}>

                          {statusStats.map((entry, index) =>
                        <Cell key={index} fill={entry.color} />
                        )}
                        </Pie>
                        <Tooltip
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #e5e7eb',
                          fontSize: '13px'
                        }} />

                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </motion.div>
            }

            {/* TAB: Generate PDF */}
            {activeTab === 'generatePdf' &&
            <motion.div
              key="generatePdf"
              initial={{
                opacity: 0,
                y: 12
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -12
              }}
              transition={{
                duration: 0.25
              }}>

                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  {t('doctor.generatePdf')}
                </h2>
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {language === 'uz' ?
                    'Natijani tanlang' :
                    language === 'ru' ?
                    'Выберите результат' :
                    'Select Result'}
                    </label>
                    <select className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40">
                      <option value="">
                        {language === 'uz' ?
                      'Tanlang...' :
                      language === 'ru' ?
                      'Выберите...' :
                      'Select...'}
                      </option>
                      {labResults.slice(0, 8).map((r) =>
                    <option key={r.id} value={r.id}>
                          {r.id} — {r.testType}
                        </option>
                    )}
                    </select>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 mb-4 border border-gray-200 min-h-[200px] flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <FileDownIcon className="w-12 h-12 mx-auto mb-2" />
                      <p className="text-sm">
                        {language === 'uz' ?
                      "Natijani tanlang va PDF ko'rib chiqing" :
                      language === 'ru' ?
                      'Выберите результат для предпросмотра PDF' :
                      'Select a result to preview PDF'}
                      </p>
                    </div>
                  </div>
                  <button
                  onClick={() =>
                  showSuccessMsg(
                    language === 'uz' ?
                    'PDF yaratildi!' :
                    language === 'ru' ?
                    'PDF создан!' :
                    'PDF generated!'
                  )
                  }
                  className="flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors text-sm">

                    <FileDownIcon className="w-4 h-4" />
                    {language === 'uz' ?
                  'PDF yaratish' :
                  language === 'ru' ?
                  'Создать PDF' :
                  'Generate PDF'}
                  </button>
                </div>
              </motion.div>
            }

            {/* TAB: Lab Confirmation */}
            {activeTab === 'labConfirmation' &&
            <motion.div
              key="labConfirmation"
              initial={{
                opacity: 0,
                y: 12
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              exit={{
                opacity: 0,
                y: -12
              }}
              transition={{
                duration: 0.25
              }}>

                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  {t('doctor.labConfirmation')}
                </h2>
                <div className="space-y-3">
                  {pendingResults.map((result) =>
                <div
                  key={result.id}
                  className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {result.id}
                        </p>
                        <p className="text-xs text-gray-500">
                          {result.testType} · {result.date} · {result.labName}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                      onClick={() =>
                      showSuccessMsg(
                        language === 'uz' ?
                        'Tasdiqlandi!' :
                        language === 'ru' ?
                        'Подтверждено!' :
                        'Confirmed!'
                      )
                      }
                      className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-xl transition-colors">

                          <CheckCircleIcon className="w-4 h-4" />
                          {language === 'uz' ?
                      'Tasdiqlash' :
                      language === 'ru' ?
                      'Подтвердить' :
                      'Approve'}
                        </button>
                        <button
                      onClick={() =>
                      showSuccessMsg(
                        language === 'uz' ?
                        'Rad etildi' :
                        language === 'ru' ?
                        'Отклонено' :
                        'Rejected'
                      )
                      }
                      className="flex items-center gap-1.5 px-4 py-2 border border-red-200 text-red-600 text-sm font-medium rounded-xl hover:bg-red-50 transition-colors">

                          <XCircleIcon className="w-4 h-4" />
                          {language === 'uz' ?
                      'Rad etish' :
                      language === 'ru' ?
                      'Отклонить' :
                      'Reject'}
                        </button>
                      </div>
                    </div>
                )}
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>
    </main>);

}