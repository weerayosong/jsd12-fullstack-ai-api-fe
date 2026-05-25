export default function Owner() {
    return (
        <div className="min-h-screen flex flex-col items-center pt-12 gap-y-3 w-1/2">
            <h1 className="text-4xl font-bold text-center">
                42 Weerayos - JSD12
            </h1>
            <img
                src="https://images.unsplash.com/photo-1692440556339-8fdd44420b2b?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dHJlZSUyMHNxdWFyZXxlbnwwfDJ8MHx8fDA%3D"
                alt="user image"
                className="w-64 rounded-full"
            />
            <p className="text-center">
                <span className="font-bold">Short Bio:</span>
                <br />
                I'm Weerayos Ong Thammachamrat.
            </p>
        </div>
    );
}
