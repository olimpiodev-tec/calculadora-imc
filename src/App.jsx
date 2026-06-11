const appStyle = {
    title: {
        fontSize: "34px",
        marginBottom: "30px"
    },
    container: {
        border: "3px solid",
        padding: "18px",
        borderRadius: "5px",
        marginTop: "15px",
        textAlign: "center"
    },
    label: {
        fontSize: "24px",
    },
    input: {
        fontSize: "28px",
        borderRadius: "5px",
        padding: "8px"
    },
    width: {
        maxWidth: "400px"
    },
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

export default function App() {

    return (
        <div>
            <h1 style={appStyle.title}>Calculadora de Índice de Massa Corporal (IMC)</h1>

            <div style={appStyle.container}>
                <label style={appStyle.label}>Nome: </label>
                <input style={appStyle.input} type="text" placeholder="Digite seu nome" />
            </div>

            <div style={appStyle.container}>
                <label style={appStyle.label}>Altura: </label>
                <input style={{...appStyle.input, ...appStyle.width}} type="number" placeholder="Digite sua altura" />
            </div>

            <div style={appStyle.container}>
                <label style={appStyle.label}>Peso:&nbsp;&nbsp;&nbsp;</label>
                <input style={{...appStyle.input, ...appStyle.width}} type="number" placeholder="Digite seu peso" />
            </div>

            <div style={appStyle.buttonContainer}>
                <button style={appStyle.button}>Calcular</button>
            </div>
        </div>
    );
}
