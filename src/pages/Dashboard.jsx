import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null)
  const [recentFurniture, setRecentFurniture] = useState([])
  const [exchangeStats, setExchangeStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        const statsResponse = await api.get("/api/dashboard/stats")
        const furnitureResponse = await api.get("/api/dashboard/recent")
        const exchangesResponse = await api.get("/api/dashboard/exchanges")

        setStats(statsResponse.data)
        setRecentFurniture(furnitureResponse.data)
        setExchangeStats(exchangesResponse.data)
      } catch (error) {
        console.log("Dashboard error:", error.response?.data || error.message)
        setError("Failed to load dashboard data.")
      } finally {
        setLoading(false)
      }
    }

    getDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="dashboard-loading">
        <p>Loading your dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <p>{error}</p>
      </div>
    )
  }

  const exchangeItems = [
    {
      label: "Total Exchanges",
      value: exchangeStats?.totalExchanges ?? 0,
      className: "total",
    },
    {
      label: "Pending",
      value: exchangeStats?.pendingExchanges ?? 0,
      className: "pending",
    },
    {
      label: "Accepted",
      value: exchangeStats?.acceptedExchanges ?? 0,
      className: "accepted",
    },
    {
      label: "Rejected",
      value: exchangeStats?.rejectedExchanges ?? 0,
      className: "rejected",
    },
    {
      label: "Cancelled",
      value: exchangeStats?.cancelledExchanges ?? 0,
      className: "cancelled",
    },
    {
      label: "Completed",
      value: exchangeStats?.completedExchanges ?? 0,
      className: "completed",
    },
  ]

  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <div>
          <p className="dashboard-subtitle">YOUR REHOME SPACE</p>
          <h1>Welcome, {user?.username}!</h1>
          <p className="dashboard-description">
            Here's an overview of what's happening in ReHome.
          </p>
        </div>
      </div>

      <section className="overview-section">
        <h2>Overview</h2>

        <div className="overview-cards">
          <div className="overview-card listings-card">
            <div className="overview-card-icon">🪑</div>
            <div>
              <p className="overview-card-label">Total Listings</p>
              <h3>{stats?.totalListings ?? 0}</h3>
            </div>
          </div>

          <div className="overview-card completed-card">
            <div className="overview-card-icon">🤝</div>
            <div>
              <p className="overview-card-label">Completed Exchanges</p>
              <h3>{stats?.completedExchanges ?? 0}</h3>
            </div>
          </div>
        </div>
      </section>

      <section className="exchange-section">
        <h2>Exchange Statistics</h2>

        <div className="exchange-cards">
          {exchangeItems.map((item) => (
            <div
              className={`exchange-card ${item.className}`}
              key={item.label}
            >
              <p>{item.label}</p>
              <h3>{item.value}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="recent-section">
        <div className="recent-header">
          <div>
            <h2>Recent Furniture</h2>
            <p>Recently added items to ReHome</p>
          </div>
        </div>

        {recentFurniture.length === 0 ? (
          <div className="empty-furniture">
            <div className="empty-furniture-icon">🪴</div>
            <h3>No furniture listings yet</h3>
            <p>New furniture listings will appear here.</p>
          </div>
        ) : (
          <div className="furniture-grid">
            {recentFurniture.map((item) => (
              <div className="furniture-card" key={item._id}>
                <div className="furniture-card-placeholder">🪑</div>

                <div className="furniture-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description || "No description available."}</p>

                  {item.category && (
                    <span className="furniture-category">
                      {item.category}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Dashboard;
