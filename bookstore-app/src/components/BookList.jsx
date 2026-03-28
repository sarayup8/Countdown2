// This component takes a list of books and uses .map() to display them 

import Book from "./Book.jsx"

const BookList = props => {
    return (
        <div>
            <h2>{(props.genre).toUpperCase()}:</h2>

            {props.books.map((book, index) => {
                return (
                    <Book key={index} book={book} />
                );
            })}
        </div>
    );
}

export default BookList;