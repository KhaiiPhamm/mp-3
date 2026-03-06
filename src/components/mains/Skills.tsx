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


const StyledDetail=styled.div`
    text-align: left;
    padding: 1%;
    margin: 2% 0;
    font-size: calc(2px + 1vw);
`;

const StyledImgDiv=styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;     
    gap: 24px;
    max-width: 100%;
    @media screen and (max-width:1000px){
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: wrap;     
        gap: 24px;
        max-width: 100%;
    }
`;

const StyledImg=styled.img`
    width: 120px;
    height: 120px;
    object-fit: contain;
    @media screen and (max-width:1000px){
        width: 120px;
        height: 120px;
        object-fit: contain; 
    } 
`;



export default function Skills(){
    return (
        <StyledMain>
            <StyledH3>Skills</StyledH3>
            <StyledComDiv>
                <StyledDetail>
                    <ul>
                        <li><strong>Technical:</strong> Python, Java, JavaScript, HTML, CSS, Microsoft Excel, Adobe Creative Cloud</li>
                        <li><strong>Soft:</strong> Communication, Teamwork, Problem Solving</li>
                        <li><strong>Languages:</strong> Vietnamese(fluent), English(fluent), Spanish(intermediate)</li>
                    </ul>
                <StyledImgDiv>
                    <StyledImg src="../../../public/python.jpg" alt="python-icon"/>
                    <StyledImg src="../../../public/java.jpg" alt="java-icon"/>
                    <StyledImg src="../../../public/html.jpg" alt="html-icon"/>
                    <StyledImg src="../../../public/css.jpg" alt="css-icon"/>
                </StyledImgDiv>
                </StyledDetail>      
            </StyledComDiv>
        </StyledMain>
    );
}