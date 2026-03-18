
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
        


function VotingTable(props){
    

    return(
        <>
        <DataTable value={props.votingLines} tableStyle={{ minWidth: '50rem' }}>
            <Column field="item" header="Party Names"></Column>
            <Column field="likes" header="Likes"></Column>
            <Column field="dislikes" header="Dislikes"></Column>
        </DataTable>
        </>
    )

}
export default VotingTable;