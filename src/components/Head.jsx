import { Link } from 'react-router-dom';

export default function Head() {
    return (
        <header className="head">
            <Link to="/news">Новости</Link>
            <Link to="/about">О проекте</Link>
            <Link to="/contacts">Контакты</Link>
            <Link to="/test404" style={{color: '#e74c3c'}}>404 Тест</Link>
        </header>
    );
}