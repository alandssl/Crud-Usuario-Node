import express, {} from 'express';
const app = express();
app.use(express.json());
app.get('/', (req, res) => {
    res.send('hfuahrsf');
});
app.listen(3000, () => {
    console.log('app running');
});
//# sourceMappingURL=index.js.map