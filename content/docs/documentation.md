````markdown
# Kyros

## Overview

Kyros is an AI-powered robotic desk assistant built in **MuJoCo**. The project combines robotics simulation, voice interaction, and artificial intelligence to create a robot that can understand user commands and respond through physical movement inside a 3D environment.

Kyros was developed for the **RoBorregos Hack Days** challenge, where the goal was to design and implement a functional robot simulation capable of performing a task in a virtual environment.

## Elevator Pitch

Kyros is an AI-powered robotic desk assistant that understands voice commands with Gemini and moves in MuJoCo, showing how robots can interact naturally with people in simulated environments.

## Inspiration

Kyros was inspired by the idea of turning a robotic arm into a helpful desk assistant capable of interacting with a human and the environment in a natural way.

For the RoBorregos Hack Days challenge, we wanted to build more than just a robot that moves. We wanted to create a simulation where the robot could understand a user request, make a decision, and execute a useful action inside a 3D environment.

The challenge encouraged projects focused on autonomy, perception, planning, and control, which became the foundation of our idea.

## What it does

Kyros is a simulated robotic desk assistant that acts like an intelligent lamp assistant.

The robot can receive voice commands, interpret the user’s intention using Gemini, and execute movements inside the MuJoCo simulation.

Kyros can:

- Listen to a user command.
- Convert voice into text.
- Send the command to Gemini.
- Interpret the user’s intention.
- Move its robotic arm.
- Adjust the direction of the lamp.
- React inside a simulated 3D environment.

The main goal of Kyros is to demonstrate how artificial intelligence and robotics can work together to create a more natural human-robot interaction experience.

## Features

- 3D robotic simulation using MuJoCo.
- Robotic arm movement control.
- Simulated intelligent desk lamp behavior.
- Voice command interaction.
- Gemini integration for command interpretation.
- Modular Python project structure.
- Base for future autonomous robotic behaviors.

## Technologies used

- Python
- MuJoCo
- Gemini API
- Speech recognition
- 3D simulation
- Robotic control logic

## How we built it

Kyros was built using Python as the main programming language.

MuJoCo was used as the physics simulation environment because it allows us to model robotic movement, joints, lighting, and physical interaction inside a 3D world.

Gemini was integrated as the intelligence layer. The user gives a voice command, the system converts it into text, sends it to Gemini, and then uses the response to decide what action the robot should perform.

The project was organized into different modules so each part of the system could work independently and communicate with the rest of the application.

The main modules include:

- Simulation control.
- Robotic arm controller.
- Voice input processing.
- Gemini command interpretation.
- Action execution logic.

## System workflow

The basic workflow of Kyros is:

1. The user gives a voice command.
2. The system listens and converts the voice input into text.
3. The text command is sent to Gemini.
4. Gemini interprets the intention of the command.
5. The system maps the response to a robot action.
6. The robotic arm moves inside the MuJoCo simulation.
7. The lamp or robot reacts according to the requested task.

## Project structure

Example project structure:

```bash
kyros/
├── main.py
├── control/
│   └── arm_controller.py
├── assistant/
│   └── gemini_assistant.py
├── voice/
│   └── voice_listener.py
├── simulation/
│   └── SO101/
│       └── scene.xml
├── requirements.txt
└── README.md
````

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd kyros
```

Create and activate a virtual environment:

```bash
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

## How to run

Run the project using:

```bash
mjpython main.py
```

If you are not using MuJoCo’s Python launcher, you can also try:

```bash
python main.py
```

However, for MuJoCo visualization, `mjpython` is recommended.

## Challenges we ran into

One of the biggest challenges was connecting the AI assistant with the robotic simulation in a way that felt smooth and functional.

It was not enough for the robot to move. The movement had to match the user’s intention and feel connected to the command.

We also ran into technical issues with MuJoCo poses, joints, object positioning, and movement control. Some parts of the robot appeared in the wrong position or did not move as expected, so we had to adjust the model, joint references, and control values.

Another challenge was handling Gemini API limits during repeated voice interactions.

## Accomplishments that we're proud of

We are proud that we created a functional concept that combines robotics, simulation, voice interaction, and AI decision-making in one project.

Even with limited hackathon time, Kyros demonstrates a clear idea: a robot that can understand a human command and translate it into movement inside a simulated environment.

We are also proud of the modular structure of the project because it gives us a solid base to keep improving the robot after the hackathon.

Kyros is not only a demo. It is a starting point for a more advanced autonomous assistant.

## What we learned

We learned how important simulation is for testing robotic ideas before moving to real hardware.

We also learned that integrating AI with robotics requires more than just sending prompts. The system needs a clear bridge between language, decisions, and physical actions.

Another key lesson was the importance of defining a realistic scope. In a hackathon, it is better to build a small but working system than to aim for a huge idea that cannot be demonstrated clearly.

## What's next for Kyros

The next step for Kyros is to increase its autonomy.

We want the robot to perceive more information from the environment, make better decisions, and complete more complex tasks without direct human control.

Future improvements include:

* Object detection.
* More precise arm manipulation.
* Smoother motion planning.
* Better voice interaction.
* More supported commands.
* Environmental awareness.
* Real hardware implementation.

Eventually, Kyros could evolve from a simulated desk assistant into a real physical robotic assistant capable of helping with daily tasks in homes, offices, classrooms, or workspaces.

## Demo idea

A possible demo for Kyros includes:

1. Starting the MuJoCo simulation.
2. Pressing a button to activate voice input.
3. Giving a command such as:

```text
Kyros, move the lamp to the left.
```

4. Gemini interprets the command.
5. The robot moves the lamp in the requested direction.
6. The simulation shows the robotic assistant responding to the user.

## Team

* Ricardo Gaspar Ochoa
* Add teammate names here

## Repository

GitHub repository:

```text
Add your repository link here
```

## Conclusion

Kyros demonstrates how robotics, simulation, and artificial intelligence can be combined to create more natural and useful human-robot interaction.

The project shows a first step toward intelligent robotic assistants that can understand people, make decisions, and interact with the physical world through movement.

```
```
