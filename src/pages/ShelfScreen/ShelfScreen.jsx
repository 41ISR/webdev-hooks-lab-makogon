import BookForm from '../../components/BookForm/BookForm';
import BookList from '../../components/BookList/BookList';
import FilterChip from '../../components/FilterChip/FilterChip';
import './ShelfScreen.css';

export default function ShelfScreen({
  books,
  showOnlyUnread,
  onAdd,
  onToggleRead,
  onDelete,
  onToggleFilter,
}) {
  const visibleBooks = showOnlyUnread
    ? books.filter((book) => !book.read)
    : books;

  return (
     <section className="screen">
      <p className="greeting">Добрый вечер</p>

      <BookForm onAdd={onAdd} />

      <div className="list-toolbar">
        <span className="toolbar-title">Книги</span>
        <FilterChip
          checked={showOnlyUnread}
          onChange={onToggleFilter}
          label="Только непрочитанные"
        />
      </div>

      <BookList
        books={visibleBooks}
        onToggleRead={onToggleRead}
        onDelete={onDelete}
      />
    </section>
  );
}