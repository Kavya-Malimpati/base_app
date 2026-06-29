import Typography from '../../common/components/Typography/Typography';

const Home = () => {
    return (
        <>
            {/* Main Content */}
            <main
                className='flex-1 w-full px-6 py-12 bg-[var(--bg-page)]'
            >
                <div className='max-w-7xl mx-auto'>
                    <Typography variant='h1' className='mb-4 text-[var(--text-primary)]'>
                        Welcome to ValueMomentum
                    </Typography>
                    <Typography variant='body1' className='text-[var(--text-secondary)]'>
                        This is your home page. Start building amazing applications here.
                    </Typography>
                </div>
            </main>
        </>
    );
};

export default Home;
