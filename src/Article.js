import { useState } from 'react';
import { BiListUl } from 'react-icons/bi';
import { BsGrid3X3 } from 'react-icons/bs';
import './Article.css';
import Card from './Card.js';

function Article(props) {
  const [viewMode, setViewMode] = useState('row'); // 'row' - список, 'grid' - плитка

  return (
    <div>
      <div className="view-toggle">
        <button
          className={viewMode === 'row' ? 'active' : ''}
          onClick={() => setViewMode('row')}
          title="Список"
        >
          <BiListUl />
        </button>
        <button
          className={viewMode === 'grid' ? 'active' : ''}
          onClick={() => setViewMode('grid')}
          title="Плитка (3 колонки)"
        >
          <BsGrid3X3 />
        </button>
      </div>

      <div className={`article ${viewMode}`}>
        {Object.keys(props.db).map((elem) => (
          <Card key={elem} persone={props.db[elem]} />
        ))}
      </div>
    </div>
  );
}

export default Article;