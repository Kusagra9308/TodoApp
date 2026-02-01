import {
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from "@mui/material";

function TodoItem({ todo,fetchdetails }) {
  return (
    <Card
      sx={{
        maxWidth: 350,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <CardContent>
        <Typography variant="h5" color="text.secondary">
          {todo.todo}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
        onClick={()=>fetchdetails(todo.id)}
          sx={{
            backgroundColor: "#000000",
            color: "#fff",
            opacity: "0.75",
            "&:hover": {
              backgroundColor: "#000000",
              color: "#fff",
              opacity : "1",
            },
          }}
        >
         Details
        </Button>
      </CardActions>
    </Card>
  );
}

export default TodoItem;
