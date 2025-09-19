import React from 'react';
import { routes } from './routes';
import { BrowserRouter as Router, Route, Switch, Routes } from 'react-router-dom';
import DefaultComponent from './components/DefaultComponent/DefaultComponent';

function App() {

  return (
    <div className="App">
      <Router>
        <Routes>
          {routes.map((route, index) => {
            const Page = route.page;
            let Layout = React.Fragment

            if(route.isShowHeader) {
              Layout = DefaultComponent
            }

            return (
              <Route key={index} path={route.path} element={
                <Layout>
                  <Page />
                </Layout>
            } />
            )
          })}
        </Routes>
      </Router>

    </div>
  );
}

export default App;
