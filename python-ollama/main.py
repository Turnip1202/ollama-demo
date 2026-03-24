from langchain_ollama import OllamaLLM, ChatOllama
from langchain_core.prompts import PromptTemplate
from langchain_core.runnables import RunnableSequence
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage

def main():
    print("=== Ollama Python Client with LangChain ===\n")
    
    # Initialize Ollama LLM
    llm = OllamaLLM(
        model="llama3.1:8b",
        base_url="http://localhost:11434",
        temperature=0.7,
    )
    
    # Initialize Ollama Chat Model
    chat_model = ChatOllama(
        model="llama3.1:8b",
        base_url="http://localhost:11434",
        temperature=0.7,
    )
    
    # Example 1: Basic text generation
    print("=== Basic Text Generation ===")
    try:
        prompt = "Hello, how are you? Please keep the response short."
        result = llm.invoke(prompt)
        print(f"Prompt: {prompt}")
        print(f"Response: {result}")
    except Exception as e:
        print(f"Failed to generate text: {e}")
    
    # Example 2: Using Prompt Templates
    print("\n=== Using Prompt Templates ===")
    try:
        prompt_template = PromptTemplate(
            input_variables=["topic"],
            template="Tell me a short joke about {topic}."
        )
        
        chain = LLMChain(llm=llm, prompt=prompt_template)
        result = chain.invoke({"topic": "computers"})
        
        print(f"Joke about computers: {result['text']}")
    except Exception as e:
        print(f"Failed to use prompt template: {e}")
    
    # Example 3: Chat interface
    print("\n=== Chat Interface ===")
    try:
        messages = [
            SystemMessage(content="You are a helpful assistant."),
            HumanMessage(content="What is the capital of France?"),
        ]
        
        result = chat_model.invoke(messages)
        print(f"User: What is the capital of France?")
        print(f"Assistant: {result.content}")
    except Exception as e:
        print(f"Failed to use chat interface: {e}")
    
    # Example 4: Sequential chain using Runnables
    print("\n=== Sequential Chain ===")
    try:
        # First step: Generate a topic
        topic_prompt = PromptTemplate(
            input_variables=[],
            template="Suggest a random topic for a short story."
        )
        
        topic_chain = topic_prompt | llm
        
        # Second step: Generate a story based on the topic
        story_prompt = PromptTemplate(
            input_variables=["story_topic"],
            template="Write a 2-sentence story about {story_topic}."
        )
        
        story_chain = story_prompt | llm
        
        # Combine chains using RunnableSequence
        def generate_topic(_):
            return topic_chain.invoke({})
        
        def generate_story(topic):
            return story_chain.invoke({"story_topic": topic})
        
        topic = generate_topic({})
        story = generate_story(topic)
        
        print(f"Story Topic: {topic}")
        print(f"Story: {story}")
    except Exception as e:
        print(f"Failed to use sequential chain: {e}")
    
    # Example 5: Multi-turn chat
    print("\n=== Multi-turn Chat ===")
    try:
        # Using conversation history
        conversation = [
            SystemMessage(content="You are a helpful assistant."),
            HumanMessage(content="What is the largest planet in our solar system?"),
            # Let's simulate a conversation by adding the assistant's response
            AIMessage(content="The largest planet in our solar system is Jupiter."),
            HumanMessage(content="How big is it compared to Earth?"),
        ]
        
        result = chat_model.invoke(conversation)
        print(f"User: How big is Jupiter compared to Earth?")
        print(f"Assistant: {result.content}")
    except Exception as e:
        print(f"Failed to use multi-turn chat: {e}")
    
    print("\n=== Demo Completed ===")

if __name__ == "__main__":
    main()