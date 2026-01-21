import React from 'react';
import CommonHero from '../components/CommonHero';
import Blog from '../components/Blog';

const BlogPage = () => {
    // Duplicated data for 6 items as requested


    return (
        <div className="blog-page">
            <CommonHero title="Blog" />
            <Blog blogLength={6} />
        </div>
    );
};

export default BlogPage;
