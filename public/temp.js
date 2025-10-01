// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useRouter } from 'next/router';

// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: '', title: '', location: '' });
//   const [search, setSearch] = useState('');

//   useEffect(() => {
//     if (!router.isReady) return;
//     (async () => {
//       await fetchJobs();
//     })();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: '', title: '', location: '' });
//     setSearch('');
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Job Table</h2>
//       <div style={{ marginBottom: 16 }}>
//         <input
//           name="companyName"
//           placeholder="Filter companyName (; for multiple)"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           style={{ marginRight: 8 }}
//         />
//         <input
//           name="title"
//           placeholder="Filter title (; for multiple)"
//           value={filters.title}
//           onChange={handleFilterChange}
//           style={{ marginRight: 8 }}
//         />
//         <input
//           name="location"
//           placeholder="Filter location (; for multiple)"
//           value={filters.location}
//           onChange={handleFilterChange}
//           style={{ marginRight: 8 }}
//         />
//         <input
//           placeholder="Search all columns (; for multiple)"
//           value={search}
//           onChange={handleSearchChange}
//           style={{ marginRight: 8 }}
//         />
//         <button onClick={handleReset}>Reset</button>
//       </div>
//       <div style={{ marginBottom: 16 }}>
//         Page Size:&nbsp;
//         <select value={pageSize} onChange={handlePageSizeChange}>
//           {PAGE_SIZES.map(ps => <option key={ps} value={ps}>{ps}</option>)}
//         </select>
//       </div>
//       <table border="1" cellPadding="4" style={{ width: '100%', fontSize: 14 }}>
//         <thead>
//           <tr>
//             {columns.map(col => <th key={col}>{col}</th>)}
//           </tr>
//         </thead>
//         <tbody>
//           {jobs.map((job, idx) => (
//             <tr key={job.id || idx}>
//               {columns.map(col => <td key={col}>{job[col]}</td>)}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <div style={{ marginTop: 16 }}>
//         Page: {currentPage} / {totalPages}
//         <button onClick={() => goToPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1} style={{ marginLeft: 8 }}>Prev</button>
//         <button onClick={() => goToPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages} style={{ marginLeft: 8 }}>Next</button>
//       </div>
//       <div style={{ marginTop: 8 }}>Total jobs: {total}</div>
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     if (!router.isReady) return;
//     (async () => {
//       await fetchJobs();
//     })();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Job Listings</h2>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-3 mb-6">
//         <input
//           name="companyName"
//           placeholder="Filter by company"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           name="title"
//           placeholder="Filter by title"
//           value={filters.title}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           name="location"
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           placeholder="Search all columns"
//           value={search}
//           onChange={handleSearchChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none flex-1 min-w-[200px]"
//         />
//         <button
//           onClick={handleReset}
//           className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg shadow-sm"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Page Size */}
//       <div className="mb-4">
//         <label className="mr-2 font-medium text-gray-700">Page Size:</label>
//         <select
//           value={pageSize}
//           onChange={handlePageSizeChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         >
//           {PAGE_SIZES.map((ps) => (
//             <option key={ps} value={ps}>
//               {ps}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
//         <table className="w-full text-sm text-left border-collapse">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               {columns.map((col) => (
//                 <th key={col} className="px-4 py-2 border-b">
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map((job, idx) => (
//               <tr key={job.id || idx} className="hover:bg-gray-50">
//                 {columns.map((col) => (
//                   <td key={col} className="px-4 py-2 border-b text-gray-700">
//                     {job[col]}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between mt-6">
//         <div className="text-gray-700">
//           Page <span className="font-semibold">{currentPage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </div>
//         <div className="space-x-2">
//           <button
//             onClick={() => goToPage(Math.max(1, currentPage - 1))}
//             disabled={currentPage === 1}
//             className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg shadow-sm disabled:opacity-50"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//             disabled={currentPage === totalPages}
//             className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Total */}
//       <div className="mt-3 text-gray-600">
//         Total jobs: <span className="font-semibold">{total}</span>
//       </div>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {   // ✅ default export is a React component
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-6 text-white">Job Listings</h2>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-3 mb-6">
//         <input
//           name="companyName"
//           placeholder="Filter by company"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           name="title"
//           placeholder="Filter by title"
//           value={filters.title}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           name="location"
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           placeholder="Search all columns"
//           value={search}
//           onChange={handleSearchChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none flex-1 min-w-[200px]"
//         />
//         <button
//           onClick={handleReset}
//           className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg shadow-sm"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Page Size */}
//       <div className="mb-4">
//         <label className="mr-2 font-medium text-white">Page Size:</label>
//         <select
//           value={pageSize}
//           onChange={handlePageSizeChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         >
//           {PAGE_SIZES.map((ps) => (
//             <option key={ps} value={ps}>
//               {ps}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
//         <table className="w-full text-sm text-left border-collapse">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col}
//                   className="px-4 py-2 border-b w-48 truncate"
//                 >
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map((job, idx) => (
//               <tr key={job.id || idx} className="hover:bg-gray-50">
//                 {columns.map((col) => (
//                   <td
//                     key={col}
//                     className="px-4 py-2 border-b text-gray-700 w-48 max-w-[12rem] truncate"
//                     title={job[col]}  // tooltip to show full text on hover
//                   >
//                     {job[col]}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between mt-6">
//         <div className="text-white">
//           Page <span className="font-semibold">{currentPage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </div>
//         <div className="space-x-2">
//           <button
//             onClick={() => goToPage(Math.max(1, currentPage - 1))}
//             disabled={currentPage === 1}
//             className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg shadow-sm disabled:opacity-50"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//             disabled={currentPage === totalPages}
//             className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Total */}
//       <div className="mt-3 text-white">
//         Total jobs: <span className="font-semibold">{total}</span>
//       </div>
//     </div>
//   );
// }

// pages/[page].js
// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-6 text-white">Job Listings</h2>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-3 mb-6">
//         <input
//           name="companyName"
//           placeholder="Filter by company"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           name="title"
//           placeholder="Filter by title"
//           value={filters.title}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           name="location"
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={handleFilterChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
//         />
//         <input
//           placeholder="Search all columns"
//           value={search}
//           onChange={handleSearchChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none flex-1 min-w-[200px]"
//         />
//         <button
//           onClick={handleReset}
//           className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg shadow-sm"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Page Size */}
//       <div className="mb-4">
//         <label className="mr-2 font-medium text-white">Page Size:</label>
//         <select
//           value={pageSize}
//           onChange={handlePageSizeChange}
//           className="px-3 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-white"
//         >
//           {PAGE_SIZES.map((ps) => (
//             <option key={ps} value={ps}>
//               {ps}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
//         <table className="w-full text-sm text-left border-collapse">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col}
//                   className="px-4 py-2 border-b w-48 truncate"
//                 >
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map((job, idx) => (
//               <tr key={job.id || idx} className="hover:bg-gray-50">
//                 {columns.map((col) => (
//                   <td
//                     key={col}
//                     className="px-4 py-2 border-b text-gray-700 w-48 max-w-[12rem] truncate cursor-pointer hover:bg-blue-50"
//                     title={job[col]}
//                     onClick={() => handleCellClick(col, job[col])}
//                   >
//                     {job[col]}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between mt-6">
//         <div className="text-white">
//           Page <span className="font-semibold">{currentPage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </div>
//         <div className="space-x-2">
//           <button
//             onClick={() => goToPage(Math.max(1, currentPage - 1))}
//             disabled={currentPage === 1}
//             className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-black rounded-lg shadow-sm disabled:opacity-50"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//             disabled={currentPage === totalPages}
//             className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm disabled:opacity-50"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Total */}
//       <div className="mt-3 text-white">
//         Total jobs: <span className="font-semibold">{total}</span>
//       </div>

//       {/* Modal */}
//       {modalOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
//           onClick={() => setModalOpen(false)} // close on background click
//         >
//           <div
//             className="bg-white rounded-xl shadow-lg p-6 max-w-2xl w-full"
//             onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
//           >
//             <h3 className="text-lg font-bold mb-3 text-gray-800">
//               {modalContent.col}
//             </h3>
//             <div className="text-gray-700 whitespace-pre-wrap break-words max-h-[400px] overflow-y-auto">
//               {modalContent.value || "No data available"}
//             </div>
//             <div className="mt-4 flex justify-end">
//               <button
//                 onClick={() => setModalOpen(false)}
//                 className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-sm"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
//   };

//   return (
//     <div className="p-6 bg-gray-900 min-h-screen">
//       <h2 className="text-3xl font-extrabold mb-8 text-white">Job Listings</h2>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-4 mb-6">
//         <input
//           name="companyName"
//           placeholder="Filter by company"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           name="title"
//           placeholder="Filter by title"
//           value={filters.title}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           name="location"
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           placeholder="Search all columns"
//           value={search}
//           onChange={handleSearchChange}
//           className="flex-1 min-w-[200px] px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <button
//           onClick={handleReset}
//           className="px-5 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg shadow transition"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Page Size */}
//       <div className="mb-6 flex items-center gap-3">
//         <label className="font-medium text-gray-200">Page Size:</label>
//         <select
//           value={pageSize}
//           onChange={handlePageSizeChange}
//           className="px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           {PAGE_SIZES.map((ps) => (
//             <option key={ps} value={ps}>
//               {ps}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto bg-gray-800 rounded-xl shadow-lg border border-gray-700">
//         <table className="w-full text-sm text-left">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col}
//                   className="px-4 py-3 font-semibold text-sm border-b border-gray-700 whitespace-nowrap"
//                 >
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map((job, idx) => (
//               <tr
//                 key={job.id || idx}
//                 className="hover:bg-gray-700 transition"
//               >
//                 {columns.map((col) => (
//                   <td
//                     key={col}
//                     className="px-4 py-2 border-b border-gray-700 text-gray-200 max-w-[12rem] truncate cursor-pointer hover:text-blue-400"
//                     title={job[col]}
//                     onClick={() => handleCellClick(col, job[col])}
//                   >
//                     {job[col]}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between mt-8">
//         <div className="text-gray-300">
//           Page <span className="font-semibold">{currentPage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </div>
//         <div className="space-x-3">
//           <button
//             onClick={() => goToPage(Math.max(1, currentPage - 1))}
//             disabled={currentPage === 1}
//             className="px-5 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//             disabled={currentPage === totalPages}
//             className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Total */}
//       <div className="mt-4 text-gray-300">
//         Total jobs: <span className="font-semibold">{total}</span>
//       </div>

//       {/* Modal */}
//       {modalOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
//           onClick={() => setModalOpen(false)}
//         >
//           <div
//             className="bg-gray-900 rounded-xl shadow-2xl p-6 max-w-3xl w-full border border-gray-700"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3 className="text-xl font-bold mb-4 text-white">
//               {modalContent.col}
//             </h3>
//             <div className="text-gray-300 whitespace-pre-wrap break-words max-h-[400px] overflow-y-auto">
//               {modalContent.value || "No data available"}
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setModalOpen(false)}
//                 className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
//   };

//   return (
//     <div className="p-6 bg-gray-900 min-h-screen">
//       <h2 className="text-3xl font-extrabold mb-8 text-white">Job Listings</h2>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-4 mb-6">
//         <input
//           name="companyName"
//           placeholder="Filter by company"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           name="title"
//           placeholder="Filter by title"
//           value={filters.title}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           name="location"
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           placeholder="Search all columns"
//           value={search}
//           onChange={handleSearchChange}
//           className="flex-1 min-w-[200px] px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <button
//           onClick={handleReset}
//           className="px-5 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg shadow transition"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Page Size */}
//       <div className="mb-6 flex items-center gap-3">
//         <label className="font-medium text-gray-200">Page Size:</label>
//         <select
//           value={pageSize}
//           onChange={handlePageSizeChange}
//           className="px-4 py-2 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           {PAGE_SIZES.map((ps) => (
//             <option key={ps} value={ps}>
//               {ps}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto bg-gray-800 rounded-xl shadow-lg border border-gray-700">
//         <table className="w-full text-sm text-left">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col}
//                   className="px-4 py-3 font-semibold text-sm border-b border-gray-700 whitespace-nowrap"
//                 >
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map((job, idx) => (
//               <tr
//                 key={job.id || idx}
//                 className="hover:bg-gray-700 transition"
//               >
//                 {columns.map((col) => (
//                   <td
//                     key={col}
//                     className="px-4 py-2 border-b border-gray-700 text-gray-200 max-w-[12rem] truncate cursor-pointer hover:text-blue-400"
//                     title={job[col]}
//                     onClick={() => handleCellClick(col, job[col])}
//                   >
//                     {job[col]}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between mt-8">
//         <div className="text-gray-300">
//           Page <span className="font-semibold">{currentPage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </div>
//         <div className="space-x-3">
//           <button
//             onClick={() => goToPage(Math.max(1, currentPage - 1))}
//             disabled={currentPage === 1}
//             className="px-5 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//             disabled={currentPage === totalPages}
//             className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Total */}
//       <div className="mt-4 text-gray-300">
//         Total jobs: <span className="font-semibold">{total}</span>
//       </div>

//       {/* Modal with backdrop blur */}
//       {modalOpen && (
//         <div
//           className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
//           onClick={() => setModalOpen(false)}
//         >
//           <div
//             className="bg-gray-900 rounded-xl shadow-2xl p-6 max-w-3xl w-full border border-gray-700"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3 className="text-xl font-bold mb-4 text-white">
//               {modalContent.col}
//             </h3>
//             <div className="text-gray-300 whitespace-pre-wrap break-words max-h-[400px] overflow-y-auto">
//               {modalContent.value || "No data available"}
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setModalOpen(false)}
//                 className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
//   };

//   return (
//     <div className="p-6 bg-white min-h-screen">
//       <h2 className="text-3xl font-extrabold mb-8 text-gray-900">Job Listings</h2>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-4 mb-6">
//         <input
//           name="companyName"
//           placeholder="Filter by company"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           name="title"
//           placeholder="Filter by title"
//           value={filters.title}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           name="location"
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <input
//           placeholder="Search all columns"
//           value={search}
//           onChange={handleSearchChange}
//           className="flex-1 min-w-[200px] px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <button
//           onClick={handleReset}
//           className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg shadow transition"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Page Size */}
//       <div className="mb-6 flex items-center gap-3">
//         <label className="font-medium text-gray-700">Page Size:</label>
//         <select
//           value={pageSize}
//           onChange={handlePageSizeChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           {PAGE_SIZES.map((ps) => (
//             <option key={ps} value={ps}>
//               {ps}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-gray-200">
//         <table className="w-full text-sm text-left">
//           <thead className="bg-blue-600 text-white">
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col}
//                   className="px-4 py-3 font-semibold text-sm border-b border-gray-200 whitespace-nowrap"
//                 >
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map((job, idx) => (
//               <tr
//                 key={job.id || idx}
//                 className="hover:bg-gray-50 transition"
//               >
//                 {columns.map((col) => (
//                   <td
//                     key={col}
//                     className="px-4 py-2 border-b border-gray-200 text-gray-700 max-w-[12rem] truncate cursor-pointer hover:text-blue-600"
//                     title={job[col]}
//                     onClick={() => handleCellClick(col, job[col])}
//                   >
//                     {job[col]}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between mt-8">
//         <div className="text-gray-700">
//           Page <span className="font-semibold">{currentPage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </div>
//         <div className="space-x-3">
//           <button
//             onClick={() => goToPage(Math.max(1, currentPage - 1))}
//             disabled={currentPage === 1}
//             className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//             disabled={currentPage === totalPages}
//             className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Total */}
//       <div className="mt-4 text-gray-700">
//         Total jobs: <span className="font-semibold">{total}</span>
//       </div>

//       {/* Modal with backdrop blur */}
//       {modalOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
//           onClick={() => setModalOpen(false)}
//         >
//           <div
//             className="bg-white rounded-xl shadow-2xl p-6 max-w-3xl w-full border border-gray-200"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3 className="text-xl font-bold mb-4 text-gray-900">
//               {modalContent.col}
//             </h3>
//             <div className="text-gray-700 whitespace-pre-wrap break-words max-h-[400px] overflow-y-auto">
//               {modalContent.value || "No data available"}
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setModalOpen(false)}
//                 className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }


// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <h2 className="text-3xl font-bold mb-8 text-gray-900">Job Listings</h2>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
//         <input
//           name="companyName"
//           placeholder="Filter by company"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
//         />
//         <input
//           name="title"
//           placeholder="Filter by title"
//           value={filters.title}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
//         />
//         <input
//           name="location"
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
//         />
//         <input
//           placeholder="Search all columns"
//           value={search}
//           onChange={handleSearchChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-[2]"
//         />
//         <button
//           onClick={handleReset}
//           className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg shadow transition"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Page Size */}
//       <div className="mb-6 flex items-center gap-3">
//         <label className="font-medium text-gray-700">Page Size:</label>
//         <select
//           value={pageSize}
//           onChange={handlePageSizeChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           {PAGE_SIZES.map((ps) => (
//             <option key={ps} value={ps}>
//               {ps}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-200">
//         <table className="w-full text-sm text-left">
//           <thead className="bg-blue-600 text-white sticky top-0">
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col}
//                   className="px-4 py-3 font-semibold text-sm border-b border-gray-200 whitespace-nowrap"
//                 >
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map((job, idx) => (
//               <tr
//                 key={job.id || idx}
//                 className="hover:bg-blue-50 transition cursor-pointer"
//               >
//                 {columns.map((col) => (
//                   <td
//                     key={col}
//                     className="px-4 py-2 border-b border-gray-200 text-gray-700 max-w-[12rem] truncate"
//                     title={job[col]}
//                     onClick={() => handleCellClick(col, job[col])}
//                   >
//                     {job[col]}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between mt-8">
//         <div className="text-gray-700">
//           Page <span className="font-semibold">{currentPage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </div>
//         <div className="space-x-3">
//           <button
//             onClick={() => goToPage(Math.max(1, currentPage - 1))}
//             disabled={currentPage === 1}
//             className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//             disabled={currentPage === totalPages}
//             className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Total */}
//       <div className="mt-4 text-gray-700">
//         Total jobs: <span className="font-semibold">{total}</span>
//       </div>

//       {/* Modal with backdrop blur + animation */}
//       {modalOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
//           onClick={() => setModalOpen(false)}
//         >
//           <div
//             className="bg-white rounded-xl shadow-2xl p-6 max-w-3xl w-full border border-gray-200 transform transition-all duration-300 scale-95 animate-scaleIn"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3 className="text-xl font-bold mb-4 text-gray-900">
//               {modalContent.col}
//             </h3>
//             <div className="text-gray-700 whitespace-pre-wrap break-words max-h-[400px] overflow-y-auto">
//               {modalContent.value || "No data available"}
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setModalOpen(false)}
//                 className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Tailwind animations */}
//       <style jsx global>{`
//         @keyframes fadeIn {
//           from { opacity: 0 }
//           to { opacity: 1 }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.2s ease-in-out;
//         }
//         @keyframes scaleIn {
//           from { transform: scale(0.95); opacity: 0 }
//           to { transform: scale(1); opacity: 1 }
//         }
//         .animate-scaleIn {
//           animation: scaleIn 0.25s ease-out;
//         }
//       `}</style>
//     </div>
//   );
// }

// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// // Column keys (backend fields)
// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// // Friendly labels for headers
// const columnLabels = {
//   title: "Job Title",
//   location: "Location",
//   postedTime: "Posted Time",
//   publishedAt: "Published Date",
//   jobUrl: "Job URL",
//   companyName: "Company Name",
//   companyUrl: "Company URL",
//   description: "Description",
//   applicationsCount: "Applications",
//   contractType: "Contract Type",
//   experienceLevel: "Experience Level",
//   workType: "Work Type",
//   sector: "Sector",
//   salary: "Salary",
//   applyUrl: "Apply URL",
//   applyType: "Apply Type",
//   benefits: "Benefits",
//   team_description: "Team Description",
//   reporting_line: "Reporting Line",
//   employment_type: "Employment Type",
//   travel_requirements: "Travel Requirements",
//   responsibilities_bullets: "Responsibilities",
//   responsibility_keywords: "Responsibility Keywords",
//   technical_skills: "Technical Skills",
//   soft_skills: "Soft Skills",
//   certifications: "Certifications",
//   education_level: "Education Level",
//   experience_required: "Experience Required",
//   values_mentioned: "Values Mentioned",
//   cultural_cues: "Cultural Cues",
//   salary_range: "Salary Range",
// };

// const PAGE_SIZES = [50, 100, 200];

// export default function JobTablePage() {
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     let params = { page: currentPage, page_size: pageSize };
//     Object.entries(filters).forEach(([key, val]) => {
//       if (val) params[key] = val;
//     });
//     if (search) params.search = search;
//     const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//     setJobs(res.data.results);
//     setTotal(res.data.total);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
//   };

//   return (
//     <div className="p-8 bg-gray-50 min-h-screen">
//       <h2 className="text-3xl font-bold mb-8 text-gray-900">Job Listings</h2>

//       {/* Filters */}
//       <div className="flex flex-wrap gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
//         <input
//           name="companyName"
//           placeholder="Filter by company"
//           value={filters.companyName}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
//         />
//         <input
//           name="title"
//           placeholder="Filter by title"
//           value={filters.title}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
//         />
//         <input
//           name="location"
//           placeholder="Filter by location"
//           value={filters.location}
//           onChange={handleFilterChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
//         />
//         <input
//           placeholder="Search all columns"
//           value={search}
//           onChange={handleSearchChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-[2]"
//         />
//         <button
//           onClick={handleReset}
//           className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg shadow transition"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Page Size */}
//       <div className="mb-6 flex items-center gap-3">
//         <label className="font-medium text-gray-700">Page Size:</label>
//         <select
//           value={pageSize}
//           onChange={handlePageSizeChange}
//           className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         >
//           {PAGE_SIZES.map((ps) => (
//             <option key={ps} value={ps}>
//               {ps}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Table */}
//       <div className="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-200">
//         <table className="w-full text-sm text-left">
//           <thead className="bg-blue-600 text-white sticky top-0 z-10">
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col}
//                   className="px-4 py-3 font-semibold text-xs uppercase tracking-wider border-b border-blue-500 text-center"
//                 >
//                   {columnLabels[col] || col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {jobs.map((job, idx) => (
//               <tr
//                 key={job.id || idx}
//                 className="hover:bg-blue-50 transition cursor-pointer"
//               >
//                 {columns.map((col) => (
//                   <td
//                     key={col}
//                     className="px-4 py-2 border-b border-gray-200 text-gray-700 max-w-[12rem] truncate text-center"
//                     title={job[col]}
//                     onClick={() => handleCellClick(col, job[col])}
//                   >
//                     {job[col]}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex items-center justify-between mt-8">
//         <div className="text-gray-700">
//           Page <span className="font-semibold">{currentPage}</span> of{" "}
//           <span className="font-semibold">{totalPages}</span>
//         </div>
//         <div className="space-x-3">
//           <button
//             onClick={() => goToPage(Math.max(1, currentPage - 1))}
//             disabled={currentPage === 1}
//             className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Prev
//           </button>
//           <button
//             onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//             disabled={currentPage === totalPages}
//             className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow disabled:opacity-50 transition"
//           >
//             Next
//           </button>
//         </div>
//       </div>

//       {/* Total */}
//       <div className="mt-4 text-gray-700">
//         Total jobs: <span className="font-semibold">{total}</span>
//       </div>

//       {/* Modal with backdrop blur + animation */}
//       {modalOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
//           onClick={() => setModalOpen(false)}
//         >
//           <div
//             className="bg-white rounded-xl shadow-2xl p-6 max-w-3xl w-full border border-gray-200 transform transition-all duration-300 scale-95 animate-scaleIn"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3 className="text-xl font-bold mb-4 text-gray-900">
//               {modalContent.col}
//             </h3>
//             <div className="text-gray-700 whitespace-pre-wrap break-words max-h-[400px] overflow-y-auto">
//               {modalContent.value || "No data available"}
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setModalOpen(false)}
//                 className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Tailwind animations */}
//       <style jsx global>{`
//         @keyframes fadeIn {
//           from { opacity: 0 }
//           to { opacity: 1 }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.2s ease-in-out;
//         }
//         @keyframes scaleIn {
//           from { transform: scale(0.95); opacity: 0 }
//           to { transform: scale(1); opacity: 1 }
//         }
//         .animate-scaleIn {
//           animation: scaleIn 0.25s ease-out;
//         }
//       `}</style>
//     </div>
//   );
// }


// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// // Column keys (backend fields)
// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// // Friendly labels for headers
// const columnLabels = {
//   title: "Job Title",
//   location: "Location",
//   postedTime: "Posted Time",
//   publishedAt: "Published Date",
//   jobUrl: "Job URL",
//   companyName: "Company Name",
//   companyUrl: "Company URL",
//   description: "Description",
//   applicationsCount: "Applications",
//   contractType: "Contract Type",
//   experienceLevel: "Experience Level",
//   workType: "Work Type",
//   sector: "Sector",
//   salary: "Salary",
//   applyUrl: "Apply URL",
//   applyType: "Apply Type",
//   benefits: "Benefits",
//   team_description: "Team Description",
//   reporting_line: "Reporting Line",
//   employment_type: "Employment Type",
//   travel_requirements: "Travel Requirements",
//   responsibilities_bullets: "Responsibilities",
//   responsibility_keywords: "Responsibility Keywords",
//   technical_skills: "Technical Skills",
//   soft_skills: "Soft Skills",
//   certifications: "Certifications",
//   education_level: "Education Level",
//   experience_required: "Experience Required",
//   values_mentioned: "Values Mentioned",
//   cultural_cues: "Cultural Cues",
//   salary_range: "Salary Range",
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
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     setLoading(true);
//     try {
//       let params = { page: currentPage, page_size: pageSize };
//       Object.entries(filters).forEach(([key, val]) => {
//         if (val) params[key] = val;
//       });
//       if (search) params.search = search;
//       const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//       setJobs(res.data.results);
//       setTotal(res.data.total);
//     } catch (error) {
//       console.error("Error fetching jobs:", error);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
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

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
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
//               <div className="relative">
//                 <input
//                   name="companyName"
//                   placeholder="Filter by company"
//                   value={filters.companyName}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="title"
//                   placeholder="Filter by job title"
//                   value={filters.title}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="location"
//                   placeholder="Filter by location"
//                   value={filters.location}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative lg:col-span-1">
//                 <input
//                   placeholder="Search all columns"
//                   value={search}
//                   onChange={handleSearchChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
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
//                 className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
//               >
//                 <ResetIcon />
//                 <span>Reset Filters</span>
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
//               <p className="text-sm text-gray-500">Showing {Math.min((currentPage - 1) * pageSize + 1, total)}-{Math.min(currentPage * pageSize, total)} results</p>
//             </div>
//           </div>
//         </div>

//         {/* Table Card */}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
//           <div className="overflow-x-auto">
//             {loading ? (
//               <div className="p-8">
//                 <LoadingSkeleton />
//               </div>
//             ) : (
//               <table className="w-full">
//                 <thead>
//                   <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
//                     {columns.map((col) => (
//                       <th
//                         key={col}
//                         className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider min-w-[120px]"
//                       >
//                         {columnLabels[col] || col}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-100">
//                   {jobs.map((job, idx) => (
//                     <tr
//                       key={job.id || idx}
//                       className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer group"
//                     >
//                       {columns.map((col) => (
//                         <td
//                           key={col}
//                           className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-blue-700 transition-colors duration-150"
//                           onClick={() => handleCellClick(columnLabels[col] || col, job[col])}
//                           title={String(job[col] || 'N/A')}
//                         >
//                           <div className="max-w-[200px] truncate">
//                             {renderCell(job, col)}
//                           </div>
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>

//         {/* Enhanced Pagination */}
//         <div className="mt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
//           <div className="text-sm text-gray-500">
//             Showing <span className="font-medium text-gray-900">{Math.min((currentPage - 1) * pageSize + 1, total)}</span> to{' '}
//             <span className="font-medium text-gray-900">{Math.min(currentPage * pageSize, total)}</span> of{' '}
//             <span className="font-medium text-gray-900">{total}</span> results
//           </div>
          
//           <div className="flex items-center space-x-2">
//             <button
//               onClick={() => goToPage(Math.max(1, currentPage - 1))}
//               disabled={currentPage === 1}
//               className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//             >
//               Previous
//             </button>
            
//             <div className="flex space-x-1">
//               {totalPages > 1 && getPageNumbers().map((pageNum, index) => (
//                 pageNum === '...' ? (
//                   <span key={`dots-${index}`} className="px-3 py-2 text-sm text-gray-400">...</span>
//                 ) : (
//                   <button
//                     key={pageNum}
//                     onClick={() => goToPage(pageNum)}
//                     className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
//                       currentPage === pageNum
//                         ? 'bg-blue-600 text-white shadow-lg'
//                         : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
//                     }`}
//                   >
//                     {pageNum}
//                   </button>
//                 )
//               ))}
//             </div>
            
//             <button
//               onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//               disabled={currentPage === totalPages}
//               className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//             >
//               Next
//             </button>
//           </div>
//         </div>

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
//                   onClick={() => setModalContent({ col: modalContent.col, value: modalContent.value })}
//                   className="mr-3 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
//                 >
//                   Copy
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

// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// // Column keys (backend fields)
// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// // Friendly labels for headers
// const columnLabels = {
//   title: "Job Title",
//   location: "Location",
//   postedTime: "Posted Time",
//   publishedAt: "Published Date",
//   jobUrl: "Job URL",
//   companyName: "Company Name",
//   companyUrl: "Company URL",
//   description: "Description",
//   applicationsCount: "Applications",
//   contractType: "Contract Type",
//   experienceLevel: "Experience Level",
//   workType: "Work Type",
//   sector: "Sector",
//   salary: "Salary",
//   applyUrl: "Apply URL",
//   applyType: "Apply Type",
//   benefits: "Benefits",
//   team_description: "Team Description",
//   reporting_line: "Reporting Line",
//   employment_type: "Employment Type",
//   travel_requirements: "Travel Requirements",
//   responsibilities_bullets: "Responsibilities",
//   responsibility_keywords: "Responsibility Keywords",
//   technical_skills: "Technical Skills",
//   soft_skills: "Soft Skills",
//   certifications: "Certifications",
//   education_level: "Education Level",
//   experience_required: "Experience Required",
//   values_mentioned: "Values Mentioned",
//   cultural_cues: "Cultural Cues",
//   salary_range: "Salary Range",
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
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

//   useEffect(() => {
//     if (!router.isReady) return;
//     fetchJobs();
//     // eslint-disable-next-line
//   }, [currentPage, pageSize, filters, search, router.isReady]);

//   const fetchJobs = async () => {
//     setLoading(true);
//     try {
//       let params = { page: currentPage, page_size: pageSize };
//       Object.entries(filters).forEach(([key, val]) => {
//         if (val) params[key] = val;
//       });
//       if (search) params.search = search;
//       const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//       setJobs(res.data.results);
//       setTotal(res.data.total);
//     } catch (error) {
//       console.error("Error fetching jobs:", error);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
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

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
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
//               <div className="relative">
//                 <input
//                   name="companyName"
//                   placeholder="Filter by company"
//                   value={filters.companyName}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="title"
//                   placeholder="Filter by job title"
//                   value={filters.title}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="location"
//                   placeholder="Filter by location"
//                   value={filters.location}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative lg:col-span-1">
//                 <input
//                   placeholder="Search all columns"
//                   value={search}
//                   onChange={handleSearchChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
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
//                 className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
//               >
//                 <ResetIcon />
//                 <span>Reset Filters</span>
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
//               <p className="text-sm text-gray-500">Showing {Math.min((currentPage - 1) * pageSize + 1, total)}-{Math.min(currentPage * pageSize, total)} results</p>
//             </div>
//           </div>
//         </div>

//         {/* Table Card */}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
//           <div className="overflow-x-auto">
//             {loading ? (
//               <div className="p-8">
//                 <LoadingSkeleton />
//               </div>
//             ) : (
//               <table className="w-full">
//                 <thead>
//                   <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
//                     {columns.map((col) => (
//                       <th
//                         key={col}
//                         className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider min-w-[120px]"
//                       >
//                         {columnLabels[col] || col}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-100">
//                   {jobs.map((job, idx) => (
//                     <tr
//                       key={job.id || idx}
//                       className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer group"
//                     >
//                       {columns.map((col) => (
//                         <td
//                           key={col}
//                           className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-blue-700 transition-colors duration-150"
//                           onClick={() => handleCellClick(columnLabels[col] || col, job[col])}
//                           title={String(job[col] || 'N/A')}
//                         >
//                           <div className="max-w-[200px] truncate">
//                             {renderCell(job, col)}
//                           </div>
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>

//         {/* Enhanced Pagination */}
//         <div className="mt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
//           <div className="text-sm text-gray-500">
//             Showing <span className="font-medium text-gray-900">{Math.min((currentPage - 1) * pageSize + 1, total)}</span> to{' '}
//             <span className="font-medium text-gray-900">{Math.min(currentPage * pageSize, total)}</span> of{' '}
//             <span className="font-medium text-gray-900">{total}</span> results
//           </div>
          
//           <div className="flex items-center space-x-2">
//             <button
//               onClick={() => goToPage(Math.max(1, currentPage - 1))}
//               disabled={currentPage === 1}
//               className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//             >
//               Previous
//             </button>
            
//             <div className="flex space-x-1">
//               {totalPages > 1 && getPageNumbers().map((pageNum, index) => (
//                 pageNum === '...' ? (
//                   <span key={`dots-${index}`} className="px-3 py-2 text-sm text-gray-400">...</span>
//                 ) : (
//                   <button
//                     key={pageNum}
//                     onClick={() => goToPage(pageNum)}
//                     className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
//                       currentPage === pageNum
//                         ? 'bg-blue-600 text-white shadow-lg'
//                         : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
//                     }`}
//                   >
//                     {pageNum}
//                   </button>
//                 )
//               ))}
//             </div>
            
//             <button
//               onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//               disabled={currentPage === totalPages}
//               className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//             >
//               Next
//             </button>
//           </div>
//         </div>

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
//                   onClick={() => setModalContent({ col: modalContent.col, value: modalContent.value })}
//                   className="mr-3 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
//                 >
//                   Copy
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


// "use client";

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// // Column keys (backend fields)
// const columns = [
//   "title","location","postedTime","publishedAt","jobUrl","companyName","companyUrl","description","applicationsCount","contractType","experienceLevel","workType","sector","salary","applyUrl","applyType","benefits","team_description","reporting_line","employment_type","travel_requirements","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","salary_range"
// ];

// // Friendly labels for headers
// const columnLabels = {
//   title: "Job Title",
//   location: "Location",
//   postedTime: "Posted Time",
//   publishedAt: "Published Date",
//   jobUrl: "Job URL",
//   companyName: "Company Name",
//   companyUrl: "Company URL",
//   description: "Description",
//   applicationsCount: "Applications",
//   contractType: "Contract Type",
//   experienceLevel: "Experience Level",
//   workType: "Work Type",
//   sector: "Sector",
//   salary: "Salary",
//   applyUrl: "Apply URL",
//   applyType: "Apply Type",
//   benefits: "Benefits",
//   team_description: "Team Description",
//   reporting_line: "Reporting Line",
//   employment_type: "Employment Type",
//   travel_requirements: "Travel Requirements",
//   responsibilities_bullets: "Responsibilities",
//   responsibility_keywords: "Responsibility Keywords",
//   technical_skills: "Technical Skills",
//   soft_skills: "Soft Skills",
//   certifications: "Certifications",
//   education_level: "Education Level",
//   experience_required: "Experience Required",
//   values_mentioned: "Values Mentioned",
//   cultural_cues: "Cultural Cues",
//   salary_range: "Salary Range",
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
//   const router = useRouter();
//   const { page } = router.query;
//   const currentPage = Math.max(1, Number(page) || 1);

//   const [jobs, setJobs] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "" });
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);

//   // modal state
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalContent, setModalContent] = useState({ col: "", value: "" });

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
//       let params = { page: currentPage, page_size: pageSize };
//       Object.entries(filters).forEach(([key, val]) => {
//         if (val) params[key] = val;
//       });
//       if (search) params.search = search;
//       const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//       setJobs(res.data.results);
//       setTotal(res.data.total);
//     } catch (error) {
//       console.error("Error fetching jobs:", error);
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
//     setFilters({ companyName: "", title: "", location: "" });
//     setSearch("");
//     goToPage(1);
//   };

//   const goToPage = (p) => router.push(`/${p}`);

//   // open modal on cell click
//   const handleCellClick = (col, value) => {
//     setModalContent({ col, value });
//     setModalOpen(true);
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

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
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
//               <div className="relative">
//                 <input
//                   name="companyName"
//                   placeholder="Filter by company"
//                   value={filters.companyName}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="title"
//                   placeholder="Filter by job title"
//                   value={filters.title}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="location"
//                   placeholder="Filter by location"
//                   value={filters.location}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative lg:col-span-1">
//                 <input
//                   placeholder="Search all columns"
//                   value={search}
//                   onChange={handleSearchChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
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
//                 className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
//               >
//                 <ResetIcon />
//                 <span>Reset Filters</span>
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
//               <p className="text-sm text-gray-500">Showing {Math.min((currentPage - 1) * pageSize + 1, total)}-{Math.min(currentPage * pageSize, total)} results</p>
//             </div>
//           </div>
//         </div>

//         {/* Table Card */}
//         <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
//           <div className="overflow-x-auto">
//             {loading ? (
//               <div className="p-8">
//                 <LoadingSkeleton />
//               </div>
//             ) : (
//               <table className="w-full">
//                 <thead>
//                   <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
//                     {columns.map((col) => (
//                       <th
//                         key={col}
//                         className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider min-w-[120px]"
//                       >
//                         {columnLabels[col] || col}
//                       </th>
//                     ))}
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-100">
//                   {jobs.map((job, idx) => (
//                     <tr
//                       key={job.id || idx}
//                       className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer group"
//                     >
//                       {columns.map((col) => (
//                         <td
//                           key={col}
//                           className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-blue-700 transition-colors duration-150"
//                           onClick={() => handleCellClick(columnLabels[col] || col, job[col])}
//                           title={String(job[col] || 'N/A')}
//                         >
//                           <div className="max-w-[200px] truncate">
//                             {renderCell(job, col)}
//                           </div>
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>

//         {/* Enhanced Pagination */}
//         <div className="mt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
//           <div className="text-sm text-gray-500">
//             Showing <span className="font-medium text-gray-900">{Math.min((currentPage - 1) * pageSize + 1, total)}</span> to{' '}
//             <span className="font-medium text-gray-900">{Math.min(currentPage * pageSize, total)}</span> of{' '}
//             <span className="font-medium text-gray-900">{total}</span> results
//           </div>
          
//           <div className="flex items-center space-x-2">
//             <button
//               onClick={() => goToPage(Math.max(1, currentPage - 1))}
//               disabled={currentPage === 1}
//               className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//             >
//               Previous
//             </button>
            
//             <div className="flex space-x-1">
//               {totalPages > 1 && getPageNumbers().map((pageNum, index) => (
//                 pageNum === '...' ? (
//                   <span key={`dots-${index}`} className="px-3 py-2 text-sm text-gray-400">...</span>
//                 ) : (
//                   <button
//                     key={pageNum}
//                     onClick={() => goToPage(pageNum)}
//                     className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
//                       currentPage === pageNum
//                         ? 'bg-blue-600 text-white shadow-lg'
//                         : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
//                     }`}
//                   >
//                     {pageNum}
//                   </button>
//                 )
//               ))}
//             </div>
            
//             <button
//               onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//               disabled={currentPage === totalPages}
//               className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//             >
//               Next
//             </button>
//           </div>
//         </div>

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
//                   onClick={() => setModalContent({ col: modalContent.col, value: modalContent.value })}
//                   className="mr-3 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
//                 >
//                   Copy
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



// "use client";
// // Minus icon for collapse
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

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// // Column keys (backend fields)
// const columns = [
//   "title","location","publishedAt","jobUrl","companyName","companyUrl","description","experienceLevel","workType","sector","benefits","team_description","reporting_line","employment_type","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","final-salary","role","Function", "companySize"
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
//   // salary: "Salary", // removed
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
//   // salary_range: "Salary Range", // removed
//   "final-salary": "Final Salary",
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
//   // Collapsible columns state
//   const [visibleColumns, setVisibleColumns] = useState(() => {
//     const initial = {};
//     columns.forEach(col => { initial[col] = true; });
//     return initial;
//   });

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
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "", sector: "" });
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
//       let params = { page: currentPage, page_size: pageSize };
//       Object.entries(filters).forEach(([key, val]) => {
//         if (val) params[key] = val;
//       });

//             const res = await axios.get("http://localhost:8000/api/jobs/", { params });
//       if (search) params.search = search;


//       //  const res = await axios.get("https://backend-jtp-1.onrender.com/api/jobs/", { params });
//       setJobs(res.data.results);
//       setTotal(res.data.total);
//     } catch (error) {
//       console.error("Error fetching jobs:", error);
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
//     setFilters({ companyName: "", title: "", location: "", sector: "" });
//     setSearch("");
//     goToPage(1);
//   };
//   // Filter jobs by sector on frontend (case-insensitive, partial match)
//   const getFilteredJobs = () => {
//     if (!filters.sector) return jobs;
//     const keyword = filters.sector.toLowerCase();
//     return jobs.filter(job =>
//       job.sector && job.sector.toLowerCase().includes(keyword)
//     );
//   };

//   const goToPage = (p) => router.push(`/${p}`);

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

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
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
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
//               {/* Sector Dropdown */}
//               <div className="relative">
//                 <select
//                   name="sector"
//                   value={filters.sector}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by industry</option>
//                   <option value="financial services">Financial Services</option>
//                   <option value="entertainment">Entertainment</option>
//                   <option value="banking">Banking</option>
//                   <option value="IT Services and IT Consulting">IT Services and IT Consulting</option>
//                   <option value="Software Development">Software Development</option>
//                   <option value="Retail">Retail</option>
//                   <option value="Food and Beverage Services">Food and Beverage Services</option>
//                   <option value="Oil and Gas">Oil and Gas</option>
//                 </select>
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                   <SearchIcon />
//                 </div>
//               </div>
//               <div className="relative">
//                 <input
//                   name="companyName"
//                   placeholder="Filter by company"
//                   value={filters.companyName}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="title"
//                   placeholder="Filter by job title"
//                   value={filters.title}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="location"
//                   placeholder="Filter by location"
//                   value={filters.location}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative lg:col-span-1">
//                 <input
//                   placeholder="Search all columns"
//                   value={search}
//                   onChange={handleSearchChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
//             </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                 {/* Company Dropdown */}
//                 <div className="relative">
//                   <select
//                     name="companyName"
//                     value={filters.companyName}
//                     onChange={handleFilterChange}
//                     className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                   >
//                     <option value="">Filter by company</option>
//                     {/* Unique company options */}
//                     {[...new Set([
//                       "Societe Generale","Netflix","BBVA","Scotiabank","Morgan Stanley","JPMorganChase","Mizuho","TD","Citi","Deutsche Bank","BNP Paribas","Crédit Agricole CIB","Boeing","Visa","Wells Fargo","Amazon","Northwestern Mutual","IBM","Lowe's Companies, Inc.","Nestlé","The Walt Disney Company","MetLife","Microsoft","U.S. Bank","StoneX Group Inc.","Siemens Energy","Lockheed Martin","RTX","Lennar","Intel Corporation","Freddie Mac","Abbott","Prudential Financial","Siemens","Broadcom","ING","MUFG","PepsiCo","ExxonMobil","Chubb","bp","L'Oréal","Sysco","Bank of America","Johnson & Johnson","Salesforce","Dollar General","CVS Health","Allstate","Magnit","RBC","The Home Depot","Humana","aramco","Glencore","Intesa Sanpaolo","AbbVie","Cigna Healthcare","Mondel?z International","Shell","Unilever","UPS","TD SYNNEX","SLB","TotalEnergies","Eni","Brookfield","Tesco","GE Vernova","Walgreens Boots Alliance","Medtronic","ABB","CRH","World Kinect","VINCI"
//                     ])].sort().map(company => (
//                       <option key={company} value={company}>{company}</option>
//                     ))}
//                   </select>
//                   <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                     <SearchIcon />
//                   </div>
//                 </div>
//                 {/* Job Title Dropdown */}
//                 <div className="relative">
//                   <select
//                     name="title"
//                     value={filters.title}
//                     onChange={handleFilterChange}
//                     className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                   >
//                     <option value="">Filter by job title</option>
//                     <option value="associate">Associate</option>
//                     <option value="finance">Finance</option>
//                     <option value="analyst">Analyst</option>
//                     <option value="engineer">Engineer</option>
//                     <option value="manager">Manager</option>
//                     <option value="developer">Developer</option>
//                     <option value="consultant">Consultant</option>
//                     <option value="director">Director</option>
//                     <option value="intern">Intern</option>
//                   </select>
//                   <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                     <SearchIcon />
//                   </div>
//                 </div>
//                 {/* Location Dropdown */}
//                 <div className="relative">
//                   <select
//                     name="location"
//                     value={filters.location}
//                     onChange={handleFilterChange}
//                     className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                   >
//                     <option value="">Filter by location</option>
//                     <option value="london">London</option>
//                     <option value="usa">USA</option>
//                     <option value="united states">United States</option>
//                     <option value="new york">New York</option>
//                     <option value="paris">Paris</option>
//                     <option value="tokyo">Tokyo</option>
//                     <option value="singapore">Singapore</option>
//                     <option value="mumbai">Mumbai</option>
//                     <option value="sydney">Sydney</option>
//                   </select>
//                   <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                     <SearchIcon />
//                   </div>
//                 </div>
//                 {/* Search all columns remains as input */}
//                 <div className="relative lg:col-span-1">
//                   <input
//                     placeholder="Search all columns"
//                     value={search}
//                     onChange={handleSearchChange}
//                     className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                   />
//                   <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                     <SearchIcon />
//                   </div>
//                 </div>
//               </div>
            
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
//                 className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
//               >
//                 <ResetIcon />
//                 <span>Reset Filters</span>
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
//               <p className="text-sm text-gray-500">Showing {Math.min((currentPage - 1) * pageSize + 1, total)}-{Math.min(currentPage * pageSize, total)} results</p>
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
//                   {getFilteredJobs().map((job, idx) => (
//                     <tr
//                       key={job.id || idx}
//                       className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer group"
//                     >
//                       {columns.filter(col => visibleColumns[col]).map((col) => (
//                         <td
//                           key={col}
//                           className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-blue-700 transition-colors duration-150"
//                           onClick={() => handleCellClick(columnLabels[col] || col, job[col])}
//                           title={String(job[col] || 'N/A')}
//                         >
//                           <div className="max-w-[200px] truncate">
//                             {renderCell(job, col)}
//                           </div>
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>

//         {/* Enhanced Pagination */}
//         <div className="mt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
//           <div className="text-sm text-gray-500">
//             Showing <span className="font-medium text-gray-900">{Math.min((currentPage - 1) * pageSize + 1, total)}</span> to{' '}
//             <span className="font-medium text-gray-900">{Math.min(currentPage * pageSize, total)}</span> of{' '}
//             <span className="font-medium text-gray-900">{total}</span> results
//           </div>
          
//           <div className="flex items-center space-x-2">
//             <button
//               onClick={() => goToPage(Math.max(1, currentPage - 1))}
//               disabled={currentPage === 1}
//               className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//             >
//               Previous
//             </button>
            
//             <div className="flex space-x-1">
//               {totalPages > 1 && getPageNumbers().map((pageNum, index) => (
//                 pageNum === '...' ? (
//                   <span key={`dots-${index}`} className="px-3 py-2 text-sm text-gray-400">...</span>
//                 ) : (
//                   <button
//                     key={pageNum}
//                     onClick={() => goToPage(pageNum)}
//                     className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
//                       currentPage === pageNum
//                         ? 'bg-blue-600 text-white shadow-lg'
//                         : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
//                     }`}
//                   >
//                     {pageNum}
//                   </button>
//                 )
//               ))}
//             </div>
            
//             <button
//               onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
//               disabled={currentPage === totalPages}
//               className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//             >
//               Next
//             </button>
//           </div>
//         </div>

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


// "use client";
// // Minus icon for collapse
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

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// // Column keys (backend fields)
// const columns = [
//   "title","location","publishedAt","jobUrl","companyName","companyUrl","description","experienceLevel","workType","sector","benefits","team_description","reporting_line","employment_type","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","final-salary","role","Function", "companySize"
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
//   "final-salary": "Final Salary",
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
//   // Collapsible columns state
//   const [visibleColumns, setVisibleColumns] = useState(() => {
//     const initial = {};
//     columns.forEach(col => { initial[col] = true; });
//     return initial;
//   });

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
//   const [filters, setFilters] = useState({ companyName: "", title: "", location: "", sector: "" });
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
//       let params = { page: currentPage, page_size: pageSize };
      
//       // Apply backend filters (excluding sector which we handle on frontend)
//       Object.entries(filters).forEach(([key, val]) => {
//         if (val && key !== 'sector') {
//           params[key] = val;
//         }
//       });

//       if (search) params.search = search;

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

//   // Filter jobs by sector on frontend
//   const getFilteredJobs = () => {
//     if (!filters.sector) return jobs;
    
//     const keyword = filters.sector.toLowerCase();
//     return jobs.filter(job =>
//       job.sector && job.sector.toLowerCase().includes(keyword)
//     );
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
//     setFilters({ companyName: "", title: "", location: "", sector: "" });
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
//   const filteredJobs = getFilteredJobs();
//   const startIndex = (currentPage - 1) * pageSize;
//   const endIndex = Math.min(startIndex + pageSize, total);
//   const displayJobs = filters.sector ? filteredJobs : jobs;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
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
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
//               {/* Sector Dropdown */}
//               <div className="relative">
//                 <select
//                   name="sector"
//                   value={filters.sector}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by industry</option>
//                   <option value="financial services">Financial Services</option>
//                   <option value="entertainment">Entertainment</option>
//                   <option value="banking">Banking</option>
//                   <option value="IT Services and IT Consulting">IT Services and IT Consulting</option>
//                   <option value="Software Development">Software Development</option>
//                   <option value="Retail">Retail</option>
//                   <option value="Food and Beverage Services">Food and Beverage Services</option>
//                   <option value="Oil and Gas">Oil and Gas</option>
//                 </select>
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                   <SearchIcon />
//                 </div>
//               </div>
//               <div className="relative">
//                 <input
//                   name="companyName"
//                   placeholder="Filter by company"
//                   value={filters.companyName}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="title"
//                   placeholder="Filter by job title"
//                   value={filters.title}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative">
//                 <input
//                   name="location"
//                   placeholder="Filter by location"
//                   value={filters.location}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
              
//               <div className="relative lg:col-span-1">
//                 <input
//                   placeholder="Search all columns"
//                   value={search}
//                   onChange={handleSearchChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 />
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
//               </div>
//             </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
//                 {/* Company Dropdown */}
//                 <div className="relative">
//                   <select
//                     name="companyName"
//                     value={filters.companyName}
//                     onChange={handleFilterChange}
//                     className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                   >
//                     <option value="">Filter by company</option>
//                     {/* Unique company options */}
//                     {[...new Set([
//                       "Societe Generale","Netflix","BBVA","Scotiabank","Morgan Stanley","JPMorganChase","Mizuho","TD","Citi","Deutsche Bank","BNP Paribas","Crédit Agricole CIB","Boeing","Visa","Wells Fargo","Amazon","Northwestern Mutual","IBM","Lowe's Companies, Inc.","Nestlé","The Walt Disney Company","MetLife","Microsoft","U.S. Bank","StoneX Group Inc.","Siemens Energy","Lockheed Martin","RTX","Lennar","Intel Corporation","Freddie Mac","Abbott","Prudential Financial","Siemens","Broadcom","ING","MUFG","PepsiCo","ExxonMobil","Chubb","bp","L'Oréal","Sysco","Bank of America","Johnson & Johnson","Salesforce","Dollar General","CVS Health","Allstate","Magnit","RBC","The Home Depot","Humana","aramco","Glencore","Intesa Sanpaolo","AbbVie","Cigna Healthcare","Mondel?z International","Shell","Unilever","UPS","TD SYNNEX","SLB","TotalEnergies","Eni","Brookfield","Tesco","GE Vernova","Walgreens Boots Alliance","Medtronic","ABB","CRH","World Kinect","VINCI"
//                     ])].sort().map(company => (
//                       <option key={company} value={company}>{company}</option>
//                     ))}
//                   </select>
//                   <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                     <SearchIcon />
//                   </div>
//                 </div>
//                 {/* Job Title Dropdown */}
//                 <div className="relative">
//                   <select
//                     name="title"
//                     value={filters.title}
//                     onChange={handleFilterChange}
//                     className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                   >
//                     <option value="">Filter by job title</option>
//                     <option value="associate">Associate</option>
//                     <option value="finance">Finance</option>
//                     <option value="analyst">Analyst</option>
//                     <option value="engineer">Engineer</option>
//                     <option value="manager">Manager</option>
//                     <option value="developer">Developer</option>
//                     <option value="consultant">Consultant</option>
//                     <option value="director">Director</option>
//                     <option value="intern">Intern</option>
//                   </select>
//                   <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                     <SearchIcon />
//                   </div>
//                 </div>
//                 {/* Location Dropdown */}
//                 <div className="relative">
//                   <select
//                     name="location"
//                     value={filters.location}
//                     onChange={handleFilterChange}
//                     className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                   >
//                     <option value="">Filter by location</option>
//                     <option value="london">London</option>
//                     <option value="usa">USA</option>
//                     <option value="united states">United States</option>
//                     <option value="new york">New York</option>
//                     <option value="paris">Paris</option>
//                     <option value="tokyo">Tokyo</option>
//                     <option value="singapore">Singapore</option>
//                     <option value="mumbai">Mumbai</option>
//                     <option value="sydney">Sydney</option>
//                   </select>
//                   <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                     <SearchIcon />
//                   </div>
//                 </div>
//                 {/* Search all columns remains as input */}
//                 <div className="relative lg:col-span-1">
//                   <input
//                     placeholder="Search all columns"
//                     value={search}
//                     onChange={handleSearchChange}
//                     className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                   />
//                   <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                     <SearchIcon />
//                   </div>
//                 </div>
//               </div>
            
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
//                 className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
//               >
//                 <ResetIcon />
//                 <span>Reset Filters</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Stats Card */}
//         <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900">Total Jobs Found</h3>
//               <p className="text-3xl font-bold text-blue-600">
//                 {filters.sector ? filteredJobs.length.toLocaleString() : total.toLocaleString()}
//               </p>
//             </div>
//             <div className="text-right">
//               <p className="text-sm text-gray-500">Page {currentPage} of {totalPages}</p>
//               <p className="text-sm text-gray-500">
//                 Showing {startIndex + 1}-{endIndex} of {filters.sector ? filteredJobs.length : total} results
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
//                   {displayJobs.map((job, idx) => (
//                     <tr
//                       key={job.id || idx}
//                       className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer group"
//                     >
//                       {columns.filter(col => visibleColumns[col]).map((col) => (
//                         <td
//                           key={col}
//                           className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-blue-700 transition-colors duration-150"
//                           onClick={() => handleCellClick(columnLabels[col] || col, job[col])}
//                           title={String(job[col] || 'N/A')}
//                         >
//                           <div className="max-w-[200px] truncate">
//                             {renderCell(job, col)}
//                           </div>
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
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
//               <span className="font-medium text-gray-900">{filters.sector ? filteredJobs.length : total}</span> results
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
//         {!loading && displayJobs.length === 0 && (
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



// // Minus icon for collapse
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

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { useRouter } from "next/router";

// // Column keys (backend fields)
// const columns = [
//   "title","location","publishedAt","jobUrl","companyName","companyUrl","description","experienceLevel","workType","sector","benefits","team_description","reporting_line","employment_type","responsibilities_bullets","responsibility_keywords","technical_skills","soft_skills","certifications","education_level","experience_required","values_mentioned","cultural_cues","final-salary","role","Function", "companySize"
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
//   sector: "sector",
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
//   "final-salary": "Final Salary",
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
//   // Collapsible columns state
//   const [visibleColumns, setVisibleColumns] = useState(() => {
//     const initial = {};
//     columns.forEach(col => { initial[col] = true; });
//     return initial;
//   });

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
      
//       // Apply all filters to backend
//       Object.entries(filters).forEach(([key, val]) => {
//         if (val) {
//           params[key] = val;
//         }
//       });

//       // Apply search to backend
//       if (search) {
//         params.search = search;
//       }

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
//               {/* Sector Dropdown */}
//               <div className="relative">
//                 <select
//                   name="sector"
//                   value={filters.sector}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by industry</option>
//                   <option value="financial services">Financial Services</option>
//                   <option value="entertainment">Entertainment</option>
//                   <option value="banking">Banking</option>
//                   <option value="IT Services and IT Consulting">IT Services and IT Consulting</option>
//                   <option value="Software Development">Software Development</option>
//                   <option value="Retail">Retail</option>
//                   <option value="Food and Beverage Services">Food and Beverage Services</option>
//                   <option value="Oil and Gas">Oil and Gas</option>
//                 </select>
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                   <SearchIcon />
//                 </div>
//               </div>

//               {/* Company Dropdown */}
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
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                   <SearchIcon />
//                 </div>
//               </div>

//               {/* Job Title Dropdown */}
//               <div className="relative">
//                 <select
//                   name="title"
//                   value={filters.title}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by job title</option>
//                   <option value="associate">Associate</option>
//                   <option value="finance">Finance</option>
//                   <option value="analyst">Analyst</option>
//                   <option value="engineer">Engineer</option>
//                   <option value="manager">Manager</option>
//                   <option value="developer">Developer</option>
//                   <option value="consultant">Consultant</option>
//                   <option value="director">Director</option>
//                   <option value="intern">Intern</option>
//                 </select>
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                   <SearchIcon />
//                 </div>
//               </div>

//               {/* Location Dropdown */}
//               <div className="relative">
//                 <select
//                   name="location"
//                   value={filters.location}
//                   onChange={handleFilterChange}
//                   className="w-full pl-4 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
//                 >
//                   <option value="">Filter by location</option>
//                   <option value="london">London</option>
//                   <option value="usa">USA</option>
//                   <option value="united states">United States</option>
//                   <option value="new york">New York</option>
//                   <option value="paris">Paris</option>
//                   <option value="tokyo">Tokyo</option>
//                   <option value="singapore">Singapore</option>
//                   <option value="mumbai">Mumbai</option>
//                   <option value="sydney">Sydney</option>
//                 </select>
//                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
//                   <SearchIcon />
//                 </div>
//               </div>
//             </div>

//             {/* Search all columns */}
//             <div className="mb-6">
//               <div className="relative max-w-2xl mx-auto">
//                 <input
//                   placeholder="Search across all columns..."
//                   value={search}
//                   onChange={handleSearchChange}
//                   className="w-full pl-4 pr-12 py-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white text-lg"
//                 />
//                 <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
//                   <SearchIcon />
//                 </div>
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
//                   {jobs.map((job, idx) => (
//                     <tr
//                       key={job.id || idx}
//                       className="hover:bg-blue-50 transition-colors duration-150 cursor-pointer group"
//                     >
//                       {columns.filter(col => visibleColumns[col]).map((col) => (
//                         <td
//                           key={col}
//                           className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-blue-700 transition-colors duration-150"
//                           onClick={() => handleCellClick(columnLabels[col] || col, job[col])}
//                           title={String(job[col] || 'N/A')}
//                         >
//                           <div className="max-w-[200px] truncate">
//                             {renderCell(job, col)}
//                           </div>
//                         </td>
//                       ))}
//                     </tr>
//                   ))}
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
