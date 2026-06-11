const buttonStyle = {
    buttonContainer: {
        marginTop: "30px",
        textAlign: "center"
    },
    button: {
        fontSize: "28px",
        padding: "10px",
        borderRadius: "5px",
        cursor: "pointer",
        width: "450px"
    }
}

export default function Button(props) {

    function onClick() {
        props.handleClick()
    }

    return (
        <div style={buttonStyle.buttonContainer}>
            <button
                onClick={onClick}
                style={{...buttonStyle.button, ...props.color}}>{props.nome}
            </button>
        </div>
    );
}