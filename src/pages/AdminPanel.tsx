import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UsersIcon,
  ShieldIcon,
  BuildingIcon,
  BarChart3Icon,
  ScrollTextIcon,
  ServerIcon,
  SearchIcon,
  XIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  UserIcon,
  StethoscopeIcon,
  ShieldCheckIcon,
  CpuIcon,
  HardDriveIcon,
  MemoryStickIcon,
  ClockIcon,
  WifiIcon,
  DatabaseIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  MinusIcon,
  ActivityIcon } from
'lucide-react';
import {
  AreaChart,
  Area,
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
import {
  mockUsers,
  labResults,
  auditLog,
  stats,
  MockUser,
  AuditEntry } from
'../data/mockData';
type AdminTab =
'users' |
'roles' |
'laboratories' |
'statistics' |
'auditLog' |
'monitoring';
export function AdminPanel() {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('users');
  const [userSearch, setUserSearch] = useState('');
  const [showSuccess, setShowSuccess] = useState('');
  const [editingUser, setEditingUser] = useState<MockUser | null>(null);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(
    null
  );
  const [auditFilter, setAuditFilter] = useState('all');
  const [addLabModal, setAddLabModal] = useState(false);
  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') navigate('/login');
  }, [isAuthenticated, user, navigate]);
  const filteredUsers = useMemo(() => {
    if (!userSearch) return mockUsers;
    const q = userSearch.toLowerCase();
    return mockUsers.filter(
      (u) =>
      u.fullName.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    );
  }, [userSearch]);
  const laboratories = useMemo(() => {
    const labMap = new Map<string, number>();
    labResults.forEach((r) => {
      labMap.set(r.labName, (labMap.get(r.labName) || 0) + 1);
    });
    return [...labMap.entries()].map(([name, count]) => ({
      name,
      count,
      status: 'active' as const
    }));
  }, []);
  const filteredAudit = useMemo(() => {
    if (auditFilter === 'all') return auditLog;
    return auditLog.filter((a) => a.action === auditFilter);
  }, [auditFilter]);
  const roleStats = useMemo(() => {
    const counts = {
      user: 0,
      doctor: 0,
      admin: 0
    };
    mockUsers.forEach((u) => {
      counts[u.role]++;
    });
    return [
    {
      name: t('role.user'),
      value: counts.user,
      color: '#3b82f6'
    },
    {
      name: t('role.doctor'),
      value: counts.doctor,
      color: '#0d9488'
    },
    {
      name: t('role.admin'),
      value: counts.admin,
      color: '#ef4444'
    }];

  }, [t]);
  const monthlyTests = useMemo(() => {
    return [
    {
      month: 'Jul',
      tests: 1800
    },
    {
      month: 'Aug',
      tests: 2200
    },
    {
      month: 'Sep',
      tests: 2600
    },
    {
      month: 'Oct',
      tests: 3100
    },
    {
      month: 'Nov',
      tests: 2800
    }];

  }, []);
  const regionTests = useMemo(() => {
    return [
    {
      name: 'Toshkent',
      value: 4500
    },
    {
      name: 'Samarqand',
      value: 1800
    },
    {
      name: "Farg'ona",
      value: 1500
    },
    {
      name: 'Buxoro',
      value: 1200
    },
    {
      name: 'Namangan',
      value: 900
    },
    {
      name: 'Andijon',
      value: 850
    }];

  }, []);
  const auditActions = useMemo(
    () => [...new Set(auditLog.map((a) => a.action))],
    []
  );
  const tabs: {
    id: AdminTab;
    labelKey: string;
    icon: React.ReactNode;
  }[] = [
  {
    id: 'users',
    labelKey: 'admin.users',
    icon: <UsersIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'roles',
    labelKey: 'admin.roles',
    icon: <ShieldIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'laboratories',
    labelKey: 'admin.laboratories',
    icon: <BuildingIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'statistics',
    labelKey: 'admin.statistics',
    icon: <BarChart3Icon className="w-4.5 h-4.5" />
  },
  {
    id: 'auditLog',
    labelKey: 'admin.auditLog',
    icon: <ScrollTextIcon className="w-4.5 h-4.5" />
  },
  {
    id: 'monitoring',
    labelKey: 'admin.monitoring',
    icon: <ServerIcon className="w-4.5 h-4.5" />
  }];

  if (!user) return null;
  const showSuccessMsg = (msg: string) => {
    setShowSuccess(msg);
    setTimeout(() => setShowSuccess(''), 3000);
  };
  const actionColors: Record<string, string> = {
    LOGIN: 'bg-blue-50 text-blue-700 border-blue-200',
    ADD_RESULT: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    VIEW_RESULT: 'bg-gray-100 text-gray-700 border-gray-200',
    DOWNLOAD_PDF: 'bg-purple-50 text-purple-700 border-purple-200',
    ADD_LAB: 'bg-teal-50 text-teal-700 border-teal-200',
    UPDATE_USER: 'bg-amber-50 text-amber-700 border-amber-200',
    WRITE_CONCLUSION: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    REGISTER: 'bg-green-50 text-green-700 border-green-200',
    SYSTEM_BACKUP: 'bg-slate-100 text-slate-700 border-slate-200',
    DELETE_USER: 'bg-red-50 text-red-700 border-red-200'
  };
  const roleBadgeColors: Record<string, string> = {
    admin: 'bg-red-50 text-red-700 border-red-200',
    doctor: 'bg-teal-50 text-teal-700 border-teal-200',
    user: 'bg-blue-50 text-blue-700 border-blue-200'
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
            <div className="w-10 h-10 rounded-full bg-red-700 flex items-center justify-center flex-shrink-0">
              <ShieldIcon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {user.fullName}
              </p>
              <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-red-100 text-red-700">
                {t('role.admin')}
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

          <div className="mt-4 p-3 bg-red-50 rounded-xl border border-red-100">
            <div className="flex items-center gap-2 mb-1">
              <ServerIcon className="w-4 h-4 text-red-600" />
              <span className="text-xs font-semibold text-red-800">
                {language === 'uz' ?
                'Tizim holati' :
                language === 'ru' ?
                'Состояние системы' :
                'System Status'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-emerald-700 font-medium">
                {language === 'uz' ?
                'Barcha tizimlar ishlayapti' :
                language === 'ru' ?
                'Все системы работают' :
                'All Systems Operational'}
              </span>
            </div>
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
            className="mb-5 flex items-center gap-2 p-3.5 bg-green-50 border border-green-200 rounded-xl text-sm text-green-700">

              <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
              {showSuccess}
            </motion.div>
          }

          <AnimatePresence mode="wait">
            {/* TAB: Users */}
            {activeTab === 'users' &&
            <motion.div
              key="users"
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

                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-gray-900">
                    {t('admin.users')}
                  </h2>
                  <button
                  onClick={() => setShowAddUser(true)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-xl transition-colors">

                    <PlusIcon className="w-4 h-4" />
                    {language === 'uz' ?
                  "Qo'shish" :
                  language === 'ru' ?
                  'Добавить' :
                  'Add User'}
                  </button>
                </div>

                <div className="relative mb-5">
                  <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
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
                          'Rol' :
                          language === 'ru' ?
                          'Роль' :
                          'Role'}
                          </th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">
                            {language === 'uz' ?
                          'Pasport' :
                          language === 'ru' ?
                          'Паспорт' :
                          'Passport'}
                          </th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">
                            {t('common.date')}
                          </th>
                          <th className="text-right px-4 py-3 font-semibold text-gray-600">
                            {t('common.actions')}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredUsers.map((u) =>
                      <tr
                        key={u.id}
                        className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">

                            <td className="px-4 py-3 font-medium text-gray-800">
                              {u.fullName}
                            </td>
                            <td className="px-4 py-3 text-gray-600 hidden sm:table-cell">
                              {u.email}
                            </td>
                            <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
                              {u.phone}
                            </td>
                            <td className="px-4 py-3">
                              <span
                            className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full border ${roleBadgeColors[u.role]}`}>

                                {t(`role.${u.role}`)}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-600 font-mono text-xs hidden lg:table-cell">
                              {u.passport}
                            </td>
                            <td className="px-4 py-3 text-gray-600 hidden md:table-cell">
                              {u.createdAt}
                            </td>
                            <td className="px-4 py-3 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <button
                              onClick={() => setEditingUser(u)}
                              className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 transition-colors"
                              aria-label={t('common.edit')}>

                                  <PencilIcon className="w-3.5 h-3.5" />
                                </button>
                                <button
                              onClick={() => setShowDeleteConfirm(u.id)}
                              className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                              aria-label={t('common.delete')}>

                                  <TrashIcon className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                      )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Edit User Modal */}
                <AnimatePresence>
                  {editingUser &&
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
                    onClick={() => setEditingUser(null)} />

                      <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.95
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.95
                    }}
                    className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 z-10">

                        <div className="flex items-center justify-between mb-5">
                          <h3 className="text-lg font-bold text-gray-900">
                            {t('common.edit')}
                          </h3>
                          <button
                        onClick={() => setEditingUser(null)}
                        className="p-2 rounded-lg hover:bg-gray-100">

                            <XIcon className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              {language === 'uz' ?
                          'Ism' :
                          language === 'ru' ?
                          'Имя' :
                          'Name'}
                            </label>
                            <input
                          type="text"
                          defaultValue={editingUser.fullName}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Email
                            </label>
                            <input
                          type="email"
                          defaultValue={editingUser.email}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              {language === 'uz' ?
                          'Rol' :
                          language === 'ru' ?
                          'Роль' :
                          'Role'}
                            </label>
                            <select
                          defaultValue={editingUser.role}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                              <option value="user">{t('role.user')}</option>
                              <option value="doctor">{t('role.doctor')}</option>
                              <option value="admin">{t('role.admin')}</option>
                            </select>
                          </div>
                        </div>
                        <div className="flex gap-3 mt-5">
                          <button
                        onClick={() => {
                          setEditingUser(null);
                          showSuccessMsg(
                            language === 'uz' ?
                            'Saqlandi!' :
                            language === 'ru' ?
                            'Сохранено!' :
                            'Saved!'
                          );
                        }}
                        className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-colors">

                            {t('common.save')}
                          </button>
                          <button
                        onClick={() => setEditingUser(null)}
                        className="px-6 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">

                            {t('common.cancel')}
                          </button>
                        </div>
                      </motion.div>
                    </div>
                }
                </AnimatePresence>

                {/* Delete Confirm Modal */}
                <AnimatePresence>
                  {showDeleteConfirm &&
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
                    onClick={() => setShowDeleteConfirm(null)} />

                      <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.95
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.95
                    }}
                    className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 z-10 text-center">

                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                          <AlertTriangleIcon className="w-6 h-6 text-red-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                          {language === 'uz' ?
                      "O'chirishni tasdiqlang" :
                      language === 'ru' ?
                      'Подтвердите удаление' :
                      'Confirm Delete'}
                        </h3>
                        <p className="text-sm text-gray-500 mb-5">
                          {language === 'uz' ?
                      "Bu amalni qaytarib bo'lmaydi" :
                      language === 'ru' ?
                      'Это действие нельзя отменить' :
                      'This action cannot be undone'}
                        </p>
                        <div className="flex gap-3">
                          <button
                        onClick={() => setShowDeleteConfirm(null)}
                        className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">

                            {t('common.cancel')}
                          </button>
                          <button
                        onClick={() => {
                          setShowDeleteConfirm(null);
                          showSuccessMsg(
                            language === 'uz' ?
                            "O'chirildi!" :
                            language === 'ru' ?
                            'Удалено!' :
                            'Deleted!'
                          );
                        }}
                        className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl text-sm transition-colors">

                            {t('common.delete')}
                          </button>
                        </div>
                      </motion.div>
                    </div>
                }
                </AnimatePresence>

                {/* Add User Modal */}
                <AnimatePresence>
                  {showAddUser &&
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
                    onClick={() => setShowAddUser(false)} />

                      <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.95
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.95
                    }}
                    className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 z-10">

                        <div className="flex items-center justify-between mb-5">
                          <h3 className="text-lg font-bold text-gray-900">
                            {language === 'uz' ?
                        "Foydalanuvchi qo'shish" :
                        language === 'ru' ?
                        'Добавить пользователя' :
                        'Add User'}
                          </h3>
                          <button
                        onClick={() => setShowAddUser(false)}
                        className="p-2 rounded-lg hover:bg-gray-100">

                            <XIcon className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="space-y-3">
                          <input
                        type="text"
                        placeholder={
                        language === 'uz' ?
                        "To'liq ism" :
                        language === 'ru' ?
                        'Полное имя' :
                        'Full Name'
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                          <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                          <input
                        type="tel"
                        placeholder={
                        language === 'uz' ?
                        'Telefon' :
                        language === 'ru' ?
                        'Телефон' :
                        'Phone'
                        }
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/40" />

                          <select className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40">
                            <option value="user">{t('role.user')}</option>
                            <option value="doctor">{t('role.doctor')}</option>
                            <option value="admin">{t('role.admin')}</option>
                          </select>
                        </div>
                        <div className="flex gap-3 mt-5">
                          <button
                        onClick={() => {
                          setShowAddUser(false);
                          showSuccessMsg(
                            language === 'uz' ?
                            "Qo'shildi!" :
                            language === 'ru' ?
                            'Добавлено!' :
                            'Added!'
                          );
                        }}
                        className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-sm transition-colors">

                            {language === 'uz' ?
                        "Qo'shish" :
                        language === 'ru' ?
                        'Добавить' :
                        'Add'}
                          </button>
                          <button
                        onClick={() => setShowAddUser(false)}
                        className="px-6 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">

                            {t('common.cancel')}
                          </button>
                        </div>
                      </motion.div>
                    </div>
                }
                </AnimatePresence>
              </motion.div>
            }

            {/* TAB: Roles */}
            {activeTab === 'roles' &&
            <motion.div
              key="roles"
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
                  {t('admin.roles')}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                        <UserIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">
                          {t('role.user')}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {mockUsers.filter((u) => u.role === 'user').length}{' '}
                          {language === 'uz' ?
                        'foydalanuvchi' :
                        language === 'ru' ?
                        'пользователей' :
                        'users'}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {language === 'uz' ?
                    "Oddiy foydalanuvchi — natijalarni ko'rish, PDF yuklab olish" :
                    language === 'ru' ?
                    'Обычный пользователь — просмотр результатов, скачивание PDF' :
                    'Regular user — view results, download PDFs'}
                    </p>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      "Natijalarni ko'rish" :
                      language === 'ru' ?
                      'Просмотр результатов' :
                      'View results'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'PDF yuklab olish' :
                      language === 'ru' ?
                      'Скачивание PDF' :
                      'Download PDF'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Shifokorga savol' :
                      language === 'ru' ?
                      'Вопрос врачу' :
                      'Ask doctor'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Fikr bildirish' :
                      language === 'ru' ?
                      'Оставить отзыв' :
                      'Leave feedback'}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
                        <StethoscopeIcon className="w-5 h-5 text-teal-600" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">
                          {t('role.doctor')}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {mockUsers.filter((u) => u.role === 'doctor').length}{' '}
                          {language === 'uz' ?
                        'shifokor' :
                        language === 'ru' ?
                        'врачей' :
                        'doctors'}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {language === 'uz' ?
                    "Shifokor — bemorlarni boshqarish, natija qo'shish, xulosa yozish" :
                    language === 'ru' ?
                    'Врач — управление пациентами, добавление результатов, заключения' :
                    'Doctor — manage patients, add results, write conclusions'}
                    </p>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      "Bemorlarni ko'rish" :
                      language === 'ru' ?
                      'Просмотр пациентов' :
                      'View patients'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      "Analiz qo'shish" :
                      language === 'ru' ?
                      'Добавление анализов' :
                      'Add analysis'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Xulosa yozish' :
                      language === 'ru' ?
                      'Написание заключений' :
                      'Write conclusions'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'PDF generatsiya' :
                      language === 'ru' ?
                      'Генерация PDF' :
                      'Generate PDF'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Statistika' :
                      language === 'ru' ?
                      'Статистика' :
                      'Statistics'}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                        <ShieldCheckIcon className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">
                          {t('role.admin')}
                        </h3>
                        <p className="text-xs text-gray-500">
                          {mockUsers.filter((u) => u.role === 'admin').length}{' '}
                          {language === 'uz' ?
                        'admin' :
                        language === 'ru' ?
                        'админов' :
                        'admins'}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {language === 'uz' ?
                    "Administrator — to'liq boshqaruv, foydalanuvchilar, tizim monitoring" :
                    language === 'ru' ?
                    'Администратор — полное управление, пользователи, мониторинг' :
                    'Administrator — full control, users, system monitoring'}
                    </p>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Barcha huquqlar' :
                      language === 'ru' ?
                      'Все права' :
                      'All permissions'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Foydalanuvchilarni boshqarish' :
                      language === 'ru' ?
                      'Управление пользователями' :
                      'Manage users'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Audit log' :
                      language === 'ru' ?
                      'Журнал аудита' :
                      'Audit log'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Server monitoring' :
                      language === 'ru' ?
                      'Мониторинг сервера' :
                      'Server monitoring'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                        {language === 'uz' ?
                      'Laboratoriyalar boshqaruvi' :
                      language === 'ru' ?
                      'Управление лабораториями' :
                      'Manage laboratories'}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            }

            {/* TAB: Laboratories */}
            {activeTab === 'laboratories' &&
            <motion.div
              key="laboratories"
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

                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-gray-900">
                    {t('admin.laboratories')}
                  </h2>
                  <button
                  onClick={() =>
                  showSuccessMsg(
                    language === 'uz' ?
                    "Laboratoriya qo'shildi!" :
                    language === 'ru' ?
                    'Лаборатория добавлена!' :
                    'Laboratory added!'
                  )
                  }
                  className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-xl transition-colors">

                    <PlusIcon className="w-4 h-4" />
                    {language === 'uz' ?
                  "Qo'shish" :
                  language === 'ru' ?
                  'Добавить' :
                  'Add Lab'}
                  </button>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">
                            {language === 'uz' ?
                          'Nomi' :
                          language === 'ru' ?
                          'Название' :
                          'Name'}
                          </th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">
                            {language === 'uz' ?
                          'Testlar soni' :
                          language === 'ru' ?
                          'Кол-во тестов' :
                          'Tests Count'}
                          </th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">
                            {t('common.status')}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {laboratories.map((lab, idx) =>
                      <tr
                        key={idx}
                        className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">

                            <td className="px-4 py-3 font-medium text-gray-800">
                              {lab.name}
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center px-2 py-0.5 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                                {lab.count}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full border border-emerald-200">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                {language === 'uz' ?
                            'Faol' :
                            language === 'ru' ?
                            'Активна' :
                            'Active'}
                              </span>
                            </td>
                          </tr>
                      )}
                      </tbody>
                    </table>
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
                  {t('admin.statistics')}
                </h2>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center mb-2">
                      <UsersIcon className="w-4 h-4 text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.totalUsers.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">
                      {t('stats.totalUsers')}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center mb-2">
                      <ActivityIcon className="w-4 h-4 text-teal-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.dailyTests.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">
                      {t('stats.dailyTests')}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center mb-2">
                      <BuildingIcon className="w-4 h-4 text-purple-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.laboratories}
                    </p>
                    <p className="text-xs text-gray-500">
                      {t('stats.laboratories')}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center mb-2">
                      <DatabaseIcon className="w-4 h-4 text-amber-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.regions}
                    </p>
                    <p className="text-xs text-gray-500">
                      {t('stats.regions')}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">
                      {language === 'uz' ?
                    'Oylik testlar' :
                    language === 'ru' ?
                    'Тесты по месяцам' :
                    'Monthly Tests'}
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <AreaChart data={monthlyTests}>
                        <defs>
                          <linearGradient
                          id="colorTests"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1">

                            <stop
                            offset="5%"
                            stopColor="#0d9488"
                            stopOpacity={0.2} />

                            <stop
                            offset="95%"
                            stopColor="#0d9488"
                            stopOpacity={0} />

                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                        dataKey="month"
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
                        }} />

                        <Area
                        type="monotone"
                        dataKey="tests"
                        stroke="#0d9488"
                        strokeWidth={2.5}
                        fill="url(#colorTests)"
                        dot={{
                          r: 4,
                          fill: '#0d9488',
                          strokeWidth: 2,
                          stroke: '#fff'
                        }} />

                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                    <h3 className="text-sm font-semibold text-gray-800 mb-4">
                      {language === 'uz' ?
                    "Viloyatlar bo'yicha" :
                    language === 'ru' ?
                    'По регионам' :
                    'By Region'}
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={regionTests} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                        type="number"
                        tick={{
                          fontSize: 12
                        }}
                        stroke="#9ca3af" />

                        <YAxis
                        dataKey="name"
                        type="category"
                        tick={{
                          fontSize: 11
                        }}
                        stroke="#9ca3af"
                        width={80} />

                        <Tooltip
                        contentStyle={{
                          borderRadius: '12px',
                          border: '1px solid #e5e7eb',
                          fontSize: '13px'
                        }} />

                        <Bar
                        dataKey="value"
                        fill="#0f2b46"
                        radius={[0, 6, 6, 0]} />

                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-800 mb-4">
                    {language === 'uz' ?
                  "Rollar bo'yicha" :
                  language === 'ru' ?
                  'По ролям' :
                  'By Role'}
                  </h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                      data={roleStats}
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

                        {roleStats.map((entry, index) =>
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
              </motion.div>
            }

            {/* TAB: Audit Log */}
            {activeTab === 'auditLog' &&
            <motion.div
              key="auditLog"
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
                  {t('admin.auditLog')}
                </h2>

                <div className="flex flex-wrap gap-3 mb-5">
                  <select
                  value={auditFilter}
                  onChange={(e) => setAuditFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/40">

                    <option value="all">
                      {language === 'uz' ?
                    'Barcha amallar' :
                    language === 'ru' ?
                    'Все действия' :
                    'All Actions'}
                    </option>
                    {auditActions.map((a) =>
                  <option key={a} value={a}>
                        {a}
                      </option>
                  )}
                  </select>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">
                            {language === 'uz' ?
                          'Vaqt' :
                          language === 'ru' ?
                          'Время' :
                          'Time'}
                          </th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">
                            {language === 'uz' ?
                          'Foydalanuvchi' :
                          language === 'ru' ?
                          'Пользователь' :
                          'User'}
                          </th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600">
                            {language === 'uz' ?
                          'Amal' :
                          language === 'ru' ?
                          'Действие' :
                          'Action'}
                          </th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">
                            {language === 'uz' ?
                          'Tafsilotlar' :
                          language === 'ru' ?
                          'Детали' :
                          'Details'}
                          </th>
                          <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">
                            IP
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAudit.map((entry) =>
                      <tr
                        key={entry.id}
                        className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">

                            <td className="px-4 py-3 text-gray-600 text-xs font-mono whitespace-nowrap">
                              {entry.timestamp}
                            </td>
                            <td className="px-4 py-3 font-medium text-gray-800">
                              {entry.userName}
                            </td>
                            <td className="px-4 py-3">
                              <span
                            className={`inline-flex items-center px-2 py-0.5 text-xs font-semibold rounded-full border ${actionColors[entry.action] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>

                                {entry.action}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-gray-600 text-xs hidden sm:table-cell max-w-[200px] truncate">
                              {entry.details}
                            </td>
                            <td className="px-4 py-3 text-gray-500 font-mono text-xs hidden md:table-cell">
                              {entry.ip}
                            </td>
                          </tr>
                      )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            }

            {/* TAB: Server Monitoring */}
            {activeTab === 'monitoring' &&
            <motion.div
              key="monitoring"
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
                  {t('admin.monitoring')}
                </h2>

                {/* System Status */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm mb-5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <h3 className="text-base font-semibold text-gray-900">
                      {language === 'uz' ?
                    'Barcha tizimlar ishlayapti' :
                    language === 'ru' ?
                    'Все системы работают' :
                    'All Systems Operational'}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-500">
                    Uptime: 99.97% |{' '}
                    {language === 'uz' ?
                  "So'nggi tekshiruv" :
                  language === 'ru' ?
                  'Последняя проверка' :
                  'Last check'}
                    : 2{' '}
                    {language === 'uz' ?
                  'daqiqa oldin' :
                  language === 'ru' ?
                  'минуты назад' :
                  'minutes ago'}
                  </p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <CpuIcon className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-gray-700">
                        CPU
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-2">67%</p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{
                        width: '67%'
                      }} />

                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <HardDriveIcon className="w-4 h-4 text-teal-600" />
                      <span className="text-sm font-medium text-gray-700">
                        Memory
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-2">
                      4.2 / 8 GB
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                      className="bg-teal-500 h-2 rounded-full transition-all"
                      style={{
                        width: '52%'
                      }} />

                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <DatabaseIcon className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-medium text-gray-700">
                        Disk
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-2">
                      120 / 500 GB
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                      className="bg-purple-500 h-2 rounded-full transition-all"
                      style={{
                        width: '24%'
                      }} />

                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <WifiIcon className="w-4 h-4 text-emerald-600" />
                      <span className="text-sm font-medium text-gray-700">
                        Uptime
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-2">
                      99.97%
                    </p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                      className="bg-emerald-500 h-2 rounded-full transition-all"
                      style={{
                        width: '99.97%'
                      }} />

                    </div>
                  </div>
                </div>

                {/* Recent Alerts */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm mb-5">
                  <h3 className="text-sm font-semibold text-gray-800 mb-4">
                    {language === 'uz' ?
                  "So'nggi ogohlantirishlar" :
                  language === 'ru' ?
                  'Последние предупреждения' :
                  'Recent Alerts'}
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
                      <AlertTriangleIcon className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-amber-800">
                          {language === 'uz' ?
                        'CPU yuklama yuqori' :
                        language === 'ru' ?
                        'Высокая нагрузка CPU' :
                        'High CPU Load'}
                        </p>
                        <p className="text-xs text-amber-600">
                          2026-02-12 14:30 — CPU 85% ga yetdi
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                      <DatabaseIcon className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-blue-800">
                          {language === 'uz' ?
                        'Zaxira nusxa yaratildi' :
                        language === 'ru' ?
                        'Создана резервная копия' :
                        'Backup Created'}
                        </p>
                        <p className="text-xs text-blue-600">
                          2026-02-12 03:00 —{' '}
                          {language === 'uz' ?
                        'Avtomatik zaxira' :
                        language === 'ru' ?
                        'Автоматическое резервирование' :
                        'Automatic backup'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                      <CheckCircleIcon className="w-4 h-4 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-emerald-800">
                          {language === 'uz' ?
                        'SSL sertifikat yangilandi' :
                        language === 'ru' ?
                        'SSL сертификат обновлён' :
                        'SSL Certificate Renewed'}
                        </p>
                        <p className="text-xs text-emerald-600">
                          2026-02-11 10:00 —{' '}
                          {language === 'uz' ?
                        'Amal qilish muddati: 2027-02-11' :
                        language === 'ru' ?
                        'Срок действия: 2027-02-11' :
                        'Valid until: 2027-02-11'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Last Backup */}
                <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-800 mb-3">
                    {language === 'uz' ?
                  "So'nggi zaxira nusxa" :
                  language === 'ru' ?
                  'Последняя резервная копия' :
                  'Last Backup'}
                  </h3>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                      <DatabaseIcon className="w-6 h-6 text-slate-600" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        2026-02-12 03:00:00
                      </p>
                      <p className="text-xs text-gray-500">
                        {language === 'uz' ?
                      'Hajmi: 2.4 GB · Status: Muvaffaqiyatli' :
                      language === 'ru' ?
                      'Размер: 2.4 ГБ · Статус: Успешно' :
                      'Size: 2.4 GB · Status: Successful'}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </div>
      </div>
    </main>);

}