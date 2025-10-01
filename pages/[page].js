// "use client";
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";
// import * as XLSX from "xlsx";
// const MinusIcon = () => (
//   <svg className="w-3 h-3 inline ml-1 text-gray-400 hover:text-gray-700 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
//   </svg>
// );

// // Cross icon for uncollapse
// const CrossIcon = () => (
//   <svg className="w-3 h-3 ml-1 text-gray-400 hover:text-gray-700 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//   </svg>
// );


// // Column keys (backend fields)
// // const columns = [
// //   "title","location","publishedAt","jobUrl","companyName","companyUrl","description","experienceLevel","workType","sector","benefits","team_description","reporting_line","employment_type","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","final-salary","role","Function", "companySize"
// // ];

// const columns = [
//   "sector", "companySize","companyName","Function","workType","location","role","title","description","responsibilities_bullets","technical_skills","soft_skills","team_description","values_mentioned","cultural_cues","responsibility_keywords","experience_required","certifications","education_level","experienceLevel","reporting_line","benefits","companyUrl","jobUrl","publishedAt","final-salary"
// ];

// // Friendly labels for headers
// const columnLabels = {
//   title: "Job Title",
//   location: "Location",
//   publishedAt: "Published Date",
//   jobUrl: "Job URL",
//   companyName: "Company Name",
//   companyUrl: "Company URL",
//   description: "Description",
//   experienceLevel: "Experience Level",
//   workType: "Department",
//   sector: "Industry",
//   benefits: "Benefits",
//   team_description: "Team Description",
//   reporting_line: "Reporting Line",
//   employment_type: "Employment Type",
//   responsibilities_bullets: "Responsibilities",
//   responsibility_keywords: "Responsibility Keywords",
//   technical_skills: "Technical Skills",
//   soft_skills: "Soft Skills",
//   certifications: "Certifications",
//   education_level: "Education Level",
//   experience_required: "Experience Required",
//   values_mentioned: "Values Mentioned",
//   cultural_cues: "Cultural Cues",
//   final_salary: "Final Salary",
//   role: "Role",
//   Function: "Function",
//   companySize: "companySize"
// };

// const PAGE_SIZES = [50, 100, 200];

// // Loading skeleton component
// const LoadingSkeleton = () => (
//   <div className="space-y-4">
//     {[...Array(10)].map((_, i) => (
//       <div key={i} className="animate-pulse flex space-x-4 p-4 bg-gray-50 rounded-lg">
//         <div className="h-4 bg-gray-300 rounded flex-1"></div>
//         <div className="h-4 bg-gray-300 rounded w-32"></div>
//         <div className="h-4 bg-gray-300 rounded w-24"></div>
//         <div className="h-4 bg-gray-300 rounded w-16"></div>
//       </div>
//     ))}
//   </div>
// );

// // Enhanced search icon
// const SearchIcon = () => (
//   <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//   </svg>
// );

// // Filter icon
// const FilterIcon = () => (
//   <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.121A1 1 0 013 6.414V4z" />
//   </svg>
// );

// // Reset icon
// const ResetIcon = () => (
//   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//   </svg>
// );

// // Close icon for modal
// const CloseIcon = () => (
//   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//   </svg>
// );

// export default function JobTablePage() {
//   // Export selected rows to Excel
//   const handleExportSelected = () => {
//     if (!selectedRows || selectedRows.length === 0) return;
//     // Find selected jobs
//     const selectedJobs = jobs.filter((job, idx) => selectedRows.includes(job.id ?? idx));
//     // Prepare data for Excel: use all columns, and for 'final-salary' use the same logic as renderCell
//     const data = selectedJobs.map(job => {
//       const row = {};
//       columns.forEach(col => {
//         if (col === 'final-salary') {
//           // Use the same logic as in renderCell
//           const salary = job['salary'];
//           const salaryRange = job['salary_range'];
//           if (salaryRange && salaryRange !== 'N/A') {
//             row[columnLabels[col] || col] = salaryRange;
//           } else if (salary && salary !== 'N/A') {
//             row[columnLabels[col] || col] = salary;
//           } else {
//             row[columnLabels[col] || col] = 'N/A';
//           }
//         } else {
//           row[columnLabels[col] || col] = job[col];
//         }
//       });
//       return row;
//     });
//     // Create worksheet and workbook
//     const ws = XLSX.utils.json_to_sheet(data);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Selected Jobs");
//     // Export to file
//     XLSX.writeFile(wb, "selected_jobs.xlsx");
//   };

//   // Collapsible columns state
//   const [visibleColumns, setVisibleColumns] = useState(() => {
//     const initial = {};
//     columns.forEach(col => { initial[col] = true; });
//     return initial;
//   });

//   // Bulk selection state
//   const [selectedRows, setSelectedRows] = useState([]); // array of job ids or indexes

//   // Collapse a column
//   const collapseColumn = (col) => {
//     setVisibleColumns(prev => ({ ...prev, [col]: false }));
//   };
//   // Uncollapse a column
//   const uncollapseColumn = (col) => {
//     setVisibleColumns(prev => ({ ...prev, [col]: true }));
//   };
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ 
//     companyName: "", 
//     title: "", 
//     location: "", 
//     sector: "" 
//   });
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);

//   // modal state for generic modal
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });
//   // modal state for job title/description popup
//   const [jobModalOpen, setJobModalOpen] = useState(false);
//   const [jobModalContent, setJobModalContent] = useState({ title: "", description: "" });
//   // Copy feedback state
//   const [copied, setCopied] = useState(false);

//   // Bulk action notification state
//   const [bulkMessage, setBulkMessage] = useState("");
//   // Handle row selection
//   const handleRowSelect = (job, idx) => {
//     const id = job.id ?? idx;
//     setSelectedRows(prev =>
//       prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
//     );
//   };

//   // Handle select all
//   const handleSelectAll = () => {
//     if (selectedRows.length === jobs.length) {
//       setSelectedRows([]);
//     } else {
//       setSelectedRows(jobs.map((job, idx) => job.id ?? idx));
//     }
//   };

//   // Bulk analyze action
//   const handleBulkAnalyze = () => {
//     if (selectedRows.length === 0) return;
//     // Find selected jobs
//     const selectedJobs = jobs.filter((job, idx) => selectedRows.includes(job.id ?? idx));
//     setBulkMessage(`Analyzed ${selectedJobs.length} job(s): ` + selectedJobs.map(j => j.title || j.id || "#" + jobs.indexOf(j)).join(", "));
//     setTimeout(() => setBulkMessage(""), 2500);
//     // You can add your actual analysis logic here
//   };

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   // Body scroll management for modal
//   useEffect(() => {
//     if (modalOpen) {
//       document.body.classList.add('modal-open');
//     } else {
//       document.body.classList.remove('modal-open');
//     }
    
//     // Cleanup when component unmounts
//     return () => {
//       document.body.classList.remove('modal-open');
//     };
//   }, [modalOpen]);

//   const fetchJobs = async () => {
//     setLoading(true);
//     try {
//       let params = { 
//         page: currentPage, 
//         page_size: pageSize 
//       };
      
//       // Apply ALL filters to backend including sector
//       Object.entries(filters).forEach(([key, val]) => {
//         if (val) {
//           params[key] = val;
//         }
//       });

//       // Apply search to backend
//       if (search) {
//         params.search = search;
//       }

//       console.log("API Request Params:", params); // Debug log

//       const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//       // const res = await axios.get("https://backend-jtp-1.onrender.com/api/jobs/", { params });
      
//       setJobs(res.data.results || []);
//       setTotal(res.data.total || 0);
//     } catch (error) {
//       console.error("Error fetching jobs:", error);
//       setJobs([]);
//       setTotal(0);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const totalPages = Math.max(1, Math.ceil(total / pageSize));

//   const handleFilterChange = (e) => {
//     setFilters({ ...filters, [e.target.name]: e.target.value });
//     goToPage(1);
//   };

//   const handleSearchChange = (e) => {
//     setSearch(e.target.value);
//     goToPage(1);
//   };

//   const handlePageSizeChange = (e) => {
//     setPageSize(Number(e.target.value));
//     goToPage(1);
//   };

//   const handleReset = () => {
//     setFilters({ 
//       companyName: "", 
//       title: "", 
//       location: "", 
//       sector: "" 
//     });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => {
//     if (p >= 1 && p <= totalPages) {
//       router.push(`/${p}`);
//     }
//   };

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
//     setCopied(false); // reset copied state when opening modal
//   };

//   // Generate page numbers for pagination
//   const getPageNumbers = () => {
//     const delta = 2;
//     const range = [];
//     const rangeWithDots = [];

//     for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
//       range.push(i);
//     }

//     if (currentPage - delta > 2) {
//       rangeWithDots.push(1, '...');
//     } else {
//       rangeWithDots.push(1);
//     }

//     rangeWithDots.push(...range);

//     if (currentPage + delta < totalPages - 1) {
//       rangeWithDots.push('...', totalPages);
//     } else {
//       rangeWithDots.push(totalPages);
//     }

//     return rangeWithDots;
//   };

//   const formatCellValue = (value) => {
//     if (value === null || value === undefined) return 'N/A';
//     if (typeof value === 'string' && value.length > 50) {
//       return value.substring(0, 50) + '...';
//     }
//     return String(value);
//   };

//   const getCellBadgeColor = (col, value) => {
//     if (col === 'contractType') {
//       return value === 'Full-time' ? 'bg-green-100 text-green-800' : 
//              value === 'Part-time' ? 'bg-blue-100 text-blue-800' :
//              value === 'Contract' ? 'bg-orange-100 text-orange-800' : 
//              'bg-gray-100 text-gray-800';
//     }
//     if (col === 'workType') {
//       return value === 'Remote' ? 'bg-purple-100 text-purple-800' :
//              value === 'Hybrid' ? 'bg-indigo-100 text-indigo-800' :
//              'bg-gray-100 text-gray-800';
//     }
//     return '';
//   };

//   const renderCell = (job, col) => {
//     if (col === 'role') {
//       return 'N/A';
//     }
//     if (col === 'final-salary') {
//       const salary = job['salary'];
//       const salaryRange = job['salary_range'];
//       if (salaryRange && salaryRange !== 'N/A') {
//         return salaryRange;
//       } else if (salary && salary !== 'N/A') {
//         return salary;
//       } else {
//         return 'N/A';
//       }
//     }
//     if (col === 'title') {
//       return (
//         <span
//           className="text-Black-700  cursor-pointer hover:text-black-900"
//           onClick={e => {
//             e.stopPropagation();
//             setJobModalContent({ title: job['title'], description: job['description'] });
//             setJobModalOpen(true);
//           }}
//         >
//           {formatCellValue(job[col])}
//         </span>
//       );
//     }
//     const value = job[col];
//     const badgeColor = getCellBadgeColor(col, value);
//     if (badgeColor && value) {
//       return (
//         <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeColor}`}>
//           {formatCellValue(value)}
//         </span>
//       );
//     }
//     return formatCellValue(value);
//   };

//   // Calculate display stats
//   const startIndex = (currentPage - 1) * pageSize;
//   const endIndex = Math.min(startIndex + pageSize, total);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
//       {/* Bulk action bar */}
//       {selectedRows.length > 0 && (
//         <div className="fixed top-0 left-0 w-full z-40 bg-blue-700 text-white flex items-center justify-between px-6 py-3 shadow-lg animate-fadeIn">
//           <div>
//             <span className="font-semibold">{selectedRows.length} selected</span>
//           </div>
//           <div className="flex items-center gap-4">
//             <button
//               onClick={handleBulkAnalyze}
//               className="bg-white text-blue-700 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors duration-200 shadow"
//             >
//               Analyze
//             </button>
//             <button
//               onClick={handleExportSelected}
//               className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors duration-200 shadow"
//             >
//               Export to Excel
//             </button>
//             <button
//               onClick={() => setSelectedRows([])}
//               className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-800 transition-colors duration-200"
//             >
//               Clear
//             </button>
//           </div>
//         </div>
//       )}
//       {/* Bulk action notification */}
//       {bulkMessage && (
//         <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-fadeIn">
//           {bulkMessage}
//         </div>
//       )}
//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold text-gray-900 mb-2">Job Listings</h1>
//           <p className="text-gray-600">Discover your next career opportunity</p>
//         </div>

//         {/* Filters Card */}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-8 overflow-hidden">
//           <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
//             <div className="flex items-center space-x-2">
//               <FilterIcon />
//               <h2 className="text-lg font-semibold text-white">Search & Filter</h2>
//             </div>
//           </div>
          
//           <div className="p-6">
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//               {/* Sector Dropdown - Backend Based */}
//               <div className="relative">
//                 <select
//                   name="sector"
//                   value={filters.sector}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by industry</option>
//                   <option value="Financial Services">Financial Services</option>
//                   <option value="Entertainment">Entertainment</option>
//                   <option value="Banking">Banking</option>
//                   <option value="IT Services and IT Consulting">IT Services and IT Consulting</option>
//                   <option value="Software Development">Software Development</option>
//                   <option value="Retail">Retail</option>
//                   <option value="Food and Beverage Services">Food and Beverage Services</option>
//                   <option value="Oil and Gas">Oil and Gas</option>
//                   <option value="Insurance">Insurance</option>
//                   <option value="Healthcare">Healthcare</option>
//                   <option value="Technology">Technology</option>
//                   <option value="Manufacturing">Manufacturing</option>
//                   <option value="Consulting">Consulting</option>
//                   <option value="Telecommunications">Telecommunications</option>
//                   <option value="Pharmaceuticals">Pharmaceuticals</option>
//                 </select>
                
//               </div>

//               {/* Company Dropdown - Backend Based */}
//               <div className="relative">
//                 <select
//                   name="companyName"
//                   value={filters.companyName}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by company</option>
//                   {[...new Set([
//                     "Societe Generale","Netflix","BBVA","Scotiabank","Morgan Stanley","JPMorganChase","Mizuho","TD","Citi","Deutsche Bank","BNP Paribas","Crédit Agricole CIB","Boeing","Visa","Wells Fargo","Amazon","Northwestern Mutual","IBM","Lowe's Companies, Inc.","Nestlé","The Walt Disney Company","MetLife","Microsoft","U.S. Bank","StoneX Group Inc.","Siemens Energy","Lockheed Martin","RTX","Lennar","Intel Corporation","Freddie Mac","Abbott","Prudential Financial","Siemens","Broadcom","ING","MUFG","PepsiCo","ExxonMobil","Chubb","bp","L'Oréal","Sysco","Bank of America","Johnson & Johnson","Salesforce","Dollar General","CVS Health","Allstate","Magnit","RBC","The Home Depot","Humana","aramco","Glencore","Intesa Sanpaolo","AbbVie","Cigna Healthcare","Mondel?z International","Shell","Unilever","UPS","TD SYNNEX","SLB","TotalEnergies","Eni","Brookfield","Tesco","GE Vernova","Walgreens Boots Alliance","Medtronic","ABB","CRH","World Kinect","VINCI"
//                   ])].sort().map(company => (
//                     <option key={company} value={company}>{company}</option>
//                   ))}
//                 </select>
                
//               </div>

//               {/* Job Title Dropdown - Backend Based */}
//               <div className="relative">
//                 <select
//                   name="title"
//                   value={filters.title}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by job title</option>
//                   <option value="Associate">Associate</option>
//                   <option value="Finance">Finance</option>
//                   <option value="Analyst">Analyst</option>
//                   <option value="Engineer">Engineer</option>
//                   <option value="Manager">Manager</option>
//                   <option value="Developer">Developer</option>
//                   <option value="Consultant">Consultant</option>
//                   <option value="Director">Director</option>
//                   <option value="Intern">Intern</option>
//                   <option value="Specialist">Specialist</option>
//                   <option value="Coordinator">Coordinator</option>
//                   <option value="Architect">Architect</option>
//                   <option value="Lead">Lead</option>
//                   <option value="Senior">Senior</option>
//                   <option value="Junior">Junior</option>
//                 </select>
               
//               </div>

//               {/* Location Dropdown - Backend Based */}
//               <div className="relative">
//                 <select
//                   name="location"
//                   value={filters.location}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by location</option>
//                   <option value="London">London</option>
//                   <option value="New York">New York</option>
//                   <option value="United States">United States</option>
//                   <option value="USA">USA</option>
//                   <option value="Paris">Paris</option>
//                   <option value="Tokyo">Tokyo</option>
//                   <option value="Singapore">Singapore</option>
//                   <option value="Mumbai">Mumbai</option>
//                   <option value="Sydney">Sydney</option>
//                   <option value="Chicago">Chicago</option>
//                   <option value="San Francisco">San Francisco</option>
//                   <option value="Berlin">Berlin</option>
//                   <option value="Toronto">Toronto</option>
//                   <option value="Remote">Remote</option>
//                   <option value="Hybrid">Hybrid</option>
//                 </select>
                
//               </div>
//             </div>

//             {/* Search all columns - Backend Based */}
//             <div className="mb-6">
//               <div className="relative max-w-2xl mx-auto">
//                 <input
//                   placeholder="Search across all columns..."
//                   value={search}
//                   onChange={handleSearchChange}
//                   className="w-full pl-4 pr-12 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white text-lg"
//                 />
               
//               </div>
//             </div>
            
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
//               <div className="flex items-center space-x-4">
//                 <label className="text-sm font-medium text-gray-700">Results per page:</label>
//                 <select
//                   value={pageSize}
//                   onChange={handlePageSizeChange}
//                   className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
//                 >
//                   {PAGE_SIZES.map((ps) => (
//                     <option key={ps} value={ps}>{ps}</option>
//                   ))}
//                 </select>
//               </div>
              
//               <button
//                 onClick={handleReset}
//                 className="flex items-center space-x-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200 font-medium"
//               >
//                 <ResetIcon />
//                 <span>Reset All Filters</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Stats Card */}
//         <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900">Total Jobs Found</h3>
//               <p className="text-3xl font-bold text-blue-600">{total.toLocaleString()}</p>
//             </div>
//             <div className="text-right">
//               <p className="text-sm text-gray-500">Page {currentPage} of {totalPages}</p>
//               <p className="text-sm text-gray-500">
//                 Showing {startIndex + 1}-{endIndex} of {total} results
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Table Card */}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
//           {/* Collapsed columns chips */}
//           <div className="flex flex-wrap gap-2 p-3">
//             {columns.filter(col => !visibleColumns[col]).map(col => (
//               <span key={col} className="inline-flex items-center bg-gray-200 text-gray-700 rounded-full px-3 py-1 text-xs font-medium">
//                 {columnLabels[col] || col}
//                 <button onClick={() => uncollapseColumn(col)} className="ml-1 focus:outline-none">
//                   <CrossIcon />
//                 </button>
//               </span>
//             ))}
//           </div>
//           <div className="overflow-x-auto">
//             {loading ? (
//               <div className="p-8">
//                 <LoadingSkeleton />
//               </div>
//             ) : (
//               <table className="w-full">
//                 <thead>
//                   <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
//                     {/* Bulk select checkbox header */}
//                     <th className="px-4 py-4 text-left">
//                       <input
//                         type="checkbox"
//                         checked={selectedRows.length === jobs.length && jobs.length > 0}
//                         onChange={handleSelectAll}
//                         aria-label="Select all rows"
//                         className="accent-blue-600 w-4 h-4"
//                       />
//                     </th>
//                     {columns.filter(col => visibleColumns[col]).map((col) => (
//                       <th
//                         key={col}
//                         className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider min-w-[120px]"
//                       >
//                         {columnLabels[col] || col}
//                         <button onClick={() => collapseColumn(col)} className="ml-2 focus:outline-none" title="Collapse column">
//                           <MinusIcon />
//                         </button>
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-100">
//                   {jobs.map((job, idx) => {
//                     const id = job.id ?? idx;
//                     return (
//                       <tr
//                         key={id}
//                         className={`hover:bg-blue-50 transition-colors duration-150 cursor-pointer group ${selectedRows.includes(id) ? 'bg-blue-100/60' : ''}`}
//                       >
//                         {/* Bulk select checkbox cell */}
//                         <td className="px-4 py-4">
//                           <input
//                             type="checkbox"
//                             checked={selectedRows.includes(id)}
//                             onChange={() => handleRowSelect(job, idx)}
//                             aria-label={`Select row ${idx + 1}`}
//                             className="accent-blue-600 w-4 h-4"
//                             onClick={e => e.stopPropagation()}
//                           />
//                         </td>
//                         {columns.filter(col => visibleColumns[col]).map((col) => (
//                           <td
//                             key={col}
//                             className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-blue-700 transition-colors duration-150"
//                             onClick={() => handleCellClick(columnLabels[col] || col, job[col])}
//                             title={String(job[col] || 'N/A')}
//                           >
//                             <div className="max-w-[200px] truncate">
//                               {renderCell(job, col)}
//                             </div>
//                           </td>
//                         ))}
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>

//         {/* Enhanced Pagination */}
//         {total > 0 && (
//           <div className="mt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
//             <div className="text-sm text-gray-500">
//               Showing <span className="font-medium text-gray-900">{startIndex + 1}</span> to{' '}
//               <span className="font-medium text-gray-900">{endIndex}</span> of{' '}
//               <span className="font-medium text-gray-900">{total}</span> results
//             </div>
            
//             <div className="flex items-center space-x-2">
//               <button
//                 onClick={() => goToPage(currentPage - 1)}
//                 disabled={currentPage === 1}
//                 className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//               >
//                 Previous
//               </button>
              
//               <div className="flex space-x-1">
//                 {totalPages > 1 && getPageNumbers().map((pageNum, index) => (
//                   pageNum === '...' ? (
//                     <span key={`dots-${index}`} className="px-3 py-2 text-sm text-gray-400">...</span>
//                   ) : (
//                     <button
//                       key={pageNum}
//                       onClick={() => goToPage(pageNum)}
//                       className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
//                         currentPage === pageNum
//                           ? 'bg-blue-600 text-white shadow-lg'
//                           : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
//                       }`}
//                     >
//                       {pageNum}
//                     </button>
//                   )
//                 ))}
//               </div>
              
//               <button
//                 onClick={() => goToPage(currentPage + 1)}
//                 disabled={currentPage === totalPages}
//                 className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         )}

//         {/* No results message */}
//         {!loading && jobs.length === 0 && (
//           <div className="text-center py-12">
//             <div className="text-gray-500 text-lg">No jobs found matching your criteria</div>
//             <button
//               onClick={handleReset}
//               className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
//             >
//               Reset Filters
//             </button>
//           </div>
//         )}

//         {/* Enhanced Modal */}
//         {modalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
//             <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden animate-scaleIn">
//               <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
//                 <h3 className="text-xl font-bold text-white">{modalContent.col}</h3>
//                 <button
//                   onClick={() => setModalOpen(false)}
//                   className="text-white hover:text-gray-200 transition-colors duration-200 p-1"
//                 >
//                   <CloseIcon />
//                 </button>
//               </div>
//               <div className="p-6 max-h-[60vh] overflow-y-auto">
//                 <div className="prose max-w-none">
//                   <div className="text-gray-700 whitespace-pre-wrap break-words text-sm leading-relaxed">
//                     {modalContent.value || 'No data available'}
//                   </div>
//                 </div>
//               </div>
//               <div className="bg-gray-50 px-6 py-4 flex justify-end border-t border-gray-100">
//                 <button
//                   onClick={() => {
//                     if (modalContent.value) {
//                       navigator.clipboard.writeText(String(modalContent.value));
//                       setCopied(true);
//                       setTimeout(() => setCopied(false), 1200);
//                     }
//                   }}
//                   className="mr-3 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
//                 >
//                   {copied ? "Copied!" : "Copy"}
//                 </button>
//                 <button
//                   onClick={() => setModalOpen(false)}
//                   className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Job Title/Description Modal */}
//         {jobModalOpen && (
//           <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
//             <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden animate-scaleIn">
//               <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
//                 <h3 className="text-xl font-bold text-white">{jobModalContent.title}</h3>
//                 <button
//                   onClick={() => setJobModalOpen(false)}
//                   className="text-white hover:text-gray-200 transition-colors duration-200 p-1"
//                 >
//                   <CloseIcon />
//                 </button>
//               </div>
//               <div className="p-6 max-h-[60vh] overflow-y-auto">
//                 <div className="prose max-w-none">
//                   <div className="text-gray-700 whitespace-pre-wrap break-words text-base leading-relaxed">
//                     {jobModalContent.description || 'No description available.'}
//                   </div>
//                 </div>
//               </div>
//               <div className="bg-gray-50 px-6 py-4 flex justify-end border-t border-gray-100">
//                 <button
//                   onClick={() => setJobModalOpen(false)}
//                   className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Enhanced animations */}
//       <style jsx global>{`
//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-out;
//         }
        
//         @keyframes scaleIn {
//           from { 
//             transform: scale(0.95); 
//             opacity: 0;
//           }
//           to { 
//             transform: scale(1); 
//             opacity: 1;
//           }
//         }
//         .animate-scaleIn {
//           animation: scaleIn 0.3s ease-out;
//         }
        
//         .container {
//           max-width: 1400px;
//         }
//       `}</style>
//     </div>
//   );
// }

"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import * as XLSX from "xlsx";
const MinusIcon = () => (
  <svg className="w-3 h-3 inline ml-1 text-gray-400 hover:text-gray-700 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
  </svg>
);

// Cross icon for uncollapse
const CrossIcon = () => (
  <svg className="w-3 h-3 ml-1 text-gray-400 hover:text-gray-700 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);


// Column keys (backend fields)
// const columns = [
//   "title","location","publishedAt","jobUrl","companyName","companyUrl","description","experienceLevel","workType","sector","benefits","team_description","reporting_line","employment_type","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","final-salary","role","Function", "companySize"
// ];

const columns = [
  "sector", "companySize","companyName","Function","workType","location","role","title","description","responsibilities_bullets","technical_skills","soft_skills","team_description","values_mentioned","cultural_cues","responsibility_keywords","experience_required","certifications","education_level","experienceLevel","reporting_line","benefits","companyUrl","jobUrl","publishedAt","final-salary"
];

// Friendly labels for headers
const columnLabels = {
  title: "Job Title",
  location: "Location",
  publishedAt: "Published Date",
  jobUrl: "Job URL",
  companyName: "Company Name",
  companyUrl: "Company URL",
  description: "Description",
  experienceLevel: "Experience Level",
  workType: "Department",
  sector: "Industry",
  benefits: "Benefits",
  team_description: "Team Description",
  reporting_line: "Reporting Line",
  employment_type: "Employment Type",
  responsibilities_bullets: "Responsibilities",
  responsibility_keywords: "Responsibility Keywords",
  technical_skills: "Technical Skills",
  soft_skills: "Soft Skills",
  certifications: "Certifications",
  education_level: "Education Level",
  experience_required: "Experience Required",
  values_mentioned: "Values Mentioned",
  cultural_cues: "Cultural Cues",
  final_salary: "Final Salary",
  role: "Role",
  Function: "Function",
  companySize: "Company Size"
};

const PAGE_SIZES = [50, 100, 200];

// Loading skeleton component
const LoadingSkeleton = () => (
  <div className="space-y-4">
    {[...Array(10)].map((_, i) => (
      <div key={i} className="animate-pulse flex space-x-4 p-4 bg-gray-50 rounded-lg">
        <div className="h-4 bg-gray-300 rounded flex-1"></div>
        <div className="h-4 bg-gray-300 rounded w-32"></div>
        <div className="h-4 bg-gray-300 rounded w-24"></div>
        <div className="h-4 bg-gray-300 rounded w-16"></div>
      </div>
    ))}
  </div>
);

// Enhanced search icon
const SearchIcon = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

// Filter icon
const FilterIcon = () => (
  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.121A1 1 0 013 6.414V4z" />
  </svg>
);

// Reset icon
const ResetIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

// Close icon for modal
const CloseIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function JobTablePage() {
  // Export selected rows to Excel
  const handleExportSelected = () => {
    if (!selectedRows || selectedRows.length === 0) return;
    // Find selected jobs
    const selectedJobs = jobs.filter((job, idx) => selectedRows.includes(job.id ?? idx));
    // Prepare data for Excel: use all columns, and for 'final-salary' use the same logic as renderCell
    const data = selectedJobs.map(job => {
      const row = {};
      columns.forEach(col => {
        if (col === 'final-salary') {
          // Use the same logic as in renderCell
          const salary = job['salary'];
          const salaryRange = job['salary_range'];
          if (salaryRange && salaryRange !== 'N/A') {
            row[columnLabels[col] || col] = salaryRange;
          } else if (salary && salary !== 'N/A') {
            row[columnLabels[col] || col] = salary;
          } else {
            row[columnLabels[col] || col] = 'N/A';
          }
        } else {
          row[columnLabels[col] || col] = job[col];
        }
      });
      return row;
    });
    // Create worksheet and workbook
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Selected Jobs");
    // Export to file
    XLSX.writeFile(wb, "selected_jobs.xlsx");
  };

  // Collapsible columns state
  const [visibleColumns, setVisibleColumns] = useState(() => {
    const initial = {};
    columns.forEach(col => { initial[col] = true; });
    return initial;
  });

  // Bulk selection state
  const [selectedRows, setSelectedRows] = useState([]); // array of job ids or indexes

  // Collapse a column
  const collapseColumn = (col) => {
    setVisibleColumns(prev => ({ ...prev, [col]: false }));
  };
  // Uncollapse a column
  const uncollapseColumn = (col) => {
    setVisibleColumns(prev => ({ ...prev, [col]: true }));
  };
  const router = useRouter();
  const { page } = router.query;
  const currentPage = Math.max(1, Number(page) || 1);

  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [filters, setFilters] = useState({ 
    companyName: "", 
    title: "", 
    location: "", 
    sector: "",
    companySize: "" 
  });
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // modal state for generic modal
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ col: "", value: "" });
  // modal state for job title/description popup
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [jobModalContent, setJobModalContent] = useState({ title: "", description: "" });
  // Copy feedback state
  const [copied, setCopied] = useState(false);

  // Bulk action notification state
  const [bulkMessage, setBulkMessage] = useState("");
  // Handle row selection
  const handleRowSelect = (job, idx) => {
    const id = job.id ?? idx;
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectedRows.length === jobs.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(jobs.map((job, idx) => job.id ?? idx));
    }
  };

  // Bulk analyze action
  const handleBulkAnalyze = () => {
    if (selectedRows.length === 0) return;
    // Find selected jobs
    const selectedJobs = jobs.filter((job, idx) => selectedRows.includes(job.id ?? idx));
    setBulkMessage(`Analyzed ${selectedJobs.length} job(s): ` + selectedJobs.map(j => j.title || j.id || "#" + jobs.indexOf(j)).join(", "));
    setTimeout(() => setBulkMessage(""), 2500);
    // You can add your actual analysis logic here
  };

  useEffect(() => {
    if (!router.isReady) return;
    fetchJobs();
    // eslint-disable-next-line
  }, [currentPage, pageSize, filters, search, router.isReady]);

  // Body scroll management for modal
  useEffect(() => {
    if (modalOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    
    // Cleanup when component unmounts
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [modalOpen]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      let params = { 
        page: currentPage, 
        page_size: pageSize 
      };
      
      // Apply ALL filters to backend including sector and companySize
      Object.entries(filters).forEach(([key, val]) => {
        if (val) {
          params[key] = val;
        }
      });

      // Apply search to backend
      if (search) {
        params.search = search;
      }

      console.log("API Request Params:", params); // Debug log

      // const res = await axios.get("http://localhost:8000/api/jobs/", { params });
      const res = await axios.get("https://backend2-jtp-1.onrender.com/api/jobs/", { params });
      
      setJobs(res.data.results || []);
      setTotal(res.data.total || 0);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setJobs([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    goToPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    goToPage(1);
  };

  const handlePageSizeChange = (e) => {
    setPageSize(Number(e.target.value));
    goToPage(1);
  };

  const handleReset = () => {
    setFilters({ 
      companyName: "", 
      title: "", 
      location: "", 
      sector: "",
      companySize: "" 
    });
    setSearch("");
    goToPage(1);
  };

  const goToPage = (p) => {
    if (p >= 1 && p <= totalPages) {
      router.push(`/${p}`);
    }
  };

  // open modal on cell click
  const handleCellClick = (col, value) => {
    setModalContent({ col, value });
    setModalOpen(true);
    setCopied(false); // reset copied state when opening modal
  };

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const formatCellValue = (value) => {
    if (value === null || value === undefined) return 'N/A';
    if (typeof value === 'string' && value.length > 50) {
      return value.substring(0, 50) + '...';
    }
    return String(value);
  };

  const getCellBadgeColor = (col, value) => {
    if (col === 'contractType') {
      return value === 'Full-time' ? 'bg-green-100 text-green-800' : 
             value === 'Part-time' ? 'bg-blue-100 text-blue-800' :
             value === 'Contract' ? 'bg-orange-100 text-orange-800' : 
             'bg-gray-100 text-gray-800';
    }
    if (col === 'workType') {
      return value === 'Remote' ? 'bg-purple-100 text-purple-800' :
             value === 'Hybrid' ? 'bg-indigo-100 text-indigo-800' :
             'bg-gray-100 text-gray-800';
    }
    return '';
  };

  const renderCell = (job, col) => {
    if (col === 'role') {
      return 'N/A';
    }
    if (col === 'final-salary') {
      const salary = job['salary'];
      const salaryRange = job['salary_range'];
      if (salaryRange && salaryRange !== 'N/A') {
        return salaryRange;
      } else if (salary && salary !== 'N/A') {
        return salary;
      } else {
        return 'N/A';
      }
    }
    if (col === 'title') {
      return (
        <span
          className="text-Black-700  cursor-pointer hover:text-black-900"
          onClick={e => {
            e.stopPropagation();
            setJobModalContent({ title: job['title'], description: job['description'] });
            setJobModalOpen(true);
          }}
        >
          {formatCellValue(job[col])}
        </span>
      );
    }
    const value = job[col];
    const badgeColor = getCellBadgeColor(col, value);
    if (badgeColor && value) {
      return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeColor}`}>
          {formatCellValue(value)}
        </span>
      );
    }
    return formatCellValue(value);
  };

  // Calculate display stats
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, total);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Bulk action bar */}
      {selectedRows.length > 0 && (
        <div className="fixed top-0 left-0 w-full z-40 bg-blue-700 text-white flex items-center justify-between px-6 py-3 shadow-lg animate-fadeIn">
          <div>
            <span className="font-semibold">{selectedRows.length} selected</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleBulkAnalyze}
              className="bg-white text-blue-700 px-4 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors duration-200 shadow"
            >
              Analyze
            </button>
            <button
              onClick={handleExportSelected}
              className="bg-green-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-600 transition-colors duration-200 shadow"
            >
              Export to Excel
            </button>
            <button
              onClick={() => setSelectedRows([])}
              className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-800 transition-colors duration-200"
            >
              Clear
            </button>
          </div>
        </div>
      )}
      {/* Bulk action notification */}
      {bulkMessage && (
        <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg animate-fadeIn">
          {bulkMessage}
        </div>
      )}
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Job Listings</h1>
          <p className="text-gray-600">Discover your next career opportunity</p>
        </div>

        {/* Filters Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
            <div className="flex items-center space-x-2">
              <FilterIcon />
              <h2 className="text-lg font-semibold text-white">Search & Filter</h2>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
              {/* Sector Dropdown - Backend Based */}
              <div className="relative">
                <select
                  name="sector"
                  value={filters.sector}
                  onChange={handleFilterChange}
                  className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                >
                  <option value="">Filter by industry</option>
                  <option value="Financial Services">Financial Services</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Banking">Banking</option>
                  <option value="IT Services and IT Consulting">IT Services and IT Consulting</option>
                  <option value="Software Development">Software Development</option>
                  <option value="Retail">Retail</option>
                  <option value="Food and Beverage Services">Food and Beverage Services</option>
                  <option value="Oil and Gas">Oil and Gas</option>
                  <option value="Insurance">Insurance</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Technology">Technology</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Telecommunications">Telecommunications</option>
                  <option value="Pharmaceuticals">Pharmaceuticals</option>
                </select>
                
              </div>

              {/* Company Dropdown - Backend Based */}
              <div className="relative">
                <select
                  name="companyName"
                  value={filters.companyName}
                  onChange={handleFilterChange}
                  className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                >
                  <option value="">Filter by company</option>
                  {[...new Set([
                    "Societe Generale","Netflix","BBVA","Scotiabank","Morgan Stanley","JPMorganChase","Mizuho","TD","Citi","Deutsche Bank","BNP Paribas","Crédit Agricole CIB","Boeing","Visa","Wells Fargo","Amazon","Northwestern Mutual","IBM","Lowe's Companies, Inc.","Nestlé","The Walt Disney Company","MetLife","Microsoft","U.S. Bank","StoneX Group Inc.","Siemens Energy","Lockheed Martin","RTX","Lennar","Intel Corporation","Freddie Mac","Abbott","Prudential Financial","Siemens","Broadcom","ING","MUFG","PepsiCo","ExxonMobil","Chubb","bp","L'Oréal","Sysco","Bank of America","Johnson & Johnson","Salesforce","Dollar General","CVS Health","Allstate","Magnit","RBC","The Home Depot","Humana","aramco","Glencore","Intesa Sanpaolo","AbbVie","Cigna Healthcare","Mondel?z International","Shell","Unilever","UPS","TD SYNNEX","SLB","TotalEnergies","Eni","Brookfield","Tesco","GE Vernova","Walgreens Boots Alliance","Medtronic","ABB","CRH","World Kinect","VINCI"
                  ])].sort().map(company => (
                    <option key={company} value={company}>{company}</option>
                  ))}
                </select>
                
              </div>

              {/* Job Title Dropdown - Backend Based */}
              <div className="relative">
                <select
                  name="title"
                  value={filters.title}
                  onChange={handleFilterChange}
                  className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                >
                  <option value="">Filter by job title</option>
                  <option value="Associate">Associate</option>
                  <option value="Finance">Finance</option>
                  <option value="Analyst">Analyst</option>
                  <option value="Engineer">Engineer</option>
                  <option value="Manager">Manager</option>
                  <option value="Developer">Developer</option>
                  <option value="Consultant">Consultant</option>
                  <option value="Director">Director</option>
                  <option value="Intern">Intern</option>
                  <option value="Specialist">Specialist</option>
                  <option value="Coordinator">Coordinator</option>
                  <option value="Architect">Architect</option>
                  <option value="Lead">Lead</option>
                  <option value="Senior">Senior</option>
                  <option value="Junior">Junior</option>
                </select>
               
              </div>

              {/* Location Dropdown - Backend Based */}
              <div className="relative">
                <select
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                >
                  <option value="">Filter by location</option>
                  <option value="London">London</option>
                  <option value="New York">New York</option>
                  <option value="United States">United States</option>
                  <option value="USA">USA</option>
                  <option value="Paris">Paris</option>
                  <option value="Tokyo">Tokyo</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Sydney">Sydney</option>
                  <option value="Chicago">Chicago</option>
                  <option value="San Francisco">San Francisco</option>
                  <option value="Berlin">Berlin</option>
                  <option value="Toronto">Toronto</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
                
              </div>

              {/* Company Size Dropdown - Backend Based */}
              <div className="relative">
                <select
                  name="companySize"
                  value={filters.companySize}
                  onChange={handleFilterChange}
                  className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                >
                  <option value="">Filter by company size</option>
                  <option value="1-10">1-10</option>
                  <option value="10-100">10-100</option>
                  <option value="100-1000">100-1,000</option>
                  <option value="1,000-10,000">1,000-10,000</option>
                  <option value="10,000-50,000">10,000-50,000</option>
                  <option value="50,000-100,000">50,000-100,000</option>
                  <option value="100,000-250,000">100,000-250,000</option>
                  <option value="250,000+">250,000+</option>
                </select>
                
              </div>
            </div>

            {/* Search all columns - Backend Based */}
            <div className="mb-6">
              <div className="relative max-w-2xl mx-auto">
                <input
                  placeholder="Search across all columns..."
                  value={search}
                  onChange={handleSearchChange}
                  className="w-full pl-4 pr-12 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white text-lg"
                />
               
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <label className="text-sm font-medium text-gray-700">Results per page:</label>
                <select
                  value={pageSize}
                  onChange={handlePageSizeChange}
                  className="px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  {PAGE_SIZES.map((ps) => (
                    <option key={ps} value={ps}>{ps}</option>
                  ))}
                </select>
              </div>
              
              <button
                onClick={handleReset}
                className="flex items-center space-x-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200 font-medium"
              >
                <ResetIcon />
                <span>Reset All Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Total Jobs Found</h3>
              <p className="text-3xl font-bold text-blue-600">{total.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500">Page {currentPage} of {totalPages}</p>
              <p className="text-sm text-gray-500">
                Showing {startIndex + 1}-{endIndex} of {total} results
              </p>
            </div>
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Collapsed columns chips */}
          <div className="flex flex-wrap gap-2 p-3">
            {columns.filter(col => !visibleColumns[col]).map(col => (
              <span key={col} className="inline-flex items-center bg-gray-200 text-gray-700 rounded-full px-3 py-1 text-xs font-medium">
                {columnLabels[col] || col}
                <button onClick={() => uncollapseColumn(col)} className="ml-1 focus:outline-none">
                  <CrossIcon />
                </button>
              </span>
            ))}
          </div>
          <div className="overflow-x-auto">
            {loading ? (
              <div className="p-8">
                <LoadingSkeleton />
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                    {/* Bulk select checkbox header */}
                    <th className="px-4 py-4 text-left">
                      <input
                        type="checkbox"
                        checked={selectedRows.length === jobs.length && jobs.length > 0}
                        onChange={handleSelectAll}
                        aria-label="Select all rows"
                        className="accent-blue-600 w-4 h-4"
                      />
                    </th>
                    {columns.filter(col => visibleColumns[col]).map((col) => (
                      <th
                        key={col}
                        className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider min-w-[120px]"
                      >
                        {columnLabels[col] || col}
                        <button onClick={() => collapseColumn(col)} className="ml-2 focus:outline-none" title="Collapse column">
                          <MinusIcon />
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {jobs.map((job, idx) => {
                    const id = job.id ?? idx;
                    return (
                      <tr
                        key={id}
                        className={`hover:bg-blue-50 transition-colors duration-150 cursor-pointer group ${selectedRows.includes(id) ? 'bg-blue-100/60' : ''}`}
                      >
                        {/* Bulk select checkbox cell */}
                        <td className="px-4 py-4">
                          <input
                            type="checkbox"
                            checked={selectedRows.includes(id)}
                            onChange={() => handleRowSelect(job, idx)}
                            aria-label={`Select row ${idx + 1}`}
                            className="accent-blue-600 w-4 h-4"
                            onClick={e => e.stopPropagation()}
                          />
                        </td>
                        {columns.filter(col => visibleColumns[col]).map((col) => (
                          <td
                            key={col}
                            className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-blue-700 transition-colors duration-150"
                            onClick={() => handleCellClick(columnLabels[col] || col, job[col])}
                            title={String(job[col] || 'N/A')}
                          >
                            <div className="max-w-[200px] truncate">
                              {renderCell(job, col)}
                            </div>
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Enhanced Pagination */}
        {total > 0 && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-900">{startIndex + 1}</span> to{' '}
              <span className="font-medium text-gray-900">{endIndex}</span> of{' '}
              <span className="font-medium text-gray-900">{total}</span> results
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                Previous
              </button>
              
              <div className="flex space-x-1">
                {totalPages > 1 && getPageNumbers().map((pageNum, index) => (
                  pageNum === '...' ? (
                    <span key={`dots-${index}`} className="px-3 py-2 text-sm text-gray-400">...</span>
                  ) : (
                    <button
                      key={pageNum}
                      onClick={() => goToPage(pageNum)}
                      className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                        currentPage === pageNum
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                ))}
              </div>
              
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* No results message */}
        {!loading && jobs.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">No jobs found matching your criteria</div>
            <button
              onClick={handleReset}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Enhanced Modal */}
        {modalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden animate-scaleIn">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">{modalContent.col}</h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-white hover:text-gray-200 transition-colors duration-200 p-1"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                <div className="prose max-w-none">
                  <div className="text-gray-700 whitespace-pre-wrap break-words text-sm leading-relaxed">
                    {modalContent.value || 'No data available'}
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-6 py-4 flex justify-end border-t border-gray-100">
                <button
                  onClick={() => {
                    if (modalContent.value) {
                      navigator.clipboard.writeText(String(modalContent.value));
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1200);
                    }
                  }}
                  className="mr-3 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Job Title/Description Modal */}
        {jobModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden animate-scaleIn">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">{jobModalContent.title}</h3>
                <button
                  onClick={() => setJobModalOpen(false)}
                  className="text-white hover:text-gray-200 transition-colors duration-200 p-1"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                <div className="prose max-w-none">
                  <div className="text-gray-700 whitespace-pre-wrap break-words text-base leading-relaxed">
                    {jobModalContent.description || 'No description available.'}
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-6 py-4 flex justify-end border-t border-gray-100">
                <button
                  onClick={() => setJobModalOpen(false)}
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        @keyframes scaleIn {
          from { 
            transform: scale(0.95); 
            opacity: 0;
          }
          to { 
            transform: scale(1); 
            opacity: 1;
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        
        .container {
          max-width: 1400px;
        }
      `}</style>
    </div>
  );
}
