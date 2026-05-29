import { Routes, Route } from 'react-router-dom';
import News from './News';
import About from './About';
import Contacts from './Contacts';
import NotFound from './NotFound';

export default function Article() {
    return (
        <article className="article">
            <Routes>
                <Route path="/news" element={<News />} />
                <Route path="/about" element={<About />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </article>
    );
}