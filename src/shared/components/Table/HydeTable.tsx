
interface TableProps{
    headerElements: string[];
    bodyElements: any[][];
}

const HydeTable = (props: TableProps)=> {
    return(
        <div class="overflow-y-auto h-[400px] w-full " style={{"overflow-y": "scroll", "-ms-overflow-style": "none", "scrollbar-width": "none"}}>
            <table class="table table-sm">
                <thead>
                    <tr class="bg-white text-black">
                        {
                            props.headerElements.map((element)=><th>{element}</th>)
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        props.bodyElements.map((element)=>{
                            return(
                                <tr class="odd:bg-white even:bg-gray-100">
                                    {
                                        element.map((item)=><td>{item}</td>)
                                    }
                                </tr>
                            );
                        })
                    }
                </tbody>
            </table>
        </div>
    );
}

export default HydeTable;