function PrimaryA({href, value}){

    let classAttributes = "transition-all w-20 py-2 bg-gray-600 rounded-xl text-white text-center duration-300 ease-in-out hover:py-3 hover:w-24";

    return(
        <a class={classAttributes}
            href={href}
        >
            {value}
        </a>
    );
}
export default PrimaryA;