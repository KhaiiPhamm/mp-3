import styled from "styled-components"

const StyledMain=styled.main`
    width: 70%;
    padding: 1% 2%;
    min-height: 100vh;
    text-align: center;
    font-size: calc(2px + 2vw);
    @media screen and (max-width:1000px){
        width:100%;
    }
`;

const StyledComDiv=styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: flex-start;
    width: 100%;
    margin: 5% 0;
    @media screen and (max-width: 1000px){
        flex-direction: column;
    }
`;

const StyledH3=styled.h3`
    text-align: center;
    margin: 2% 0;
    font-size: calc(2px + 2vw);
    color: #1f4e79;
`;

const StyledH5=styled.h5`
    padding-left: 5%;
    text-align: left;
    margin-top: 10%;
    font-size: calc(2px + 1.3vw);
    color:#1f4e79;
`;

const StyledH6=styled.h6`
    padding-left: 5%;    
    text-align: left;
    margin-top: 1%;    
    font-size: calc(2px + 1vw);
    color: #1f4e79;
`;

const StyledDetail=styled.div`
    text-align: left;
    padding: 1%;
    margin: 2% 0;
    font-size: calc(2px + 1vw);
`;

export default function Edu(){
    return (
        <StyledMain>
                    <StyledH3>Education</StyledH3>
                    <StyledComDiv> 
                            <StyledH5>Bachelor of Arts in Computer Science, Boston University | <strong>Boston, MA</strong></StyledH5>
                            <StyledH6><em>Expected Graduation: May 2028</em></StyledH6>
                            <StyledDetail>
                                <ul>
                                    <li>Relevant Coursework: Data Structures and Algorithms, Computer Systems, Software Engineering, Web Development</li>
                                    <li>GPA: 3.5/4.0</li>
                                </ul>
                            </StyledDetail>
                            <StyledH5>Nguyen Sieu Secondary & High School | <strong>Hanoi, Vietnam</strong></StyledH5>
                            <StyledH6><em>May 2024</em></StyledH6>
                    </StyledComDiv>
        </StyledMain>
    );
}