import React from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  return (
    <div className={styles.container}>
      {/* Filter Bar */}
      <div className={styles.header}>
        <h2 className={styles.title}>Executive Dashboard</h2>
        <div className={styles.filters}>
          <select className={styles.select}>
            <option>October 2023</option>
            <option>September 2023</option>
            <option>August 2023</option>
          </select>
          <select className={styles.select}>
            <option>All Sections</option>
            <option>East Wing</option>
            <option>West Wing</option>
          </select>
          <Button variant="primary" style={{ display: 'flex', gap: '8px' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>download</span>
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className={styles.kpiGrid}>
        <Card className={styles.kpiCard}>
          <div className={styles.kpiHeader}>
            <span className={styles.kpiLabel}>Total Consumption</span>
            <div className={styles.kpiIconBox}>
              <span className="material-symbols-outlined" style={{ color: 'var(--secondary)' }}>electric_bolt</span>
            </div>
          </div>
          <div className={styles.kpiValue}>
            142,850 <span className={styles.kpiUnit}>kWh</span>
          </div>
          <div className={`${styles.kpiTrend} ${styles.down}`}>
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>trending_down</span>
            <span>4.2% from last month</span>
          </div>
        </Card>

        <Card className={styles.kpiCard}>
          <div className={styles.kpiHeader}>
            <span className={styles.kpiLabel}>Total Cost</span>
            <div className={styles.kpiIconBox}>
              <span className="material-symbols-outlined" style={{ color: 'var(--secondary)' }}>payments</span>
            </div>
          </div>
          <div className={styles.kpiValue}>
            $28,412 <span className={styles.kpiUnit}>USD</span>
          </div>
          <div className={`${styles.kpiTrend} ${styles.up}`}>
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>trending_up</span>
            <span>1.8% from last month</span>
          </div>
        </Card>

        <Card className={`${styles.kpiCard} ${styles.kpiCardError}`}>
          <div className={styles.kpiHeader}>
            <span className={styles.kpiLabel}>Detected Anomalies</span>
            <div className={`${styles.kpiIconBox} ${styles.warning}`}>
              <span className="material-symbols-outlined" style={{ color: 'var(--error)' }}>warning</span>
            </div>
          </div>
          <div className={`${styles.kpiValue} ${styles.error}`}>
            12 <span className={styles.kpiUnit}>Events</span>
          </div>
          <div className={`${styles.kpiTrend} ${styles.up}`} style={{ fontWeight: '600' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>priority_high</span>
            <span>Requires Immediate Action</span>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>Consumption by House</h3>
            <button className={styles.actionBtn} style={{ color: 'var(--primary)', fontSize: '12px', fontWeight: '600' }}>View All</button>
          </div>
          <div style={{ height: '256px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 8px' }}>
             {/* Mock Chart Bars */}
             {[
               { id: 'H-01', height: '60%', status: 'normal' },
               { id: 'H-02', height: '85%', status: 'normal' },
               { id: 'H-03', height: '95%', status: 'error' },
               { id: 'H-04', height: '45%', status: 'normal' },
               { id: 'H-05', height: '70%', status: 'normal' },
             ].map((bar) => (
               <div key={bar.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, height: '100%' }}>
                 <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', width: '100%', padding: '0 10%' }}>
                   <div style={{ 
                     width: '100%', 
                     height: bar.height, 
                     backgroundColor: bar.status === 'error' ? 'var(--error-container)' : 'var(--secondary-fixed-dim)',
                     borderRadius: '4px 4px 0 0'
                   }}></div>
                 </div>
                 <span style={{ fontSize: '10px', fontWeight: '700', color: bar.status === 'error' ? 'var(--error)' : 'var(--on-surface-variant)', marginTop: '8px' }}>{bar.id}</span>
               </div>
             ))}
          </div>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>Annual Trend</h3>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
               <span style={{ width: '12px', height: '12px', backgroundColor: 'var(--secondary)', borderRadius: '50%' }}></span>
               <span style={{ fontSize: '12px', color: 'var(--on-surface-variant)' }}>Actual Usage</span>
            </div>
          </div>
          <div style={{ height: '256px', position: 'relative' }}>
            <svg style={{ width: '100%', height: '100%', overflow: 'visible' }} preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0,80 Q10,70 20,75 T40,50 T60,60 T80,30 T100,40" fill="none" stroke="var(--secondary)" strokeWidth="2"></path>
              <path d="M0,80 Q10,70 20,75 T40,50 T60,60 T80,30 T100,40 L100,100 L0,100 Z" fill="var(--secondary-fixed)" opacity="0.4"></path>
            </svg>
            <div style={{ position: 'absolute', bottom: '0', width: '100%', display: 'flex', justifyContent: 'space-between', fontSize: '10px', fontWeight: '700', color: 'var(--on-surface-variant)', paddingTop: '8px', borderTop: '1px solid var(--surface-container-high)' }}>
              <span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>NOV</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Table Section */}
      <div className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>Residency Status</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', color: 'var(--on-surface-variant)' }}>Total 52 Houses</span>
            <div style={{ height: '16px', width: '1px', backgroundColor: 'var(--outline-variant)', margin: '0 8px' }}></div>
            <button className={styles.actionBtn}>
              <span className="material-symbols-outlined">filter_list</span>
            </button>
          </div>
        </div>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>House ID</th>
                <th className={styles.th}>Monthly Consumption (kWh)</th>
                <th className={`${styles.th} ${styles.rightAlign}`}>Amount ($)</th>
                <th className={styles.th}>Status</th>
                <th className={styles.th} style={{ textAlign: 'center' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className={styles.tr}>
                <td className={`${styles.td} ${styles.houseId}`}>Unit 01</td>
                <td className={`${styles.td} ${styles.mono}`}>1,240.50</td>
                <td className={`${styles.td} ${styles.mono} ${styles.rightAlign}`}>$248.10</td>
                <td className={styles.td}><Badge status="active">NORMAL</Badge></td>
                <td className={styles.td} style={{ textAlign: 'center' }}><button className={styles.actionBtn}><span className="material-symbols-outlined">visibility</span></button></td>
              </tr>
              <tr className={`${styles.tr} ${styles.errorRow}`}>
                <td className={`${styles.td} ${styles.houseId} ${styles.error}`}>Unit 02 <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>warning</span></td>
                <td className={`${styles.td} ${styles.mono} ${styles.error}`}>2,850.12</td>
                <td className={`${styles.td} ${styles.mono} ${styles.error} ${styles.rightAlign}`}>$570.02</td>
                <td className={styles.td}><Badge status="critical">CRITICAL ALERT</Badge></td>
                <td className={styles.td} style={{ textAlign: 'center' }}><button className={`${styles.actionBtn} ${styles.error}`}><span className="material-symbols-outlined">emergency_home</span></button></td>
              </tr>
              <tr className={styles.tr}>
                <td className={`${styles.td} ${styles.houseId}`}>Unit 03</td>
                <td className={`${styles.td} ${styles.mono}`}>1,080.00</td>
                <td className={`${styles.td} ${styles.mono} ${styles.rightAlign}`}>$216.00</td>
                <td className={styles.td}><Badge status="active">NORMAL</Badge></td>
                <td className={styles.td} style={{ textAlign: 'center' }}><button className={styles.actionBtn}><span className="material-symbols-outlined">visibility</span></button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
