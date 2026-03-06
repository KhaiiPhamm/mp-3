import {createBrowserRouter, Routes} from "react-router";
import {Route} from "react-router";
import {RouterProvider} from "react-router";
import Header from "./components/Header"
import Nav from "./components/Nav"
import Footer from "./components/Footer";
import Home from "./components/mains/Home"
import Education from "./components/mains/Edu"
import Experiences from "./components/mains/Exp"
import Activities from "./components/mains/Act"
import Projects from "./components/mains/Proj"
import Skills from "./components/mains/Skills"
import styled from "styled-components";

const StyledWrapper=styled.div`
    width: 80vw;
    margin: 0 auto;
    background-color: #f0f4f8;
`;

const StyledNavMain=styled.div`
    width: 100%;
    display: flex;
    flex-direction: row;
    
    @media screen and (max-width: 1000px) {
        flex-direction: column;
    }
`;

function Root(){
  return(
    <>
      <StyledWrapper>
        <Header/>
        <StyledNavMain>
          <Nav/>
            <Routes>
              <Route
                path={'/'}
                element={<Home/>}
              />
              <Route
                path={'/edu.html'}
                element={<Education/>}
              />
              <Route
                path={'/exp.html'}
                element={<Experiences/>}
              />
              <Route
                path={'/act.html'}
                element={<Activities/>}
              />
              <Route
                path={'/proj.html'}
                element={<Projects/>}
              />
              <Route
                path={'/skills.html'}
                element={<Skills/>}
              />
            </Routes>
          </StyledNavMain>
        <Footer/>
      </StyledWrapper>
    </>
  );
}

const router=createBrowserRouter(
  [{path:"*", Component: Root}]
)

export default function App() {

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

