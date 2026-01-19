from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from .parser import extract_text_from_file
import os
import re

def preprocess_text(text: str) -> str:
    # Basic cleaning
    return text.lower().strip()

def extract_skills(text: str) -> list:
    # Simple regex-based skill extraction for Python 3.14 compatibility
    # (Spacy is currently unstable on 3.14)
    common_skills = [
        "python", "java", "react", "javascript", "typescript", "html", "css", 
        "sql", "nosql", "mongodb", "postgresql", "docker", "kubernetes", "aws", 
        "azure", "gcp", "machine learning", "ai", "deep learning", "nlp", 
        "fastapi", "flask", "django", "spring", "node", "express", "c++", 
        "c#", "go", "rust", "agile", "scrum", "git", "github", "pandas", 
        "numpy", "scikit-learn", "tensorflow", "pytorch"
    ]
    
    found_skills = set()
    text_lower = text.lower()
    
    for skill in common_skills:
        # Check for whole word matches
        if re.search(r'\b' + re.escape(skill) + r'\b', text_lower):
            found_skills.add(skill.title())
            
    return list(found_skills)[:8] # Return top 8 found

def rank_candidates(job_description: str, resume_paths: list):
    documents = [job_description]
    valid_resumes = []
    
    # 1. Extract text from each resume
    for path in resume_paths:
        text = extract_text_from_file(path)
        if text.strip():
            documents.append(text)
            valid_resumes.append({"path": path, "text": text})
            
    if not valid_resumes:
        return []

    # 2. Vectorize (TF-IDF)
    vectorizer = TfidfVectorizer(stop_words='english')
    tfidf_matrix = vectorizer.fit_transform(documents)
    
    # 3. Compute Cosine Similarity
    # The first vector is the job description
    job_vector = tfidf_matrix[0:1]
    
    results = []
    
    # Iterate through resumes (indices start from 1)
    # Iterate through resumes (indices start from 1)
    jd_skills = set(extract_skills(job_description))
    
    for i, resume in enumerate(valid_resumes):
        resume_vector = tfidf_matrix[i+1:i+2]
        similarity = cosine_similarity(job_vector, resume_vector)[0][0]
        
        # Extract skills
        resume_skills = set(extract_skills(resume["text"]))
        
        # Calculate Skill Match Bonus
        # Find common skills between JD and Resume
        common_skills = jd_skills.intersection(resume_skills)
        missing_skills = jd_skills - resume_skills
        skill_bonus = len(common_skills) * 8  # 8% bonus per matching skill
        
        # Boost semantic score (Cosine Similarity is often low, e.g., 0.2, so we scale it)
        # We assume 0.4 (40%) is a very good match for raw TF-IDF
        semantic_score = min(100, similarity * 100 * 2.5)
        
        # Final Weighted Score: 60% Semantic + 40% Skills (roughly)
        # But we add them for a "generous" score
        final_score = semantic_score + skill_bonus
        
        # Cap at 98% (nobody is perfect)
        final_score = min(98.5, final_score)
        
        # Generate Suggestions
        suggestions = []
        
        # Specific Skill Advice
        skill_tips = {
            "html": "For HTML: Focus on Semantic HTML5 tags (article, section, nav), Accessibility (ARIA roles), and SEO best practices.",
            "css": "For CSS: Demonstrate knowledge of Flexbox, Grid, Responsive Design (Media Queries), and try styling with a preprocessor like SASS or modern CSS-in-JS.",
            "javascript": "For JavaScript: Highlight ES6+ features (Arrow functions, Promises, Async/Await), DOM manipulation, and familiarity with modern frameworks."
        }
        
        # Check for specific missing skills to give targeted advice
        for skill_key, tip in skill_tips.items():
            # Check if this skill is in JD but missing in Resume
            # jd_skills are already title cased in extract_skills? extract_skills returns title cased.
            # Let's normalize to lower for check
            jd_lower = {s.lower() for s in jd_skills}
            resume_lower = {s.lower() for s in resume_skills}
            
            if skill_key in jd_lower and skill_key not in resume_lower:
                suggestions.append(tip)

        if missing_skills:
            # Sort missing skills alphabetically or by importance if we had that data
            missing_list = sorted(list(missing_skills))[:5] # Take top 5 missing
            suggestions.append(f"Consider adding these missing skills: {', '.join(missing_list)}.")
            
        if final_score < 50:
             suggestions.append("Your resume content has low relevance to the job description. Try rewriting your summary and work experience to align better.")
        elif final_score < 75:
             suggestions.append("Good match, but consider highlighting more specific achievements related to the job requirements.")
        else:
             suggestions.append("Strong match! Ensure your formatting is clean and easy to read.")

        results.append({
            "name": os.path.basename(resume["path"]),
            "score": round(final_score, 1),
            "skills": list(resume_skills),
            "suggestions": suggestions
        })
        
    # 4. Sort by score descending
    results.sort(key=lambda x: x["score"], reverse=True)
    
    return results
