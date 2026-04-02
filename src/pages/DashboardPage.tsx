import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ClipboardListIcon,
  HistoryIcon,
  FileTextIcon,
  MessageSquareIcon,
  StarIcon,
  XIcon,
  DownloadIcon,
  SearchIcon,
  FilterIcon,
  ChevronDownIcon,
  CalendarIcon,
  FlaskConicalIcon,
  UserIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  MinusIcon,
  EyeIcon,
  SendIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  TrendingUpIcon,
  ActivityIcon } from
'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart } from
'recharts';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { labResults, LabResult, doctors } from '../data/mockData';
type DashboardTab =
'results' |
'history' |
'conclusions' |
'askDoctor' |
'feedback';
interface ResultDetailModalProps {
  result: LabResult;
  onClose: () => void;
  language: string;
}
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
function ResultDetailModal({
  result,
  onClose,
  language
}: ResultDetailModalProps) {
  const { t } = useLanguage();
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true">

      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        exit={{
          opacity: 0
        }}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose} />

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.95,
          y: 20
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          scale: 0.95,
          y: 20
        }}
        transition={{
          duration: 0.25
        }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col z-10">

        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-gray-900">
              {result.testType}
            </h3>
            <p className="text-sm text-gray-500 mt-0.5">
              {result.id} · {result.date}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Close">

            <XIcon className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-0.5">
                {language === 'uz' ?
                'Laboratoriya' :
                language === 'ru' ?
                'Лаборатория' :
                'Laboratory'}
              </p>
              <p className="text-sm font-semibold text-gray-800">
                {result.labName}
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-0.5">
                {language === 'uz' ?
                'Shifokor' :
                language === 'ru' ?
                'Врач' :
                'Doctor'}
              </p>
              <p className="text-sm font-semibold text-gray-800">
                {result.doctorName}
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 mb-0.5">
                {t('common.status')}
              </p>
              <StatusBadge status={result.status} t={t} />
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-800 mb-3">
              {language === 'uz' ?
              'Natijalar' :
              language === 'ru' ?
              'Результаты' :
              'Results'}
            </h4>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-2.5 font-semibold text-gray-600">
                      Parameter
                    </th>
                    <th className="text-left px-4 py-2.5 font-semibold text-gray-600">
                      {language === 'uz' ?
                      'Qiymat' :
                      language === 'ru' ?
                      'Значение' :
                      'Value'}
                    </th>
                    <th className="text-left px-4 py-2.5 font-semibold text-gray-600">
                      {language === 'uz' ?
                      'Birlik' :
                      language === 'ru' ?
                      'Единица' :
                      'Unit'}
                    </th>
                    <th className="text-left px-4 py-2.5 font-semibold text-gray-600">
                      {language === 'uz' ?
                      'Norma' :
                      language === 'ru' ?
                      'Норма' :
                      'Reference'}
                    </th>
                    <th className="text-left px-4 py-2.5 font-semibold text-gray-600">
                      {t('common.status')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {result.results.map((r, i) =>
                  <tr
                    key={i}
                    className={`border-t border-gray-100 ${r.status !== 'normal' ? 'bg-red-50/30' : ''}`}>

                      <td className="px-4 py-2.5 font-medium text-gray-800">
                        {r.parameter}
                      </td>
                      <td
                      className={`px-4 py-2.5 font-bold ${r.status === 'high' ? 'text-red-600' : r.status === 'low' ? 'text-amber-600' : 'text-gray-800'}`}>

                        {r.value}
                      </td>
                      <td className="px-4 py-2.5 text-gray-500">{r.unit}</td>
                      <td className="px-4 py-2.5 text-gray-500">
                        {r.referenceRange}
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusBadge status={r.status} t={t} />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {result.conclusion &&
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-4">
              <h4 className="text-sm font-semibold text-teal-800 mb-1">
                {t('dashboard.doctorConclusion')}
              </h4>
              <p className="text-sm text-teal-700">{result.conclusion}</p>
            </div>
          }
        </div>

        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button
            onClick={() =>
            alert(
              language === 'uz' ?
              'PDF yuklab olinmoqda...' :
              language === 'ru' ?
              'Загрузка PDF...' :
              'Downloading PDF...'
            )
            }
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-colors text-sm">

            <DownloadIcon className="w-4 h-4" />
            {t('dashboard.downloadPdf')}
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">

            {t('common.cancel')}
          </button>
        </div>
      </motion.div>
    </div>);

}
export function DashboardPage() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<DashboardTab>('results');
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParam, setSelectedParam] = useState('Hemoglobin');
  const [doctorMessage, setDoctorMessage] = useState({
    doctorId: '',
    subject: '',
    message: ''
  });
  const [messageSent, setMessageSent] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    if (!isAuthenticated) navigate('/login');
  }, [isAuthenticated, navigate]);
  const userResults = useMemo(() => {
    if (!user) return [];
    return labResults.filter((r) => r.userId === user.id);
  }, [user]);
  const filteredResults = useMemo(() => {
    return userResults.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (typeFilter !== 'all' && r.testType !== typeFilter) return false;
      if (
      searchQuery &&
      !r.id.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !r.testType.toLowerCase().includes(searchQuery.toLowerCase()))

      return false;
      return true;
    });
  }, [userResults, statusFilter, typeFilter, searchQuery]);
  const testTypes = useMemo(
    () => [...new Set(userResults.map((r) => r.testType))],
    [userResults]
  );
  const chartData = useMemo(() => {
    const paramResults = userResults.
    filter((r) => r.results.some((p) => p.parameter === selectedParam)).
    sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).
    map((r) => {
      const param = r.results.find((p) => p.parameter === selectedParam);
      const val = param ? parseFloat(param.value) : 0;
      const ref = param?.referenceRange || '';
      const [low, high] = ref.split('-').map(Number);
      return {
        date: r.date,
        value: isNaN(val) ? 0 : val,
        low: isNaN(low) ? 0 : low,
        high: isNaN(high) ? 0 : high
      };
    });
    return paramResults;
  }, [userResults, selectedParam]);
  const allParams = useMemo(() => {
    const params = new Set<string>();
    userResults.forEach((r) =>
    r.results.forEach((p) => {
      if (!isNaN(parseFloat(p.value))) params.add(p.parameter);
    })
    );
    return [...params];
  }, [userResults]);
  const tabs: {
    id: DashboardTab;
    labelKey: string;
    icon: React.ReactNode;
  }[] = [
  {
    id: 'results',
    labelKey: 'dashboard.myResults',
    icon: <ClipboardListIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'history',
    labelKey: 'dashboard.history',
    icon: <HistoryIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'conclusions',
    labelKey: 'dashboard.doctorConclusion',
    icon: <FileTextIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'askDoctor',
    labelKey: 'dashboard.askDoctor',
    icon: <MessageSquareIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'feedback',
    labelKey: 'dashboard.feedback',
    icon: <StarIcon className="w-4.5 h-4.5" />
  }];

  if (!user) return null;
  const handleSendMessage = () => {
    if (
    !doctorMessage.subject ||
    !doctorMessage.message ||
    !doctorMessage.doctorId)

    return;
    setMessageSent(true);
    setTimeout(() => setMessageSent(false), 3000);
    setDoctorMessage({
      doctorId: '',
      subject: '',
      message: ''
    });
  };
  const handleSendFeedback = () => {
    if (!feedbackRating) return;
    setFeedbackSent(true);
    setTimeout(() => setFeedbackSent(false), 3000);
    setFeedbackRating(0);
    setFeedbackText('');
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
            <div className="w-10 h-10 rounded-full bg-navy-800 flex items-center justify-center flex-shrink-0">
              <UserIcon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {user.fullName}
              </p>
              <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-blue-100 text-blue-700">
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
              <ActivityIcon className="w-4 h-4 text-teal-600" />
              <span className="text-xs font-semibold text-teal-800">
                {language === 'uz' ?
                'Umumiy testlar' :
                language === 'ru' ?
                'Всего тестов' :
                'Total Tests'}
              </span>
            </div>
            <p className="text-2xl font-bold text-teal-700">
              {userResults.length}
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            {/* TAB: My Results */}
            {activeTab === 'results' &&
            <motion.div
              key="results"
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
                  {t('dashboard.myResults')}
                </h2>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 mb-5">
                  <div className="relative flex-1 min-w-[200px]">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('common.search') + '...'}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 focus:border-teal-400 bg-white" />

                  </div>
                  <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                  aria-label={t('common.status')}>

                    <option value="all">
                      {t('common.status')}:{' '}
                      {language === 'uz' ?
                    'Barchasi' :
                    language === 'ru' ?
                    'Все' :
                    'All'}
                    </option>
                    <option value="normal">{t('common.normal')}</option>
                    <option value="high">{t('common.high')}</option>
                    <option value="low">{t('common.low')}</option>
                  </select>
                  <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                  aria-label={
                  language === 'uz' ?
                  'Test turi' :
                  language === 'ru' ?
                  'Тип теста' :
                  'Test type'
                  }>

                    <option value="all">
                      {language === 'uz' ?
                    'Test turi: Barchasi' :
                    language === 'ru' ?
                    'Тип теста: Все' :
                    'Test type: All'}
                    </option>
                    {testTypes.map((type) =>
                  <option key={type} value={type}>
                        {type}
                      </option>
                  )}
                  </select>
                </div>

                {/* Results Table */}
                {filteredResults.length > 0 ?
              <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-gray-50 border-b border-gray-200">
                            <th className="text-left px-4 py-3 font-semibold text-gray-600">
                              {t('common.date')}
                            </th>
                            <th className="text-left px-4 py-3 font-semibold text-gray-600">
                              {language === 'uz' ?
                          'Test turi' :
                          language === 'ru' ?
                          'Тип теста' :
                          'Test Type'}
                            </th>
                            <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">
                              {language === 'uz' ?
                          'Laboratoriya' :
                          language === 'ru' ?
                          'Лаборатория' :
                          'Laboratory'}
                            </th>
                            <th className="text-left px-4 py-3 font-semibold text-gray-600">
                              {t('common.status')}
                            </th>
                            <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">
                              {language === 'uz' ?
                          'Shifokor' :
                          language === 'ru' ?
                          'Врач' :
                          'Doctor'}
                            </th>
                            <th className="text-right px-4 py-3 font-semibold text-gray-600">
                              {t('common.actions')}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredResults.map((result, idx) =>
                      <tr
                        key={result.id}
                        className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">

                              <td className="px-4 py-3 text-gray-600">
                                {result.date}
                              </td>
                              <td className="px-4 py-3 font-medium text-gray-800">
                                {result.testType}
                              </td>
                              <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">
                                {result.labName}
                              </td>
                              <td className="px-4 py-3">
                                <StatusBadge status={result.status} t={t} />
                              </td>
                              <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
                                {result.doctorName}
                              </td>
                              <td className="px-4 py-3 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                              onClick={() => setSelectedResult(result)}
                              className="p-1.5 rounded-lg text-teal-600 hover:bg-teal-50 transition-colors"
                              aria-label={
                              language === 'uz' ?
                              "Ko'rish" :
                              language === 'ru' ?
                              'Просмотр' :
                              'View'
                              }>

                                    <EyeIcon className="w-4 h-4" />
                                  </button>
                                  <button
                              onClick={() => alert('PDF downloading...')}
                              className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
                              aria-label="PDF">

                                    <DownloadIcon className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                      )}
                        </tbody>
                      </table>
                    </div>
                  </div> :

              <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                    <ClipboardListIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 font-medium">
                      {t('dashboard.noResults')}
                    </p>
                  </div>
              }
              </motion.div>
            }

            {/* TAB: Analysis History */}
            {activeTab === 'history' &&
            <motion.div
              key="history"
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
                  {t('dashboard.history')}
                </h2>

                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm mb-5">
                  <div className="flex flex-wrap items-center gap-3 mb-5">
                    <label className="text-sm font-medium text-gray-700">
                      {language === 'uz' ?
                    'Parametr:' :
                    language === 'ru' ?
                    'Параметр:' :
                    'Parameter:'}
                    </label>
                    <select
                    value={selectedParam}
                    onChange={(e) => setSelectedParam(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                      {allParams.map((p) =>
                    <option key={p} value={p}>
                          {p}
                        </option>
                    )}
                    </select>
                  </div>

                  {chartData.length > 1 ?
                <ResponsiveContainer width="100%" height={300}>
                      <AreaChart
                    data={chartData}
                    margin={{
                      top: 10,
                      right: 10,
                      left: 0,
                      bottom: 0
                    }}>

                        <defs>
                          <linearGradient
                        id="colorValue"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1">

                            <stop
                          offset="5%"
                          stopColor="#0d9488"
                          stopOpacity={0.15} />

                            <stop
                          offset="95%"
                          stopColor="#0d9488"
                          stopOpacity={0} />

                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                      dataKey="date"
                      tick={{
                        fontSize: 12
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
                      }}
                      labelStyle={{
                        fontWeight: 600
                      }} />

                        {chartData[0]?.high > 0 &&
                    <ReferenceLine
                      y={chartData[0].high}
                      stroke="#ef4444"
                      strokeDasharray="5 5"
                      label={{
                        value: 'Max',
                        position: 'right',
                        fontSize: 11,
                        fill: '#ef4444'
                      }} />

                    }
                        {chartData[0]?.low > 0 &&
                    <ReferenceLine
                      y={chartData[0].low}
                      stroke="#f59e0b"
                      strokeDasharray="5 5"
                      label={{
                        value: 'Min',
                        position: 'right',
                        fontSize: 11,
                        fill: '#f59e0b'
                      }} />

                    }
                        <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#0d9488"
                      strokeWidth={2.5}
                      fill="url(#colorValue)"
                      dot={{
                        r: 5,
                        fill: '#0d9488',
                        strokeWidth: 2,
                        stroke: '#fff'
                      }}
                      activeDot={{
                        r: 7
                      }} />

                      </AreaChart>
                    </ResponsiveContainer> :

                <div className="h-[300px] flex items-center justify-center text-gray-400 text-sm">
                      {language === 'uz' ?
                  'Grafik uchun kamida 2 ta natija kerak' :
                  language === 'ru' ?
                  'Для графика нужно минимум 2 результата' :
                  'At least 2 results needed for chart'}
                    </div>
                }
                </div>

                {/* Timeline */}
                <div className="space-y-3">
                  {userResults.
                sort(
                  (a, b) =>
                  new Date(b.date).getTime() - new Date(a.date).getTime()
                ).
                map((result) =>
                <div
                  key={result.id}
                  className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between gap-4 shadow-sm">

                        <div className="flex items-center gap-3 min-w-0">
                          <div
                      className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${result.status === 'normal' ? 'bg-emerald-500' : result.status === 'high' ? 'bg-red-500' : 'bg-amber-500'}`} />

                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-gray-800 truncate">
                              {result.testType}
                            </p>
                            <p className="text-xs text-gray-500">
                              {result.date} · {result.labName}
                            </p>
                          </div>
                        </div>
                        <button
                    onClick={() => setSelectedResult(result)}
                    className="text-xs font-medium text-teal-600 hover:text-teal-700 whitespace-nowrap">

                          {language === 'uz' ?
                    "Ko'rish" :
                    language === 'ru' ?
                    'Просмотр' :
                    'View'}
                        </button>
                      </div>
                )}
                </div>
              </motion.div>
            }

            {/* TAB: Doctor Conclusions */}
            {activeTab === 'conclusions' &&
            <motion.div
              key="conclusions"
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
                  {t('dashboard.doctorConclusion')}
                </h2>
                <div className="space-y-3">
                  {userResults.
                filter((r) => r.conclusion).
                map((result) =>
                <div
                  key={result.id}
                  className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">

                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">
                              {result.doctorName}
                            </p>
                            <p className="text-xs text-gray-500">
                              {result.date} · {result.testType}
                            </p>
                          </div>
                          <StatusBadge status={result.status} t={t} />
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {result.conclusion}
                          </p>
                        </div>
                      </div>
                )}
                  {userResults.filter((r) => r.conclusion).length === 0 &&
                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                      <FileTextIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">
                        {language === 'uz' ?
                    "Xulosalar yo'q" :
                    language === 'ru' ?
                    'Нет заключений' :
                    'No conclusions'}
                      </p>
                    </div>
                }
                </div>
              </motion.div>
            }

            {/* TAB: Ask Doctor */}
            {activeTab === 'askDoctor' &&
            <motion.div
              key="askDoctor"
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
                  {t('dashboard.askDoctor')}
                </h2>

                {messageSent &&
              <motion.div
                initial={{
                  opacity: 0,
                  y: -8
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                className="mb-5 flex items-center gap-2 p-3.5 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">

                    <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
                    {language === 'uz' ?
                'Xabar yuborildi!' :
                language === 'ru' ?
                'Сообщение отправлено!' :
                'Message sent!'}
                  </motion.div>
              }

                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm mb-5">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {language === 'uz' ?
                      'Shifokorni tanlang' :
                      language === 'ru' ?
                      'Выберите врача' :
                      'Select Doctor'}
                      </label>
                      <select
                      value={doctorMessage.doctorId}
                      onChange={(e) =>
                      setDoctorMessage((p) => ({
                        ...p,
                        doctorId: e.target.value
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
                        {doctors.map((d) =>
                      <option key={d.id} value={d.id}>
                            {d.name} —{' '}
                            {d.specialty[language as keyof typeof d.specialty]}
                          </option>
                      )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {language === 'uz' ?
                      'Mavzu' :
                      language === 'ru' ?
                      'Тема' :
                      'Subject'}
                      </label>
                      <input
                      type="text"
                      value={doctorMessage.subject}
                      onChange={(e) =>
                      setDoctorMessage((p) => ({
                        ...p,
                        subject: e.target.value
                      }))
                      }
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">
                        {language === 'uz' ?
                      'Xabar' :
                      language === 'ru' ?
                      'Сообщение' :
                      'Message'}
                      </label>
                      <textarea
                      value={doctorMessage.message}
                      onChange={(e) =>
                      setDoctorMessage((p) => ({
                        ...p,
                        message: e.target.value
                      }))
                      }
                      rows={4}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 resize-none" />

                    </div>
                    <button
                    onClick={handleSendMessage}
                    disabled={
                    !doctorMessage.doctorId ||
                    !doctorMessage.subject ||
                    !doctorMessage.message
                    }
                    className="flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-300 text-white font-semibold rounded-xl transition-colors text-sm">

                      <SendIcon className="w-4 h-4" />
                      {language === 'uz' ?
                    'Yuborish' :
                    language === 'ru' ?
                    'Отправить' :
                    'Send'}
                    </button>
                  </div>
                </div>

                {/* Mock previous messages */}
                <h3 className="text-sm font-semibold text-gray-700 mb-3">
                  {language === 'uz' ?
                'Oldingi xabarlar' :
                language === 'ru' ?
                'Предыдущие сообщения' :
                'Previous Messages'}
                </h3>
                <div className="space-y-3">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-800">
                        Dr. Aziza Karimova
                      </p>
                      <span className="text-xs text-gray-500">2026-02-05</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {language === 'uz' ?
                    'Xolesterin darajasi haqida savol' :
                    language === 'ru' ?
                    'Вопрос об уровне холестерина' :
                    'Question about cholesterol levels'}
                    </p>
                    <div className="bg-teal-50 rounded-lg p-3 mt-2">
                      <p className="text-xs font-semibold text-teal-700 mb-1">
                        {language === 'uz' ?
                      'Javob:' :
                      language === 'ru' ?
                      'Ответ:' :
                      'Reply:'}
                      </p>
                      <p className="text-sm text-teal-700">
                        {language === 'uz' ?
                      "Dietaga e'tibor bering va 3 oydan keyin qayta tahlil topshiring." :
                      language === 'ru' ?
                      'Обратите внимание на диету и сдайте повторный анализ через 3 месяца.' :
                      'Pay attention to your diet and retake the test in 3 months.'}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            }

            {/* TAB: Feedback */}
            {activeTab === 'feedback' &&
            <motion.div
              key="feedback"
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
                  {t('dashboard.feedback')}
                </h2>

                {feedbackSent &&
              <motion.div
                initial={{
                  opacity: 0,
                  y: -8
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                className="mb-5 flex items-center gap-2 p-3.5 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">

                    <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
                    {language === 'uz' ?
                'Fikringiz uchun rahmat!' :
                language === 'ru' ?
                'Спасибо за отзыв!' :
                'Thank you for your feedback!'}
                  </motion.div>
              }

                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {language === 'uz' ?
                    'Baholang' :
                    language === 'ru' ?
                    'Оцените' :
                    'Rate us'}
                    </label>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) =>
                    <button
                      key={star}
                      onClick={() => setFeedbackRating(star)}
                      className="p-1 transition-transform hover:scale-110"
                      aria-label={`${star} star${star > 1 ? 's' : ''}`}>

                          <StarIcon
                        className={`w-8 h-8 ${star <= feedbackRating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'} transition-colors`} />

                        </button>
                    )}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {language === 'uz' ?
                    'Izoh' :
                    language === 'ru' ?
                    'Комментарий' :
                    'Comment'}
                    </label>
                    <textarea
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    rows={4}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40 resize-none"
                    placeholder={
                    language === 'uz' ?
                    'Fikringizni yozing...' :
                    language === 'ru' ?
                    'Напишите ваш отзыв...' :
                    'Write your feedback...'
                    } />

                  </div>
                  <button
                  onClick={handleSendFeedback}
                  disabled={!feedbackRating}
                  className="flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-300 text-white font-semibold rounded-xl transition-colors text-sm">

                    <SendIcon className="w-4 h-4" />
                    {language === 'uz' ?
                  'Yuborish' :
                  language === 'ru' ?
                  'Отправить' :
                  'Submit'}
                  </button>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>

      {/* Result Detail Modal */}
      <AnimatePresence>
        {selectedResult &&
        <ResultDetailModal
          result={selectedResult}
          onClose={() => setSelectedResult(null)}
          language={language} />

        }
      </AnimatePresence>
    </main>);

}