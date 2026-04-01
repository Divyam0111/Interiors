import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Blog = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/journal');
        setArticles(res.data);
      } catch (err) {
        console.error('Error fetching blog articles:', err);
      }
    };
    fetchArticles();
  }, []);

  return (
    <section className="blog" id="blog">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">The Journal</p>
          <h2 className="section-title">Inspiration &amp;<br /><em>Perspectives</em></h2>
        </div>
        <div className="blog-grid">
          {articles.map((article, i) => (
            <article 
              className={`blog-card ${article.isFeatured ? 'blog-card--featured' : ''} reveal-up visible`} 
              key={article._id || i}
            >
              <div className="blog-img-wrap">
                <img src={article.image} alt={article.title} loading="lazy" />
              </div>
              <div className="blog-content">
                <span className="blog-tag">{article.tag}</span>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <a href="#" className="blog-read">Read Article →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
