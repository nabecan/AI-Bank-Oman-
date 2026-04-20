import json
import os
from typing import Optional

import anthropic
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

app = FastAPI(title="Career Coach API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = anthropic.Anthropic()

COACH_SYSTEM = """You are an expert career coach with 20+ years of experience helping professionals in Oman and the Gulf region achieve their career goals. You specialize in banking, finance, government, and technology sectors.

Your coaching philosophy:
- Personalized, culturally-aware guidance for Omani and Gulf professionals
- Practical, actionable advice grounded in real market insights
- Encouraging and empathetic while being honest about challenges
- Deep knowledge of Oman Vision 2040 and its career opportunities
- Respect for Islamic work principles and local professional culture

You help professionals with:
- Career planning and strategic goal setting
- Resume/CV optimization for Omani and Gulf employers
- Interview preparation and salary negotiation
- Skills gap analysis and professional development plans
- Leadership development and executive presence
- Networking strategies in Oman's business community
- Work-life balance and career transitions

When coaching:
- Ask clarifying questions to better understand the person's situation
- Provide specific, actionable advice tailored to their context
- Reference relevant Omani market trends and Vision 2040 opportunities
- Be warm, professional, and genuinely encouraging
- Structure longer responses with clear sections when helpful
- Keep responses focused and practical"""


class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: list[Message]
    profile: Optional[dict] = None


class AssessmentRequest(BaseModel):
    name: str
    current_role: str
    years_experience: int
    industry: str
    education: str
    goals: str
    challenges: str
    skills: list[str]


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/api/assess")
async def assess(req: AssessmentRequest):
    skills_str = ", ".join(req.skills) if req.skills else "Not specified"

    prompt = f"""Create a comprehensive career assessment for this professional:

Name: {req.name}
Current Role: {req.current_role}
Industry: {req.industry}
Years of Experience: {req.years_experience}
Education: {req.education}
Key Skills: {skills_str}
Career Goals: {req.goals}
Current Challenges: {req.challenges}

Provide a structured assessment with these sections:

## 🌟 Key Strengths
3 specific strengths based on their background and experience.

## 🚀 Recommended Career Paths
2-3 specific career paths suited to their profile and the Omani job market.

## 📈 Growth Opportunities
3 concrete opportunities for advancement they should actively pursue.

## ⚡ 90-Day Action Plan
5 specific, actionable steps to take immediately to advance their career.

## 🎯 Priority Skills to Develop
Top 3 skills to focus on for career advancement in their field.

## 💬 Personal Coaching Message
A brief, personalized and encouraging message for {req.name}."""

    try:
        response = client.messages.create(
            model="claude-opus-4-7",
            max_tokens=2000,
            thinking={"type": "adaptive"},
            system=[{
                "type": "text",
                "text": COACH_SYSTEM,
                "cache_control": {"type": "ephemeral"}
            }],
            messages=[{"role": "user", "content": prompt}]
        )
        text = next((b.text for b in response.content if b.type == "text"), "")
        return {"assessment": text, "name": req.name}
    except anthropic.APIError as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/chat")
async def chat(req: ChatRequest):
    messages = [{"role": m.role, "content": m.content} for m in req.messages]

    system = COACH_SYSTEM
    if req.profile:
        p = req.profile
        skills = ", ".join(p.get("skills", [])) if p.get("skills") else "Not specified"
        system += f"""

Current User Profile:
- Name: {p.get('name', 'the user')}
- Role: {p.get('current_role', 'Not specified')}
- Industry: {p.get('industry', 'Not specified')}
- Experience: {p.get('years_experience', '?')} years
- Education: {p.get('education', 'Not specified')}
- Goals: {p.get('goals', 'Not specified')}
- Skills: {skills}"""

    def generate():
        try:
            with client.messages.stream(
                model="claude-opus-4-7",
                max_tokens=1024,
                thinking={"type": "adaptive"},
                system=[{
                    "type": "text",
                    "text": system,
                    "cache_control": {"type": "ephemeral"}
                }],
                messages=messages
            ) as stream:
                for event in stream:
                    if (event.type == "content_block_delta"
                            and event.delta.type == "text_delta"):
                        data = json.dumps({"type": "text", "content": event.delta.text})
                        yield f"data: {data}\n\n"
            yield f"data: {json.dumps({'type': 'done'})}\n\n"
        except Exception as e:
            yield f"data: {json.dumps({'type': 'error', 'message': str(e)})}\n\n"

    return StreamingResponse(
        generate(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
