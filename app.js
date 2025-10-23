var express = require('express');
var path = require('path');

var app = express();
var index = require('./routes/index');

// uncomment after placing your favicon in /public
//app.use(favicon(path.join(__dirname, 'public', 'favicon.ico')));
app.use(express.static(path.join(__dirname, 'public')));

app.set('views', path.join(__dirname, 'views'));
app.set( 'view engine', 'ejs' );

app.use('/', index);


app.get('/', (request, response) => {
  return response.send('OK');
});

app.use(function(req, res, next) {
var err = new Error('Not Found');
err.status = 404;
next(err);
});


//Call Javascript and Stylesheets
app.use(express.static('public'));
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});
// error handler
app.use(function(err, req, res, next) {
// set locals, only providing error in development
res.locals.message = err.message;
res.locals.error = req.app.get('env') === 'development' ? err : {};
// render the error page
res.status(err.status || 500);
res.render('error');
});
// port must be set to 3000 because incoming http requests are routed from port 80 to port 8080
var server = app.listen(8080, function () {
   console.log('Node app is running on port 8080');
});
module.exports = app;

