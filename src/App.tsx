import './App.css';
import Header from './components/Header/Header';
import Center from './components/Center/Center';
import Widgets from './components/Widgets/Widgets';

/** Основной компонент приложения, объединяющий все другие компоненты. */
function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Center />
        <Widgets />
      </main>
    </div>
  );
};

export default App;