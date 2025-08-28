import { Head, Link } from '@inertiajs/react';
import { AppShell } from '@/components/app-shell';


interface MonthlyReport {
    month: string;
    total: number;
    count: number;
}

interface Props {
    currentMonthRevenue: number;
    monthlyReports: MonthlyReport[];
    [key: string]: unknown;
}

export default function AdminReports({ currentMonthRevenue, monthlyReports }: Props) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const getMonthName = (monthStr: string) => {
        const date = new Date(monthStr + '-01');
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long' 
        });
    };

    const currentMonth = new Date().toISOString().slice(0, 7);
    const maxRevenue = Math.max(...monthlyReports.map(report => report.total), 1);

    return (
        <AppShell>
            <Head title="Financial Reports" />
            
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            📈 Financial Reports
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400">
                            View detailed revenue reports and analytics
                        </p>
                    </div>
                    <div className="flex space-x-3">
                        <Link
                            href={route('admin.export-revenue', { month: currentMonth })}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            📊 Export Current Month CSV
                        </Link>
                        <Link
                            href={route('admin.dashboard')}
                            className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                        >
                            ← Back to Dashboard
                        </Link>
                    </div>
                </div>

                {/* Current Month Summary */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold mb-2">
                                💰 Current Month Revenue
                            </h2>
                            <p className="text-3xl font-bold">
                                {formatCurrency(currentMonthRevenue)}
                            </p>
                            <p className="text-blue-100 mt-1">
                                {new Date().toLocaleDateString('en-US', { 
                                    year: 'numeric', 
                                    month: 'long' 
                                })}
                            </p>
                        </div>
                        <div className="text-6xl opacity-20">
                            📈
                        </div>
                    </div>
                </div>

                {/* Monthly Reports Table */}
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            📊 Monthly Revenue Breakdown (Last 12 Months)
                        </h2>
                    </div>
                    
                    {monthlyReports.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">📈</div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                                No revenue data yet
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Revenue reports will appear here once payments are confirmed
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-900">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Month
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Revenue
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Transactions
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Average
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Visual
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                    {monthlyReports.map((report) => (
                                        <tr key={report.month} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                    {getMonthName(report.month)}
                                                </div>
                                                <div className="text-sm text-gray-500 dark:text-gray-400">
                                                    {report.month}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-lg font-semibold text-gray-900 dark:text-white">
                                                    {formatCurrency(report.total)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900 dark:text-white">
                                                    {report.count} payments
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900 dark:text-white">
                                                    {report.count > 0 ? formatCurrency(report.total / report.count) : '-'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                    <div 
                                                        className="bg-blue-600 h-2 rounded-full"
                                                        style={{ width: `${(report.total / maxRevenue) * 100}%` }}
                                                    />
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <Link
                                                    href={route('admin.export-revenue', { month: report.month })}
                                                    className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                                                >
                                                    Export CSV
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Summary Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">💰</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Total Revenue
                                </div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">
                                    {formatCurrency(monthlyReports.reduce((sum, report) => sum + report.total, 0))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">📊</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Total Transactions
                                </div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">
                                    {monthlyReports.reduce((sum, report) => sum + report.count, 0)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">📈</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Average Monthly
                                </div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">
                                    {monthlyReports.length > 0 
                                        ? formatCurrency(monthlyReports.reduce((sum, report) => sum + report.total, 0) / monthlyReports.length)
                                        : formatCurrency(0)
                                    }
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <span className="text-3xl">🏆</span>
                            </div>
                            <div className="ml-4">
                                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                    Best Month
                                </div>
                                <div className="text-xl font-bold text-gray-900 dark:text-white">
                                    {monthlyReports.length > 0 
                                        ? formatCurrency(Math.max(...monthlyReports.map(r => r.total)))
                                        : formatCurrency(0)
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppShell>
    );
}