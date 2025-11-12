'use client';

import { useState, useEffect } from 'react';
import { Search, ChevronDown, HelpCircle, MoreHorizontal, AlertCircle, Github, ExternalLink, Code, Database, ChevronUp, Check, X, Info, Server, Table } from 'lucide-react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

// Fallback sample data for the chart
const fallbackChartData = [
  { year: 'Year 1', capitalCall: -15, distribution: 0, netValue: -15 },
  { year: 'Year 2', capitalCall: -18, distribution: 0, netValue: -20 },
  { year: 'Year 3', capitalCall: -12, distribution: 0, netValue: -25 },
  { year: 'Year 4', capitalCall: -10, distribution: 0, netValue: -28 },
  { year: 'Year 5', capitalCall: 0, distribution: 5, netValue: -25 },
  { year: 'Year 6', capitalCall: 0, distribution: 10, netValue: -20 },
  { year: 'Year 7', capitalCall: 0, distribution: 15, netValue: -10 },
  { year: 'Year 8', capitalCall: 0, distribution: 18, netValue: 0 },
  { year: 'Year 9', capitalCall: 0, distribution: 20, netValue: 15 },
  { year: 'Year 10', capitalCall: 0, distribution: 22, netValue: 30 },
  { year: 'Year 11', capitalCall: 0, distribution: 18, netValue: 42 },
  { year: 'Year 12', capitalCall: 0, distribution: 15, netValue: 52 },
  { year: 'Year 13', capitalCall: 0, distribution: 12, netValue: 60 },
  { year: 'Year 14', capitalCall: 0, distribution: 5, netValue: 62 },
  { year: 'Year 15', capitalCall: 0, distribution: 3, netValue: 63 },
];

// Fallback capital call data
const fallbackCapitalCallData = [
  { year: 'Y1', value: '15 %' },
  { year: 'Y2', value: '18.9 %' },
  { year: 'Y3', value: '18.21 %' },
  { year: 'Y4', value: '13.89 %' },
  { year: 'Y5', value: '10.15 %' },
  { year: 'Y6', value: '3.86 %' },
  { year: 'Y7', value: '1.41 %' },
  { year: 'Y8', value: '1.50 %' },
  { year: 'Y9', value: '1.82 %' },
  { year: 'Y10', value: '0.41 %' },
  { year: 'Y11', value: '0.85 %' },
  { year: 'Y12', value: '0.77 %' },
  { year: 'Y13', value: '0.12 %' },
  { year: 'Y14', value: '0.63 %' },
  { year: 'Y15', value: '0 %' },
];

// Fallback distribution data
const fallbackDistributionData = [
  { year: 'Y1', value: '0 %' },
  { year: 'Y2', value: '0 %' },
  { year: 'Y3', value: '1.97 %' },
  { year: 'Y4', value: '4.49 %' },
  { year: 'Y5', value: '11.58 %' },
  { year: 'Y6', value: '10.77 %' },
  { year: 'Y7', value: '10.7 %' },
  { year: 'Y8', value: '18.85 %' },
  { year: 'Y9', value: '23.02 %' },
  { year: 'Y10', value: '26.1 %' },
  { year: 'Y11', value: '23.02 %' },
  { year: 'Y12', value: '16.47 %' },
  { year: 'Y13', value: '13.53 %' },
  { year: 'Y14', value: '6.74 %' },
  { year: 'Y15', value: '4.85 %' },
];

export default function Home() {
  const [scenarioName, setScenarioName] = useState('Buyout');
  const [cashFlowBehavior, setCashFlowBehavior] = useState('Dynamic');
  const [assetClass, setAssetClass] = useState('Private Equity');
  const [size, setSize] = useState('All');
  const [vintageYear, setVintageYear] = useState('All');
  const [region, setRegion] = useState('All');
  const [percentile, setPercentile] = useState('50th Percentile');
  const [strategy, setStrategy] = useState('Buyout');

  // Data from database
  const [chartData, setChartData] = useState(fallbackChartData);
  const [capitalCallData, setCapitalCallData] = useState(fallbackCapitalCallData);
  const [distributionData, setDistributionData] = useState(fallbackDistributionData);
  const [expectedMoic, setExpectedMoic] = useState(1.86);
  const [expectedIrr, setExpectedIrr] = useState(11.66);
  const [sampleSize, setSampleSize] = useState(1150);

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [usingDatabase, setUsingDatabase] = useState(false);

  // GitHub integration states
  const [githubInfo, setGithubInfo] = useState<any>(null);
  const [showGithubModal, setShowGithubModal] = useState(false);

  // Database diagnostics states
  const [dbDiagnostics, setDbDiagnostics] = useState<any>(null);
  const [showDbPanel, setShowDbPanel] = useState(false);

  // Fetch data from API
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/api/projections?scenario=buyout');
        const result = await response.json();

        if (result.success && result.data) {
          setUsingDatabase(true);

          // Transform chart data from database format
          if (result.data.chartData && result.data.chartData.length > 0) {
            const transformedChartData = result.data.chartData.map((row: any) => ({
              year: row.year_label,
              capitalCall: parseFloat(row.capital_call),
              distribution: parseFloat(row.distribution),
              netValue: parseFloat(row.net_value),
            }));
            setChartData(transformedChartData);
          }

          // Transform capital call data
          if (result.data.capitalCallData && result.data.capitalCallData.length > 0) {
            const transformedCapitalCall = result.data.capitalCallData.map((row: any) => ({
              year: row.year_label,
              value: `${parseFloat(row.percentage)} %`,
            }));
            setCapitalCallData(transformedCapitalCall);
          }

          // Transform distribution data
          if (result.data.distributionData && result.data.distributionData.length > 0) {
            const transformedDistribution = result.data.distributionData.map((row: any) => ({
              year: row.year_label,
              value: `${parseFloat(row.percentage)} %`,
            }));
            setDistributionData(transformedDistribution);
          }

          // Set metadata
          if (result.data.metadata) {
            const meta = result.data.metadata;
            if (meta.cash_flow_behavior) setCashFlowBehavior(meta.cash_flow_behavior);
            if (meta.asset_class) setAssetClass(meta.asset_class);
            if (meta.size) setSize(meta.size);
            if (meta.vintage_year) setVintageYear(meta.vintage_year);
            if (meta.region) setRegion(meta.region);
            if (meta.percentile) setPercentile(meta.percentile);
            if (meta.strategy) setStrategy(meta.strategy);
            if (meta.expected_moic) setExpectedMoic(parseFloat(meta.expected_moic));
            if (meta.expected_irr) setExpectedIrr(parseFloat(meta.expected_irr));
            if (meta.sample_size) setSampleSize(parseInt(meta.sample_size));
          }
        } else {
          setUsingDatabase(false);
          setError(result.error || 'Failed to fetch data from database');
        }
      } catch (err) {
        setUsingDatabase(false);
        setError(err instanceof Error ? err.message : 'Failed to connect to database');
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Fetch GitHub repository info
  useEffect(() => {
    async function fetchGithubInfo() {
      try {
        const response = await fetch('/api/github-info');
        const result = await response.json();
        if (result.success) {
          setGithubInfo(result);
        }
      } catch (err) {
        console.error('Error fetching GitHub info:', err);
      }
    }

    fetchGithubInfo();
  }, []);

  // Fetch database diagnostics
  useEffect(() => {
    async function fetchDbDiagnostics() {
      try {
        const response = await fetch('/api/db-diagnostics');
        const result = await response.json();
        setDbDiagnostics(result);
      } catch (err) {
        console.error('Error fetching database diagnostics:', err);
      }
    }

    fetchDbDiagnostics();
    // Refresh diagnostics every 30 seconds
    const interval = setInterval(fetchDbDiagnostics, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-[#1a1a1a] text-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white rounded"></div>
            <span className="font-semibold text-sm">ADDEPAR</span>
          </div>
          <nav className="flex gap-6 text-sm">
            <a href="#" className="text-gray-300 hover:text-white">NAVIGATOR</a>
            <a href="#" className="text-gray-300 hover:text-white">Projections</a>
            <a href="#" className="text-white border-b-2 border-emerald-500 pb-3 -mb-3">Models</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {githubInfo?.hasRepo && (
            <button
              onClick={() => setShowGithubModal(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded text-sm transition-colors"
            >
              <Code className="w-4 h-4" />
              <span>View Code</span>
            </button>
          )}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-300">jhk_sinan@example.com</span>
            <ChevronDown className="w-4 h-4 text-gray-300" />
          </div>
        </div>
      </header>

      {/* Sub Navigation */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <nav className="flex gap-6 text-sm">
          <a href="#" className="text-gray-900 font-medium border-b-2 border-emerald-500 pb-3 -mb-3">Scenarios</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Assumptions</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Strategic Targets</a>
          <a href="#" className="text-gray-600 hover:text-gray-900">Pacing</a>
        </nav>
      </div>

      <div className="flex">
        {/* Left Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 p-4 min-h-[calc(100vh-120px)]">
          <div className="mb-4">
            <label className="text-xs text-gray-600 mb-1 block">Data source</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded text-sm">
              <option>Addepar</option>
            </select>
          </div>

          <div className="text-xs text-blue-600 mb-4">
            <a href="#" className="hover:underline">See help article for factsheets</a>
          </div>

          <div className="mb-2">
            <div className="flex items-center gap-2 mb-2">
              <Search className="w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="flex-1 text-sm outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="px-2 py-2 bg-emerald-50 text-emerald-800 rounded text-sm font-medium">
              Buyout
            </div>
            <div className="px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
              Large Buyout - US
            </div>
            <div className="px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
              VC Early Stage - US
            </div>
            <div className="px-2 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded cursor-pointer">
              Buyout Small 25% - US
            </div>
          </div>

          <button className="mt-4 text-sm text-blue-600 hover:underline">
            + Add new assumption
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Tabs */}
          <div className="flex gap-6 mb-6 text-sm border-b border-gray-200">
            <button className="pb-2 border-b-2 border-emerald-500 text-gray-900 font-medium">
              Custom
            </button>
            <button className="pb-2 text-gray-600 hover:text-gray-900">
              Private funds
            </button>
            <button className="pb-2 text-gray-600 hover:text-gray-900">
              Public markets
            </button>
          </div>

          {/* Database Status Panel */}
          <div className="mb-6">
            {loading && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 text-blue-800">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-800 border-t-transparent"></div>
                  <span className="text-sm font-medium">Connecting to PostgreSQL database...</span>
                </div>
              </div>
            )}

            {!loading && dbDiagnostics && (
              <div className={`border rounded-lg ${
                dbDiagnostics.health === 'healthy' ? 'bg-green-50 border-green-200' :
                dbDiagnostics.health === 'degraded' ? 'bg-yellow-50 border-yellow-200' :
                'bg-red-50 border-red-200'
              }`}>
                <button
                  onClick={() => setShowDbPanel(!showDbPanel)}
                  className="w-full p-4 flex items-center justify-between hover:opacity-80 transition-opacity"
                >
                  <div className="flex items-center gap-3">
                    <Database className={`w-5 h-5 ${
                      dbDiagnostics.health === 'healthy' ? 'text-green-700' :
                      dbDiagnostics.health === 'degraded' ? 'text-yellow-700' :
                      'text-red-700'
                    }`} />
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${
                          dbDiagnostics.health === 'healthy' ? 'text-green-800' :
                          dbDiagnostics.health === 'degraded' ? 'text-yellow-800' :
                          'text-red-800'
                        }`}>
                          {dbDiagnostics.status === 'connected' ? 'Database Connected' : 'Database Connection Issue'}
                        </span>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${
                          dbDiagnostics.health === 'healthy' ? 'bg-green-200 text-green-800' :
                          dbDiagnostics.health === 'degraded' ? 'bg-yellow-200 text-yellow-800' :
                          'bg-red-200 text-red-800'
                        }`}>
                          {dbDiagnostics.health}
                        </span>
                      </div>
                      <div className={`text-xs mt-1 ${
                        dbDiagnostics.health === 'healthy' ? 'text-green-700' :
                        dbDiagnostics.health === 'degraded' ? 'text-yellow-700' :
                        'text-red-700'
                      }`}>
                        {dbDiagnostics.connection.host} · {dbDiagnostics.connection.database}
                        {dbDiagnostics.errors.length > 0 && ` · ${dbDiagnostics.errors.length} error(s)`}
                      </div>
                    </div>
                  </div>
                  {showDbPanel ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>

                {showDbPanel && (
                  <div className="border-t border-gray-200 p-4 space-y-4">
                    {/* Connection Info */}
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <Server className="w-4 h-4 text-gray-600" />
                        <h4 className="text-sm font-semibold text-gray-900">Connection Details</h4>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-gray-600">Host:</span>
                          <p className="font-mono text-gray-900 mt-0.5">{dbDiagnostics.connection.host}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Port:</span>
                          <p className="font-mono text-gray-900 mt-0.5">{dbDiagnostics.connection.port}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">Database:</span>
                          <p className="font-mono text-gray-900 mt-0.5">{dbDiagnostics.connection.database}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">User:</span>
                          <p className="font-mono text-gray-900 mt-0.5">{dbDiagnostics.connection.user}</p>
                        </div>
                        <div>
                          <span className="text-gray-600">SSL:</span>
                          <p className="font-mono text-gray-900 mt-0.5">{dbDiagnostics.connection.ssl ? 'Enabled' : 'Disabled'}</p>
                        </div>
                        {dbDiagnostics.databaseSize && (
                          <div>
                            <span className="text-gray-600">Size:</span>
                            <p className="font-mono text-gray-900 mt-0.5">{dbDiagnostics.databaseSize}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Tables Used */}
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <Table className="w-4 h-4 text-gray-600" />
                        <h4 className="text-sm font-semibold text-gray-900">Tables for Calculations</h4>
                      </div>
                      <div className="space-y-2">
                        {dbDiagnostics.queries.expected.map((tableName: string) => {
                          const tableInfo = dbDiagnostics.queries.found.find((t: any) => t.table === tableName);
                          const hasError = dbDiagnostics.errors.some((e: any) => e.table === tableName);

                          return (
                            <div key={tableName} className="flex items-center justify-between text-xs">
                              <div className="flex items-center gap-2">
                                {hasError ? (
                                  <X className="w-4 h-4 text-red-500" />
                                ) : tableInfo ? (
                                  <Check className="w-4 h-4 text-green-500" />
                                ) : (
                                  <Info className="w-4 h-4 text-gray-400" />
                                )}
                                <span className="font-mono text-gray-900">{tableName}</span>
                              </div>
                              {tableInfo && (
                                <span className="text-gray-600">{tableInfo.rowCount} rows</span>
                              )}
                              {hasError && (
                                <span className="text-red-600 text-xs">Not accessible</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Errors */}
                    {dbDiagnostics.errors.length > 0 && (
                      <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="w-4 h-4 text-red-600" />
                          <h4 className="text-sm font-semibold text-red-900">Errors ({dbDiagnostics.errors.length})</h4>
                        </div>
                        <div className="space-y-2">
                          {dbDiagnostics.errors.map((error: any, idx: number) => (
                            <div key={idx} className="text-xs text-red-800">
                              <span className="font-semibold">{error.type}:</span> {error.message}
                              {error.table && <span className="font-mono ml-1">({error.table})</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Server Info */}
                    {dbDiagnostics.serverVersion && (
                      <div className="text-xs text-gray-600 pt-2 border-t border-gray-200">
                        <p><span className="font-semibold">Server:</span> {dbDiagnostics.serverVersion}</p>
                        <p className="mt-1"><span className="font-semibold">Last checked:</span> {new Date(dbDiagnostics.timestamp).toLocaleString()}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Form Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="mb-6">
              <input
                type="text"
                value={scenarioName}
                onChange={(e) => setScenarioName(e.target.value)}
                className="text-sm px-3 py-2 border border-gray-300 rounded w-full max-w-2xl"
              />
            </div>

            <div className="flex justify-between items-start mb-6">
              <h3 className="text-sm font-semibold text-gray-900">ASSUMPTION DETAILS</h3>
              <div className="flex gap-2">
                <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900">
                  Cancel
                </button>
                <button className="px-4 py-2 text-sm bg-emerald-600 text-white rounded hover:bg-emerald-700">
                  Save
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-6 mb-6">
              <div>
                <label className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                  <input type="radio" name="behavior" checked readOnly />
                  <span>Cash flow behavior logic</span>
                </label>
                <select
                  value={cashFlowBehavior}
                  onChange={(e) => setCashFlowBehavior(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm mt-1"
                >
                  <option>Dynamic</option>
                  <option>Static</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Asset class</label>
                <select
                  value={assetClass}
                  onChange={(e) => setAssetClass(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm mt-1"
                >
                  <option>Private Equity</option>
                  <option>Real Estate</option>
                  <option>Venture Capital</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Region</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm mt-1"
                >
                  <option>All</option>
                  <option>US</option>
                  <option>Europe</option>
                  <option>Asia</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Strategy</label>
                <select
                  value={strategy}
                  onChange={(e) => setStrategy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm mt-1"
                >
                  <option>Buyout</option>
                  <option>Growth</option>
                  <option>Venture</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-6">
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Size</label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm mt-1"
                >
                  <option>All</option>
                  <option>Small</option>
                  <option>Medium</option>
                  <option>Large</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Vintage year</label>
                <select
                  value={vintageYear}
                  onChange={(e) => setVintageYear(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm mt-1"
                >
                  <option>All</option>
                  <option>2020-2024</option>
                  <option>2015-2019</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 mb-1 block">Percentile</label>
                <select
                  value={percentile}
                  onChange={(e) => setPercentile(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm mt-1"
                >
                  <option>50th Percentile</option>
                  <option>25th Percentile</option>
                  <option>75th Percentile</option>
                </select>
              </div>
            </div>

            {/* Expected MOIC */}
            <div className="mt-6 flex items-center gap-2 text-sm">
              <span className="text-gray-700">Expected MOIC:</span>
              <span className="font-semibold">{expectedMoic}</span>
              <span className="text-gray-500">| Expected IRR:</span>
              <span className="font-semibold">{expectedIrr}%</span>
              <HelpCircle className="w-4 h-4 text-gray-400" />
              <span className="ml-auto text-gray-700">Sample Size:</span>
              <span className="font-semibold">{sampleSize} funds</span>
            </div>
          </div>

          {/* Chart Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="mb-4">
              <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 12, fill: '#6b7280' }}
                    axisLine={{ stroke: '#e5e7eb' }}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: '#6b7280' }}
                    axisLine={{ stroke: '#e5e7eb' }}
                    tickFormatter={(value) => `${value}%`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: '12px' }}
                    iconType="circle"
                  />
                  <Bar dataKey="capitalCall" fill="#7c3aed" name="Capital call" />
                  <Bar dataKey="distribution" fill="#10b981" name="Distribution" />
                  <Line
                    type="monotone"
                    dataKey="netValue"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={false}
                    name="Net IRR evolution"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Data Tables */}
          <div className="grid grid-cols-2 gap-6">
            {/* Capital Call Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">
                  Capital call (Total: 100.00%)
                </h3>
                <HelpCircle className="w-4 h-4 text-gray-400" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <tbody>
                    <tr className="border-b border-gray-200">
                      {capitalCallData.map((item, idx) => (
                        <td key={idx} className="px-2 py-2 text-center font-medium text-gray-900">
                          {item.year}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      {capitalCallData.map((item, idx) => (
                        <td key={idx} className="px-2 py-2 text-center text-gray-600">
                          {item.value}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Distribution Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-900">
                  Distribution (Total: 185.08%)
                </h3>
                <HelpCircle className="w-4 h-4 text-gray-400" />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <tbody>
                    <tr className="border-b border-gray-200">
                      {distributionData.map((item, idx) => (
                        <td key={idx} className="px-2 py-2 text-center font-medium text-gray-900">
                          {item.year}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      {distributionData.map((item, idx) => (
                        <td key={idx} className="px-2 py-2 text-center text-gray-600">
                          {item.value}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* GitHub Repository Modal */}
      {showGithubModal && githubInfo?.hasRepo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowGithubModal(false)}>
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Github className="w-6 h-6 text-gray-900" />
                  <h2 className="text-xl font-semibold text-gray-900">GitHub Repository</h2>
                </div>
                <button
                  onClick={() => setShowGithubModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Repository</p>
                    <p className="text-lg font-semibold text-gray-900">{githubInfo.repository.fullName}</p>
                    {githubInfo.repository.description && (
                      <p className="text-sm text-gray-600 mt-2">{githubInfo.repository.description}</p>
                    )}
                  </div>
                  {githubInfo.repository.visibility && (
                    <span className={`px-2 py-1 text-xs font-medium rounded ${
                      githubInfo.repository.visibility === 'public'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-200 text-gray-800'
                    }`}>
                      {githubInfo.repository.visibility}
                    </span>
                  )}
                </div>
              </div>

              {githubInfo.commit && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-2">Latest Commit</p>
                  <div className="flex items-start gap-3">
                    <code className="px-2 py-1 bg-gray-200 text-xs font-mono rounded">{githubInfo.commit.hash}</code>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{githubInfo.commit.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{new Date(githubInfo.commit.date).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 space-y-2">
                <a
                  href={githubInfo.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <Github className="w-5 h-5" />
                  <span>View Repository</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={githubInfo.links.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors text-sm"
                  >
                    <Code className="w-4 h-4" />
                    <span>Code</span>
                  </a>
                  <a
                    href={githubInfo.links.commits}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span>Commits</span>
                  </a>
                  <a
                    href={githubInfo.links.issues}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors text-sm"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>Issues</span>
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  This code was generated with AI-assisted development (vibe-coding)
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
