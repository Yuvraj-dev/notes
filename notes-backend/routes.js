import notesRouter from "./api/notes/notes.routes.js"

const routes = [
    { path: '/notes', router: notesRouter }
]

routes.init = (app) => {
    if(!app || !app.use){
        console.error('Route initialization failed as app || app.use is undefined')
        return process.exit(1)
    }

    routes.forEach( route => {
        app.use(route.path, route.router)
    })

    // app.use('*', (req, res, next) => {
    //     const { method, originalUrl } = req
    //     const message = `cannot ${method} ${originalUrl}`
    //     res.status(404).send(message)
    //     return
    // })

}

export default routes