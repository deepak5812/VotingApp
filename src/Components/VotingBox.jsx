import VotingTable from "./VotingTable";
import { Card } from 'primereact/card'
import '../App.css';
import { useState } from "react";
import VotingItem from "./VotingItem";



function VotingBox(){



    const [items,SetItems] = useState([
        "TVK",
        "DMK",
        "ADMK",
        "NTK",
    ])
    const [votingLines,setVotingLines] = useState([])

    const handleVote = ({item,type})=>{
    setVotingLines((previousLines) => {
        const lineIndex = previousLines.findIndex(
            (line) => line.item === item
        );

        if (lineIndex === -1) {
            return [
                ...previousLines,
                {
                    item,
                    likes: type === "like" ? 1 : 0,
                    dislikes: type === "dislike" ? 1 : 0,
                }
            ];
        } else {
            return previousLines.map((line, index) => {
                if (index === lineIndex) {
                    return {
                        ...line,
                        likes: type === "like" ? line.likes + 1 : line.likes,
                        dislikes: type === "dislike" ? line.dislikes + 1 : line.dislikes
                    };
                }
                return line;
            });
        }
    });
};
    function renderingItems(items){
        return items.map((item,index)=>{
             const voteData = votingLines.find(line => line.item === item) || {};
            
            return <VotingItem
                        key={index}
                        item={item}
                        likes={voteData.likes || 0}
                        dislikes={voteData.dislikes || 0}
                        onVote={handleVote}
                        />
        })
    }

    return(
      <>
      <div className="header">
        <h3 > Voting App </h3>
        <hr/>
      </div>
      <div>
      <Card>
       <div className='card-container'>
        {
            renderingItems(items)
        }
       </div>
       </Card>
      </div>
      <VotingTable votingLines={votingLines}
       />
      </>
    )

}

export default VotingBox;