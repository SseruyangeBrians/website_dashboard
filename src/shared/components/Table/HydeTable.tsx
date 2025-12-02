
interface TableProps{
    headerElements: string[];
    bodyElements: any[][];
}

const HydeTable = (props: TableProps)=> {
    return(
        <div class="overflow-auto h-full w-full">
            <table class="table table-sm">
                <thead>
                    <tr class="bg-white text-black">
                        {/* <th></th>
                        <th>Name</th>
                        <th>Job</th>
                        <th>Favorite Color</th> */}
                        {
                            props.headerElements.map((element)=><th>{element}</th>)
                        }
                    </tr>
                </thead>
                <tbody>
                    {/* <tr class="odd:bg-white even:bg-gray-100">
                        <th>1</th>
                        <td>Cy Ganderton</td>
                        <td>Quality Control Specialist</td>
                        <td>Blue</td>
                    </tr>
                    <tr class="odd:bg-white even:bg-gray-100">
                        <th>2</th>
                        <td>Hart Hagerty</td>
                        <td>Desktop Support Technician</td>
                        <td>Purple</td>
                    </tr>
                    <tr class="odd:bg-white even:bg-gray-100">
                        <th>3</th>
                        <td>Brice Swyre</td>
                        <td>Tax Accountant</td>
                        <td>Red</td>
                    </tr> */}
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