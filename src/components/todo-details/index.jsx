import { Fragment } from "react";
import {
    Button,
 Dialog,
 DialogActions,
 DialogTitle
} from "@mui/material";


function TodoDetails({dialogue,todoDetails,setDialogue}){
return <Fragment>
    <Dialog open = {dialogue}>
        <DialogTitle>
            {todoDetails?.todo}
        </DialogTitle>
        <DialogActions>
             <Button onClick={() => setDialogue(false)}>
              Close
            </Button>
        </DialogActions>
    </Dialog>
</Fragment>
}

export default TodoDetails;