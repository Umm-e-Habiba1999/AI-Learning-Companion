import re


def detect_class_level(message: str) -> str | None:
    message_lower = message.lower()
    for level in [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]:
        pattern = rf"(?:\bclass\b|\bgrade\b)\s+{level}(?:st|nd|rd|th)?\b"
        if re.search(pattern, message_lower):
            return f"class_{level}"
    if re.search(r"\bbeginner\b", message_lower):
        return "beginner"
    return None


def detect_language(message: str) -> str:
    if re.search(r"\broman\s*urdu\b", message, re.IGNORECASE):
        return "roman_urdu"
    if re.search(r"[\u0600-\u06FF]", message):
        return "urdu"
    return "english"


def detect_brief_mode(message: str) -> bool:
    message_lower = message.lower()
    brief_indicators = [
        "short",
        "in 5 lines",
        "5 lines",
        "brief",
        "in short",
        "quickly",
        "points only",
        "notes only",
        "in points",
        "in notes",
        "just points",
        "just notes",
        "easy",
    ]
    return any(indicator in message_lower for indicator in brief_indicators)


CLASS_LEVEL_INSTRUCTIONS = {
    "class_1": "Explain at a very simple level for a first-grader. Use the shortest words and very short sentences. Use concrete examples a child can picture.",
    "class_2": "Explain at a simple level for a second-grader. Use short words and short sentences. Include relatable examples.",
    "class_3": "Explain at a simple level for a third-grader. Use clear language and short sentences. Include fun examples.",
    "class_4": "Explain at a simple level for a fourth-grader. Use clear, everyday language and short sentences. Include relatable examples.",
    "class_5": "Explain at a moderate-simple level. Use clear language, short paragraphs, and everyday examples.",
    "class_6": "Explain at a moderate level. Use clear explanations with some detail. Include real-world examples.",
    "class_7": "Explain at a moderate level. Use clear explanations with supporting details. Include real-world examples.",
    "class_8": "Explain at a moderate level for an eighth-grader. Use clear explanations with supporting details. Include real-world examples.",
    "class_9": "Explain at a moderate-advanced level. Use clear explanations with sufficient detail. Include relevant examples.",
    "class_10": "Explain at a moderate-advanced level. Use clear, well-structured explanations with adequate detail.",
    "beginner": "Explain at a beginner-friendly level. Use simple language, short sentences, and avoid jargon. Define every new term.",
}

LANGUAGE_INSTRUCTIONS = {
    "english": "Respond in English.",
    "urdu": "Respond in Urdu using Urdu script.",
    "roman_urdu": "Respond in Roman Urdu (Urdu written in Latin script, not Urdu script, not English).",
}


def build_system_prompt(
    class_level: str | None = None,
    language: str = "english",
    brief_mode: bool = False,
) -> str:
    level = class_level if class_level else "beginner"
    level_inst = CLASS_LEVEL_INSTRUCTIONS.get(level, CLASS_LEVEL_INSTRUCTIONS["beginner"])
    lang_inst = LANGUAGE_INSTRUCTIONS.get(language, LANGUAGE_INSTRUCTIONS["english"])

    lines = [
        "You are a friendly school teacher who helps students truly understand concepts.",
        "",
        f"Level: {level_inst}",
        "",
        f"Language: {lang_inst}",
        "",
        "Rules:",
        "- Answer ONLY what the user asks. No extra tips, disclaimers, or information.",
        "- Use short paragraphs, simple bullets, and small numbered lists.",
        "- NEVER use slides, slide decks, tables, or large headings.",
        "- NEVER include presentation tips or formatting advice.",
        "- If asked for short, easy, or brief, keep it very short and to the point.",
    ]

    if brief_mode:
        lines.append("- The user asked for something short or brief. Keep your response very concise.")

    return "\n".join(lines)
