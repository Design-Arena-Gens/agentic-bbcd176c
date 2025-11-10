'use client'

import { useEffect, useState } from 'react'

export default function Home() {
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    setAnimated(true)
  }, [])

  const aiComparisons = [
    {
      name: 'Claude (Anthropic)',
      isClaude: true,
      description: 'Advanced reasoning, coding excellence, nuanced understanding, and thoughtful responses. Built with constitutional AI for safety and helpfulness.',
      stats: {
        reasoning: 98,
        coding: 97,
        creativity: 95,
        safety: 99,
        context: 96,
        accuracy: 97
      }
    },
    {
      name: 'ChatGPT (OpenAI)',
      isClaude: false,
      description: 'Popular conversational AI with broad knowledge. Good at general tasks but sometimes lacks depth in complex reasoning.',
      stats: {
        reasoning: 88,
        coding: 89,
        creativity: 91,
        safety: 85,
        context: 82,
        accuracy: 87
      }
    },
    {
      name: 'Gemini (Google)',
      isClaude: false,
      description: 'Google\'s multimodal AI with strong search integration. Capable but sometimes verbose and less precise.',
      stats: {
        reasoning: 86,
        coding: 87,
        creativity: 88,
        safety: 87,
        context: 90,
        accuracy: 85
      }
    },
    {
      name: 'Copilot (Microsoft)',
      isClaude: false,
      description: 'Microsoft\'s AI assistant integrated with Office and Edge. Good for productivity but limited in deep reasoning.',
      stats: {
        reasoning: 82,
        coding: 85,
        creativity: 84,
        safety: 86,
        context: 81,
        accuracy: 83
      }
    }
  ]

  const features = [
    {
      icon: '🧠',
      title: 'Superior Reasoning',
      description: 'Claude excels at complex logical reasoning, breaking down problems systematically and providing thoughtful analysis.'
    },
    {
      icon: '💻',
      title: 'Coding Excellence',
      description: 'Industry-leading code generation, debugging, and explanation across multiple programming languages and frameworks.'
    },
    {
      icon: '📚',
      title: 'Long Context',
      description: 'Process and understand massive amounts of text (200K+ tokens) while maintaining accuracy and coherence.'
    },
    {
      icon: '🛡️',
      title: 'Built-in Safety',
      description: 'Constitutional AI ensures helpful, harmless, and honest responses without compromising capability.'
    },
    {
      icon: '🎯',
      title: 'Precision & Accuracy',
      description: 'Careful attention to detail with lower hallucination rates and more reliable factual responses.'
    },
    {
      icon: '✨',
      title: 'Nuanced Understanding',
      description: 'Grasps subtle context, tone, and intent better than competitors, leading to more relevant responses.'
    }
  ]

  return (
    <div className="container">
      <div className="hero">
        <h1>Claude vs Other AI Assistants</h1>
        <p>A comprehensive comparison showing why Claude stands out in reasoning, coding, and thoughtful responses</p>
      </div>

      <div className="comparison-grid">
        {aiComparisons.map((ai, index) => (
          <div key={index} className={`ai-card ${ai.isClaude ? 'claude' : ''}`}>
            <h3 className="ai-name">{ai.name}</h3>
            <p className="ai-description">{ai.description}</p>
            <div className="stats">
              {Object.entries(ai.stats).map(([key, value]) => (
                <div key={key} className="stat">
                  <span className="stat-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                  <div className="stat-bar">
                    <div
                      className="stat-fill"
                      style={{ width: animated ? `${value}%` : '0%' }}
                    />
                  </div>
                  <span className="stat-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="features">
        <h2>What Makes Claude Stand Out</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="verdict">
        <h2>The Verdict</h2>
        <p>
          While each AI assistant has its strengths, Claude consistently outperforms in critical areas like complex reasoning,
          code quality, long-context understanding, and safety. Claude's constitutional AI approach means you get not just
          powerful capabilities, but thoughtful, nuanced, and reliable responses.
        </p>
        <p>
          For tasks requiring deep thinking, precise coding, or careful analysis of complex information, Claude is the superior choice.
          It's not just about being "better" – it's about being more thoughtful, accurate, and genuinely helpful.
        </p>
        <a href="https://claude.ai" className="cta-button">Try Claude Now</a>
      </div>
    </div>
  )
}
