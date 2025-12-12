var express = require("express");
let Books = require('./booksSchema');
const connectDB = require('./MongoDBConnect');
const cors = require('cors');

var app = express();
const PORT = 5001; 

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
app.get('/allbooks', async (req, res) => {
    try {
        const d = await Books.find();
        return res.json(d);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Could not retrieve books" });
    }
});


app.get('/getbook/:id', async (req, res) => {
    let id = req.params.id;
    try {
        let book = await Books.findById(id);
        if (book) {
            res.json(book);
        } else {
            res.status(404).json({ message: "No book found" });
        }
    } catch (err) {
        console.log("Error finding book:", err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/addbooks', function(req, res) {
    console.log("Received data:", req.body);
    let newbook = new Books(req.body);
    
    newbook.save()
        .then(todo => {
            res.status(200).json({'books': 'book added successfully'});
        })
        .catch(err => {
            res.status(400).send('adding new book failed');
        });
});


app.post('/updatebook/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const update = {
            booktitle: req.body.booktitle,
            PubYear: req.body.PubYear,
            author: req.body.author,
            Topic: req.body.Topic,
            formate: req.body.formate
        };
        
        const updatedBook = await Books.findByIdAndUpdate(id, { $set: update }, { new: true });

        if (!updatedBook) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.status(200).json({ message: 'Book updated successfully', book: updatedBook });
    } catch (err) {
        console.error(err);
        res.status(500).send('Update failed');
    }
});

app.post('/deleteBook/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const deletedBook = await Books.findByIdAndDelete(id);
        
        if (!deletedBook) {
            return res.status(404).json({ error: 'Book not found' });
        }
        res.status(200).send('Book Deleted');
    } catch (err) {
        console.error(err);
        res.status(500).send('Delete failed');
    }
});


(async () => {
    await connectDB();
    app.listen(PORT, function() {
        console.log(`Server is running on port ${PORT}`);
    });
})();