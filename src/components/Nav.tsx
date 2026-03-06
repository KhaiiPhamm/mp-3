import {Link} from "react-router";
import styled from "styled-components";


const StyledNav=styled.nav`
    width: 30%;
    background-color: #d3dde6;
    @media screen and (max-width: 1000px){
        width: 100%;
    }
`;

const StyledList=styled.ul`
    padding-left: 0;
    list-style: none;
    
    @media screen and (max-width: 1000px){
        display: flex;
        flex-direction: row;
        justify-content: space-evenly;
        
    }
`;

const StyledListItem=styled.li`
    width: 80%;
    padding: 1%;
    margin: 10% auto;
    background-color: #e1e8f0;
    text-align: center;
    
    @media screen and (max-width: 1000px){
        font-size: calc(3px + 3vw);
        width: 18%;
        margin: 1%;
        padding: 1%;
    }
    
`;

const StyledLink=styled(Link)`
    font-size: calc(2px + 2vw);
    color: #1f4e79;
    text-decoration: none;
    
    @media screen and (max-width: 1000px){
    }
`;

export default function Nav(){
    return (
        <StyledNav>
            <StyledList>
                <StyledListItem><StyledLink to="/">Home</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/edu.html">Education</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/exp.html">Experiences</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/act.html">Activities</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/proj.html">Projects</StyledLink></StyledListItem>
                <StyledListItem><StyledLink to="/skills.html">Skills</StyledLink></StyledListItem>
            </StyledList>
        </StyledNav>
    )
}