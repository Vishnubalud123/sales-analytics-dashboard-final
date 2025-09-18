import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA336A'];

export default function App(){
  const [monthly, setMonthly] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [regions, setRegions] = useState([]);

  useEffect(()=>{
    const base = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    axios.get(`${base}/api/sales/monthly`).then(r=> setMonthly(r.data)).catch(()=>{});
    axios.get(`${base}/api/sales/categories`).then(r=> setCategories(r.data)).catch(()=>{});
    axios.get(`${base}/api/sales/products`).then(r=> setProducts(r.data)).catch(()=>{});
    axios.get(`${base}/api/sales/regions`).then(r=> setRegions(r.data)).catch(()=>{});
  },[]);

  return (
    <div className="container">
      <header className="header-content">
        <div className="logo"><i className="fas fa-chart-line"></i><h1>Sales Analytics Dashboard</h1></div>
        <div className="header-info"><p>Real-time sales data and analytics</p></div>
      </header>

      <div style={{marginTop:20}} className="date-filter">
        <div className="filter-title"><i className="fas fa-calendar-alt"></i> <span>Select Date Range</span></div>
        <div className="date-inputs">
          <div className="input-group"><label>Start Date</label><input type="date" defaultValue="2023-01-01"/></div>
          <div className="input-group"><label>End Date</label><input type="date" defaultValue="2023-12-31"/></div>
          <button className="apply-btn">Apply Filter</button>
        </div>
      </div>

      <div className="metrics-grid" style={{marginTop:20}}>
        <div className="metric-card revenue">
          <div className="metric-icon"><i className="fas fa-dollar-sign"></i></div>
          <div className="metric-value">${monthly.reduce((s,m)=>s+(m.revenue||0),0)}</div>
          <div className="metric-title">Total Revenue</div>
        </div>
        <div className="metric-card orders">
          <div className="metric-icon"><i className="fas fa-shopping-cart"></i></div>
          <div className="metric-value">{products.reduce((s,p)=>s+(p.units_sold||0),0)}</div>
          <div className="metric-title">Total Orders</div>
        </div>
        <div className="metric-card avg-value">
          <div className="metric-icon"><i className="fas fa-receipt"></i></div>
          <div className="metric-value">${monthly.length?Math.round(monthly.reduce((s,m)=>s+(m.revenue||0),0)/monthly.length):0}</div>
          <div className="metric-title">Average Order Value</div>
        </div>
        <div className="metric-card customers">
          <div className="metric-icon"><i className="fas fa-users"></i></div>
          <div className="metric-value">{regions.length}</div>
          <div className="metric-title">Active Regions</div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <div className="chart-title"><i className="fas fa-chart-bar"></i> <span>Revenue by Month</span></div>
          <LineChart width={700} height={300} data={monthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#4a6491" />
          </LineChart>
        </div>
        <div className="chart-card">
          <div className="chart-title"><i className="fas fa-chart-pie"></i> <span>Sales by Category</span></div>
          <BarChart width={700} height={300} data={categories}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#82ca9d" />
          </BarChart>
        </div>
      </div>

      <div className="tables-container" style={{marginTop:20}}>
        <div className="table-card">
          <div className="table-title"><i className="fas fa-boxes"></i> <span>Top Selling Products</span></div>
          <table className="data-table">
            <thead><tr><th>Product</th><th>Units Sold</th></tr></thead>
            <tbody>
              {products.map((p,idx)=>(<tr key={idx}><td>{p.product}</td><td>{p.units_sold}</td></tr>))}
            </tbody>
          </table>
        </div>
        <div className="table-card">
          <div className="table-title"><i className="fas fa-globe"></i> <span>Sales by Region</span></div>
          <table className="data-table">
            <thead><tr><th>Region</th><th>Sales</th></tr></thead>
            <tbody>
              {regions.map((r,idx)=>(<tr key={idx}><td>{r.region}</td><td>{r.sales}</td></tr>))}
            </tbody>
          </table>
        </div>
      </div>

      <footer style={{marginTop:30,textAlign:'center'}}>Sales Analytics Dashboard © 2023</footer>
    </div>
  );
}
