import aboutImg from "../images/about-img.jpg";

const About = () => {
    return (
        <section className='py-12 px-2'>
            <div className='container'>
                <div className='font-semibold pt-4 pb-6 text-5xl text-center mb-5'>
                    <h2>About</h2>
                </div>
                <div className='grid grid-cols-2 lg:gap-16'>
                    <div className='max-w-lg lg:ml-0 border-gray-400'>
                        <img src={aboutImg} alt="" />
                    </div>
                    <div className='my-7 opacity-80'>
                        <h2 className='my-4 lg:mt-0 text-4xl tracking-wider'>About BookHub</h2>
                        <p className='fs-17'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus dignissimos consequuntur vero commodi provident maiores, iusto atque corrupti voluptate vel sequi consectetur unde aliquam corporis saepe animi non, tempora reiciendis molestias sed laudantium dolores. Assumenda aperiam fuga quo voluptate commodi ullam aliquam expedita voluptas delectus.</p>
                        <p className='fs-17'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, dicta, possimus inventore eveniet atque voluptatibus repellendus aspernatur illo aliquam dignissimos illum. Commodi, porro omnis dolore amet neque modi quas eum!</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About