export default function Test() {
  return (
    <div>
      <h1 className="text-4xl text-purple-500 font-semi-bold mb-4">Projects</h1>
      <p className="text-lg text-gray-600">
        Here are some of my projects showcasing my skills and expertise as a
        full-stack web developer:
      </p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-3 mt-5 md:mt-10">
        <a
          className="group relative hover:cursor-pointer"
          href="https://transport-bice.vercel.app/"
          target="_blank"
        >
          <img
            src="item1.png"
            alt="first-project"
            className="w-[400px] h-[300px]"
          />
          <div className="opacity-0 group-hover:opacity-100 flex transition duration-500 w-full h-10 bg-black text-white font-bold absolute bottom-0 items-center justify-center ">
            TransitFlow
          </div>
        </a>
        <a
          className="group relative hover:cursor-pointer"
          href="https://the-dust-e4i7.vercel.app/"
          target="_blank"
        >
          <img
            src="item2.png"
            alt="first-project"
            className="w-[400px] h-[300px]"
          />
          <div className="opacity-0 group-hover:opacity-100 flex transition duration-500  w-full h-10 bg-black text-white font-bold absolute bottom-0 items-center justify-center">
            The Dust
          </div>
        </a>
        <a
          className="group relative hover:cursor-pointer"
          href="https://hotel-nu-lake.vercel.app/"
          target="_blank"
        >
          <img
            src="item3.png"
            alt="first-project"
            className="w-[400px] h-[300px]"
          />
          <div className="opacity-0 group-hover:opacity-100 flex transition duration-500  w-full h-10 bg-black text-white font-bold absolute bottom-0 items-center justify-center">
            Hoescape
          </div>
        </a>
        <a
          className="group relative hover:cursor-pointer"
          href="https://for-h-ire.vercel.app/"
          target="_blank"
        >
          <img
            src="item4.png"
            alt="first-project"
            className="w-[400px] h-[300px]"
          />
          <div className="opacity-0 group-hover:opacity-100 flex transition duration-500 w-full h-10 bg-black text-white font-bold absolute bottom-0 items-center justify-center">
            Ecohome
          </div>
        </a>
      </div>
    </div>
  );
}
