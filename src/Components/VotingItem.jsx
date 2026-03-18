import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import "../App.css"

function VotingItem(props){

    let {item="UNKNOWN",likes=0,dislikes=0,onVote} =props;


    function handleLikes(){
        onVote({item,type:"like"})
        
    }

    function handleDislikes(){
        onVote({item,type:"dislike"})

    }

    return(
        <>
        <Card>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h4>{item}</h4>
                <div>
                    👍 {likes} 👎 {dislikes}
                </div>
            </div>
            <div style={{ marginTop: "10px" }}>
                <Button onClick={handleLikes} label="Like" severity="success" />
                <Button onClick={handleDislikes} label="Dislike" severity="danger" />
            </div>
        </Card>
        </>
    )

}
export default VotingItem;