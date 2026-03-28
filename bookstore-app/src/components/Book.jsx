// This component displays the info for one book

const Book = props => {
    return (
        <div className="book-style">
            <p>
                <em>{props.book.title}</em>, {props.book.author}, ${props.book.price}
            </p>    

            <button>
                Add to Basket
            </button>
        </div>
    );
}

export default Book;