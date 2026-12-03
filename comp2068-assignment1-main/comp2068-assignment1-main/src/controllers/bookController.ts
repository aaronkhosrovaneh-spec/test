import express from "express";
import Book from "../models/book";
const router = express.Router();

/**
 * @swagger
 * /api/v1/books:
 *   post:
 *     tags:
 *     - Book
 *     summary: add new book from POST body
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 required: true
 *               duration:
 *                 type: integer
 *                 required: true
 *               intensity:
 *                 type: string
 *                 required: true
 *     responses:
 *       201:
 *         description: Book created
 *       400:
 *         description: Bad request
 */
// POST: Create a new book
router.post('/', verifyToken, async (req: Request,  res: Response) => {
    // validate request body
    if (!req.body) {
        return res.status(400).json({ err: 'Invalid Request Body' });
    }

    // use model to add new Book to db
    await Book.create(req.body);

    // send response back
    return res.status(201).json(); // 201: resource created
});

/**
 * @swagger
 * /api/v1/books:
 *   get:
 *     tags:
 *     - Book
 *     summary: Retrieve all books
 *     responses:
 *       200:
 *         description: A list of books
 *       404:
 *         description: No books found
 */
// GET: Retrieve all books
router.get('/', async (req: Request, res: Response) => {
    // check request for optional "querystring" (url query) e.g. ?name=yoga
    // this does a case-sensitive full match (not partial)
    const filter = req.query;

    // use Model to retrieve book documents from mongodb.  may or may not have a filter
    const books = await Book.find(filter);

    if (books.length === 0) return res.status(404).json({ err: 'No books found' });

    return res.status(200).json(books);
});

/**
 * @swagger
 * /api/v1/books/{id}/sets:
 *   post:
 *     tags:
 *     - Book, Set
 *     summary: updated selected book to add child set document
 *     parameters:
 *       - name: id
 *         in: path
 *         schema:
 *         type: string
 *         required: true
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               setCount:
 *                 type: integer
 *                 required: true
 *               reps:
 *                 type: integer
 *                 required: true
 *               weight:
 *                 type: integer
 *                 min: 0
 *               units:
 *                 type: string
 *               rest:
 *                 type: integer
 *                 min: 0
 *     responses:
 *       201:
 *         description: Child set added
 *       400:
 *         description: Bad request
 *       404:
 *         description: Not found
 */
// GET: Retrieve one book by its ID
router.post('/:id/sets', async (req: Request,  res: Response) => {
    // fetch selected book by id in url param (like for PUT / GET / DELETE)
   const book = await Book.findById(req.params.id);

   if (book == null) return res.status(404).json({ err: 'Book Not Found' });

   //console.log(req.body);

   try {
       // use the JS "spread" operator to destructure an array into separate properties ...
       // then add the set as a child object to the current book document
        book.sets.push({
            ...req.body
        });

        // commit change to db using mongoose
        await book.save();

        return res.status(201).json(book);  // 201: Resource created
   }
   catch (error) {
       // 400: Bad Request
       return res.status(400).json({ error: JSON.stringify(error) });
   }
});

/**
 * @swagger
 * /api/v1/books/{id}:
 *   put:
 *     tags:
 *     - Book
 *     summary: updated selected book from request body
 *     parameters:
 *       - name: id
 *         in: path
 *         schema:
 *         type: string
 *         required: true
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 required: true
 *               duration:
 *                 type: integer
 *                 required: true
 *               intensity:
 *                 type: string
 *                 required: true
 *     responses:
 *       204:
 *         description: Book updated
 *       400:
 *         description: Bad request
 *       404:
 *         description: Not found
 */
// PUT: Update an existing book
router.put('/:id', verifyToken, async (req: Request,  res: Response) => {
    // search array for id in url param
    const book = await book.findById(req.params.id);

    if (book == null) {
        return res.status(404).json({ err: 'Book Not Found' });
    }

    book.set(req.body);
    await book.save(req.body);
    return res.status(204).json({ msg: 'Book Updated' });
});

/**
 * @swagger
 * /api/v1/books/{id}:
 *   delete:
 *     tags:
 *     - Book
 *     summary: Delete selected book
 *     parameters:
 *       - name: id
 *         in: path
 *         schema:
 *         type: string
 *         required: true
 *     responses:
 *       204:
 *         description: Deletes selected book
 *       404:
 *         description: Not Found
 */
// DELETE: Remove a book
router.delete('/:id', verifyToken, async (req: Request, res: Response) => {
    const book = await Book.findById(req.params.id);

    if (book == null) return res.status(404).json({ err: 'Book Not Found' });

    await book.deleteOne({ _id: req.params.id });
    return res.status(204).json({ msg: 'Book Deleted' });
});

export default router;