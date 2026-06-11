const itemFormStyle = {
    container: {
        border: "3px solid",
        padding: "18px",
        borderRadius: "5px",
        marginTop: "15px",
        textAlign: "center"
    },
    label: {
        fontSize: "24px"
    },
    input: {
        fontSize: "28px",
        borderRadius: "5px",
        padding: "8px",
        maxWidth: "400px"
    }
}

export default function ItemForm(props) {

    function onChange(event) {
        props.handle(event.target.value)
    }

    return (
        <div style={itemFormStyle.container}>
            <label style={itemFormStyle.label}>{props.texto}</label>

            <input 
                onChange={onChange}
                style={itemFormStyle.input} 
                type={props.type} 
                value={props.value}
                placeholder={props.placeholder} />
        </div>
    );
}