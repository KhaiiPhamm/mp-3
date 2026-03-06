import {Link} from "react-router";
import styled from "styled-components";

const StyledMain=styled.main`
    width: 70%;
    padding: 1% 2%;
    min-height: 100vh;
    text-align: center;
    font-size: calc(2px + 2vw);
    @media screen and (max-width:1000px){
        width: 100%;
    }
`;

const StyledImg=styled.img`
    max-width: 40%;
    margin: 5%;
`;

const StyledComDiv=styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    align-items: center;
    width: 100%;
    margin: 5% 0;
    @media screen and (max-width: 1000px){
        flex-direction: column;

    }
`;

const StyledP=styled.p`
    line-height: 100%;
    font-size: calc(2px + 2vw);
    padding: 1%;
    text-align: left;
`;

const StyledH3=styled.h3`
    text-align: center;
    margin: 2% 0;
    font-size: calc(2px + 2vw);
    color: #1f4e79;
`;




export default function Home(){
    return (
     <StyledMain>
        <StyledH3>Home</StyledH3>
        <StyledComDiv>
            <StyledImg src="../../../public/3x4.jpg" alt="Khai Duc Pham"/>
            <StyledP>My name is Khai Duc Pham, and I am a Computer Science student at Boston University.
            Passionate about software development and problem-solving, with hands-on experience from internships and hackathons. 
            Skilled in Python, Java, JavaScript, etc and eager to contribute to innovative projects</StyledP>
        </StyledComDiv>
            <StyledP>Welcome to my website, here you will find my <Link to="edu.html"><u><em><strong>Education</strong></em></u></Link>, 
            <Link to="exp.html"><u><em><strong> Experience</strong></em></u></Link> history and other information about me.</StyledP>
    </StyledMain>   
    );
}
