
import { useState, useEffect } from 'react';
import './App.css';

const initialItems = [
  {
    id: 1,
    name: 'Wireless Earphones',
    status: 'Lost',
    category: 'Electronics',
    location: 'Library',
    date: 'Yesterday',
    emoji: '🎧',
    description: 'Black wireless earphones'
  },
  {
    id: 2,
    name: 'Student ID Card',
    status: 'Found',
    category: 'ID Card',
    location: 'Block C',
    date: 'Today',
    emoji: '🪪',
    description: 'Student ID card found near the classroom'
  },
  {
    id: 3,
    name: 'Blue Backpack',
    status: 'Lost',
    category: 'Bags',
    location: 'Cafeteria',
    date: '2 days ago',
    emoji: '🎒',
    description: 'Blue backpack with books inside'
  }
];

function App() {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem('campusItems');

    if (savedItems) {
      try {
        return JSON.parse(savedItems);
      } catch {
        return initialItems;
      }
    }

    return initialItems;
  });

  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');

  const [formData, setFormData] = useState({
    name: '',
    status: 'Lost',
    category: '',
    location: '',
    description: ''
  });

  useEffect(() => {
    localStorage.setItem(
      'campusItems',
      JSON.stringify(items)
    );
  }, [items]);

  const filteredItems = items.filter((item) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText) ||
      item.location.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === 'All' ||
      item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newItem = {
      id: Date.now(),
      name: formData.name.trim(),
      status: formData.status,
      category: formData.category.trim(),
      location: formData.location.trim(),
      date: 'Just now',
      emoji: '📦',
      description: formData.description.trim()
    };

    setItems([newItem, ...items]);

    setFormData({
      name: '',
      status: 'Lost',
      category: '',
      location: '',
      description: ''
    });

    setShowForm(false);
    setSearch('');
    setStatusFilter('All');
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="logo">
          Campus<span>Find</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#items">Lost & Found</a>
          <a href="#about">About</a>
        </div>

        <button
          className="report-btn"
          onClick={() => setShowForm(true)}
        >
          + Report an Item
        </button>
      </nav>

      <main>
        <section className="hero" id="home">
          <p className="tagline">
            YOUR CAMPUS, YOUR COMMUNITY
          </p>

          <h1>
            Lost something?
            <br />
            <span>Let's find it.</span>
          </h1>

          <p className="hero-text">
            A little help from your campus community can
            make a big difference.
          </p>

          <div className="search-box">
            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search for your lost item..."
            />

            <button onClick={() => {}}>
              Search
            </button>
          </div>
        </section>

        <section className="items-section" id="items">
          <div className="section-heading">
            <div>
              <p className="tagline">
                RECENTLY REPORTED
              </p>

              <h2>Lost & Found Items</h2>
            </div>

            <span className="item-count">
              {filteredItems.length}{' '}
              {filteredItems.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          <div className="filter-buttons">
            {['All', 'Lost', 'Found'].map((status) => (
              <button
                key={status}
                className={
                  statusFilter === status
                    ? 'filter-btn active'
                    : 'filter-btn'
                }
                onClick={() => setStatusFilter(status)}
              >
                {status === 'All' ? 'All Items' : status}
              </button>
            ))}
          </div>

          <div className="item-grid">
            {filteredItems.map((item) => (
              <div className="item-card" key={item.id}>
                <div className="item-image">
                  {item.emoji}
                </div>

                <div className="item-info">
                  <span
                    className={`status ${
                      item.status === 'Lost'
                        ? 'lost'
                        : 'found'
                    }`}
                  >
                    {item.status}
                  </span>

                  <h3>{item.name}</h3>

                  <p>
                    {item.location} · {item.date}
                  </p>

                  {item.description && (
                    <p className="item-description">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="no-results">
              <p>No items found.</p>
              <span>
                Try searching with another name or location.
              </span>
            </div>
          )}
        </section>
      </main>

      <footer id="about">
        Made for students, by students.
      </footer>

      {showForm && (
        <div
          className="modal-overlay"
          onClick={() => setShowForm(false)}
        >
          <div
            className="report-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <p className="tagline">
                  CAMPUS COMMUNITY
                </p>

                <h2>Report an Item</h2>
              </div>

              <button
                className="close-btn"
                onClick={() => setShowForm(false)}
                type="button"
                aria-label="Close form"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="item-name">Item Name</label>
              <input
                id="item-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Black wallet"
                required
              />

              <label htmlFor="item-status">Report Type</label>
              <select
                id="item-status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Lost">
                  I lost this item
                </option>
                <option value="Found">
                  I found this item
                </option>
              </select>

              <label htmlFor="item-category">Category</label>
              <input
                id="item-category"
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Electronics, Books"
                required
              />

              <label htmlFor="item-location">
                Where was it lost or found?
              </label>
              <input
                id="item-location"
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Library, Block C"
                required
              />

              <label htmlFor="item-description">
                Description
              </label>
              <textarea
                id="item-description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add a few details about the item"
                rows="3"
              />

              <button
                className="submit-btn"
                type="submit"
              >
                Submit Report
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
