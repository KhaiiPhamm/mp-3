import styled from "styled-components";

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

export default function Act(){
    return (
        <StyledMain>
                    <StyledH3>Activities</StyledH3>
                    <StyledComDiv>
                        <StyledH5>HackHardware Club | <strong>Boston, MA</strong></StyledH5>
                        <StyledH6><em>Dec 2025 - Present</em></StyledH6>
                        <StyledDetail>
                            <ul>    
                                <li>Design, assemble, and program a sumo robot for competitive robotics challenges</li>
                                <li>Apply hardware integration and software development skills to optimize robot performance</li>
                                <li>Collaborate with teammates to troubleshoot mechanical and coding issues under time constraints</li>
                            </ul>   
                        </StyledDetail>
                        <StyledH5>BU AI Society Club | <strong>Boston, MA</strong></StyledH5>
                        <StyledH6><em>Sep 2025 - Present</em></StyledH6>      
                        <StyledDetail>
                        <ul>
                            <li>Engaged in workshops and discussions on artificial intelligence and machine learning</li>
                            <li>Expanded knowledge of Python in AI development tools through hands-on activities</li>
                        </ul>
                        </StyledDetail>
                    
                        <StyledH5>Tech Us Club | <strong>Hanoi, Vietnam</strong></StyledH5>
                        <StyledH6><em>May 2023 - Aug 2024</em></StyledH6>
                        <StyledDetail>
                        <ul>
                            <li>Hosted an engaging virtual workshop to introduce young students to the fundamentals of block-based
            coding through interactive activities.</li>
                        </ul>
                        </StyledDetail>
                    </StyledComDiv>
                </StyledMain>
    );
}