import DicomViewPage from "./components/dicomViewPage/dicomViewPage";
import {createTheme, ThemeProvider} from "@mui/material";
import './App.css';

const darkTheme = createTheme({
    palette: {
        mode: 'dark', // This flips the entire palette to dark mode
        primary: {
            main: '#90caf9', // Light blue for contrast
        },
    },
});

function App() {
    return (
        <ThemeProvider theme={darkTheme}>
            <div className="App">
                <header className="App-header">
                    <img src='/aidoc-logo-full-color.png' width='192' alt="logo"/>
                    <p>
                        <DicomViewPage/>
                    </p>
                    <a
                        className="App-link"
                        href="https://www.aidoc.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Always on AI
                    </a>
                </header>
            </div>
        </ThemeProvider>
    );
}

export default App;
