'use client'

import Link from 'next/link'
import { BlogPost } from '@/lib/blog'
import styled, { keyframes } from 'styled-components'
import ReactMarkdown from 'react-markdown'

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid ${props => props.theme.colors.border.light};
`

const Title = styled.h1`
  font-size: ${props => props.theme.typography.fontSize['4xl']};
  font-weight: ${props => props.theme.typography.fontWeight.light};
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: ${props => props.theme.spacing.lg};
  font-family: ${props => props.theme.typography.fontFamily.serif};
  line-height: ${props => props.theme.typography.lineHeight.tight};
  letter-spacing: -0.02em;
`

const ActNumber = styled.div`
  background: ${props => props.theme.colors.accent.gold};
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 20px;
  font-size: 1rem;
  font-weight: 600;
  display: inline-block;
  margin-bottom: 1rem;
`

const Meta = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  font-size: 0.9rem;
  color: ${props => props.theme.colors.text.secondary};
  margin-bottom: 1rem;
`

const ReadTime = styled.span`
  background: ${props => props.theme.colors.background.subtle};
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
`

const Progress = styled.div`
  background: ${props => props.theme.colors.background.subtle};
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
`

const cursorBlink = keyframes`
  0%, 55% { opacity: 1; }
  56%, 100% { opacity: 0; }
`

const Content = styled.div`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${props => props.theme.colors.text.primary};
  margin-bottom: 3rem;
  
  h1, h2, h3, h4, h5, h6 {
    font-family: ${props => props.theme.typography.fontFamily.serif};
    color: ${props => props.theme.colors.text.primary};
    margin-top: 2rem;
    margin-bottom: 1rem;
  }
  
  h2 {
    font-size: 1.8rem;
    border-bottom: 1px solid ${props => props.theme.colors.border.light};
    padding-bottom: 0.5rem;
  }
  
  p {
    margin-bottom: 1.5rem;
  }
  
  strong {
    font-weight: 600;
  }
  
  em {
    font-style: italic;
  }
  
  blockquote {
    border-left: 4px solid ${props => props.theme.colors.accent.gold};
    padding-left: 1rem;
    margin: 2rem 0;
    font-style: italic;
    color: ${props => props.theme.colors.text.secondary};
  }

  /* Fenced code blocks are shown as an old green-screen terminal */
  pre {
    position: relative;
    margin: 2.5rem 0;
    padding: 1.6rem 1.75rem 1.4rem;
    background: radial-gradient(ellipse at center, #15221b 0%, #0b120e 100%);
    border: 1px solid #1f2d25;
    border-radius: 14px;
    box-shadow: inset 0 0 48px rgba(0, 0, 0, 0.55), 0 8px 24px rgba(0, 0, 0, 0.12);
    color: #9be7a5;
    font-family: ${props => props.theme.typography.fontFamily.mono};
    font-size: 0.95rem;
    line-height: 1.75;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    overflow: hidden;
    text-shadow: 0 0 8px rgba(125, 235, 150, 0.35);
  }

  /* Faint scanlines over the screen */
  pre::after {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0.035) 0,
      rgba(255, 255, 255, 0.035) 1px,
      transparent 1px,
      transparent 3px
    );
    pointer-events: none;
  }

  pre code {
    background: none;
    padding: 0;
    border-radius: 0;
    font-size: inherit;
    font-style: normal;
    color: inherit;
  }

  /* Block cursor waiting on the line below the text */
  pre code::after {
    content: '';
    display: inline-block;
    width: 0.6em;
    height: 1.1em;
    vertical-align: text-bottom;
    background: #9be7a5;
    box-shadow: 0 0 8px rgba(125, 235, 150, 0.5);
    animation: ${cursorBlink} 1.2s steps(1) infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    pre code::after {
      animation: none;
    }
  }

  @media (max-width: 768px) {
    pre {
      padding: 1.2rem 1.1rem 1rem;
      font-size: 0.85rem;
    }
  }
`

const Navigation = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 2px solid ${props => props.theme.colors.border.light};
`

const NavButton = styled(Link)<{ $disabled?: boolean }>`
  background: ${props => props.$disabled ? props.theme.colors.background.subtle : props.theme.colors.accent.gold};
  color: ${props => props.$disabled ? props.theme.colors.text.muted : 'white'};
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  pointer-events: ${props => props.$disabled ? 'none' : 'auto'};
  
  &:hover {
    background: ${props => props.$disabled ? props.theme.colors.background.subtle : props.theme.colors.text.primary};
    transform: ${props => props.$disabled ? 'none' : 'translateY(-1px)'};
  }
`

const BackToNovel = styled(Link)`
  background: ${props => props.theme.colors.background.subtle};
  color: ${props => props.theme.colors.text.primary};
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
  border: 1px solid ${props => props.theme.colors.border.light};
  
  &:hover {
    background: ${props => props.theme.colors.accent.gold};
    color: white;
    transform: translateY(-1px);
  }
`

const CenterNav = styled.div`
  display: flex;
  gap: 1rem;
`

interface NovelActContentProps {
  post: BlogPost
  previousAct: BlogPost | null
  nextAct: BlogPost | null
  currentIndex: number
  totalActs: number
  novelSlug?: string
}

export default function NovelActContent({ 
  post, 
  previousAct, 
  nextAct, 
  currentIndex, 
  totalActs,
  novelSlug
}: NovelActContentProps) {
  const getActNumber = (title: string) => {
    const match = title.match(/Act ([IVX]+)/i)
    return match ? match[1] : '?'
  }

  return (
    <Container>
      <Header>
        <ActNumber>Act {getActNumber(post.title)}</ActNumber>
        <Title>{post.title}</Title>
        <Meta>
          <ReadTime>{post.readTime} min read</ReadTime>
          <Progress>Act {currentIndex + 1} of {totalActs}</Progress>
        </Meta>
      </Header>

      <Content>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </Content>

      <Navigation>
        <NavButton 
          href={previousAct ? `/novel/${novelSlug}/${previousAct.slug}` : '#'} 
          $disabled={!previousAct}
        >
          ← {previousAct ? `Act ${getActNumber(previousAct.title)}` : 'First Act'}
        </NavButton>
        
        <CenterNav>
          <BackToNovel href={novelSlug ? `/novel/${novelSlug}` : '/novel'}>
            📚 {novelSlug ? 'Back to Novel' : 'All Novels'}
          </BackToNovel>
        </CenterNav>
        
        <NavButton 
          href={nextAct ? `/novel/${novelSlug}/${nextAct.slug}` : '#'} 
          $disabled={!nextAct}
        >
          {nextAct ? `Act ${getActNumber(nextAct.title)}` : 'Last Act'} →
        </NavButton>
      </Navigation>
    </Container>
  )
}
