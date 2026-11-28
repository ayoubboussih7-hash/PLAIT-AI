export async function respons(inputvalue, text) {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${inputvalue}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            messages: [{
                role: "user",
                content: text
            }],
            max_completion_tokens: 16384,
            reasoning_effort: "low",
            response_format: {
                type: "json_object"
            }
        })
    })

    if (!res.ok) {
        throw new Error(`Error API : ${res.status}`)
    }
     const data = await res.json()
    if (data.choices[0].finish_reason === "length") {
        throw new Error("AI response exceeded the token limit")
    }

    if (!data.choices[0].message.content?.trim()) {
        throw new Error("AI returned an empty response")
    }

    return data.choices[0].message.content
}

export async function demoxport() {
    const res = await fetch("./data/sample-plan.json")

    if (!res.ok) {
        throw new Error("Impossible de charger le plan demo try later")
    }

    return await res.json()
}
