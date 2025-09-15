import loading from '../images/loader.svg'

const Spinner=() => {
    return (
        <div className='flex justify-center'>
            <img className='my-3' src={loading} alt="loading" height="50px" width='50px'/>
        </div>
    )
}

export default Spinner
