window.LearnCases = {
  "physics-kinematics": {
    "question": "A shuttle passes a marker twice in four seconds. How far did it travel between crossings?",
    "objectives": [
      "Read direction and acceleration from a velocity graph.",
      "Compute both distance and displacement when the shuttle reverses."
    ],
    "prerequisite": "Read a coordinate axis and calculate the area of a triangle.",
    "explanation": "Put the origin at the marker and choose the outbound direction as positive. Position x records where the shuttle is. Displacement is the signed change in x, while distance counts every meter of travel. Returning to the marker erases the displacement.\n\nVelocity is the slope of the position graph. A negative slope means the shuttle moves toward smaller coordinates. Acceleration is the slope of the velocity graph. A negative acceleration can make a shuttle moving in the negative direction go faster.\n\nWith constant acceleration a, velocity follows a straight line, v(t) = v₀ + at. The signed area under that line gives displacement. The rectangle contributes v₀t and the triangle contributes ½at². Split at each zero crossing and add the absolute areas for distance.",
    "why": "A position log can show no net change even as bearings accumulate considerable travel.",
    "example": "Start at x = 0 with v₀ = 4 m/s and a = −2 m/s². The shuttle stops momentarily at t = 2 s and reaches x = 4 m. At t = 4 s it returns to x = 0 with v = −4 m/s. The two triangular areas are +4 m and −4 m. Displacement is 0 m and distance is 8 m.",
    "misconception": "Zero velocity at the turn says nothing by itself about acceleration. The slope of the velocity graph is still −2 m/s².",
    "labPlan": [
      "Plot v = 4 − 2t at whole seconds from 0 through 4. Mark the zero crossing.",
      "Use the signed area to predict the position at 3 s, then check x = 4t − t². Expect 3 m.",
      "Extend the line to 5 s. Predict how far the shuttle ends up behind the marker.",
      "Check that the final coordinate is −5 m and total distance is 13 m. Explain why those answers differ."
    ],
    "memoryLadder": [
      "Which graph has a slope equal to velocity?",
      "Which part of a velocity graph subtracts from displacement?",
      "At 3 s, is this shuttle speeding up or slowing down? Explain from the signs.",
      "Sketch a different trip with zero displacement and 8 m of travel."
    ],
    "checks": [
      {
        "q": "What is the average speed over the original four seconds?",
        "answer": 1,
        "explanation": "Average speed counts the entire 8 m path over 4 s.",
        "options": [
          "0 m/s",
          "2 m/s",
          "4 m/s"
        ],
        "optionExplanations": [
          "Zero is the average velocity because the endpoints coincide.",
          "Both legs contribute to the distance, giving 8/4.",
          "This is the speed at the endpoints. The shuttle slows near the turn."
        ]
      },
      {
        "q": "A velocity trace falls from −1 to −5 m/s in 2 s along a straight line. What is the displacement?",
        "answer": 2,
        "explanation": "Average velocity is −3 m/s, so the displacement is −6 m.",
        "options": [
          "−4 m",
          "6 m",
          "−6 m"
        ],
        "optionExplanations": [
          "The change in velocity is −4 m/s. It has different units.",
          "That is the distance. The motion stays in the negative direction.",
          "The signed trapezoid lies below zero throughout."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 3.4 Motion with Constant Acceleration",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/3-4-motion-with-constant-acceleration/"
      ]
    ]
  },
  "physics-newton": {
    "question": "Two carts receive the same push. Why does one gain speed more slowly?",
    "objectives": [
      "Isolate the forces acting on one cart.",
      "Predict how changing mass or resistance affects acceleration."
    ],
    "prerequisite": "Combine signed quantities and use meters, kilograms and seconds.",
    "explanation": "Choose a system before drawing any arrows. For a cart rolling along a level track, include the push, rolling resistance, weight and upward support from the track. If vertical acceleration is zero and the push is horizontal, the vertical forces balance.\n\nIn an inertial frame, a cart subject to zero net force continues at constant velocity. A nonzero net force changes velocity. For constant mass, add the horizontal forces with their signs and divide by mass to find a = ΣFₓ/m. One newton is one kg·m/s².\n\nThe hand pushes on the cart and the cart pushes equally hard in the opposite direction on the hand. These two forces act on different bodies. Only the hand’s force belongs in the cart’s force sum. A resistance force from the track can oppose the push on the cart itself.",
    "why": "Payload estimates matter when a controller has a fixed interval to bring a cart up to speed.",
    "example": "A 6 kg cart moving right gets an 18 N push to the right against 6 N of resistance. Its net force is 12 N, so acceleration is 2 m/s². Over 1.5 s it gains 3 m/s. With a 6 kg payload and both forces held fixed, acceleration falls to 1 m/s².",
    "misconception": "Forces that balance on a single cart cannot form a Newton’s third-law pair. Each member of that pair acts on a different object.",
    "labPlan": [
      "Draw separate force diagrams for the hand and the cart. Circle their shared interaction.",
      "Keep the model resistance at 6 N while the cart moves right. Tabulate acceleration for 6, 12 and 18 kg under an 18 N push.",
      "Check that the accelerations are 2, 1 and ⅔ m/s². Multiply each by mass to recover the same net force.",
      "Reduce the push to 6 N. Predict the motion of a cart already moving at 2 m/s and justify why it keeps that velocity in this model."
    ],
    "memoryLadder": [
      "What goes inside a force diagram for one body?",
      "Where does the reaction to the hand’s push act?",
      "Find the push required for a 12 kg cart to gain 2 m/s each second against 6 N resistance.",
      "How would payload-dependent friction affect your comparison?"
    ],
    "checks": [
      {
        "q": "A 4 kg cart coasts right at constant velocity while a motor applies 10 N rightward. What is the sum of all other horizontal forces?",
        "answer": 0,
        "explanation": "Constant velocity requires zero net force.",
        "options": [
          "10 N leftward",
          "0 N",
          "10 N rightward"
        ],
        "optionExplanations": [
          "This exactly cancels the motor force on the cart.",
          "The motor would then accelerate the cart at 2.5 m/s².",
          "This would add to the motor force and produce acceleration."
        ]
      },
      {
        "q": "A 5 kg cart pushes a 10 kg cart. How do their contact forces compare?",
        "answer": 1,
        "explanation": "The interaction gives equal magnitudes in opposite directions.",
        "options": [
          "The heavier cart pushes twice as hard.",
          "The forces have equal magnitude.",
          "The cart in front feels the only force."
        ],
        "optionExplanations": [
          "Mass affects the acceleration produced by each force.",
          "Each cart feels one member of the same contact pair.",
          "The cart behind also feels a backward contact force."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 5.3 Newton’s Second Law",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/5-3-newtons-second-law/"
      ],
      [
        "OpenStax, University Physics I · 5.5 Newton’s Third Law",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/5-5-newtons-third-law/"
      ]
    ]
  },
  "physics-torque": {
    "question": "Why can a weaker actuator turn a gate that a stronger one cannot?",
    "objectives": [
      "Find the perpendicular moment arm from a line of action.",
      "Sum clockwise and counterclockwise torques about one hinge."
    ],
    "prerequisite": "Resolve a force into perpendicular components with sine and cosine.",
    "explanation": "Look down on a gate and choose the hinge as the axis. Draw the force as an arrow and extend the arrow into a straight line. The shortest distance from the hinge to that line is the moment arm d. A line passing through the hinge gives d = 0.\n\nLet r be the distance to the point of application and θ the angle between the outward radius and the force. The perpendicular component is F sin θ. The torque magnitude is rF sin θ = Fd. Sliding the arrow along its line of action preserves the moment about the hinge.\n\nChoose counterclockwise as positive. Assign the sign from the turn each force would produce and add the signed torques. A zero sum gives zero angular acceleration for a rigid gate about its fixed axis. It could already be rotating.",
    "why": "The usable turning effect of a linkage changes with its angle, even if its actuator supplies constant force.",
    "example": "An actuator pulls with 60 N at a radius of 0.40 m and θ = 30°. The moment arm is 0.20 m and the turning effect is 12 N·m. A 40 N perpendicular pull at the same radius gives 16 N·m. Against 14 N·m opposing both pulls, only the second gives a positive net torque.",
    "misconception": "The distance along the gate is the moment arm only when the force is perpendicular to the radius.",
    "labPlan": [
      "Draw a gate 8 cm long at a scale of 1 cm per 0.05 m.",
      "Draw three 60 N force lines through its tip at 0°, 30° and 90° to the gate.",
      "Measure each perpendicular distance from the hinge. Convert the lengths to meters and multiply by 60 N.",
      "Check for 0, 12 and 24 N·m. Reverse each arrow and decide which quantities change sign."
    ],
    "memoryLadder": [
      "How do you measure the moment arm?",
      "At what angle is torque largest for fixed radius and force?",
      "How much perpendicular force at 0.20 m balances 12 N·m?",
      "What happens when the force line crosses the hinge?"
    ],
    "checks": [
      {
        "q": "A 100 N force acts along a lever through its pivot. What torque does it produce about that pivot?",
        "answer": 2,
        "explanation": "The force line has zero perpendicular offset.",
        "options": [
          "100 N·m",
          "It depends on the length.",
          "0 N·m"
        ],
        "optionExplanations": [
          "A one-meter perpendicular offset would be required.",
          "Extending the lever along this force line keeps the offset zero.",
          "The force has no component perpendicular to the lever."
        ]
      },
      {
        "q": "A 3 N·m clockwise torque opposes a 5 N·m counterclockwise torque. What is the net effect?",
        "answer": 0,
        "explanation": "With counterclockwise positive, the sum is +5 − 3.",
        "options": [
          "2 N·m counterclockwise",
          "8 N·m counterclockwise",
          "2 N·m clockwise"
        ],
        "optionExplanations": [
          "The larger torque determines the sign.",
          "Adding magnitudes treats both turns as positive.",
          "The difference is right, but the larger torque is counterclockwise."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 10.6 Torque",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/10-6-torque/"
      ]
    ]
  },
  "physics-kirchhoff": {
    "question": "A 12 V supply feeds two branches through a shared resistor. What voltage reaches the branches?",
    "objectives": [
      "Write a current balance for the junction.",
      "Verify the result by tracing two complete loops."
    ],
    "prerequisite": "Use Ohm’s law I = V/R and solve a linear equation with fractions.",
    "explanation": "Take the negative supply terminal as zero volts. Call the voltage at the split V. The shared resistor connects +12 V to that split, and each branch returns separately to zero. Each branch sees V volts. The shared resistor sees the remaining 12 − V.\n\nCharge carries on through a steady junction. Kirchhoff’s current law gives one equation by equating total current entering and leaving the split. Pick current directions first. A negative answer simply means current goes against the arrow.\n\nIn this ideal DC model, following a loop back to the same node must restore the starting potential. Count a rise across the source and a drop across each resistor traversed with its current. This is Kirchhoff’s voltage law. If a changing magnetic flux links the loop, induced voltage also needs accounting.",
    "why": "An added load can pull down the voltage available to an existing load through a shared supply path.",
    "example": "Use a shared 2 Ω resistor and branches of 6 Ω and 3 Ω. The junction gives (12 − V)/2 = V/6 + V/3, so 36 − 3V = 3V and V = 6 V. The incoming 3 A splits into 1 A and 2 A. The 3 Ω loop checks as 12 − 3×2 − 2×3 = 0 V.",
    "misconception": "Parallel branches share voltage. Equal current follows only if the two branch resistances are equal in this model.",
    "labPlan": [
      "Sketch the circuit on paper with the three assumed current arrows.",
      "Trace the 6 Ω loop and verify 12 − 3×2 − 1×6 = 0 V.",
      "Erase the 3 Ω branch. Predict whether the remaining load voltage rises or falls.",
      "Solve (12 − V)/2 = V/6. The new voltage is 9 V, and the incoming 1.5 A now all flows in one branch."
    ],
    "memoryLadder": [
      "What quantity is conserved at a steady junction?",
      "How does a resistor traversal against the current change potential?",
      "If 4 A enters and one branch carries 1.5 A out, what leaves through the other branch?",
      "Why did removing a load raise V?"
    ],
    "checks": [
      {
        "q": "Which expression gives current through the shared resistor toward the junction?",
        "answer": 1,
        "explanation": "Divide the difference in terminal potentials by the resistance.",
        "options": [
          "V/2",
          "(12 − V)/2",
          "12/2"
        ],
        "optionExplanations": [
          "This would put one end at the junction and the other at ground.",
          "The upstream end sits at 12 V, the downstream end at V.",
          "This would require the junction to be at zero volts."
        ]
      },
      {
        "q": "Both branches are now 6 Ω, with the original shared resistor. What is V?",
        "answer": 2,
        "explanation": "The parallel equivalent is 3 Ω. The supply current is 12/5 A and the branch voltage is 3×12/5 V.",
        "options": [
          "6 V",
          "9 V",
          "7.2 V"
        ],
        "optionExplanations": [
          "This was the result with a 3 Ω branch still present.",
          "This assumes only one branch remains connected.",
          "Each branch carries 1.2 A while the shared resistor drops 4.8 V."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics II · 10.3 Kirchhoff’s Rules",
        "https://pressbooks.online.ucf.edu/osuniversityphysics2/chapter/kirchhoffs-rules/"
      ]
    ]
  },
  "physics-power": {
    "question": "Two lifts raise identical loads to the same shelf. What changes when one takes half the time?",
    "objectives": [
      "Compute average useful power from energy and elapsed time.",
      "Distinguish a peak power requirement from a total energy budget."
    ],
    "prerequisite": "Calculate work for a constant force parallel to displacement.",
    "explanation": "Count how many joules cross a boundary over an interval. Divide by the elapsed seconds to get average power. A watt is one joule per second. Holding energy fixed while shortening the time raises the average rate.\n\nDuring a short interval a moving object travels approximately vΔt. The work a constant force does is the component along the path times that distance. Dividing by Δt gives instantaneous mechanical power P = F·v. A braking force can deliver negative power to a moving object.\n\nA lift starting and ending at rest gains gravitational energy mgh near Earth’s surface. Divide by the whole trip time for average useful lifting power. Speed and lifting force may vary throughout the trip, so this average alone cannot determine peak power. Losses also raise the energy drawn from the supply.",
    "why": "Average energy per lift helps estimate operating time. The peak rate matters when comparing the demands of different motion profiles.",
    "example": "A 10 kg load rises 1.5 m with g = 9.8 m/s². It gains 147 J. In 3 s this averages 49 W. In 1.5 s it averages 98 W. If the second lift converts 70% of its input to useful gain, it draws 147/0.70 = 210 J, averaging 140 W.",
    "misconception": "Multiplying watts by seconds gives joules. A power reading needs a duration or a full time trace to tell you energy.",
    "labPlan": [
      "Sketch a power trace at 60 W for 2 s and 30 W for the following 2 s.",
      "Add the areas of the rectangles. Verify 180 J in 4 s, an average of 45 W.",
      "Replace the two levels with a single 90 W pulse for 2 s followed by 2 s at zero.",
      "Compare area, mean and maximum. Energy and average stay fixed while the peak rises from 60 W to 90 W."
    ],
    "memoryLadder": [
      "What is one watt in base energy and time units?",
      "When is mechanical power negative?",
      "How much energy does a 20 W load use over 90 s?",
      "Devise two different traces delivering 100 J in 5 s."
    ],
    "checks": [
      {
        "q": "A motor receives 200 J in 4 s and delivers 150 J of useful work. What is its average useful output?",
        "answer": 0,
        "explanation": "Use energy delivered at the output over the entire interval.",
        "options": [
          "37.5 W",
          "50 W",
          "75 W"
        ],
        "optionExplanations": [
          "150 J divided by 4 s gives useful power.",
          "This divides the input energy by time.",
          "75% is the efficiency. It is dimensionless."
        ]
      },
      {
        "q": "A cart moves at 3 m/s to the right while a brake exerts 4 N to the left. What power does the brake deliver to the cart?",
        "answer": 2,
        "explanation": "Force and velocity point in opposite directions.",
        "options": [
          "12 W",
          "0 W",
          "−12 W"
        ],
        "optionExplanations": [
          "Positive power would add mechanical energy.",
          "Zero would require a perpendicular force or a stationary point of application.",
          "The dot product is (−4 N)(3 m/s)."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 7.4 Power",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/power/"
      ]
    ]
  },
  "math-derivatives": {
    "question": "A position sensor reports one reading per second. Can two readings tell you the exact velocity at a single instant?",
    "objectives": [
      "Build a difference quotient with the correct units.",
      "Separate an interval estimate from the limiting derivative."
    ],
    "prerequisite": "Evaluate a quadratic and expand a squared binomial.",
    "explanation": "For a position x(t), two measurements give a secant slope [x(t+h) − x(t)]/h. It measures average velocity over the interval. Many smooth curves can pass through the same two samples with different slopes at the first sample.\n\nWith a motion model you can consider shorter and shorter intervals. If the quotient tends to one finite value as h approaches zero from both sides, that value is x′(t). Cancel common factors while h is nonzero, then take the limit.\n\nNear a differentiable point, the tangent line gives x(t+h) ≈ x(t) + x′(t)h. The slope depends on where you start. A corner can have different one-sided slopes, in which case no single tangent slope describes both sides.",
    "why": "A speed estimate from a log needs a sampling interval. A model-based instantaneous velocity also needs a defensible model between readings.",
    "example": "Let x(t) = 2t² + t in meters for t in seconds. At 3 s the position is 21 m. Expanding x(3+h) gives 21 + 13h + 2h², so the quotient is 13 + 2h. A one-second forward interval gives 15 m/s. Taking h toward zero gives 13 m/s.",
    "misconception": "Putting h = 0 into the original quotient gives 0/0. A derivative describes what nearby nonzero intervals approach.",
    "labPlan": [
      "For the given model, predict the forward slope at t = 3 for h = 0.5, 0.1 and 0.01 s.",
      "Check for 14, 13.2 and 13.02 m/s. Repeat with negative h and compare the direction of approach.",
      "Use the tangent estimate at 3 s to predict x(3.1). Expect 22.3 m.",
      "Evaluate the quadratic to get 22.32 m. Halve h and verify the error drops from 0.02 m to 0.005 m."
    ],
    "memoryLadder": [
      "What does a secant slope measure?",
      "Why must h be nonzero before simplification?",
      "Find the slope at 2 s using the same expansion.",
      "Explain why x(t) = |t| has no derivative at zero."
    ],
    "checks": [
      {
        "q": "For x(t) = t², what is the forward quotient at t = 2 before taking the limit?",
        "answer": 1,
        "explanation": "Expanding (2+h)² and subtracting 4 leaves 4h + h².",
        "options": [
          "4",
          "4 + h",
          "2 + h"
        ],
        "optionExplanations": [
          "That is the limiting slope after h tends to zero.",
          "Dividing 4h + h² by h retains the interval term.",
          "The cross term in the square is 4h, twice 2h."
        ]
      },
      {
        "q": "At t = 5 s a position is 7 m and the derivative is −2 m/s. What does the tangent line predict at 5.2 s?",
        "answer": 0,
        "explanation": "Add the signed change (−2)(0.2) to 7 m.",
        "options": [
          "6.6 m",
          "7.4 m",
          "5 m"
        ],
        "optionExplanations": [
          "A negative slope reduces position over the next 0.2 s.",
          "This uses the speed without the direction.",
          "This applies a full second of motion."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 3.1 Defining the Derivative",
        "https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative"
      ]
    ]
  },
  "math-integral": {
    "question": "A pump changes direction midway through a run. How much water is left in the tank?",
    "objectives": [
      "Approximate net flow by summing signed slices.",
      "Distinguish net volume change from the total volume passing the meter."
    ],
    "prerequisite": "Calculate areas of rectangles and triangles and keep track of signs.",
    "explanation": "Give flow into the tank a positive sign. Over a short time Δt with nearly constant rate q, the change in stored volume is roughly qΔt. Liters per minute times minutes gives liters. Adding rates alone would leave the wrong units.\n\nSplit the interval and choose a rate within each slice. Add the products of rate and width. For a continuous flow rate, these sums approach the definite integral ∫ q(t) dt over the interval as the widest slice shrinks to zero. The widths need not all match.\n\nBelow the horizontal axis, the signed area subtracts from the volume. Add the integral to the initial amount to get the final tank level. To count all water crossing the meter in either direction, integrate |q(t)| instead. Assume no other connections and enough capacity throughout.",
    "why": "Energy meters, inventory logs and motion trackers all use versions of this calculation to convert a changing rate into a cumulative amount.",
    "example": "Start with 10 L and let q(t) = 4 − 2t L/min for three minutes. Flow crosses zero at 2 min. The triangle above the axis contributes ½×2×4 = 4 L and the triangle below contributes −½×1×2 = −1 L. The tank ends at 13 L after 5 L has passed the meter.",
    "misconception": "An integral of a signed rate gives a change. You still need the initial amount to find the final amount.",
    "labPlan": [
      "Draw the straight rate line through (0,4) and (3,−2).",
      "Use three one-minute rectangles with left endpoints. Check a sum of 4 + 2 + 0 = 6 L.",
      "Switch to right endpoints. Check a sum of 2 + 0 − 2 = 0 L.",
      "Halve the widths. The left and right estimates become 4.5 and 1.5 L. Explain why the exact 3 L stays between them."
    ],
    "memoryLadder": [
      "Why multiply a sample by its time width?",
      "How do negative portions affect net change?",
      "Find the tank volume at the reversal.",
      "What would you compute to measure total pump throughput?"
    ],
    "checks": [
      {
        "q": "A rate is +3 L/min for two minutes and −2 L/min for one minute. What is the net change?",
        "answer": 2,
        "explanation": "The incoming volume is 6 L and the outgoing volume is 2 L.",
        "options": [
          "1 L",
          "8 L",
          "4 L"
        ],
        "optionExplanations": [
          "Adding the two numerical rates ignores their different durations.",
          "That counts flow in both directions as positive.",
          "Signed contributions add to 6 − 2."
        ]
      },
      {
        "q": "A sensor reports 8 L/min for a 15-second interval of constant flow. How many liters enter?",
        "answer": 1,
        "explanation": "Convert seconds to minutes before multiplying by the rate.",
        "options": [
          "120 L",
          "2 L",
          "0.5 L"
        ],
        "optionExplanations": [
          "The numerical product treats seconds as minutes.",
          "Fifteen seconds is one quarter of a minute.",
          "Dividing the rate by the number of seconds does not yield liters."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 5.2 The Definite Integral",
        "https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral"
      ]
    ]
  },
  "math-dot-product": {
    "question": "A robot moves diagonally across a lane. How much progress did it make along the lane?",
    "objectives": [
      "Calculate a signed scalar projection onto a direction.",
      "Recover the parallel and perpendicular displacement vectors."
    ],
    "prerequisite": "Add vector components and compute lengths using the Pythagorean theorem.",
    "explanation": "For vectors a and b in perpendicular unit axes, multiply corresponding components and sum. The dot product a·b is a number. In the plane it equals aₓbₓ + aᵧbᵧ. Squaring a vector’s length this way gives a·a.\n\nThe same number equals |a||b| cos θ for nonzero vectors separated by angle θ. This follows by expanding |a − b|² and comparing it to the law of cosines. If b is a unit direction u, the dot product a·u gives signed distance along that direction.\n\nTo turn the distance back into a vector, multiply by u. The leftover a − (a·u)u must be perpendicular to u. Check that its dot product with u vanishes. A direction vector must be nonzero to normalize it.",
    "why": "Lane tracking separates progress along a planned path from drift across it, even when the path is tilted relative to the map grid.",
    "example": "Let the lane point along (3,4), so u = (0.6,0.8). A displacement a = (5,0) m gives 3 m along the lane. The parallel vector is (1.8,2.4) m. Subtract it to get (3.2,−2.4) m. Its dot product with u is 1.92 − 1.92 = 0.",
    "misconception": "A dot product with (3,4) scales the projection by five. Normalize the direction first if the output should be a distance.",
    "labPlan": [
      "Sketch the example and predict the magnitude of sideways drift.",
      "Check √(3.2² + 2.4²) = 4 m. Verify the two components reconstruct the original 5 m displacement.",
      "Reverse the lane direction to (−3,−4) and recompute the signed progress.",
      "Expect −3 m of progress. Explain why the parallel vector stays the same even as the signed number reverses."
    ],
    "memoryLadder": [
      "Why does u·u equal one for a unit vector?",
      "What does a negative projection tell you?",
      "Project (0,5) onto the original lane.",
      "How could you detect a mistake in the residual vector?"
    ],
    "checks": [
      {
        "q": "For a = (2,−1) and b = (1,2), what is a·b?",
        "answer": 0,
        "explanation": "Multiplying component pairs gives 2 − 2.",
        "options": [
          "0",
          "4",
          "(2,−2)"
        ],
        "optionExplanations": [
          "Both vectors are nonzero and perpendicular.",
          "This drops the negative sign of the second component.",
          "Those are the products before summation."
        ]
      },
      {
        "q": "Which direction gives the signed distance along (6,8) directly when dotted with a displacement?",
        "answer": 2,
        "explanation": "Divide both components by the length 10.",
        "options": [
          "(6,8)",
          "(0.8,−0.6)",
          "(0.6,0.8)"
        ],
        "optionExplanations": [
          "This scales the distance tenfold.",
          "This unit vector measures sideways displacement.",
          "It points the same way and has length one."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus · The Dot Product",
        "https://math.libretexts.org/Bookshelves/Calculus/Calculus_%28OpenStax%29/12%3A_Vectors_in_Space/12.03%3A_The_Dot_Product"
      ]
    ]
  },
  "math-matrices": {
    "question": "If you stretch a map horizontally and then rotate it, can you reverse those operations and get the same map?",
    "objectives": [
      "Build a transformation matrix from two basis vectors.",
      "Compare both orders of a rotation and a nonuniform scale."
    ],
    "prerequisite": "Use column vectors and add scaled vectors component by component.",
    "explanation": "Take e₁ = (1,0) and e₂ = (0,1). Every point vector (x,y) can be written as xe₁ + ye₂. A linear map T respects sums and scalar multiples, so its entire effect follows from T(x,y) = xT(e₁) + yT(e₂).\n\nPlace T(e₁) and T(e₂) in the first and second columns of a matrix. A counterclockwise quarter turn sends e₁ to (0,1) and e₂ to (−1,0), giving R = [[0,−1],[1,0]]. Thus R(x,y) = (−y,x) in the usual rightward and upward axes.\n\nFor column vectors, RSv means first apply S and then R. A horizontal stretch changes whichever component is horizontal at that point in the sequence. A translation by a fixed nonzero offset moves the origin, so a two-by-two linear map alone cannot encode it.",
    "why": "In a camera or robot coordinate pipeline, swapping two valid transforms can put every feature in the wrong place.",
    "example": "Let S(x,y) = (2x,y). For v = (3,1), the stretch gives (6,1), then R gives (−1,6). Reversing the order gives Rv = (−1,3), then SRv = (−2,3). The outputs differ because the stretched axis changes relative to the object.",
    "misconception": "The first column tells where the first basis vector goes. Reading the first row instead reverses the quarter turn in this example.",
    "labPlan": [
      "Draw the unit square and label e₁ and e₂.",
      "Apply S followed by R to each corner. The image spans x from −1 to 0 and y from 0 to 2.",
      "Apply R followed by S. Check x from −2 to 0 and y from 0 to 1.",
      "Replace S with uniform doubling. Show on both basis vectors why this new scaling commutes with R."
    ],
    "memoryLadder": [
      "How do the columns encode the action of a matrix?",
      "Where must every linear map send zero?",
      "Find RS(1,1) by combining transformed basis vectors.",
      "Why can two transformations agree on the origin yet differ elsewhere?"
    ],
    "checks": [
      {
        "q": "T sends e₁ to (2,1) and e₂ to (0,3). What is T(2,−1)?",
        "answer": 1,
        "explanation": "Linearity gives twice the first column minus the second.",
        "options": [
          "(4,5)",
          "(4,−1)",
          "(3,−3)"
        ],
        "optionExplanations": [
          "This adds the second column.",
          "Subtract (0,3) from (4,2).",
          "This calculation uses the transformed basis vectors as rows."
        ]
      },
      {
        "q": "Which rule fails the origin test for linearity?",
        "answer": 0,
        "explanation": "A linear map sends the zero vector to itself.",
        "options": [
          "T(x,y) = (x + 2,y)",
          "T(x,y) = (x + 2y,y)",
          "T(x,y) = (−y,x)"
        ],
        "optionExplanations": [
          "The origin moves to (2,0).",
          "At the origin the added term is zero. This is a shear.",
          "This rotation fixes the origin."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Linear Algebra · Linear transformations and their matrices",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-30-linear-transformations-and-their-matrices/"
      ]
    ]
  },
  "math-linear-systems": {
    "question": "Can two calibration readings determine both the gain and the offset of a sensor?",
    "objectives": [
      "Use elimination to recover two unknown parameters.",
      "Distinguish redundant readings from inconsistent ones."
    ],
    "prerequisite": "Solve a one-variable linear equation and substitute a value back into a formula.",
    "explanation": "Model a sensor reading as y = gx + b, where x is a known input. Each measurement gives one equation in the unknown gain g and offset b. A single reading leaves an entire line of possible parameter pairs.\n\nSubtract the first equation from the second to remove b. Keep the first equation too, so the subtraction can be undone. The result is (x₂ − x₁)g = y₂ − y₁. Distinct inputs determine g, after which either reading determines b.\n\nWith identical inputs, subtraction gives either 0 = 0 or a contradiction. The first repeats information and leaves infinitely many possible pairs. The second means no exact pair fits. With real noisy sensors, a model fit using several readings can be more useful than forcing an exact fit.",
    "why": "Two apparently precise readings at nearly identical inputs can amplify measurement noise because their difference appears in the denominator.",
    "example": "At 2 cm the sensor gives 7 mV, and at 5 cm it gives 16 mV. Subtract 2g + b = 7 from 5g + b = 16 to get 3g = 9. Thus g = 3 mV/cm and b = 1 mV. Substitution returns both readings. At 4 cm the prediction is 13 mV.",
    "misconception": "The number of equations alone does not determine uniqueness. Repeating the same constraint adds no information.",
    "labPlan": [
      "Use the two readings to predict the output at 6 cm and check 19 mV.",
      "Raise the second reading to 16.3 mV while keeping its input at 5 cm. Verify the fitted gain rises by 0.1 mV/cm.",
      "Instead compare (2,7) with (2.1,7.3). Increase that second output by 0.3 mV.",
      "Check that the gain now jumps from 3 to 6 mV/cm. Explain the effect of spacing the inputs farther apart."
    ],
    "memoryLadder": [
      "Which unknown cancels when you subtract the two equations?",
      "Why retain one of the original equations?",
      "Fit readings (0,−1) and (4,7).",
      "What does a zero row with a nonzero right-hand side signify?"
    ],
    "checks": [
      {
        "q": "The same input of 3 cm yields both 9 and 10 mV. How many exact gain-offset pairs fit?",
        "answer": 2,
        "explanation": "Subtracting identical left sides gives 0 = 1.",
        "options": [
          "One",
          "Infinitely many",
          "None"
        ],
        "optionExplanations": [
          "The two equations have the same coefficients.",
          "That would require identical outputs as well.",
          "A deterministic line gives only one output at a fixed input."
        ]
      },
      {
        "q": "Which line fits (1,4) and (3,10)?",
        "answer": 1,
        "explanation": "The gain is 6/2 and substituting x = 1 gives b = 1.",
        "options": [
          "y = 3x + 4",
          "y = 3x + 1",
          "y = 2x + 2"
        ],
        "optionExplanations": [
          "The first reading is at x = 1, so its value is not the intercept.",
          "It returns 4 and 10 at the given inputs.",
          "It matches the first reading but gives 8 for the second."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Linear Algebra · Elimination with matrices",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-2-elimination-with-matrices/"
      ]
    ]
  },
  "advanced-amdahl": {
    "question": "Which saves more time, making a small kernel ten times faster or halving the time spent in a larger phase?",
    "objectives": [
      "Calculate end-to-end speedup from measured phase times.",
      "Find the limiting speedup and test the effect of overhead."
    ],
    "prerequisite": "Convert a percentage to a fraction and divide elapsed times.",
    "explanation": "Measure one fixed workload from start to finish. Divide its original time T into a fraction p that can be accelerated and a fraction 1 − p that stays unchanged. Use comparable measurements with the same output requirements.\n\nSpeeding the selected phase by a factor k reduces its time to pT/k. The whole job now takes T[(1 − p) + p/k]. Divide the old time by the new time to get speedup. This decomposition assumes sequential phases without overlap.\n\nAs k grows, p/k shrinks toward zero. For p < 1 the limiting speedup is 1/(1 − p). Add new transfer or synchronization time to the predicted runtime before comparing it with a real implementation.",
    "why": "Profiling tells you how much wall-clock time an optimization can recover before you invest in rewriting a kernel.",
    "example": "A 100 s job spends 20 s decoding, 60 s filtering and 20 s exporting. Tenfold decoding speed leaves 2 + 60 + 20 = 82 s. Doubling filtering speed leaves 20 + 30 + 20 = 70 s. Filtering wins with a 100/70 ≈ 1.43× speedup.",
    "misconception": "A phase taking 60% of the original time will account for a different share after optimization. Recalculate the shares from the new timing before planning a second change.",
    "labPlan": [
      "Use the filtering example to predict times for k = 1, 2, 4 and 8.",
      "Check for 100, 70, 55 and 47.5 s. Draw a horizontal line at the 40 s floor.",
      "Add 15 s of data transfer to each accelerated run. Compare k = 2 with the original decoder optimization.",
      "The doubled filter now takes 85 s for the whole job. Find the transfer time at which both options tie and check 12 s."
    ],
    "memoryLadder": [
      "What fraction of the baseline can you accelerate?",
      "Why does fixed work limit speedup?",
      "What is the ceiling with 25% fixed time?",
      "How can overlapping phases invalidate this calculation?"
    ],
    "checks": [
      {
        "q": "A 50 s job spends 40 s in a phase that becomes four times as fast. What is the overall speedup?",
        "answer": 1,
        "explanation": "The optimized job takes 10 fixed seconds plus 10 accelerated seconds.",
        "options": [
          "4×",
          "2.5×",
          "5×"
        ],
        "optionExplanations": [
          "This would require all 50 seconds to shrink by four.",
          "Dividing 50 by 20 yields 2.5.",
          "This is the limiting speedup if the accelerated phase took no time."
        ]
      },
      {
        "q": "A job has a 30 s fixed phase and a 70 s variable phase. Can accelerating only the latter bring it below 25 s?",
        "answer": 0,
        "explanation": "Every such run still contains the full 30 s phase.",
        "options": [
          "No",
          "Yes, with a 4× speedup of the variable phase",
          "Yes, with zero transfer overhead"
        ],
        "optionExplanations": [
          "The unchanged work alone exceeds the target.",
          "That yields 30 + 17.5 = 47.5 s.",
          "Removing overhead leaves the same 30 s floor."
        ]
      }
    ],
    "sources": [
      [
        "Victor Eijkhout, Introduction to High Performance Scientific Computing · Parallel computing",
        "https://theartofhpc.com/istc/parallel.html"
      ]
    ]
  },
  "advanced-strong-weak-scaling": {
    "question": "A four-worker simulation takes the same time as a one-worker run. Is that a scaling success?",
    "objectives": [
      "Design separate fixed-work and fixed-work-per-worker experiments.",
      "Calculate efficiency with the correct baseline for each."
    ],
    "prerequisite": "Compute throughput as completed work divided by elapsed time.",
    "explanation": "First define a unit of work. For a grid simulation that takes the same number of operations per cell per step, count cell updates. Hold accuracy, iteration count and the timing boundary constant.\n\nFor strong scaling keep total work W fixed. On p workers, ideal time is T₁(W)/p. Divide ideal by observed time to get strong efficiency T₁(W)/(pTₚ(W)). Communication and load imbalance can leave workers waiting as local tasks shrink.\n\nFor weak scaling keep work per worker fixed and run pW updates on p workers. Ideal elapsed time stays at T₁(W). Weak efficiency is T₁(W)/Tₚ(pW). Verify that increasing input size really increases work in proportion, especially for algorithms with nonlinear cost.",
    "why": "Strong scaling answers a deadline question. Weak scaling asks how much more simulation you can run within a similar time budget.",
    "example": "One worker takes 80 s for a million updates. Four workers take 25 s for the same million. Speedup is 3.2× and strong efficiency is 80/(4×25) = 80%. Four workers take 100 s for four million updates, giving weak efficiency 80/100 = 80%. The percentages coincide despite different run times.",
    "misconception": "A fourfold increase in data volume can require more than four times the work. Count operations or another defensible work unit before interpreting a weak scaling plot.",
    "labPlan": [
      "Draw columns for workers, updates, observed time and ideal time. Use the example baseline.",
      "For eight workers enter 16 s for one million updates and 125 s for eight million.",
      "Check ideal times of 10 and 80 s. Compute efficiencies of 62.5% and 64%.",
      "Calculate the two throughputs, 62,500 and 64,000 updates/s. Explain why throughput alone cannot identify the experiment."
    ],
    "memoryLadder": [
      "What stays fixed in a strong scaling run?",
      "Why is constant time desirable under weak scaling?",
      "What is the ideal time on 16 workers for the original fixed job?",
      "When would equal data per worker give unequal work per worker?"
    ],
    "checks": [
      {
        "q": "One worker handles 200 tasks in 10 s. Four handle 800 in 10 s. What does this show for equal-cost tasks?",
        "answer": 2,
        "explanation": "The work per worker and elapsed time both stay constant.",
        "options": [
          "Perfect strong scaling",
          "25% weak efficiency",
          "100% weak efficiency"
        ],
        "optionExplanations": [
          "A strong test would run 200 tasks on both systems.",
          "This unnecessarily divides by four after scaling the workload.",
          "The weak timing ratio is 10/10."
        ]
      },
      {
        "q": "A fixed job falls from 120 s on one worker to 40 s on six. What is its strong efficiency?",
        "answer": 1,
        "explanation": "Ideal time is 20 s, half the actual time.",
        "options": [
          "300%",
          "50%",
          "33%"
        ],
        "optionExplanations": [
          "The speedup is 3× before normalization by worker count.",
          "A 3× speedup across six workers uses half the ideal rate.",
          "This is the elapsed-time ratio 40/120."
        ]
      }
    ],
    "sources": [
      [
        "Victor Eijkhout, Introduction to High Performance Scientific Computing · Parallel computing",
        "https://theartofhpc.com/istc/parallel.html"
      ]
    ]
  },
  "advanced-roofline": {
    "question": "Would doubling peak arithmetic throughput help a kernel that streams data from memory?",
    "objectives": [
      "Compute arithmetic intensity at a specified memory boundary.",
      "Identify the smaller of the bandwidth and compute ceilings."
    ],
    "prerequisite": "Divide operation counts by byte counts and convert units such as gigabytes per second.",
    "explanation": "At a chosen memory boundary, count the floating-point operations F and bytes B transferred in both directions. Arithmetic intensity I = F/B measures how much computation each transferred byte supports. For a DRAM roofline, count traffic crossing the DRAM interface.\n\nAt bandwidth b bytes per second, data transfer alone limits throughput to bI operations per second. Peak compute throughput P imposes a second limit. The simple roofline ceiling is min(P, bI). Match precision and operation-count conventions across both measurements.\n\nThe two bounds meet at I = P/b. Below that intensity the bandwidth ceiling is lower. Above it the compute ceiling is lower. Actual performance may sit below both because of dependencies, latency, contention or incomplete use of parallel hardware.",
    "why": "The model helps decide whether to investigate data reuse, arithmetic efficiency or a gap between measured performance and both ceilings.",
    "example": "A kernel performs 24 GFLOP and moves 12 GB across DRAM, so I = 2 FLOP/byte. With b = 100 GB/s and P = 800 GFLOP/s, the bound is min(800,200) = 200 GFLOP/s. The ridge is at 8 FLOP/byte. Doubling P leaves the 200 GFLOP/s limit unchanged.",
    "misconception": "A low measured rate alone cannot identify the bottleneck. Check actual traffic and the gap to the predicted roof.",
    "labPlan": [
      "Plot the bandwidth line for I = 1, 2, 4, 8 and 16 using 100 GB/s.",
      "Cap each rate at 800 GFLOP/s. Verify the last two points share the same ceiling.",
      "Suppose reuse cuts the example traffic to 3 GB for the same 24 GFLOP. Compute the new intensity and ceiling.",
      "Expect 8 FLOP/byte and 800 GFLOP/s. Compare the ideal lower bounds on runtime, 0.12 s and 0.03 s, and explain why measured times may exceed them."
    ],
    "memoryLadder": [
      "Which traffic enters a DRAM intensity calculation?",
      "Why multiply bandwidth by arithmetic intensity?",
      "How does doubling bandwidth move the ridge?",
      "What measurements would test whether reuse helped?"
    ],
    "checks": [
      {
        "q": "At 5 FLOP/byte and 60 GB/s, with peak 240 GFLOP/s, what is the roof?",
        "answer": 0,
        "explanation": "Take the smaller of 300 and 240 GFLOP/s.",
        "options": [
          "240 GFLOP/s",
          "300 GFLOP/s",
          "540 GFLOP/s"
        ],
        "optionExplanations": [
          "The compute ceiling is lower here.",
          "That is the bandwidth limit before applying peak compute.",
          "Both limits apply at once, so their rates cannot be added."
        ]
      },
      {
        "q": "Which change increases DRAM arithmetic intensity while preserving the operation count?",
        "answer": 2,
        "explanation": "The denominator must fall when the numerator stays fixed.",
        "options": [
          "Raise processor frequency",
          "Double available bandwidth",
          "Reuse cached input to halve DRAM traffic"
        ],
        "optionExplanations": [
          "Frequency changes a rate, leaving the stated counts alone.",
          "This changes a roof without changing bytes transferred.",
          "The same operations per half as many bytes double the intensity."
        ]
      }
    ],
    "sources": [
      [
        "NERSC · Roofline Performance Model",
        "https://docs.nersc.gov/tools/performance/roofline/"
      ]
    ]
  },
  "advanced-cache-latency": {
    "question": "How can a cache that serves 95% of requests still spend most of its access time waiting on misses?",
    "objectives": [
      "Distinguish spatial from temporal locality in a reference trace.",
      "Calculate mean access time using an incremental miss penalty."
    ],
    "prerequisite": "Convert percentages to probabilities and compute a weighted average.",
    "explanation": "A processor benefits from nearby storage with low latency, but large amounts of very fast storage are expensive. A cache keeps copies of selected blocks from a larger, slower level. A hit finds the requested data in the cache. A miss requires a trip to the next level.\n\nTemporal locality means reusing the same data soon. Spatial locality means accessing nearby addresses, often in a block already fetched. These patterns let a small cache satisfy many requests. A stream that touches one item per block without reuse may see little benefit.\n\nIn a simple blocking model, every access pays lookup time h. A fraction m also pays an additional penalty p. Average memory access time is h + mp. If given the full miss time instead, subtract h to recover p. Real processors can overlap some requests.",
    "why": "A comparison of cache designs must account for the latency of every hit as well as the misses saved by a larger cache.",
    "example": "With h = 2 ns, m = 0.05 and p = 80 ns, the mean is 2 + 0.05×80 = 6 ns. For 100 serial requests with five misses, lookups cost 200 ns and extra miss delays cost 400 ns. A 95% hit rate still leaves two-thirds of the time in miss delays.",
    "misconception": "An 82 ns total miss time already includes the 2 ns lookup. Using 82 ns as the extra penalty would count that lookup twice on misses.",
    "labPlan": [
      "Compare cache A from the example with B, which has a 4 ns lookup, a 2% miss rate and the same 80 ns penalty.",
      "Check means of 6 ns and 5.6 ns. Predict which wins if the penalty decreases.",
      "Set p = 40 ns. A now gives 4 ns while B gives 4.8 ns.",
      "Solve 2 + 0.05p = 4 + 0.02p. Check a crossover near 66.7 ns and explain why it exists."
    ],
    "memoryLadder": [
      "What does fetching a whole block exploit?",
      "Why does lookup time appear outside the probability term?",
      "Compute the mean at a 10% miss rate for A.",
      "How could overlapping requests change the time observed by an application?"
    ],
    "checks": [
      {
        "q": "A lookup takes 3 ns and the complete miss takes 53 ns. At a 10% miss rate, what is the mean?",
        "answer": 2,
        "explanation": "The incremental cost is 50 ns, so the mean is 3 + 5 ns.",
        "options": [
          "5.3 ns",
          "8.3 ns",
          "8 ns"
        ],
        "optionExplanations": [
          "This counts only complete misses and omits the hits.",
          "This counts lookup twice on misses.",
          "The weighted sum is 0.9×3 + 0.1×53."
        ]
      },
      {
        "q": "A loop repeatedly reads the very same counter. Which pattern describes that reuse?",
        "answer": 1,
        "explanation": "The identical location is visited again soon.",
        "options": [
          "Spatial locality alone",
          "Temporal locality",
          "No locality"
        ],
        "optionExplanations": [
          "This would explain reading neighboring locations in a block.",
          "A recently used location is accessed again.",
          "Repeated use of a single address is strong evidence of reuse."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Computation Structures · Caches and the memory hierarchy",
        "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c14/c14s1/"
      ]
    ]
  },
  "advanced-pipeline": {
    "question": "How can a CPU finish one instruction per cycle when each instruction takes five cycles?",
    "objectives": [
      "Construct a cycle schedule for a single-issue pipeline.",
      "Calculate completion time with fill costs and stalls."
    ],
    "prerequisite": "Convert clock periods to elapsed time and divide completed instructions by time.",
    "explanation": "Imagine five stages for fetch, decode, execute, memory and writeback. At a clock edge each stage passes its result to the next. While one instruction executes, the next can decode and a third can enter fetch. Each stage has its own work to do.\n\nThe first result arrives after five cycles. In a full pipeline with independent instructions and no conflicts, another result arrives every cycle. For n instructions through k stages, the ideal time from an empty pipeline is k + n − 1 cycles. Multiply by the clock period to compare elapsed times.\n\nA dependent instruction may need data before an earlier stage can supply it. Forwarding can provide some results early. A remaining wait introduces a stall. Wrong branch predictions can also waste cycles by discarding speculative work. Count lost cycles once when delays overlap.",
    "why": "Short instruction bursts pay a larger share of startup cost than long streams, so a steady throughput figure can be misleading for a small task.",
    "example": "A five-stage pipeline processes eight independent instructions at 2 ns per cycle. The first takes 10 ns and the eighth completes at cycle 12, or 24 ns. Two extra stall cycles bring the total to 28 ns. The ideal steady rate of 500 million instructions/s is higher than the observed 8 instructions in 28 ns, or 286 million/s.",
    "misconception": "Increasing the number of stages can shorten the clock period, but the latency of one instruction still depends on the number of cycles times that period.",
    "labPlan": [
      "Make a grid of four instruction rows and eight cycle columns.",
      "Write F, D, E, M and W in each row, starting each successive row one cycle later. Verify the final W at cycle 8.",
      "Insert one empty execute slot after the first instruction by holding the second in decode and delaying later instructions.",
      "Check that the last writeback moves to cycle 9. Compute the average cycles per instruction for each grid, 2 and 2.25."
    ],
    "memoryLadder": [
      "Which quantity measures time for one instruction?",
      "Why subtract one in k + n − 1?",
      "When do 20 instructions finish in an ideal five-stage pipeline?",
      "How can a dependency create an empty slot?"
    ],
    "checks": [
      {
        "q": "A four-stage pipeline starts empty. How many cycles for ten independent instructions without stalls?",
        "answer": 0,
        "explanation": "Four cycles produce the first result and nine more finish the rest.",
        "options": [
          "13",
          "10",
          "40"
        ],
        "optionExplanations": [
          "The tenth instruction starts in cycle 10 and finishes in 13.",
          "This omits the initial fill cost.",
          "This serializes the four stages for every instruction."
        ]
      },
      {
        "q": "A six-stage pipeline has a 1 ns clock and a four-stage pipeline has a 1.25 ns clock. Which gives the first result sooner?",
        "answer": 1,
        "explanation": "Compare single-instruction latency from an empty pipeline.",
        "options": [
          "The six-stage machine",
          "The four-stage machine",
          "They tie"
        ],
        "optionExplanations": [
          "Its steady rate is higher, but the first result takes 6 ns.",
          "Four periods of 1.25 ns total 5 ns.",
          "The products of stage count and period differ by 1 ns."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Computation Structures · Pipelining the Beta",
        "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c15/c15s1/"
      ]
    ]
  },
  "cloud-linux-processes": {
    "question": "Your job ended with status 143. How can you tell whether it handled a shutdown request?",
    "objectives": [
      "Distinguish a program, a running process and a process ID.",
      "Interpret a Bash status alongside a parent process’s termination report."
    ],
    "prerequisite": "You should be able to follow a short sequence of shell commands.",
    "explanation": "Start the same program twice and the kernel creates two running instances. Each process has a process ID (PID), a parent and a set of resources. A PID identifies a process at a moment in time. Linux can reuse it after that process is gone.\n\nA signal tells a process that something happened. The default action for SIGTERM is termination. A program can install a handler that stops accepting jobs, finishes a write and exits normally. SIGKILL gives the program no such chance. A successful signal request alone never certifies that cleanup ran.\n\nAfter a child exits or is terminated, its parent can collect a report with waitpid. The report distinguishes a normal exit from termination by a signal. Bash compresses that information into a number. For fatal signal N it reports 128 + N. A program can also choose the same number as its ordinary exit code. Check the parent’s report and any durable completion record before judging the outcome.",
    "why": "A batch scheduler needs to know whether it can safely resume a partial export or must start it again.",
    "example": "On Linux, SIGTERM is signal 15. If the default action ends the child, Bash reports 128 + 15 = 143. A child that deliberately runs exit 143 also returns 143. Only the first parent report says the child died from a signal. Neither report proves the export is complete.",
    "misconception": "A zero status from the command requesting shutdown says the request succeeded. The target process has its own outcome.",
    "labPlan": [
      "Draw three columns for request, child outcome and Bash status. Use only the fictional jobs below.",
      "Job A receives TERM, saves its work and exits with code 0. Enter normal exit and 0.",
      "Job B takes the default action on TERM. Enter signal 15 and 143. Job C explicitly exits with code 143. Enter normal exit and 143.",
      "Cover the outcome column. Identify the ambiguous pair. Uncover it, then name evidence you would need to trust the output, such as a validated record count."
    ],
    "memoryLadder": [
      "What distinguishes two running copies of one executable?",
      "What can a TERM handler do before exiting?",
      "How would Bash report termination by Linux signal 9?",
      "What extra evidence distinguishes an ordinary exit 143 from a fatal TERM?"
    ],
    "checks": [
      {
        "q": "A Linux child is terminated by signal 9. What status does Bash report?",
        "options": [
          "9",
          "137",
          "143"
        ],
        "answer": 1,
        "optionExplanations": [
          "That is the signal number before Bash encodes it.",
          "128 + 9 gives the Bash status for this termination.",
          "That corresponds to signal 15 under the same rule."
        ],
        "explanation": "Bash adds 128 to the fatal signal number, giving 137."
      },
      {
        "q": "A supervisor reports normal exit with code 143. What follows?",
        "options": [
          "SIGTERM killed the child.",
          "Cleanup succeeded.",
          "The child exited normally with a nonzero code."
        ],
        "answer": 2,
        "optionExplanations": [
          "A signal death would be reported as signaled.",
          "A status alone cannot verify the output.",
          "Normal describes how it ended. Its application can still report failure."
        ],
        "explanation": "The supervisor retained the kind of exit, which the single number would hide."
      }
    ],
    "sources": [
      [
        "Linux manual · signal(7)",
        "https://man7.org/linux/man-pages/man7/signal.7.html"
      ],
      [
        "Linux manual · wait(2)",
        "https://man7.org/linux/man-pages/man2/wait.2.html"
      ],
      [
        "Bash manual · Exit status",
        "https://man7.org/linux/man-pages/man1/bash.1.html"
      ]
    ],
    "reasoningSteps": [
      "Give two child processes identical export files but different ways of ending.",
      "Which details disappear when the parent’s report becomes a single shell number?",
      "If one file ends halfway through a row, how would you test whether the last complete row was the expected final one?"
    ]
  },
  "cloud-dns-resolution": {
    "question": "Two students type the same hostname after a server move. Why might each reach a different address?",
    "objectives": [
      "Trace a lookup from a local client through a recursive resolver to an authoritative server.",
      "Calculate when a cached answer can expire after a record changes."
    ],
    "prerequisite": "Know that a hostname can correspond to an IP address and that a minute has 60 seconds.",
    "explanation": "A client typically asks a recursive resolver for a record, such as an A record for an IPv4 address. The resolver checks its cache first. On a cold lookup it can follow referrals from a root server to a top-level domain server and then to a server authoritative for the target zone.\n\nThe authoritative server supplies the record and its time to live (TTL), expressed in seconds. A caching resolver can reuse it while its timer runs. Another resolver may have learned the same record at a different time. Publishing a replacement does not reset either timer.\n\nModel an ordinary positive answer with no early eviction, prefetching or stale serving. Its expiration time is receipt time plus the TTL received. In an actual deployment, collect the answer, resolver, time and remaining TTL together. Even a correct DNS answer leaves routing and application readiness to check separately.",
    "why": "During a cutover, retiring the old endpoint too soon can strand users whose resolvers still hold its address.",
    "example": "Resolver A cached 192.0.2.10 at 10:00 with a TTL of 300 seconds. The authoritative A record changed to 192.0.2.20 at 10:02. At 10:03, A has 120 seconds left. An empty resolver B looking up the same name at 10:03 can already return .20.",
    "misconception": "Lowering the TTL when you change the address cannot shorten the old value already held elsewhere. Schedule the shorter TTL early enough for earlier answers to expire.",
    "labPlan": [
      "Draw a timeline from 09:00 to 09:10. Mark an address change at 09:04.",
      "Resolver A cached the old answer at 09:01 and B at 09:03. Both received 300 seconds. Mark expirations at 09:06 and 09:08.",
      "At 09:07, assume fresh lookups after expiry. Predict the new address for A and the old one for B.",
      "Repeat with 60 seconds issued to both from the start. By 09:07 both original entries have expired. Explain why changing the TTL only at 09:04 produces a different result."
    ],
    "memoryLadder": [
      "Which server holds the published records for a zone?",
      "What does a resolver gain from a cached referral?",
      "How much remains after 75 seconds of a 180-second TTL?",
      "Why might a site still fail after both resolvers agree?"
    ],
    "checks": [
      {
        "q": "A resolver cached an A record at 14:01 for 240 seconds. The zone changed at 14:02. When does this entry expire under the simple model?",
        "options": [
          "14:02",
          "14:06",
          "14:05"
        ],
        "answer": 2,
        "optionExplanations": [
          "Updating the zone does not invalidate independent caches.",
          "That starts the old timer at the time of the change.",
          "14:01 plus 240 seconds is 14:05."
        ],
        "explanation": "Four minutes run from the time the record entered the cache."
      },
      {
        "q": "Two recursive resolvers disagree after a cutover. What would best test a cache explanation?",
        "options": [
          "Record both answers and TTLs, then repeat after expiry.",
          "Compare the students’ screen sizes.",
          "Check whether one web page loads."
        ],
        "answer": 0,
        "optionExplanations": [
          "Convergence after expiration supports the hypothesis.",
          "Display settings do not measure a resolver’s cache.",
          "That single result combines naming, routing and application behavior."
        ],
        "explanation": "Compare each observed answer and its remaining lifetime with the published record over time."
      }
    ],
    "sources": [
      [
        "RFC 1034 · Domain concepts, caching and resolution",
        "https://www.rfc-editor.org/rfc/rfc1034.html"
      ]
    ]
  },
  "cloud-k8s-deployments": {
    "question": "How can an application rollout stall even when all the old Pods are healthy?",
    "objectives": [
      "Connect a Deployment’s desired state to ReplicaSets and individual Pods.",
      "Predict how surge capacity and readiness constrain a rolling update."
    ],
    "prerequisite": "Know that a Kubernetes Pod runs one or more containers and that replicas are copies of a workload.",
    "explanation": "A Deployment describes a Pod template and the desired number of replicas. Its controller manages ReplicaSets, which maintain copies of a particular template. If a Pod disappears, a replacement can have a different identity while serving the same purpose.\n\nChanging the image in the Pod template starts a rollout. Scaling an unchanged template alters the desired count without creating a new rollout revision. During a rolling update, maxSurge allows temporary additional replicas. maxUnavailable limits the shortfall in available replicas the controller permits during the transition.\n\nA started Pod may still fail readiness. For a paper model, ignore terminating Pods, set minReadySeconds to zero and assume sufficient resources. Count an updated Pod as available only once ready. If the extra slot is occupied and the old Pods must all remain available, the controller cannot move forward until something changes.",
    "why": "A deployment dashboard can show enough running containers while no new version is ready to take traffic.",
    "example": "With three desired replicas, maxSurge 1 and maxUnavailable 0, start three ready old Pods and one unready new Pod. All four slots are occupied. Removing an old Pod would leave only two available. Once the new Pod is ready, retiring one old Pod leaves three available and frees room for the next update.",
    "misconception": "Running and ready answer different questions. A process can be running while it waits for required data to load.",
    "labPlan": [
      "Draw three green circles for ready old Pods and one empty slot for surge capacity.",
      "Fill the slot with an unready new Pod. Record four present and three available.",
      "Try removing an old circle. Compare two remaining available replicas with the required three. Undo the move.",
      "Mark the new Pod ready and retire one old Pod. Repeat until all three are new. Replay the first move with maxUnavailable 1 and describe the extra risk."
    ],
    "memoryLadder": [
      "Which controller maintains copies of one Pod template?",
      "Which change creates a rollout revision?",
      "With five desired Pods and maxUnavailable 1, what is the rollout availability floor?",
      "How could an unready new Pod occupy all surge capacity?"
    ],
    "checks": [
      {
        "q": "Which edit to a settled Deployment starts a rollout?",
        "options": [
          "Change the container image in the template.",
          "Raise replicas from three to five.",
          "Edit only the Deployment’s own description annotation."
        ],
        "answer": 0,
        "optionExplanations": [
          "The new template must be reconciled with existing Pods.",
          "Scaling alone keeps the current template.",
          "Metadata outside the Pod template does not change the workload version."
        ],
        "explanation": "An edit to the Pod template creates a new desired version."
      },
      {
        "q": "Four replicas are desired. Surge is one and unavailable is zero. Four old Pods are ready and one new Pod is unready. What blocks retirement of an old Pod?",
        "options": [
          "The rollout requires five available replicas.",
          "Availability would drop to three.",
          "A ReplicaSet can contain only one Pod."
        ],
        "answer": 1,
        "optionExplanations": [
          "Surge permits an extra replica without raising the availability floor.",
          "The unready copy cannot replace a ready one yet.",
          "A ReplicaSet maintains multiple matching Pods."
        ],
        "explanation": "The rollout needs four available replicas, and only the old four qualify."
      }
    ],
    "sources": [
      [
        "Kubernetes · Deployments and rolling updates",
        "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/"
      ]
    ]
  },
  "cloud-observability-signals": {
    "question": "Checkout got slower at noon. Which signal tells you how many users were affected, and which tells you where a request waited?",
    "objectives": [
      "Match a diagnostic question to a metric, a log event or a trace.",
      "Calculate elapsed time across overlapping spans and identify what remains unexplained."
    ],
    "prerequisite": "Know how to subtract timestamps and interpret a percentage.",
    "explanation": "Start with a population. A counter of slow requests divided by the count of eligible requests in the same window gives an affected fraction. A metric can reveal a change in that fraction without storing a complete history of each transaction.\n\nA trace follows one operation across services. Its spans describe timed units of work. Place each span on the parent timeline to see whether calls overlap. Adding durations across parallel calls can count the same millisecond twice.\n\nA log records a particular event. A trace identifier can link a timeout or retry in a log to the relevant span. That connection gives you a hypothesis to test across more requests. Sampling and missing instrumentation can hide events, so a single trace cannot establish how widespread the problem is.",
    "why": "Teams can investigate the dependency on the slow path while using an independent measure to verify that customers recover.",
    "example": "Of 500 checkouts, 40 exceeded the threshold, so 8% were slow. In one 300 ms request, inventory ran from 20 to 180 ms and pricing from 100 to 260 ms. They overlap for 80 ms. Together they cover 160 + 160 − 80 = 240 ms. The other 60 ms falls outside both spans. It needs more evidence.",
    "misconception": "Uncovered time is not automatically CPU time. Scheduling delays, work without a span and network waits can all leave gaps.",
    "labPlan": [
      "Draw a 0–400 ms request with call A from 50–250 ms and B from 150–350 ms.",
      "Shade the overlap once. Verify that the calls cover 300 ms and leave 100 ms outside both.",
      "Move B to 250–350 ms. The overlap vanishes while total covered time stays 300 ms. Compare the sums of individual durations.",
      "A log reports a retry at 320 ms. Find the active child span and specify which identifiers you would compare before assigning the retry to that call."
    ],
    "memoryLadder": [
      "What denominator makes a slow-request count useful?",
      "What does a span represent?",
      "When does adding child durations overcount elapsed time?",
      "How would you test whether a retry seen in one trace explains a system-wide change?"
    ],
    "checks": [
      {
        "q": "A 200 ms trace has children spanning 0–120 ms and 80–180 ms. How many milliseconds are outside both?",
        "options": [
          "0 ms",
          "20 ms",
          "40 ms"
        ],
        "answer": 1,
        "optionExplanations": [
          "Adding both durations counts the overlap twice.",
          "Subtract the 180 ms union from the parent duration.",
          "That is the overlap, which lies inside both spans."
        ],
        "explanation": "The union covers 0 through 180 ms, leaving 20 ms."
      },
      {
        "q": "A sampled trace shows a retry. What best measures how common retries were across all requests?",
        "options": [
          "The retry duration.",
          "The number of spans in the trace.",
          "A count of requests with retries divided by total requests in the window."
        ],
        "answer": 2,
        "optionExplanations": [
          "Duration tells you how long this event took.",
          "A complex request can contain many spans without a retry.",
          "Counting affected requests once measures their share of traffic."
        ],
        "explanation": "The numerator and denominator must describe the same eligible population and interval."
      }
    ],
    "sources": [
      [
        "OpenTelemetry · Signals",
        "https://opentelemetry.io/docs/concepts/signals/"
      ],
      [
        "OpenTelemetry · Traces and spans",
        "https://opentelemetry.io/docs/concepts/signals/traces/"
      ]
    ]
  },
  "software-idempotency": {
    "question": "A save request times out. Can the client try again without creating a second change?",
    "objectives": [
      "Compare the effects of applying the same request once and twice.",
      "Separate an operation’s intended effect from its HTTP responses."
    ],
    "prerequisite": "Know that a client sends a request and a server may change stored state before replying.",
    "explanation": "A timeout tells a client that it did not receive a response in time. The request might still be in transit, or the server might have committed the change and lost the reply. A retry policy must handle both histories.\n\nWrite the intended state transition as a function f. The operation is idempotent if f(f(x)) = f(x) for every relevant starting state x. Replacing a preference with a particular value has this property. Incrementing a counter generally lacks it. Request logs may still contain an entry for each attempt.\n\nHTTP defines PUT and DELETE as idempotent. A repeat DELETE might receive a different status because the resource is already absent. For an operation such as creating an order with POST, look for an explicit service contract that associates retries with the same logical operation. When that guarantee is absent, first reconcile what happened.",
    "why": "Retrying the wrong kind of write can turn a brief network interruption into duplicate orders or extra work.",
    "example": "A collection holds three copies. Setting the quantity to four twice gives 3 → 4 → 4. Adding one twice gives 3 → 4 → 5. Both first attempts looked identical, but only the replacement tolerates the lost response in this model.",
    "misconception": "Idempotence concerns repeating an identical request. It does not protect a later update from another user. Replaying an old replacement can still overwrite that update.",
    "labPlan": [
      "Draw columns for initial state, first attempt and repeat. Begin at 5.",
      "Evaluate set to 2, add 2 and clear to 0. The final pairs are (2, 2), (7, 9) and (0, 0).",
      "Try doubling a starting value of zero. Both results are zero. Repeat from 3 and observe 6 then 12.",
      "Insert another user’s change to 7 between two writes setting the value to 2. Describe the lost update even though the repeated write is idempotent."
    ],
    "memoryLadder": [
      "Which two histories can produce a client timeout?",
      "What state equality defines idempotence?",
      "Why might two DELETE responses differ?",
      "What counterexample disproves idempotence for doubling?"
    ],
    "checks": [
      {
        "q": "An operation sets a record’s status to closed. An identical retry adds another audit entry. Is the requested status change idempotent?",
        "options": [
          "Only if the reply is identical.",
          "No, every logging write changes the result.",
          "Yes, the record remains closed after both attempts."
        ],
        "answer": 2,
        "optionExplanations": [
          "Response equality is a separate condition.",
          "The audit trail records attempts outside the requested status effect.",
          "The second application leaves the intended state unchanged."
        ],
        "explanation": "The intended change concerns the status. Per-request audit records can legitimately differ."
      },
      {
        "q": "A POST creates a new shipment on every accepted request. A reply is lost. What should the client establish before another attempt?",
        "options": [
          "Whether the original shipment was created or a documented retry guarantee applies.",
          "Whether the timeout lasted more than a minute.",
          "Whether the request body is still identical."
        ],
        "answer": 0,
        "optionExplanations": [
          "This directly addresses the ambiguous outcome.",
          "Elapsed time cannot prove the server failed to commit.",
          "This operation creates a shipment for each accepted request, even with the same body."
        ],
        "explanation": "A repeated creation may produce a second shipment unless the outcome is reconciled or retries are explicitly deduplicated."
      }
    ],
    "sources": [
      [
        "RFC 9110 §9.2.2 · Idempotent methods",
        "https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2"
      ]
    ]
  },
  "software-sql-joins": {
    "question": "Your attendance report lists five registrations but only three people enrolled. Where did the extra rows come from?",
    "objectives": [
      "Count matching row pairs for an inner join and a left join.",
      "Place a filter so that a report retains people with no qualifying registrations."
    ],
    "prerequisite": "Recognize a table row, a column and a key used to connect two tables.",
    "explanation": "A join produces one output row for each pair satisfying its join condition. If a person has three registrations, their name appears three times. Specify what one output row represents before interpreting a count.\n\nAn inner join omits people without a matching registration. A left join preserves every row on its left. When no right row matches, the database contributes one output row with NULL values for the right columns. COUNT(*) includes that row. COUNT(r.id) counts only non-NULL IDs.\n\nFor a report of completed registrations per person, place the completion test in the ON condition of the left join. The join then supplies a placeholder even for a person with only incomplete registrations. Applying WHERE r.completed = TRUE afterward discards those placeholders as well as incomplete rows.",
    "why": "A report can silently drop people who most need follow-up or multiply totals by including several registrations per person.",
    "example": "Ada has registration IDs 11 and 12, Bo has 13 and Cam has none. Joining people to registrations gives three matched pairs. A left join adds (Cam, NULL), producing four rows. Group by person and count r.id to get Ada 2, Bo 1 and Cam 0.",
    "misconception": "DISTINCT can hide legitimate repeated matches. Identify the relationship first and aggregate at the level the report actually needs.",
    "labPlan": [
      "List three people A, B and C. Write registrations (A, 1, complete), (A, 2, pending) and (B, 3, pending).",
      "Match by person with a left join. Expect four rows including C’s placeholder.",
      "Add the completion condition to ON. Expect A with ID 1 and two placeholders for B and C. Count non-NULL IDs by person.",
      "Instead filter the original four rows using WHERE completed = TRUE. Observe that only A remains. Decide which report can show zeroes."
    ],
    "memoryLadder": [
      "What determines how many times a left row appears?",
      "How does a left join represent no match?",
      "For a placeholder, how do COUNT(*) and COUNT(r.id) differ?",
      "Why does a completion test in WHERE remove people with no qualifying registrations?"
    ],
    "checks": [
      {
        "q": "Two people have two and three registrations respectively. A third has none. How many rows does a left join from people return?",
        "options": [
          "5",
          "6",
          "3"
        ],
        "answer": 1,
        "optionExplanations": [
          "That counts only the matched pairs.",
          "2 + 3 + 1 includes the unmatched person.",
          "That would require grouping by person after the join."
        ],
        "explanation": "Count each matching pair and add one placeholder for the unmatched person."
      },
      {
        "q": "Which approach shows every person and the number of completed registrations, including zero?",
        "options": [
          "Inner join and count all rows per person.",
          "Left join and require completion in WHERE.",
          "Left join with completion in ON and count r.id per person."
        ],
        "answer": 2,
        "optionExplanations": [
          "People without matches disappear.",
          "The post-join filter drops placeholders.",
          "Unmatched people retain a row with a NULL registration ID, counted as zero."
        ],
        "explanation": "Filter eligible matches within the join and count a non-nullable key from the right table per person."
      }
    ],
    "sources": [
      [
        "PostgreSQL · Joined tables and WHERE",
        "https://www.postgresql.org/docs/current/queries-table-expressions.html"
      ],
      [
        "PostgreSQL · Aggregate functions and COUNT",
        "https://www.postgresql.org/docs/current/functions-aggregate.html"
      ]
    ]
  },
  "software-queue": {
    "question": "If a long job enters a queue first, can a short job submitted later finish before it?",
    "objectives": [
      "Trace a first-in, first-out queue through enqueue and dequeue operations.",
      "Distinguish retrieval order, completion order and capacity limits."
    ],
    "prerequisite": "You can track an ordered list and compare elapsed times.",
    "explanation": "A first-in, first-out (FIFO) queue takes new work at its tail and removes the oldest waiting item at its head. Enqueue adds an item. Dequeue hands one to a consumer. Draw the head on the left to make the next item unambiguous.\n\nOnce a consumer takes a job, the job may still be running even when the queue looks empty. With two consumers, the second can finish its short job before the first finishes a long one. FIFO constrains retrieval order, whereas completion depends on work duration and scheduling.\n\nA bounded queue restricts the number of waiting jobs. A producer facing a full queue may wait for room or receive a full indication, depending on the operation. In Python’s queue.Queue, get retrieves work and task_done reports its completion. A join waits for the unfinished task count to reach zero.",
    "why": "A background export system can show an empty waiting list while files are still being written. Marking the batch complete at that point can expose incomplete results.",
    "example": "Enqueue A, B and C in that order. At time 0 one worker takes A for 8 seconds, then a second takes B for 2 seconds. At second 2 the second worker takes C for 1 second. The queue is now empty. Completion order is B at 2, C at 3 and A at 8.",
    "misconception": "An empty queue describes waiting work. It says nothing by itself about tasks already handed to workers.",
    "labPlan": [
      "Make three paper cards marked A (6 seconds), B (2 seconds) and C (1 second). Arrange them in FIFO order.",
      "Use one worker. Record finishes at 6, 8 and 9 seconds.",
      "Use two workers starting A and B at time 0, with A taken first. Mark the waiting list empty at second 2. Record finishes at 2, 3 and 6 seconds.",
      "Set the waiting capacity to two. Before any worker starts, try adding all three without waiting. Record which item must stay with the producer."
    ],
    "memoryLadder": [
      "Which end receives new work?",
      "What event removes a waiting item?",
      "How could a queue of length zero coexist with two active jobs?",
      "Which bookkeeping event allows a Python queue to recognize completed work?"
    ],
    "checks": [
      {
        "q": "A queue contains [M, N] with M at the head. Enqueue P, dequeue once, enqueue Q. What remains?",
        "options": [
          "[N, P, Q]",
          "[M, N, Q]",
          "[Q, N, P]"
        ],
        "answer": 0,
        "optionExplanations": [
          "The remaining jobs retain arrival order.",
          "That removes the most recent item P, which is stack behavior.",
          "This places the last arrival at the head."
        ],
        "explanation": "P and Q enter at the tail. Only M leaves the head."
      },
      {
        "q": "A Python Queue has one item. A worker calls get and continues processing it. No task_done has run. What would join do?",
        "options": [
          "Return immediately because the queue is empty.",
          "Retrieve the item a second time.",
          "Wait for the remaining completion signal."
        ],
        "answer": 2,
        "optionExplanations": [
          "join tracks unfinished work.",
          "join waits for completion and never retrieves work.",
          "The worker must report the task finished."
        ],
        "explanation": "Retrieval empties the waiting list but the unfinished count remains one."
      }
    ],
    "sources": [
      [
        "Python · Synchronized queues and task tracking",
        "https://docs.python.org/3/library/queue.html"
      ]
    ]
  },
  "software-transactions": {
    "question": "How can a seat reservation update both the seat count and the booking list, or leave both untouched?",
    "objectives": [
      "Trace changes through BEGIN, COMMIT and ROLLBACK.",
      "Explain why a zero-row update needs an explicit decision even inside a transaction."
    ],
    "prerequisite": "Know that an UPDATE changes qualifying rows and an INSERT adds a row.",
    "explanation": "Suppose each booking must consume exactly one available seat. Decreasing inventory and recording the booking as independent committed statements creates a gap. If the second statement fails, inventory can shrink without a corresponding reservation.\n\nIn PostgreSQL, BEGIN groups the database changes in a transaction. A successful COMMIT makes the group permanent. ROLLBACK discards its uncommitted changes. Other transactions cannot see the intermediate writes as committed data. Separate outside effects such as a sent email need their own coordination.\n\nUse a conditional update that subtracts one only when the chosen event has seats left. Inspect how many rows changed. Zero updated rows can be a successful SQL result. Only insert a booking if exactly one event row changed. Under PostgreSQL’s Read Committed isolation, a competing updater can wait for the first transaction and then recheck its condition against the updated row.",
    "why": "Both a failed insert and a race for the last seat can break a booking service. Each requires a different check.",
    "example": "Start with one free seat and zero bookings. A updates the count to zero but has not committed. B attempts the same conditional update and waits. A inserts one booking and commits. B reevaluates the condition, changes zero rows and cancels its attempt. The final count is zero free seats and one booking.",
    "misconception": "A transaction makes the changes you submit atomic. It cannot infer the rule that every booking must correspond to a successful seat allocation.",
    "labPlan": [
      "Draw committed and tentative columns. Start with two free seats and no bookings.",
      "Subtract one tentatively. Simulate a failed insert and roll back. The committed state still shows two free seats.",
      "Repeat with a successful insert and commit. Check that free seats plus bookings equals two.",
      "Start instead with zero free seats and two bookings. The guarded update affects zero rows. Skip the insert and explain how inserting anyway would violate the total."
    ],
    "memoryLadder": [
      "What can go wrong between two separately committed statements?",
      "Which command discards tentative changes?",
      "Why can a successful UPDATE allocate zero seats?",
      "What changes for the waiting buyer if the first buyer rolls back?"
    ],
    "checks": [
      {
        "q": "A transaction reduces free seats from five to four, then rolls back before commit. No other writes occur. How many free seats remain?",
        "options": [
          "4",
          "5",
          "0"
        ],
        "answer": 1,
        "optionExplanations": [
          "That is the uncommitted value.",
          "The pre-transaction value survives.",
          "A rollback does not clear the table."
        ],
        "explanation": "Rolling back discards the tentative reduction."
      },
      {
        "q": "The guarded seat update finishes with zero affected rows. Which action preserves the booking rule?",
        "options": [
          "End the attempt without inserting a booking.",
          "Insert the booking because the statement succeeded.",
          "Send a confirmation before checking availability."
        ],
        "answer": 0,
        "optionExplanations": [
          "No seat has been allocated.",
          "SQL success can include zero matches.",
          "An external message cannot be withdrawn by rolling back the database."
        ],
        "explanation": "A booking requires evidence that this request actually consumed a seat."
      }
    ],
    "sources": [
      [
        "PostgreSQL · Transactions",
        "https://www.postgresql.org/docs/current/tutorial-transactions.html"
      ],
      [
        "PostgreSQL · Read Committed isolation",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ]
    ]
  },
  "leadership-incident-command": {
    "question": "During an outage, two teams propose different fixes at the same time. Who decides what happens next?",
    "objectives": [
      "Assign incident command, operations and communication responsibilities.",
      "Write a handoff that preserves ownership, current evidence and the next decision."
    ],
    "prerequisite": "Know how to distinguish a user-visible symptom from a suspected cause.",
    "explanation": "An incident commander keeps the response organized. First establish a shared incident record, the observed user impact and the immediate objective. A specific objective such as restoring new sign-ins helps a team choose among competing tasks.\n\nAssign an operations lead to coordinate changes and a communications lead to keep affected groups informed. In a small response one person may cover several roles. Make the overlap explicit. Parallel investigation is useful, but overlapping interventions can interfere with each other or obscure which action changed the outcome.\n\nFor each proposed intervention, record the owner, expected signal, stop condition and next check time. When command changes hands, the incoming lead should acknowledge the current state and responsibility. Announce the transfer in the shared channel so responders know whose decision to follow.",
    "why": "Clear ownership lets one engineer investigate a failing dependency while another team receives timely and consistent information.",
    "example": "At 14:00, 180 of 600 sign-ins fail. Command sets a goal of restoring access. Operations coordinates one approved rollback while another responder inspects dependency metrics. Communications reports the 30% failure rate, affected users and a 14:10 update time. At 14:05, 12 of 600 attempts fail. That improvement warrants verification before declaring recovery.",
    "misconception": "The most experienced debugger need not lead coordination. Asking one person to troubleshoot, approve changes and answer every status request can slow the response.",
    "labPlan": [
      "Create a paper incident log with time, impact, owner, decision and next check. Use the 14:00 sign-in report.",
      "Assign three roles to two people. Record which person holds two roles and who can take over if needed.",
      "At 14:03 a second team proposes restarting a dependency. Describe which evidence they can gather independently while the rollback is evaluated.",
      "At 14:05 write a two-sentence handoff including the new failure rate, unresolved risk and 14:10 update. Have the incoming lead explicitly confirm ownership."
    ],
    "memoryLadder": [
      "What is the first user outcome the team wants to restore?",
      "Who coordinates technical changes during the response?",
      "How does a stop condition make an intervention easier to evaluate?",
      "What must the incoming commander acknowledge before the outgoing lead leaves?"
    ],
    "checks": [
      {
        "q": "Two responders propose changes that affect the same traffic. What is the best immediate coordination step?",
        "options": [
          "Apply both changes before collecting evidence.",
          "Have operations coordinate the changes and define a check for each.",
          "Pause all investigation until command finds a root cause."
        ],
        "answer": 1,
        "optionExplanations": [
          "Concurrent changes can interact and obscure the result.",
          "This ties each intervention to an owner and observable outcome.",
          "Responders can gather evidence and mitigate impact before knowing the full cause."
        ],
        "explanation": "A single coordinated plan makes conflicts visible while preserving parallel investigation."
      },
      {
        "q": "Which message best completes a transfer of incident command?",
        "options": [
          "I have command. Sign-ins are at 2% failures after rollback. We will check again at 14:10.",
          "I opened the incident document.",
          "The previous lead is offline."
        ],
        "answer": 0,
        "optionExplanations": [
          "This acknowledges the handoff, reports impact and names a next check.",
          "Reading the document leaves command ambiguous.",
          "Their absence does not specify who now coordinates the response."
        ],
        "explanation": "The incoming lead confirms ownership and makes the next decision visible."
      }
    ],
    "sources": [
      [
        "Google SRE · Managing incidents",
        "https://sre.google/sre-book/managing-incidents/"
      ]
    ]
  },
  "leadership-postmortem": {
    "question": "How do you turn an outage timeline into a change that a future responder can rely on?",
    "objectives": [
      "Separate a trigger, a contributing condition and a delay in detection.",
      "Write a corrective action with an owner and a reproducible acceptance check."
    ],
    "prerequisite": "You can order events by time and calculate the interval between them.",
    "explanation": "Begin with user impact and a timeline backed by observations. Keep the first failed request, the first alert, the first response and the return to normal separate. Each interval points to a different opportunity to reduce future harm.\n\nReconstruct what people saw when they made decisions. A configuration change may have triggered a failure. An absent validation check may have allowed it through, and an alert that only checked process health may have delayed detection. Each explanation needs evidence. Label unresolved questions so a plausible story does not harden into a fact.\n\nA blameless review still assigns responsibility for improvements. Give each follow-up a named owner, due date and test of effectiveness. A change can prevent a repeat, reduce the number of users affected or shorten recovery. Choose the outcome before picking the tool.",
    "why": "Separating detection from recovery shows whether a faster rollback or a better customer-facing alert is likely to save more time.",
    "example": "User failures began at 09:02, the first alert fired at 09:14 and service recovered at 09:20. Of 18 minutes of impact, 12 passed before alerting. A team proposes a synthetic sign-in check. Its owner must show in a rehearsal that a rejected sign-in sequence alerts within two minutes, then verify the alert clears after recovery.",
    "misconception": "Calling an incident human error leaves the next team with the same conditions. Explain what information and safeguards were available when the choice was made.",
    "labPlan": [
      "Mark a rollout at 10:00, failed requests at 10:03, an alert at 10:11 and recovery at 10:16. Compute impact and detection delay.",
      "Check your numbers against 13 minutes of impact and 8 minutes before detection. Keep the rollout as a candidate trigger until evidence links it.",
      "Replace ‘be more careful’ with a proposed change, owner, deadline and a simulated failure that would test it.",
      "Assume the alert had fired after 2 minutes and later work still took 5 minutes. Estimate 7 minutes of impact, then explain why the second assumption needs a rehearsal."
    ],
    "memoryLadder": [
      "How does a trigger differ from a contributing condition?",
      "Which two timestamps measure detection delay?",
      "What would demonstrate that a new alert actually detects the original symptom?",
      "Why should the review record what responders knew at the time?"
    ],
    "checks": [
      {
        "q": "A service fails at 12:04, alerts at 12:10 and recovers at 12:17. Which interval measures user impact?",
        "options": [
          "6 minutes",
          "7 minutes",
          "13 minutes"
        ],
        "answer": 2,
        "optionExplanations": [
          "This measures time before detection.",
          "This covers the period after the alert.",
          "12:04 to 12:17 captures the full impact window."
        ],
        "explanation": "Impact begins at the first observed failure and ends with recovery."
      },
      {
        "q": "Which follow-up has a testable completion condition?",
        "options": [
          "Everyone will watch dashboards more closely.",
          "By Friday, Lee will replay a failed login in staging and show an alert within two minutes.",
          "Discuss adding better alerts sometime."
        ],
        "answer": 1,
        "optionExplanations": [
          "The expected behavior and its measurement are unclear.",
          "This gives a responsible person, time, scenario and measurable result.",
          "A discussion alone does not demonstrate improved detection."
        ],
        "explanation": "A specific rehearsal can establish whether the corrective action meets its target."
      }
    ],
    "sources": [
      [
        "Google SRE · Postmortem culture",
        "https://sre.google/sre-book/postmortem-culture/"
      ]
    ]
  },
  "leadership-error-budget": {
    "question": "Your service met its monthly target so far. Why might the team still pause a risky release today?",
    "objectives": [
      "Calculate the bad-event allowance and remaining share of a request-based budget.",
      "Use a short-window burn rate to explain why current conditions matter."
    ],
    "prerequisite": "Convert percentages to decimal fractions and divide counts to obtain a rate.",
    "explanation": "A service level objective (SLO) specifies a target fraction of good events over a window. Define an eligible request and decide what counts as good before counting. For N eligible requests and target S expressed as a fraction, the bad-event allowance is N × (1 − S).\n\nCompare observed bad events to that allowance. The fraction spent is bad events divided by the allowance. During a live window, the eventual request count can change, so a partial-window calculation is a snapshot. A request-based allowance cannot be translated directly into minutes without assumptions about traffic.\n\nBurn rate compares a recent observed bad fraction to the allowed bad fraction. A rate of 1 consumes the budget at the target pace for a matching traffic mix. A rate of 4 means four times the allowed fraction. Pair recent and longer windows to decide whether the problem is ongoing, then apply an agreed release policy.",
    "why": "A service with ample budget left can still need urgent attention when recent failures are consuming it quickly.",
    "example": "A 99.9% objective and 200,000 eligible requests give an allowance of 200 bad requests. With 150 bad, 75% is spent and 50 remain at that volume. If the latest 10,000 included 40 failures, their 0.4% bad rate divided by 0.1% gives a burn rate of 4. Those 40 are already in the 150.",
    "misconception": "A burn rate of 4 does not mean 4% of the budget has been spent. One is a relative pace and the other is a cumulative share.",
    "labPlan": [
      "Use a fixed report of 50,000 requests with a 99.8% target. Calculate the allowance of 100 bad requests.",
      "Mark 65 as bad. Record 65% spent and 35 remaining.",
      "Within the report, 15 of the latest 2,500 are bad. Calculate 0.6% bad and a burn rate of 3. Avoid counting those 15 twice.",
      "Change only the target to 99.9%. The allowance falls to 50 and the burn rate rises to 6. Explain why the same service now misses its objective."
    ],
    "memoryLadder": [
      "What makes an event eligible?",
      "How do you turn an SLO into an allowed bad fraction?",
      "What fraction of a 400-event budget remains after 100 failures?",
      "Why can a short spike and a month-long trend lead to different release decisions?"
    ],
    "checks": [
      {
        "q": "A 99.5% objective covers 80,000 eligible requests. There were 100 failures. What share of the budget remains?",
        "options": [
          "75%",
          "25%",
          "99.875%"
        ],
        "answer": 0,
        "optionExplanations": [
          "The unused portion is 300 divided by 400.",
          "That is the fraction already spent.",
          "That is the fraction of successful requests."
        ],
        "explanation": "The allowance is 400. The remaining 300 represent 75% of that amount."
      },
      {
        "q": "With a 99.9% objective, a recent interval has 5 bad requests out of 1,000. What is the burn rate?",
        "options": [
          "0.5",
          "1",
          "5"
        ],
        "answer": 2,
        "optionExplanations": [
          "That is the numerical percentage of recent failures.",
          "At the target pace only one in a thousand requests would be bad.",
          "The failure fraction is five times the allowed rate."
        ],
        "explanation": "A 0.5% observed bad fraction divided by a 0.1% allowance gives 5."
      }
    ],
    "sources": [
      [
        "Google SRE Workbook · Error budget policy",
        "https://sre.google/workbook/error-budget-policy/"
      ],
      [
        "Google SRE Workbook · Burn rates and alerting",
        "https://sre.google/workbook/alerting-on-slos/"
      ]
    ]
  },
  "leadership-v06-queue-growth-under-overload": {
    "question": "The arrival rate has fallen below capacity. Why are customers still waiting?",
    "objectives": [
      "Estimate backlog growth during a burst and drain time after it ends.",
      "Compare more waiting space with additional processing capacity."
    ],
    "prerequisite": "You can multiply a rate by an interval and keep seconds separate from minutes.",
    "explanation": "Count arrivals and completed work over the same interval. In a simple model, jobs cost the same, workers stay busy whenever work exists, and no jobs expire or leave early. With steady arrivals and service capacity, the new backlog is the larger of zero and the old backlog plus (arrivals per second − capacity per second) × elapsed seconds.\n\nAfter a burst, ongoing arrivals still consume part of the available capacity. Only spare capacity drains old work in the aggregate. Divide backlog by capacity minus arrival rate when that difference is positive. At equal rates the backlog persists. If arrivals remain higher, it keeps growing.\n\nA larger queue may absorb a short burst, but queued jobs can miss their deadlines. Real systems have variable service times, finite buffers and retries. Track waiting times and rejected work alongside queue depth. Otherwise a falling queue can disguise requests that were simply dropped.",
    "why": "A leader who can estimate recovery time can decide whether to add temporary capacity, defer optional work or give users a realistic update.",
    "example": "A service handles 100 jobs per second. A 30-second burst of 140 per second creates (140 − 100) × 30 = 1,200 outstanding jobs from an empty start. When arrivals drop to 80 per second, spare capacity is 20 per second. The queue needs 1,200 ÷ 20 = 60 seconds to empty.",
    "misconception": "Dividing backlog by total capacity assumes new arrivals stop. With ongoing traffic, that estimate can be far too short.",
    "labPlan": [
      "Use a capacity of 50 jobs per second. Start empty and receive 65 per second for 20 seconds. Check for a backlog of 300.",
      "Reduce arrivals to 45 per second. Record the backlog after 30 and 60 seconds as 150 and zero.",
      "Repeat the recovery with capacity 60 and arrivals 45. The same 300 jobs now drain in 20 seconds.",
      "Instead cap the original waiting queue at 200 with excess work rejected. Under the fluid model, 100 jobs cannot enter during the burst. Explain why faster clearing comes at a cost."
    ],
    "memoryLadder": [
      "What determines whether backlog grows or shrinks?",
      "Why must a backlog calculation stop at zero?",
      "How long does 600 jobs of backlog take to clear with 15 jobs per second of spare capacity?",
      "What else should you measure before celebrating a drop in queue depth?"
    ],
    "checks": [
      {
        "q": "A team can process 90 jobs per minute. It receives 110 per minute for five minutes from an empty start. How much work accumulates?",
        "options": [
          "550 jobs",
          "20 jobs",
          "100 jobs"
        ],
        "answer": 2,
        "optionExplanations": [
          "This counts every arrival without subtracting completed work.",
          "This is the net change for only one minute.",
          "The model adds 20 jobs each minute for five minutes."
        ],
        "explanation": "The excess rate of 20 per minute lasts five minutes."
      },
      {
        "q": "The backlog is 240 jobs. Arrivals and processing are both steady at 60 jobs per minute. When does it clear under this model?",
        "options": [
          "After four minutes.",
          "It remains at 240 until the rates change.",
          "As soon as the buffer doubles."
        ],
        "answer": 1,
        "optionExplanations": [
          "That assumes arrivals stop.",
          "Equal rates preserve the backlog.",
          "Extra space does not change throughput."
        ],
        "explanation": "Every completion is matched by an arrival, so the net drain rate is zero."
      }
    ],
    "sources": [
      [
        "Google SRE · Addressing cascading failures and queue management",
        "https://sre.google/sre-book/addressing-cascading-failures/"
      ]
    ]
  },
  "cyber-cia": {
    "question": "A course portal stayed online all day, yet students saw altered grades. Which protection failed?",
    "objectives": [
      "Classify a reported harm as a confidentiality, integrity or availability issue.",
      "Choose evidence that tests the property affected by a specific event."
    ],
    "prerequisite": "Start with a record, the people allowed to use it and the time they need it.",
    "explanation": "Confidentiality concerns who can learn the information. A confidential record can retain every original value and still be disclosed to someone outside its intended audience. Identify the audience before judging the exposure.\n\nIntegrity concerns whether information is protected against improper changes or destruction. A record that loads quickly but contains an unauthorized edit can lead to a wrong decision. To check it, compare the current value with an approved source and a history of authorized changes.\n\nAvailability concerns timely, reliable access for authorized users. A service may respond while its essential records remain inaccessible. Test the task a user needs to finish. One incident can affect several properties, so record each observed harm and distinguish it from possible additional harm.",
    "why": "Choosing the property first keeps a team from treating an uptime chart as evidence that private records remained accurate and restricted.",
    "example": "A fictional roster contains 60 names. A public link shows the correct roster to outsiders for ten minutes. That establishes a confidentiality concern. If two enrollment statuses were also changed without approval, integrity is affected too. Nothing in those observations alone establishes an outage.",
    "misconception": "Restoring a correct copy can repair the current data. It cannot make information already disclosed private again.",
    "labPlan": [
      "Make a fictional timetable with lessons A, B and C. Name the permitted editors, readers and publication deadline.",
      "Imagine an unauthorized edit moves lesson B by one hour. Compare the displayed value with the approved timetable and label the integrity issue.",
      "Now restore the original values but hide the schedule from every enrolled student until after class. Record the availability impact.",
      "Finally display the private roster publicly. Identify the new confidentiality issue and give one observation you would need before alleging an additional unauthorized edit."
    ],
    "memoryLadder": [
      "Who defines the intended audience for a record?",
      "What evidence would help verify an approved change?",
      "Why might an online service still fail an availability requirement?",
      "Which two properties can be affected by unauthorized deletion of the only usable copy?"
    ],
    "checks": [
      {
        "q": "A permitted reader opens the roster on time. Its values were improperly changed. Which property is directly affected by the change?",
        "options": [
          "Integrity",
          "Availability",
          "Confidentiality"
        ],
        "answer": 0,
        "optionExplanations": [
          "The record no longer reflects approved changes alone.",
          "The reader successfully retrieved the record on time.",
          "The facts do not establish disclosure to an unauthorized person."
        ],
        "explanation": "Unauthorized modification affects the integrity of the information."
      },
      {
        "q": "A private report was publicly readable and the link has now been withdrawn. What is the strongest supported conclusion?",
        "options": [
          "No one had access because the link is disabled now.",
          "The report was necessarily altered.",
          "The exposure requires confidentiality review even after the link is closed."
        ],
        "answer": 2,
        "optionExplanations": [
          "Current settings cannot establish past access.",
          "Reading access alone does not prove a write.",
          "Prior access remains relevant to the impact assessment."
        ],
        "explanation": "The access change limits further exposure through that link but cannot resolve what was already seen."
      }
    ],
    "sources": [
      [
        "NIST FIPS 199 · Security objectives and potential impact",
        "https://csrc.nist.gov/pubs/fips/199/final"
      ],
      [
        "FIPS 199 · Security objectives, section 2",
        "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.199.pdf"
      ]
    ],
    "reasoningSteps": [
      "Compare the exposed roster with an approved copy, row by row.",
      "If all 60 entries match, which question about the audience remains open?",
      "What separate evidence would tell you whether enrolled students could still read it during those ten minutes?"
    ]
  },
  "cyber-authn-authz": {
    "question": "An instructor can sign in and grade one class but cannot edit another. Which two decisions explain the result?",
    "objectives": [
      "Distinguish identity verification from permission to perform an action.",
      "Evaluate an access rule against the subject, action and specific resource."
    ],
    "prerequisite": "Know the difference between an account and a record that account might use.",
    "explanation": "Authentication establishes confidence in a claimed identity. A person signs in, or a service establishes its identity to another service. A successful check identifies the principal behind a request, subject to the strength of that check.\n\nAuthorization evaluates a separate question. Given this principal, this requested action and this particular resource, does the policy permit the operation? A role such as instructor can be part of the decision. A relationship such as assignment to a specific course can narrow that role further.\n\nEnforce decisions where the resource is served, for every request that needs authorization. In a deny-by-default design, a request without a matching grant stays denied. A hidden button can simplify the interface, but only an enforced permission check protects the record.",
    "why": "Separating the decisions helps support teams investigate a missing course assignment without repeatedly resetting a working sign-in.",
    "example": "Mira teaches course A and audits course B. The rules allow instructors to edit grades in assigned courses and auditors to read published material only. Mira signs in once. Editing A is allowed, reading published material in B is allowed and editing B is denied. The verified identity stays the same throughout.",
    "misconception": "Seeing a role name beside an account does not settle which records that role covers. The relationship to the requested resource matters.",
    "labPlan": [
      "On paper, assign Kai as instructor of Red and reader of Blue. Define readers as able to view published material only.",
      "Create three requests for Kai. Mark grade entry in Red allowed, viewing Blue’s published material allowed and grade entry in Blue denied.",
      "Remove the Red assignment while leaving the account active. Reevaluate the Red grade request against the updated policy. It is now denied.",
      "Add a course with no recorded relationship. Explain how a default-deny decision differs from a failed sign-in."
    ],
    "memoryLadder": [
      "What does authentication establish?",
      "Which elements belong in an authorization decision?",
      "How can the same principal receive two different permission decisions?",
      "Why should a resource enforce its own policy even when controls are hidden?"
    ],
    "checks": [
      {
        "q": "A signed-in instructor can edit class A but is denied class B. What should support check first?",
        "options": [
          "Whether the person can remember a new password.",
          "The instructor’s course assignments and edit permissions.",
          "Whether both class pages use the same font."
        ],
        "answer": 1,
        "optionExplanations": [
          "The current sign-in already succeeded.",
          "These distinguish access to the two classes.",
          "Presentation does not establish permission."
        ],
        "explanation": "The evidence points to a difference in resource permissions for the same authenticated person."
      },
      {
        "q": "The policy grants viewing rights but says nothing about deletion. What happens under default deny?",
        "options": [
          "Deny the deletion.",
          "Allow it because the user can view the record.",
          "Allow it after a second sign-in."
        ],
        "answer": 0,
        "optionExplanations": [
          "There is no matching grant.",
          "Read and delete are distinct actions.",
          "Reconfirming identity cannot create a missing permission."
        ],
        "explanation": "An ungranted action remains unavailable even to an authenticated reader."
      }
    ],
    "sources": [
      [
        "OWASP · Authorization guidance",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      ]
    ]
  },
  "cyber-least-privilege": {
    "question": "A colleague needs to review one week of shipping totals. How much access should that task require?",
    "objectives": [
      "Translate a work request into a limited set of permissions.",
      "Verify that a grant enables the required task and expires when the work ends."
    ],
    "prerequisite": "Know that a permission can describe both an action and the data it applies to.",
    "explanation": "Least privilege starts with the outcome. Identify who needs to do what, which resources are necessary and when the work ends. A request to compare regional shipping totals may require a read-only summary for one region and week. Raw addresses and editing rights would add no value to that task.\n\nConsider all effective permissions. A narrow direct grant may coexist with a wider group membership or inherited role. Document the grant path and examine the combined result. A person who already has edit rights through another role still has those rights after receiving a read-only grant.\n\nCheck a required operation and a relevant excluded operation in a controlled example. Decide how access ends, identify who reviews it and verify the result after removal. If the narrow grant prevents legitimate work, expand the specific missing capability and repeat both checks.",
    "why": "Clear limits reduce the consequences of an ordinary mistake while keeping the required work possible.",
    "example": "A reviewer must compare five daily totals for region North by Friday. Give the reviewer a view with five dates and counts. Allow reading that view until the review closes. Confirm the totals can be compared and verify that the assignment gives no right to edit shipments or view addresses.",
    "misconception": "A read-only grant can still reveal far more data than a task requires. Restrict the records and fields as well as the operation.",
    "labPlan": [
      "Create a fictional table with date, region, shipment count and recipient. The task is to compare region East on two days.",
      "Select East, keep only date and count, and grant view access for the review period. Confirm that the difference between 31 and 24 is computable.",
      "Add an inherited edit permission for every region. Recalculate effective rights and identify why the narrow grant alone fails.",
      "Remove that inherited path in the paper model, then expire the review grant. Check that neither editing nor continued viewing is permitted without another grant."
    ],
    "memoryLadder": [
      "What details turn ‘needs access’ into a testable request?",
      "How can group membership widen a direct grant?",
      "Why include a permitted action in an access review?",
      "Which two checks would you run after a temporary assignment ends?"
    ],
    "checks": [
      {
        "q": "A reviewer needs monthly totals for one department for two days. Which grant best fits?",
        "options": [
          "Permanent read access to all raw transactions.",
          "Two days of editing rights in that department.",
          "Read access to the department’s monthly summary for two days."
        ],
        "answer": 2,
        "optionExplanations": [
          "This exposes extra fields, departments and time periods.",
          "The reviewer needs no ability to change records.",
          "The reviewer can perform the comparison without unrelated privileges."
        ],
        "explanation": "The summary, scope, duration and action all match the task."
      },
      {
        "q": "A direct read grant expires. The reviewer can still edit through a group. What explains this?",
        "options": [
          "Read permissions automatically turn into edits.",
          "Only one path to the resource was removed.",
          "The review task must still be active."
        ],
        "answer": 1,
        "optionExplanations": [
          "Expiration does not normally add capabilities.",
          "The group’s edit permission remains in the effective set.",
          "A remaining permission does not prove a continuing business need."
        ],
        "explanation": "Permissions from a separate group can remain effective after a direct grant ends."
      }
    ],
    "sources": [
      [
        "NIST · Least privilege",
        "https://csrc.nist.gov/glossary/term/least_privilege"
      ],
      [
        "OWASP · Authorization and privilege review",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      ]
    ]
  },
  "cyber-zero-trust": {
    "question": "Why might the same employee receive different access decisions from two devices on the same office network?",
    "objectives": [
      "Evaluate a resource-specific policy using identity, device condition and requested action.",
      "Distinguish the decision to allow access from enforcement and later reevaluation."
    ],
    "prerequisite": "Be familiar with signing in, device management and basic read or edit permissions.",
    "explanation": "Zero trust architecture organizes access around the resource being requested. A network location may provide useful context, but a request from inside an office does not by itself establish that a person or device should reach a particular service.\n\nA policy decision can consider a verified identity, the requested operation, an assignment to the resource and current device information. A policy enforcement point applies the result by allowing or blocking the connection. Stating these roles separately helps a team locate a missing signal or a decision that was never enforced.\n\nAccess can be scoped to a session and reconsidered when relevant conditions change. Define which changes require reevaluation, what happens if required evidence is missing and how the service enforces a revised decision. Specific rules depend on the resource. Zero trust alone does not prescribe one universal device policy.",
    "why": "Two teams can share a network while keeping their applications subject to different permissions and device requirements.",
    "example": "A fictional lab permits reading experiment notes only to assigned researchers on currently compliant devices. Sam is assigned. An office laptop with current compliance evidence qualifies. A second laptop on the same network lacks that evidence and is denied under this policy. The first laptop may also qualify remotely because the stated rule has no location requirement.",
    "misconception": "Buying a single access product or moving users to a private network does not define the resource policy, collect all required evidence or verify enforcement.",
    "labPlan": [
      "Write a rule requiring an assigned user and current device compliance for reading notes. Unknown evidence fails this exercise’s rule.",
      "Build four rows for assigned or unassigned users paired with compliant or unknown devices. Only the assigned and compliant row qualifies.",
      "Change each location from office to remote. Verify that the outcomes stay the same under this particular rule.",
      "Let the qualifying device’s evidence expire. At the next policy check, state the revised decision and identify the component that must enforce it."
    ],
    "memoryLadder": [
      "Why is an internal address insufficient evidence of identity?",
      "What does a policy enforcement point do?",
      "What happens when a required signal becomes unavailable under the sample rule?",
      "How would you change the decision table if a second resource required a different assignment?"
    ],
    "checks": [
      {
        "q": "A service requires current device compliance and an assignment to the project. A compliant employee on the office network lacks the assignment. What is the decision?",
        "options": [
          "Permit because the device meets policy.",
          "Deny because the assignment is missing.",
          "Permit because the office network is private."
        ],
        "answer": 1,
        "optionExplanations": [
          "Device compliance satisfies only one condition.",
          "The project has its own authorization requirement.",
          "The stated policy grants no exception based on location."
        ],
        "explanation": "The policy requires both conditions. Location cannot supply a missing assignment."
      },
      {
        "q": "A policy decision changes from allow to deny, yet access continues. Which function should be checked first?",
        "options": [
          "The naming convention for the project.",
          "The number of office networks.",
          "The enforcement point and its receipt of the revised decision."
        ],
        "answer": 2,
        "optionExplanations": [
          "A display name does not apply an access decision.",
          "Network count does not show whether the decision took effect.",
          "This is where the changed policy must affect the session."
        ],
        "explanation": "The decision has changed. Verify that the revised result reached the component controlling access and that it was applied."
      }
    ],
    "sources": [
      [
        "NIST SP 800-207 · Zero trust architecture",
        "https://csrc.nist.gov/pubs/sp/800/207/final"
      ]
    ]
  },
  "advanced-memory-hierarchy": {
    "question": "Why can two loops that read the same number of values put very different loads on main memory?",
    "objectives": [
      "Trace how data reaches a register through several memory levels.",
      "Predict line transfers for two array access patterns."
    ],
    "prerequisite": "Convert between bytes and elements and divide a sequence into equal groups.",
    "explanation": "Arithmetic instructions operate on values held close to the processor. Registers are small and directly addressable by instructions. Caches hold copies of memory blocks so the processor can often satisfy a load without going all the way to main memory. Storage devices hold much larger persistent collections that software can bring into memory.\n\nOn a read, a cache checks whether it holds the block containing the requested address. A miss can be satisfied by a larger cache. Only when the relevant caches miss does a simple read need a new transfer from main memory, assuming no other core supplies the data.\n\nA single block can contain several adjacent values. Using neighbors soon after the first access exploits spatial locality. Returning to a recently used value exploits temporal locality. The benefit depends on whether that block survives in cache until its next use.",
    "why": "Data layout can reduce memory traffic even when the arithmetic and number of source-level loads stay the same.",
    "example": "Consider an aligned array of 8-byte readings and 64-byte cache lines. Start with empty caches, no prefetching and enough capacity. Reading indices 0 through 7 fetches one line. Reading 0, 8, 16, …, 56 instead fetches eight. Both loops consume 64 useful bytes, but the second brings in 512 bytes.",
    "misconception": "A cache miss at the nearest level can still hit in another cache. Counting every first-level miss as a DRAM read can overstate traffic.",
    "labPlan": [
      "Draw four rows of eight cells for aligned readings 0 through 31. Each row is one cache line.",
      "Trace indices 5, 6, 7, 8, 9. Mark the first reference to every distinct line. Expect two transfers.",
      "Replay those five reads while both lines remain resident. Verify zero new transfers.",
      "Repeat the cold run with indices 0, 8, 16, 24, 0. Check four transfers and identify the final temporal reuse."
    ],
    "memoryLadder": [
      "What does a cache line contain?",
      "How can a load miss one cache yet avoid DRAM?",
      "Which indices share a 64-byte line with aligned 8-byte element 13?",
      "Explain how changing traversal order affects useful bytes per transfer."
    ],
    "checks": [
      {
        "q": "An aligned array contains 4-byte values. How many such values fit in a 64-byte line?",
        "answer": 1,
        "explanation": "Divide the line size by the element size.",
        "options": [
          "4",
          "16",
          "64"
        ],
        "optionExplanations": [
          "Four is the number of bytes per element.",
          "Sixteen groups of four bytes fill the line.",
          "That would require one-byte values."
        ]
      },
      {
        "q": "A read misses L1 and hits L2. In the simple hierarchy, where does the requested data come from?",
        "answer": 0,
        "explanation": "The next cache already holds a valid copy.",
        "options": [
          "L2",
          "Main memory",
          "Persistent storage"
        ],
        "optionExplanations": [
          "The search succeeds before reaching main memory.",
          "A DRAM fetch would require a miss farther down the hierarchy.",
          "The data is already resident in the cache hierarchy."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Computation Structures · Caches and the memory hierarchy",
        "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c14/c14s1/"
      ],
      [
        "Victor Eijkhout, Introduction to High Performance Scientific Computing · Sequential computing",
        "https://theartofhpc.com/istc/sequential.html"
      ]
    ],
    "reasoningSteps": [
      "If the first reading begins eight bytes into a line, which of the first eight readings spills into the next line?",
      "With that same offset, does any pair of readings eight indices apart now share a line?",
      "Compare the two loops again after a second pass with all fetched lines still resident."
    ]
  },
  "advanced-v05-cache-misses": {
    "question": "How can a nearly empty cache miss every time it alternates between two blocks?",
    "objectives": [
      "Map memory blocks to cache slots.",
      "Classify cold, conflict and capacity misses using a comparison cache."
    ],
    "prerequisite": "Find the remainder after division and track a short sequence of replacements.",
    "explanation": "Use a direct-mapped cache with four slots numbered 0 through 3. Block b can occupy only slot b mod 4. On each read, the valid flag and stored tag identify whether the requested block is there. If it is absent, the cache fetches that block and replaces any occupant of the slot.\n\nWith a cold start and no prefetching, a first reference to a block is a compulsory miss. To diagnose a later miss, replay the same trace in a fully associative cache of equal capacity using least-recently-used replacement. That comparison cache can put a block in any slot.\n\nIf the comparison hits while the direct-mapped cache misses, placement caused a conflict. If both miss on a repeated reference, the standard three-category model attributes it to capacity. This classification assumes a single reader without invalidations from other agents.",
    "why": "A regular stride can collide with cache indexing. Changing the spacing between array rows can alter miss rates without changing the number of computations.",
    "example": "Read block numbers 0, 4, 0, 4 from an empty four-slot cache. Every access selects slot 0. The first two misses are compulsory and the last two are conflicts. The fully associative comparison retains both blocks and hits on their second uses.",
    "misconception": "Free space in other slots cannot help a direct-mapped block whose one allowed slot has been overwritten.",
    "labPlan": [
      "Make a table with four slots and a second table that lists up to four distinct blocks from least to most recently used.",
      "Replay 0, 4, 0, 4 in both tables. Check for four misses versus two.",
      "Replace block 4 with block 5 throughout. Both tables should now end with two hits.",
      "Start empty and replay 0, 1, 2, 3, 4, 0. Confirm the last 0 misses in both tables because block 4 displaced the oldest entry."
    ],
    "memoryLadder": [
      "What must match for a cache hit?",
      "Why is the first read a miss in a cold cache?",
      "Find two more block numbers competing for slot 2.",
      "How would you distinguish a capacity problem from a placement conflict?"
    ],
    "checks": [
      {
        "q": "A direct-mapped cache has eight slots. Which block competes with block 3?",
        "answer": 2,
        "explanation": "Competing block numbers leave the same remainder modulo eight.",
        "options": [
          "4",
          "8",
          "11"
        ],
        "optionExplanations": [
          "This block occupies the next slot.",
          "Eight maps to slot zero.",
          "Eleven leaves remainder three when divided by eight."
        ]
      },
      {
        "q": "A repeated block misses in the direct-mapped cache but hits in the equal-size fully associative comparison. Which category fits?",
        "answer": 1,
        "explanation": "Removing the placement restriction prevents the miss.",
        "options": [
          "Compulsory",
          "Conflict",
          "Capacity"
        ],
        "optionExplanations": [
          "The trace has already requested the block.",
          "The direct-mapped placement forced an otherwise unnecessary eviction.",
          "An equal-size comparison cache retained the block."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Computation Structures · Caches and the memory hierarchy",
        "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c14/c14s1/"
      ]
    ],
    "reasoningSteps": [
      "How many of the four slots remain untouched throughout the alternating trace?",
      "Which reads can finish without a replacement if you regroup the trace as 0, 0, 4, 4?",
      "Why can reordering these four reads change the miss count while leaving the set of requested blocks unchanged?"
    ]
  },
  "advanced-write-back": {
    "question": "If a program changes one counter ten times, how many updates cross the next cache boundary?",
    "objectives": [
      "Trace dirty state through stores and evictions.",
      "Compare write requests with transferred bytes for two policies."
    ],
    "prerequisite": "Distinguish a cache hit from a miss and identify which bytes share a line.",
    "explanation": "Assume a cache already holds the line containing the counter. On a write-through hit the cache updates its copy and sends the update to the next level. A buffer can queue that transfer so the processor can continue before the next level finishes.\n\nWith write-back, a hit changes the cached copy and marks its line dirty. Repeated changes can accumulate in that copy. When an ordinary eviction displaces the dirty line, the cache sends its latest contents to the next level. A clean line already agrees with the next level in this simple model.\n\nThe decision to fetch a line on a write miss is a separate choice called write allocation. Count hits first when comparing policies. A store can also be visible to another core through a coherence protocol before reaching main memory. Neither policy alone guarantees durable storage.",
    "why": "Counting requests and bytes separately helps explain why a policy that combines many stores may still send more data for a sparse update.",
    "example": "Ten stores each change a 4-byte counter in one resident 64-byte line. Assume no combining, no other writers and an eviction at the end. Write-through sends ten 4-byte updates, totaling 40 payload bytes. Write-back sends one 64-byte line. The request count falls while the byte count rises.",
    "misconception": "A dirty bit records that the cached line has been modified. It does not count the number of stores or identify a failing line.",
    "labPlan": [
      "Start with a clean resident line holding counter 0. Draw columns for cached value, lower-level value and dirty state.",
      "Store 1, 2 and 3 under write-back. Check that the cached value reaches 3 while the lower level remains at 0.",
      "Evict the line and check one transfer carrying the final value. Compare with three write-through updates.",
      "Using 4-byte stores and 64-byte write-backs, find the break-even point of 16 stores for payload bytes. Ignore request headers."
    ],
    "memoryLadder": [
      "When does a line become dirty?",
      "Why can an ordinary clean eviction skip a write?",
      "Count payload bytes for 20 write-through updates to a 4-byte field.",
      "Which assumption would change if a buffer combined adjacent writes?"
    ],
    "checks": [
      {
        "q": "A resident clean line is read three times and then evicted. How many dirty write-backs occur?",
        "answer": 0,
        "explanation": "Reads did not modify the cached data.",
        "options": [
          "Zero",
          "One",
          "Three"
        ],
        "optionExplanations": [
          "The clean line needs no data write on eviction.",
          "One would apply to a dirty eviction.",
          "Reads do not each generate a write-back."
        ]
      },
      {
        "q": "Which policy question arises specifically when a store misses?",
        "answer": 2,
        "explanation": "Write allocation determines whether the cache brings in a line on a write miss.",
        "options": [
          "How wide is the dirty bit?",
          "Which instruction reads the value next?",
          "Should the line be installed in this cache?"
        ],
        "optionExplanations": [
          "Dirty state tracks changed data after allocation.",
          "A future reader does not define the miss policy.",
          "An allocating policy brings the missing line into this level."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Computation Structures · Caches and the memory hierarchy",
        "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c14/c14s1/"
      ]
    ],
    "reasoningSteps": [
      "Suppose the ten stores target ten different counters within that same resident line.",
      "Which transfer counts depend on the number of modified addresses, and which depend on the number of dirty lines?",
      "Which payload total changes if you split the counters across two resident lines and evict both?"
    ]
  },
  "advanced-memory-bandwidth": {
    "question": "Why does a memory system with twice the bandwidth barely improve the time to read one small record?",
    "objectives": [
      "Estimate transfer time from startup delay and sustained data rate.",
      "Predict when a stream benefits more from bandwidth than from lower latency."
    ],
    "prerequisite": "Convert between seconds and nanoseconds and divide bytes by bytes per second.",
    "explanation": "Latency measures how long a request waits for data. Bandwidth measures how quickly bytes arrive once a transfer is flowing. Use a simple model for an isolated stream of n bytes with fixed startup L and sustained rate B. Total time is approximately L + n/B.\n\nWhen n is small, L dominates. Increasing B shrinks only the second term. The terms are equal at n = LB, a useful scale for judging whether a particular transfer is large in this model.\n\nSeveral independent requests can overlap their startup delays. A dependent chain must wait for one result before it knows the next address. A benchmark that streams consecutive words therefore measures a different limitation from one that follows a linked chain.",
    "why": "Choosing a memory benchmark that resembles the workload makes its results more useful for predicting application behavior.",
    "example": "With L = 80 ns and B = 16 GB/s, the stream delivers 16 bytes/ns using decimal GB. A 64-byte transfer takes roughly 80 + 4 = 84 ns. Doubling bandwidth gives 82 ns. For 16,000 bytes, the same change reduces 1,080 ns to 580 ns.",
    "misconception": "An effective rate measured over one short request includes the startup delay. It can fall far below sustained stream bandwidth even on an idle system.",
    "labPlan": [
      "Use L = 80 ns and B = 16 bytes/ns. Find the size where startup equals streaming time. Check 1,280 bytes.",
      "Compute the time for 1,280 bytes. Expect 160 ns, or 8 bytes/ns effective throughput.",
      "Double B while keeping the size fixed. Check 120 ns. Then restore B and halve L instead.",
      "Both changes save 40 ns at the crossover. Repeat for 128 bytes and explain why reducing L now wins."
    ],
    "memoryLadder": [
      "What are the units of latency and bandwidth?",
      "Why does LB have units of bytes?",
      "Estimate the time for 320 bytes at the original settings.",
      "What property of pointer chasing limits overlap?"
    ],
    "checks": [
      {
        "q": "A stream starts after 50 ns and transfers 1,000 bytes at 20 bytes/ns. How long does it take?",
        "answer": 2,
        "explanation": "The startup and transfer terms each take 50 ns.",
        "options": [
          "20 ns",
          "50 ns",
          "100 ns"
        ],
        "optionExplanations": [
          "Twenty is a rate in bytes per nanosecond.",
          "This counts only one of the two terms.",
          "Add 50 ns of startup to 1,000/20 ns of transfer."
        ]
      },
      {
        "q": "Which experiment most directly exposes dependent-load latency?",
        "answer": 1,
        "explanation": "A dependent chain forces the next address to wait for the current result.",
        "options": [
          "Stream several independent arrays.",
          "Follow a randomized linked chain one address at a time.",
          "Sum only values held in registers."
        ],
        "optionExplanations": [
          "Many requests can be outstanding, which emphasizes throughput.",
          "Each step uses the preceding value to select the next address.",
          "That measures computation without the target loads."
        ]
      }
    ],
    "sources": [
      [
        "Victor Eijkhout, Introduction to High Performance Scientific Computing · Sequential computing",
        "https://theartofhpc.com/istc/sequential.html"
      ]
    ],
    "reasoningSteps": [
      "What delay would remain for the 64-byte request at an arbitrarily large transfer rate?",
      "Which feature of the time-versus-size lines for 16 and 32 bytes/ns represents the startup cost?",
      "If the 16,000 bytes arrive as two separate serial requests, how much extra startup time appears?"
    ]
  },
  "advanced-v07-working-set": {
    "question": "How can a program with a huge data file run efficiently using a small amount of fast memory?",
    "objectives": [
      "Count distinct pages in a moving reference window.",
      "Explain why a change in execution phase can alter memory demand."
    ],
    "prerequisite": "Read a sequence from left to right and count distinct labels.",
    "explanation": "A file’s total size says little about the subset of data being reused right now. Define a window of the most recent w memory references and record each distinct page touched in that window. The set of these page labels is one estimate of the program’s current working set.\n\nMove the window forward one reference at a time. Add the incoming page and remove the outgoing page only if it no longer occurs inside the window. Repeated visits to the same page raise the access count without adding another page to the set.\n\nIf a phase cycles through a small collection, enough available frames can preserve it after warm-up. A change of phase may require a different collection. The moving window describes recent demand. Actual misses also depend on replacement, available frames and what happens next.",
    "why": "Processing a large image in tiles can keep the actively reused region small even when the complete image exceeds fast-memory capacity.",
    "example": "For the trace A, B, A, C, C, D, D with w = 4, the first window contains A, B and C. The next still contains all three because another A remains. The final window C, C, D, D contains two pages. At 4 KiB per page the estimated demand falls from 12 KiB to 8 KiB.",
    "misconception": "A process can have many mapped pages that were untouched during the current window. It can also keep old pages resident after it has stopped using them.",
    "labPlan": [
      "Write the eight references A, B, A, B, C, D, E, F and box the first four.",
      "Slide the four-reference box by one each time. Count 2, 3, 4, 4 and 4 distinct pages.",
      "Repeat with a two-reference window. Every pair now has two different pages.",
      "Compare both estimates against a three-frame budget. Explain why the shorter window misses evidence of the phase change."
    ],
    "memoryLadder": [
      "What information does a working set omit?",
      "When should an outgoing label disappear from the set?",
      "Find the last three-reference set in A, B, B, C, B.",
      "How can window length hide or exaggerate demand?"
    ],
    "checks": [
      {
        "q": "The last five references are P, Q, P, P, Q. Each page is 8 KiB. How large is this working set?",
        "answer": 0,
        "explanation": "Two distinct pages contribute 8 KiB each.",
        "options": [
          "16 KiB",
          "40 KiB",
          "8 KiB"
        ],
        "optionExplanations": [
          "Repeated labels count once in the set.",
          "This counts references as distinct pages.",
          "The window includes both P and Q."
        ]
      },
      {
        "q": "A four-reference window A, A, B, C advances by one as D arrives. Which set remains?",
        "answer": 2,
        "explanation": "The second A stays in the new window A, B, C, D.",
        "options": [
          "B, C, D",
          "A, B, C",
          "A, B, C, D"
        ],
        "optionExplanations": [
          "Removing the first A does not remove the second occurrence.",
          "This ignores the incoming D.",
          "The shifted window contains all four distinct labels."
        ]
      }
    ],
    "sources": [
      [
        "UC Irvine · Virtual Memory, Working-Set Model",
        "https://newport.eecs.uci.edu/~doemer/eee_uci_edu/11w/18310/Lecture10_ch09.pdf#page=14"
      ],
      [
        "MIT OpenCourseWare, Computation Structures · Caches and the memory hierarchy",
        "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/c14/c14s1/"
      ]
    ],
    "reasoningSteps": [
      "At the first appearance of D, which four references are still visible in the window?",
      "Which page disappears from the window when the second D arrives?",
      "Which additional pages reappear if you widen the final window to six references?"
    ]
  },
  "advanced-simd": {
    "question": "A processor can add eight values at once. Why might a loop over 19 readings use only part of that capacity?",
    "objectives": [
      "Divide a loop into full vector groups and a remainder.",
      "Identify independent iterations that can share one instruction."
    ],
    "prerequisite": "Read an array index and calculate an integer quotient and remainder.",
    "explanation": "A SIMD instruction applies one operation across several lanes. For example, an elementwise addition combines a lane from the first input with the corresponding lane from the second. A 256-bit register holds eight 32-bit values or four 64-bit values.\n\nIndependent outputs such as c[i] = a[i] + b[i] fit this pattern when array accesses do not introduce dependencies. A recurrence such as c[i] = c[i−1] + a[i] requires an earlier result. A parallel prefix algorithm can reorganize it, but packing consecutive iterations as independent adds would change the computation.\n\nWhen an array length is not a multiple of the lane count, handle the tail explicitly. Scalar cleanup handles remaining elements one by one. On suitable hardware, a masked operation can disable unused lanes, with memory operations chosen to avoid out-of-bounds access.",
    "why": "Image filters and sensor calibration often perform the same arithmetic across many independent values. Memory movement, setup and unused lanes can reduce the benefit.",
    "example": "For 19 readings and eight lanes, the first two groups cover indices 0–7 and 8–15. The remaining three readings occupy indices 16–18. With one masked final group, 19 of 24 lane positions do useful work, about 79%. This counts lane usage, not elapsed-time speedup.",
    "misconception": "An eight-lane instruction is one instruction in a thread. Eight operating-system threads are not required to execute it.",
    "labPlan": [
      "Write readings 1 through 11 into rows four columns wide. Leave the last cell blank.",
      "Apply y = 2x + 1 independently across each row. Compare the eleven results with a scalar list from 3 through 23 in steps of two.",
      "Mark active lanes and verify 11/12 utilization with a masked tail.",
      "Change the length to nine values. The same three rows now use 9/12 lanes. Explain what the final mask must suppress."
    ],
    "memoryLadder": [
      "How many 64-bit numbers fit into 256 bits?",
      "What makes two loop iterations independent?",
      "How many eight-lane groups cover 33 readings with a masked tail?",
      "Why can lane utilization and speedup differ?"
    ],
    "checks": [
      {
        "q": "For 26 values and four lanes, how many complete groups and remaining values are there?",
        "answer": 1,
        "explanation": "Integer division gives 26 = 6×4 + 2.",
        "options": [
          "Seven complete groups",
          "Six complete groups and two values",
          "Four complete groups and six values"
        ],
        "optionExplanations": [
          "Seven groups provide space for 28 values, leaving two lanes inactive.",
          "The first 24 values fill six groups.",
          "Four groups hold 16 values and leave ten."
        ]
      },
      {
        "q": "Which loop is directly suitable for independent lane-wise execution with disjoint arrays?",
        "answer": 0,
        "explanation": "Each output must depend only on inputs already available.",
        "options": [
          "out[i] = 3 × in[i]",
          "out[i] = out[i−1] + in[i]",
          "index = next[index]"
        ],
        "optionExplanations": [
          "Every iteration consumes its own input and writes a separate result.",
          "Each new output uses the preceding output.",
          "Each iteration computes the next address."
        ]
      }
    ],
    "sources": [
      [
        "Victor Eijkhout, Introduction to High Performance Scientific Computing · Parallel computing",
        "https://theartofhpc.com/istc/parallel.html"
      ],
      [
        "Victor Eijkhout, Introduction to High Performance Scientific Computing · Sequential computing",
        "https://theartofhpc.com/istc/sequential.html"
      ]
    ],
    "reasoningSteps": [
      "For the 19 readings, sketch the last vector and mark the lanes that have no corresponding input.",
      "How many more readings could you add before needing a fourth vector group?",
      "If each reading widens from 32 to 64 bits in the same 256-bit register, how many groups would now carry those 19 readings?"
    ]
  },
  "math-v06-vector-addition": {
    "question": "Can two routes cover the same ground distance yet end at different locations?",
    "objectives": [
      "Add two displacements by components and by drawing.",
      "Recover the missing leg of a route from the endpoint."
    ],
    "prerequisite": "Read signed coordinates and use the Pythagorean theorem.",
    "explanation": "Choose fixed axes with east positive x and north positive y. A displacement vector records changes along those axes. A move of (4,−2) m gains four meters east and loses two meters north, wherever it starts.\n\nPlace the tail of the second arrow at the head of the first without changing its direction or length. The arrow from the starting point to the final point is the sum. Each coordinate accumulates independently, so (a,b) + (c,d) = (a+c,b+d).\n\nInterchanging the two moves preserves the sum. Changing the direction of a move can alter the endpoint even if its length stays fixed. If a sensor reports a displacement in a rotating body frame, first express it in the same axes as the other move.",
    "why": "A mapping program combines relative moves into a position estimate. Using a consistent coordinate frame prevents a turn from silently changing what counts as forward.",
    "example": "Travel (6,0) m then (−3,4) m. The sum is (3,4) m with magnitude 5 m. The path length is 6 + 5 = 11 m. Replacing the second leg with (3,4) m keeps that path length but moves the endpoint to (9,4) m.",
    "misconception": "Adding vector lengths gives distance along the two legs. It equals the length of their sum only when they point the same way or one is zero.",
    "labPlan": [
      "Draw the original route on a grid, starting at (2,1).",
      "Check the corner at (8,1) and the finish at (5,5). Subtract the start to recover (3,4).",
      "Swap the legs. Mark the new corner (−1,5) and verify the finish is unchanged.",
      "Add the return vector (−3,−4). Check that the three displacements sum to zero."
    ],
    "memoryLadder": [
      "What information does a displacement vector retain?",
      "How do you align two arrows for addition?",
      "Find the move from (−1,2) to (4,−3).",
      "Why can a sensor’s local axes change during a trip?"
    ],
    "checks": [
      {
        "q": "Add (2,−5) m and (−4,3) m. What is the displacement?",
        "answer": 2,
        "explanation": "The east and north components both sum to −2 m.",
        "options": [
          "(6,−8) m",
          "(−2,8) m",
          "(−2,−2) m"
        ],
        "optionExplanations": [
          "This subtracts the second vector.",
          "The vertical component must retain the sign of −5.",
          "The result lies two meters west and two meters south."
        ]
      },
      {
        "q": "A first leg is (1,3). The required total is (4,2). Which second leg works?",
        "answer": 0,
        "explanation": "Subtract the known move from the total.",
        "options": [
          "(3,−1)",
          "(5,5)",
          "(−3,1)"
        ],
        "optionExplanations": [
          "Adding this gives exactly (4,2).",
          "This is the sum of the known move and the target.",
          "That reverses the required second move."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 2.3 Algebra of Vectors",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/2-3-algebra-of-vectors/"
      ]
    ],
    "reasoningSteps": [
      "Draw both possible second legs from the same corner at (6,0).",
      "Which axis of symmetry exchanges the endpoints without moving the corner?",
      "Why does the common first leg drop out when you subtract one endpoint from the other?"
    ]
  },
  "math-v06-implicit-differentiation": {
    "question": "How steep is the path of a point constrained to move around a circular track?",
    "objectives": [
      "Differentiate an equation involving both x and y.",
      "Check where the resulting slope formula fails."
    ],
    "prerequisite": "Use the chain rule, the power rule and a tangent-line equation.",
    "explanation": "A circle x² + y² = 25 has two possible heights for most horizontal coordinates. Near a point with y ≠ 0, choose the local branch through that point and think of y as a function of x. The equation must remain true as x varies along that branch.\n\nDifferentiate both sides with respect to x. The first term gives 2x. The second gives 2y times dy/dx because the input to the square changes with x. The constant gives zero. Solving 2x + 2y(dy/dx) = 0 gives dy/dx = −x/y wherever y ≠ 0.\n\nAt (5,0) division by y fails. Reverse the roles and compute dx/dy = −y/x. Its value there is zero, confirming a vertical tangent in the original axes. In general, division by zero calls for more analysis of the curve.",
    "why": "Linkages and tracks often come with a distance constraint. Implicit differentiation turns the constraint into a local motion relationship without solving for every possible configuration.",
    "example": "At (3,4), verify 3² + 4² = 25. The slope is −3/4, so the tangent line is y = 4 − 0.75(x − 3). At x = 3.1 it predicts 3.925. The exact upper height √15.39 ≈ 3.923 changes by almost the predicted amount.",
    "misconception": "The derivative of y² with respect to x includes dy/dx. Writing only 2y treats y as though it were the independent variable.",
    "labPlan": [
      "Mark (3,4), (3,−4), (0,5) and (5,0) on the circle.",
      "Predict the tangent orientation at each point from the radius.",
      "Check slopes of −3/4, +3/4 and 0 at the first three points. At the fourth use dx/dy.",
      "Change the radius to 10 and the first point to (6,8). Show why the tangent slope stays the same."
    ],
    "memoryLadder": [
      "Which variable is the input when computing dy/dx?",
      "Why does differentiating 25 give zero?",
      "Find the tangent slope at (−4,3).",
      "How would you investigate a point where the formula divides by zero?"
    ],
    "checks": [
      {
        "q": "For x² + 4y² = 20, what is dy/dx where y ≠ 0?",
        "answer": 1,
        "explanation": "Differentiate to get 2x + 8y(dy/dx) = 0.",
        "options": [
          "−x/y",
          "−x/(4y)",
          "x/(4y)"
        ],
        "optionExplanations": [
          "The coefficient 4 multiplies the derivative of y².",
          "Moving 2x across and dividing by 8y gives this ratio.",
          "This drops the sign change when moving 2x."
        ]
      },
      {
        "q": "At which point on x² + y² = 25 is the tangent horizontal?",
        "answer": 2,
        "explanation": "A horizontal tangent here has zero numerator and nonzero denominator in −x/y.",
        "options": [
          "(5,0)",
          "(3,4)",
          "(0,−5)"
        ],
        "optionExplanations": [
          "This is a vertical tangent.",
          "Its slope is −3/4.",
          "The numerator vanishes while y remains nonzero."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 3.8 Implicit Differentiation",
        "https://openstax.org/books/calculus-volume-1/pages/3-8-implicit-differentiation"
      ]
    ],
    "reasoningSteps": [
      "What tangent slope would be perpendicular to the radius of slope 4/3 at (3,4)?",
      "From the shape of the circle, should the tangent predict a height above or below the arc at x = 3.1?",
      "Does substituting the tangent prediction into x² + y² put that point inside or outside the circle?"
    ]
  },
  "math-v06-radians": {
    "question": "How far does a wheel travel when an encoder records a turn of 120 degrees?",
    "objectives": [
      "Convert between degrees and radians using a full revolution.",
      "Calculate arc length from radius and angular displacement."
    ],
    "prerequisite": "Use the circumference formula and simplify fractions involving π.",
    "explanation": "Measure a circular arc in units of its own radius. For a positive turn through an arc of length s on a circle of radius r, the angle in radians is θ = s/r. Doubling the circle doubles both lengths, so the ratio stays fixed.\n\nOne full circumference is 2πr. Dividing by r gives 2π radians for 360°. Multiply degrees by π/180 to obtain radians. The relation s = rθ uses this radian measure directly.\n\nFor a wheel rolling without slipping on a level surface, the distance traveled matches the unrolled arc. A direction convention can attach a sign to angular displacement. For total travel, add the magnitudes of the individual arcs when rotation reverses.",
    "why": "Encoder counts become an estimate of travel only after converting counts to turns, turns to radians and radians to distance. Slip can break the last step.",
    "example": "A wheel of radius 0.15 m makes a 120° turn, equal to 2π/3 radians. Its arc length is 0.15 × 2π/3 = 0.1π m, about 0.314 m. This also equals one third of the circumference.",
    "misconception": "Using the number 120 in s = rθ would treat the turn as 120 radians, more than 19 full revolutions.",
    "labPlan": [
      "Choose a model encoder reporting 600 counts per revolution.",
      "Convert 150 counts to a quarter turn and then π/2 radians.",
      "Use a radius of 0.10 m. Verify about 0.157 m of ideal travel.",
      "Double the radius while keeping the same counts. Check that the angle stays fixed and the travel doubles."
    ],
    "memoryLadder": [
      "What ratio defines radian measure?",
      "How many radians make a half turn?",
      "Convert 45° to radians.",
      "What physical effect might cause encoder travel to exceed actual travel?"
    ],
    "checks": [
      {
        "q": "A 0.40 m arc belongs to a circle of radius 0.20 m. What is its angle?",
        "answer": 0,
        "explanation": "The arc spans two radius lengths.",
        "options": [
          "2 radians",
          "0.5 radians",
          "0.08 radians"
        ],
        "optionExplanations": [
          "The ratio 0.40/0.20 equals 2.",
          "This reverses the ratio.",
          "Multiplying the lengths produces square meters."
        ]
      },
      {
        "q": "Which arc follows a 90° positive turn on a 2 m radius?",
        "answer": 1,
        "explanation": "A quarter turn is π/2 radians.",
        "options": [
          "2π m",
          "π m",
          "π/2 m"
        ],
        "optionExplanations": [
          "That is half the circumference of this circle.",
          "Multiplying 2 by π/2 gives π.",
          "This uses a unit radius."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 5.1 Angles",
        "https://openstax.org/books/precalculus-2e/pages/5-1-angles"
      ]
    ],
    "reasoningSteps": [
      "Mark a second point halfway from the axle to the rim before the 120° turn.",
      "Which point traces the longer arc, and what fraction of a turn does each complete?",
      "Why should the two arc-to-radius ratios agree even though the points moved different distances?"
    ]
  },
  "math-v06-unit-circle-coordinates": {
    "question": "How do two sensor readings tell you where a rotating arm points?",
    "objectives": [
      "Find the sine and cosine of an angle using a reference triangle.",
      "Use coordinate signs and length to check a reported direction."
    ],
    "prerequisite": "Recognize the axes in a coordinate plane and apply the Pythagorean theorem.",
    "explanation": "Start at (1,0) on a circle of radius one. Rotate counterclockwise through θ. The horizontal coordinate of the endpoint defines cos θ and the vertical coordinate defines sin θ. A full extra turn brings you to the same point.\n\nEach point satisfies x² + y² = 1, so cos² θ + sin² θ = 1. Use the acute angle between the radius and the horizontal axis to find component magnitudes. Set the signs from the quadrant. The same sine can correspond to two directions with opposite cosine signs.\n\nA physical arm of length r has the same direction and coordinates scaled by r relative to its pivot. Add the pivot coordinates last if the drawing uses a different origin.",
    "why": "A direction sensor that reports a horizontal and vertical pair can be checked for unit length before its reading is used to position a tool.",
    "example": "At 150°, the reference angle is 30°. The point is left of the origin and above it, giving (−√3/2, 1/2). A 2 m arm with pivot at (1,3) m therefore ends at (1 − √3, 4) m. Its offset from the pivot still has length 2 m.",
    "misconception": "Knowing only sin θ = 1/2 does not distinguish 30° from 150°. The cosine sign distinguishes these two directions.",
    "labPlan": [
      "Mark 30°, 150°, 210° and 330° on one unit circle.",
      "Use the same reference triangle to label the four coordinate pairs.",
      "Check that the absolute x coordinate is √3/2 throughout and the absolute y coordinate is 1/2.",
      "Add 180° to any starting angle. Verify both signs reverse and the length remains one."
    ],
    "memoryLadder": [
      "Which coordinate equals cosine?",
      "What identity checks the radius?",
      "Find the endpoint at 270°.",
      "How would a 3 m arm change a direction pair?"
    ],
    "checks": [
      {
        "q": "Which point represents 120° on the unit circle?",
        "answer": 2,
        "explanation": "The reference angle is 60° and the point lies in the second quadrant.",
        "options": [
          "(1/2, √3/2)",
          "(−√3/2, 1/2)",
          "(−1/2, √3/2)"
        ],
        "optionExplanations": [
          "Both components are positive at 60°.",
          "This point corresponds to 150°.",
          "The horizontal coordinate is negative while the larger vertical component stays positive."
        ]
      },
      {
        "q": "A sensor gives (0.6,−0.8). What can you conclude?",
        "answer": 1,
        "explanation": "The squares sum to one and the signs place it in quadrant IV.",
        "options": [
          "The length is 1.4.",
          "It is a unit vector pointing right and down.",
          "It points left and up."
        ],
        "optionExplanations": [
          "Adding absolute components does not give Euclidean length.",
          "The length is √(0.36 + 0.64) and the vertical component is negative.",
          "Both signs would need to reverse."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus · 5.2 Unit Circle, Sine and Cosine Functions",
        "https://openstax.org/books/precalculus/pages/5-2-unit-circle-sine-and-cosine-functions"
      ]
    ],
    "reasoningSteps": [
      "Reflect the arm at 150° across the vertical line through its pivot at (1,3).",
      "Which endpoint coordinate stays fixed, and what angle describes the reflected arm?",
      "Why must the midpoint of the two endpoints lie directly above the pivot?"
    ]
  },
  "math-v06-exponential-functions": {
    "question": "Does losing 20% of a signal at each stage mean it disappears after five stages?",
    "objectives": [
      "Identify a constant ratio in equally spaced measurements.",
      "Build and test a model for repeated fractional loss."
    ],
    "prerequisite": "Convert a percentage to a decimal and evaluate whole-number powers.",
    "explanation": "Start with an initial quantity A and multiply by a fixed positive factor b at each step. After n steps the value is A bⁿ. At step zero the value is A because b⁰ = 1. For positive A, a factor greater than one produces growth and a factor between zero and one gives decay.\n\nA loss of 20% leaves 80% of the current value. The factor is 0.80, and the amount lost gets smaller after each step. In contrast, subtracting 20% of the original quantity every time would give a fixed difference.\n\nFor an exponential function with a positive base, the ratio over any fixed input increment h is bʰ when A is nonzero. Check the spacing of samples before comparing their ratios. Extending a stage model to fractional steps requires a meaningful interpretation of what lies between stages.",
    "why": "Repeated transmission losses and compound growth both depend on the current amount. Confusing a constant fraction with a constant decrement produces increasingly inaccurate forecasts.",
    "example": "With 100 units entering the first stage, the next three values are 80, 64 and 51.2. After five stages there are 100 × 0.8⁵ = 32.768 units. The fifth stage removes only 8.192 units because its input is 40.96.",
    "misconception": "An equal percentage increase after a decrease does not generally restore the starting value. Losing 20% then gaining 20% multiplies by 0.8 × 1.2 = 0.96.",
    "labPlan": [
      "Tabulate 200, 150 and 112.5 at consecutive stages. Compare differences and ratios.",
      "Fit the model 200 × 0.75ⁿ and predict 84.375 at step three.",
      "Skip every other sample. Check the two-step ratio 0.75² = 0.5625.",
      "Change the loss to 10% per stage. Check that the third output is 145.8 and explain the widening gap."
    ],
    "memoryLadder": [
      "Which term gives the starting value?",
      "How does a 15% gain translate to a multiplier?",
      "What is the two-stage factor for 20% loss per stage?",
      "What measurements would distinguish constant loss from proportional loss?"
    ],
    "checks": [
      {
        "q": "A signal falls from 80 to 60 in one stage. Assuming a constant ratio, what follows?",
        "answer": 0,
        "explanation": "The ratio is 60/80 = 0.75.",
        "options": [
          "45",
          "40",
          "15"
        ],
        "optionExplanations": [
          "Multiplying the current 60 by 0.75 gives 45.",
          "This subtracts a fixed amount of 20.",
          "This is the amount lost at the next step."
        ]
      },
      {
        "q": "A quantity triples every two hours. What factor applies over six hours?",
        "answer": 2,
        "explanation": "Six hours contains three complete two-hour intervals.",
        "options": [
          "9",
          "18",
          "27"
        ],
        "optionExplanations": [
          "Two factors of three cover four hours.",
          "Multiplying the rate label by time ignores the interval length and compounding.",
          "Three successive factors give 3³."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 4.1 Exponential Functions",
        "https://openstax.org/books/precalculus-2e/pages/4-1-exponential-functions"
      ]
    ],
    "reasoningSteps": [
      "What ratio connects the units lost at stages one and two?",
      "Does the same ratio hold between the losses at stages four and five?",
      "What starting amount should you recover by adding all five losses to the surviving 32.768 units?"
    ]
  },
  "math-complex": {
    "question": "Which arithmetic operation turns a point through a quarter circle without changing its distance from the origin?",
    "objectives": [
      "Multiply a complex number by i and interpret its coordinates.",
      "Check a rotation using magnitude and repeated multiplication."
    ],
    "prerequisite": "Expand products with the distributive rule and find the length of a coordinate pair.",
    "explanation": "Represent z = a + bi as the point (a,b). Its real part is a and its imaginary part is the real coefficient b. Its magnitude |z| = √(a² + b²) gives distance from the origin.\n\nUse i² = −1 when multiplying. The product iz = ai + bi² = −b + ai sends (a,b) to (−b,a). On axes pointing right and up, that is a counterclockwise quarter turn about the origin. The sum of the squared coordinates stays unchanged.\n\nFor nonzero complex numbers, multiplication multiplies magnitudes and adds direction angles modulo a full turn. The number i has magnitude one and angle π/2. A factor like 2i also doubles the distance from the origin.",
    "why": "Complex numbers let engineers apply a gain and a phase shift in a single multiplication when representing a sinusoidal signal.",
    "example": "Begin at z = 3 − 4i. Then iz = 4 + 3i. Both magnitudes are 5. A second quarter turn gives i²z = −3 + 4i, the point opposite the starting point. Multiplication by 2i instead gives 8 + 6i with magnitude 10.",
    "misconception": "Adding i raises the vertical coordinate by one. Multiplying by i rotates the coordinate pair around the origin.",
    "labPlan": [
      "Plot 2 + i and predict the next three positions after repeated multiplication by i.",
      "Verify −1 + 2i, −2 − i and 1 − 2i. Check all four magnitudes against √5.",
      "Apply i once more. Explain why i⁴ = 1 returns every starting point.",
      "Repeat the first turn with −i instead. Check 1 − 2i and identify the reversed direction."
    ],
    "memoryLadder": [
      "What is the imaginary part of 5 − 2i?",
      "How does i² affect a product?",
      "Compute i(−2 + 5i).",
      "Which multiplier rotates clockwise by 90° and triples magnitude?"
    ],
    "checks": [
      {
        "q": "What is i(1 + 2i)?",
        "answer": 1,
        "explanation": "Distribute i to get i + 2i².",
        "options": [
          "2 + i",
          "−2 + i",
          "1 + 3i"
        ],
        "optionExplanations": [
          "The squared imaginary unit contributes a negative sign.",
          "The old vertical coordinate becomes the negative horizontal coordinate.",
          "This adds i to the original point."
        ]
      },
      {
        "q": "Which operation doubles magnitude and performs a half turn on a nonzero z?",
        "answer": 0,
        "explanation": "A negative real factor changes direction by π and scales length by its absolute value.",
        "options": [
          "Multiply by −2.",
          "Multiply by 2i.",
          "Multiply by i²."
        ],
        "optionExplanations": [
          "Both coordinates reverse sign and double.",
          "That turns through one quarter circle.",
          "The angle changes by π but the magnitude stays fixed."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 8.5 Polar Form of Complex Numbers",
        "https://openstax.org/books/precalculus-2e/pages/8-5-polar-form-of-complex-numbers"
      ]
    ],
    "reasoningSteps": [
      "Plot (3,−4) and its image (4,3) with their tails at the origin.",
      "What does the dot product of these arrows tell you about the angle between them?",
      "Which quadrant would the tip occupy if the quarter turn had gone clockwise instead?"
    ]
  },
  "physics-v06-lab-explore-wave-interference": {
    "question": "Can two waves make a detector read zero even though both sources are still operating?",
    "objectives": [
      "Superpose two signed wave traces sample by sample.",
      "Predict how amplitude mismatch changes cancellation."
    ],
    "prerequisite": "Read positive and negative displacements and identify a quarter and half cycle.",
    "explanation": "At one point in a linear medium, each wave contributes a signed displacement from equilibrium. At each instant add the contributions. Two upward displacements reinforce one another. An upward and a downward displacement partially or completely cancel.\n\nFor two sinusoids of the same frequency, phase describes where one is in its cycle relative to the other. In phase, crests arrive together and the combined amplitude is A + B. Half a cycle apart, the larger contribution wins and the amplitude is |A − B|.\n\nA zero reading at one instant could simply be a crossing of equilibrium. To test sustained cancellation at a detector, compare several samples throughout a cycle and check that the waves have matching amplitudes and opposite phases there. Other positions can have different phase relationships.",
    "why": "Interference measurements help explain why a small change in sensor position can change the detected signal even with the same sources.",
    "example": "At quarter-cycle intervals one wave reads [0, 3, 0, −3] mm. A second gives [0, −2, 0, 2] mm. The sum is [0, 1, 0, −1] mm. Matching the second amplitude to 3 mm at the same opposite phase would make every sample zero.",
    "misconception": "A flat total trace at one detector cannot prove the sources were switched off. Separate measurements of the component waves can distinguish cancellation from silence.",
    "labPlan": [
      "Draw a table for times 0, T/4, T/2 and 3T/4. Enter [0, 2, 0, −2] mm for wave A.",
      "Give B the same values and add the columns. Verify peaks at +4 and −4 mm.",
      "Shift B by half a period. All sums should vanish. Reduce the amplitude of B to 1 mm and verify a residual peak of 1 mm.",
      "Try B = [2, 0, −2, 0] mm. The four sums are [2, 2, −2, −2] mm. Explain why four samples alone may miss the continuous peak between samples."
    ],
    "memoryLadder": [
      "Which quantities add when waves overlap?",
      "How much phase corresponds to half a cycle?",
      "Predict the opposite-phase amplitude for 5 mm and 3 mm waves.",
      "How would you test whether a zero reading persists?"
    ],
    "checks": [
      {
        "q": "Two displacement contributions are −4 mm and +7 mm. What does a linear detector see?",
        "answer": 2,
        "explanation": "Add the signed values at the same location and instant.",
        "options": [
          "11 mm",
          "−3 mm",
          "+3 mm"
        ],
        "optionExplanations": [
          "This adds magnitudes and ignores the negative direction.",
          "The larger displacement is positive.",
          "The positive contribution exceeds the negative magnitude by 3 mm."
        ]
      },
      {
        "q": "Which pair cancels continuously at one point in this sinusoidal model?",
        "answer": 1,
        "explanation": "The second trace must equal the negative of the first at each instant.",
        "options": [
          "Equal amplitudes and matching phase",
          "Equal amplitudes and frequency, half a cycle apart",
          "Different amplitudes, half a cycle apart"
        ],
        "optionExplanations": [
          "Both traces peak together and reinforce.",
          "Every positive sample meets an equal negative sample.",
          "A residual oscillation remains with the amplitude difference."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 16.5 Interference of Waves",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/16-5-interference-of-waves/"
      ]
    ],
    "reasoningSteps": [
      "At which of the four sampling times could you mistake both active waves for a silent detector?",
      "Which features of the combined trace would you miss by sampling only at the start and halfway through each period?",
      "How would your observations change if the first sample came a quarter period later with the same sampling interval?"
    ]
  },
  "physics-gravity": {
    "question": "At a height equal to a planet’s radius, how much of its surface gravity remains?",
    "objectives": [
      "Convert altitude to center-to-center distance.",
      "Use an inverse-square ratio to compare gravitational force and acceleration."
    ],
    "prerequisite": "Work with ratios and squares and use F = ma for a constant mass.",
    "explanation": "Newton’s gravitational force between two point masses has magnitude F = GMm/r². The constant G sets the scale, and r is the distance between the masses. Each feels an equal pull toward the other. For a spherically symmetric planet, an external object feels the same gravitational force as if the planet’s mass were concentrated at its center.\n\nDividing the force on the smaller body by its mass m gives acceleration g = GM/r² toward the planet. Doubling m doubles the pull but also doubles the inertia. Under gravity alone, two small test bodies at the same location therefore have the same acceleration.\n\nAt altitude h above a spherical planet of radius R, use r = R + h. Dividing by the surface value cancels G and M, leaving g(h)/g(0) = [R/(R+h)]². This simple comparison ignores rotation, air resistance and other bodies.",
    "why": "The surface value of gravitational acceleration is a useful near-ground approximation. A model that keeps it fixed over large altitude changes can substantially misestimate motion.",
    "example": "Take a planet with radius 6,000 km and surface gravity 10 m/s². At altitude 6,000 km the center distance is 12,000 km. The squared ratio is (6,000/12,000)² = 1/4. An object there accelerates at 2.5 m/s², so a 4 kg mass feels 10 N.",
    "misconception": "Doubling altitude alone does not generally quarter the force. The inverse square applies to the separation measured from the center.",
    "labPlan": [
      "Draw a radius R and mark heights 0, R, 2R and 3R outward from the surface.",
      "List the center distances in units of R. Verify 1, 2, 3 and 4.",
      "Compute gravity relative to the surface and check 1, 1/4, 1/9 and 1/16.",
      "Compare the forces on 2 kg and 6 kg test masses at h = R. Check 5 N and 15 N on the example planet, then recover their accelerations."
    ],
    "memoryLadder": [
      "What does r measure?",
      "Why does the test mass cancel from gravitational acceleration?",
      "At what height does gravity become one ninth of its surface value?",
      "Why should you state whether a distance is altitude or orbital radius?"
    ],
    "checks": [
      {
        "q": "Two point masses keep their masses fixed while their separation triples. What happens to the force?",
        "answer": 0,
        "explanation": "Tripling r multiplies r² by nine.",
        "options": [
          "It falls to one ninth.",
          "It falls to one third.",
          "It rises ninefold."
        ],
        "optionExplanations": [
          "The numerator stays fixed and the denominator increases ninefold.",
          "That would follow an inverse first power.",
          "Separation appears in the denominator."
        ]
      },
      {
        "q": "A probe moves from altitude R to altitude 2R. What fraction of the original gravitational acceleration remains?",
        "answer": 2,
        "explanation": "The center distances change from 2R to 3R.",
        "options": [
          "1/4",
          "2/3",
          "4/9"
        ],
        "optionExplanations": [
          "This squares the altitude ratio instead of the center-distance ratio.",
          "This uses the center-distance ratio without squaring.",
          "The correct acceleration ratio is (2R/3R)²."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 13.1 Newton’s Law of Universal Gravitation",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/13-1-newtons-law-of-universal-gravitation/"
      ]
    ]
  },
  "physics-angular-momentum": {
    "question": "A spinning platform pulls two masses inward. Where does the extra rotational kinetic energy come from?",
    "objectives": [
      "Calculate a change in angular speed from axial angular momentum.",
      "Account for energy when the mass distribution changes."
    ],
    "prerequisite": "Use angular speed in radians per second and compute the moment of inertia of a point mass as mr².",
    "explanation": "Choose a fixed vertical axis and include the platform, moving masses and pulling mechanism in one system. External torque about that axis changes the axial angular momentum. When the net external torque about the axis vanishes, that component remains constant.\n\nCompare two configurations in which all parts rotate together. The axial angular momentum is L = Iω. Each point mass contributes mr² to the moment of inertia I, so moving mass inward lowers I. With L fixed, the final speed is ω₂ = I₁ω₁/I₂.\n\nThe rotational kinetic energy of each configuration is ½Iω² = L²/(2I). At fixed L, lowering I increases this energy. A pulling mechanism can transfer stored energy into rotation by doing work during the inward movement. Account for any losses separately.",
    "why": "A device can alter its spin rate by redistributing mass without receiving angular momentum from outside. Its actuator still needs an energy budget.",
    "example": "An assembly starts with I = 4 kg·m² and ω = 3 rad/s. Its angular momentum is 12 kg·m²/s. Reducing I to 2 kg·m² doubles ω to 6 rad/s. Rotational energy rises from 18 J to 36 J. In an ideal lossless transfer the mechanism supplies the additional 18 J.",
    "misconception": "Conserved angular momentum does not imply constant angular speed or constant rotational kinetic energy when the mass distribution changes.",
    "labPlan": [
      "Model a platform with fixed inertia 1 kg·m² and two 1 kg sliders initially at radius 1 m.",
      "Calculate the total inertia and start at 2 rad/s. Check I = 3 kg·m² and L = 6 kg·m²/s.",
      "Move both sliders to radius 0.5 m. The total inertia becomes 1.5 kg·m². Verify the new angular speed is 4 rad/s.",
      "Compare initial and final rotational energies of 6 J and 12 J. Identify the needed energy transfer and explain how bearing friction would alter the assumptions."
    ],
    "memoryLadder": [
      "Which external quantity changes axial angular momentum?",
      "How does halving a point mass radius affect its contribution to inertia?",
      "Find ω if I = 5 kg·m² and L = 15 kg·m²/s.",
      "Where can extra kinetic energy come from during contraction?"
    ],
    "checks": [
      {
        "q": "With axial angular momentum fixed, the total inertia triples. How does angular speed change?",
        "answer": 1,
        "explanation": "The product Iω must stay constant.",
        "options": [
          "It triples.",
          "It falls to one third.",
          "It stays fixed."
        ],
        "optionExplanations": [
          "That would multiply angular momentum by nine.",
          "The angular speed must compensate for the threefold increase in inertia.",
          "That would require angular momentum to triple."
        ]
      },
      {
        "q": "Which change directly invalidates conservation of axial angular momentum for the chosen system over an interval?",
        "answer": 0,
        "explanation": "A nonzero net external angular impulse changes the axial angular momentum.",
        "options": [
          "A sustained external braking torque about the axis",
          "Moving both sliders inward using an onboard actuator",
          "A rise in rotational kinetic energy"
        ],
        "optionExplanations": [
          "The brake transfers angular momentum out of the rotating assembly.",
          "Internal forces redistribute motion while total axial angular momentum can stay fixed.",
          "Internal energy can supply work without any external torque."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 11.3 Conservation of Angular Momentum",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/11-2-conservation-of-angular-momentum/"
      ]
    ]
  },
  "cloud-nat": {
    "question": "How can two laptops share one public address and still get the right replies?",
    "objectives": [
      "Trace the source fields changed by a port translator.",
      "Use a mapping table to deliver a reply to the correct private endpoint."
    ],
    "prerequisite": "Know that a TCP connection uses addresses and port numbers at both ends.",
    "explanation": "A basic address translator replaces an address as a packet crosses between networks. Network address and port translation (NAPT) can also rewrite a transport port. This lets multiple private devices share an outside address.\n\nConsider two clients connecting to the same server and port. Both choose source port 5100. The translator must distinguish the connections outside, where the private source addresses have disappeared. It assigns distinct public ports in this example and stores the associations.\n\nA returning packet addresses the translator’s public endpoint. For a matching active flow, the translator rewrites the destination back to the original private endpoint. When a mapping expires, that old association can no longer guide delivery. Security policy is a separate question from which fields are translated.",
    "why": "A shared public address alone cannot tell an operator which client generated a particular connection.",
    "example": "For the same TCP server, 10.0.0.2:5100 maps to 203.0.113.8:40001 and 10.0.0.3:5100 maps to 203.0.113.8:40002. A matching reply to port 40002 returns to 10.0.0.3:5100. These outside addresses are examples reserved for documentation.",
    "misconception": "Both clients can choose the same local port. Their different private addresses distinguish them before translation.",
    "labPlan": [
      "Draw a table with private endpoint, public endpoint and remote endpoint. Use the two mappings above and the same remote endpoint for both.",
      "Cover the private column. Predict the recipient of a matching reply to 40001 and check for .2.",
      "Assign 40001 to both entries on paper. Show why the return lookup for that same server and protocol becomes ambiguous.",
      "Restore distinct mappings, then expire 40002. State why a late reply can no longer use that entry."
    ],
    "memoryLadder": [
      "Which field can NAPT change in addition to an address?",
      "What distinguishes the original private clients?",
      "Which destination changes on a reply to 40002?",
      "Why might an operator need a timestamp as well as a translated port?"
    ],
    "checks": [
      {
        "q": "Two TCP connections to one server share an outside address. What distinguishes them in the example?",
        "options": [
          "Different translated ports",
          "Different server names",
          "Different private addresses visible at the server"
        ],
        "answer": 0,
        "optionExplanations": [
          "These identify different return mappings.",
          "Both clients contacted the same endpoint.",
          "The server sees the translated address."
        ],
        "explanation": "Translation gives each flow a separate outside source port."
      },
      {
        "q": "What does the translator restore on a matching reply?",
        "options": [
          "The server’s private address",
          "A new server name",
          "The client’s private address and original port"
        ],
        "answer": 2,
        "optionExplanations": [
          "The table describes the clients here.",
          "Translation operates on packet fields.",
          "The mapping provides both values."
        ],
        "explanation": "The original client’s endpoint becomes the reply destination."
      }
    ],
    "sources": [
      [
        "RFC 3022 · Traditional NAT and NAPT",
        "https://www.rfc-editor.org/rfc/rfc3022"
      ]
    ],
    "reasoningSteps": [
      "Cover the private addresses in the two connection records.",
      "Which fields can the server still see when both laptops send to the same destination?",
      "If port 40002 is reassigned tomorrow, would today’s table explain tomorrow’s reply?"
    ]
  },
  "cloud-dhcp-dora": {
    "question": "Two DHCP servers offer addresses to one new laptop. How does the laptop choose a lease?",
    "objectives": [
      "Order the four common DHCPv4 allocation messages.",
      "Separate an offered address from an acknowledged lease."
    ],
    "prerequisite": "Know that a host needs an IP configuration to communicate on an IPv4 network.",
    "explanation": "In a common first-time exchange, an unconfigured client broadcasts DHCPDISCOVER. A server can respond with DHCPOFFER describing a proposed address, a lease duration and configuration options. More than one server can answer.\n\nThe client selects an offer using its own policy. In this selecting state it broadcasts DHCPREQUEST naming the chosen server and requested address. Other offering servers can recognize that their proposals were declined.\n\nDHCPACK confirms the assignment and supplies configuration. The client can then perform a final address conflict check before use. These four message names form DORA. Renewing an existing lease can begin with a request, so a renewal trace need not show a new discovery.",
    "why": "Reading the final message seen helps distinguish missing offers from failure to confirm a chosen assignment.",
    "example": "A offers .20 and B offers .40. The client requests .40 with B’s server identifier. A can withdraw its proposal. Once B acknowledges .40 and the final checks succeed, the client can use that address.",
    "misconception": "An offer is provisional. Two offers do not entitle the client to configure both addresses.",
    "labPlan": [
      "Draw three lanes for a client and servers A and B. Send one discovery to both.",
      "Return two offers and circle B. Draw one broadcast request naming B and the address it offered.",
      "Stop the trace here. Explain why the client has a selection but no confirmation.",
      "Add B’s acknowledgment. Then sketch a renewal beginning with a request and compare the message counts."
    ],
    "memoryLadder": [
      "What starts a fresh discovery?",
      "How does the unselected server know the outcome?",
      "Which message confirms the selected configuration?",
      "Why could a valid trace begin with DHCPREQUEST?"
    ],
    "checks": [
      {
        "q": "A new client has received two offers. What ordinarily follows?",
        "options": [
          "It sends DHCPACK.",
          "It requests one offered address and names the server.",
          "It uses both addresses."
        ],
        "answer": 1,
        "optionExplanations": [
          "The chosen server sends that response.",
          "That communicates its selection.",
          "Each offer is only a proposal."
        ],
        "explanation": "The client signals its choice in a request."
      },
      {
        "q": "A trace ends just after the initial DHCPREQUEST. What is still unconfirmed?",
        "options": [
          "Whether the server acknowledged the lease",
          "Whether the client chose an offer",
          "Whether a client requested an address"
        ],
        "answer": 0,
        "optionExplanations": [
          "No ACK appears in the trace.",
          "The selecting request contains that choice.",
          "The captured request shows it did."
        ],
        "explanation": "The request identifies the choice. A server response is still needed."
      }
    ],
    "sources": [
      [
        "RFC 2131 · DHCPv4 allocation and renewal",
        "https://www.rfc-editor.org/rfc/rfc2131"
      ]
    ],
    "reasoningSteps": [
      "Put the offers from A and B on separate lines with their server identifiers.",
      "Which part of the client’s selection can A recognize even though the client chose B?",
      "If A hears the request but B misses it, which participants now have different pictures of the transaction?"
    ]
  },
  "cloud-vlan": {
    "question": "Two desks connect to the same switch. Why might only one receive a printer’s broadcast?",
    "objectives": [
      "Predict the eligible recipients of a Layer 2 broadcast.",
      "Explain how a trunk carries separate VLANs between switches."
    ],
    "prerequisite": "Know that a switch forwards Ethernet frames through ports.",
    "explanation": "A virtual LAN (VLAN) defines a logical broadcast domain. An access port associates an ordinary endpoint’s incoming frames with its configured VLAN. The switch can place adjacent ports into different domains.\n\nFor a broadcast, consider only eligible forwarding ports in that VLAN and exclude the port that received the frame. A trunk can carry several VLANs between switches. Under a tagged trunk configuration, an 802.1Q tag tells the receiving switch which VLAN the frame belongs to.\n\nExtending a VLAN across a trunk lets a distant device receive the broadcast while a neighboring device in another VLAN misses it. Ordinary communication between separate IP subnets on different VLANs needs a routing path. Whether that communication is permitted depends on policy.",
    "why": "A printer discovery failure can follow an incorrect port assignment even with a working Ethernet link.",
    "example": "Ports 1 and 2 are in VLAN 10. Port 3 is in VLAN 20. Port 4 is a forwarding trunk carrying both. A broadcast entering port 1 can leave ports 2 and 4. Port 3 is excluded.",
    "misconception": "Physical proximity does not imply shared broadcast membership. Conversely, a single VLAN can span multiple switches.",
    "labPlan": [
      "Draw the four ports in the example and color the two access VLANs differently.",
      "Send a broadcast from port 3. Expect only the trunk as an eligible exit.",
      "Remove VLAN 20 from the trunk on paper. Repeat from port 3. No other eligible port remains.",
      "Move port 2 into VLAN 20. Now the same broadcast reaches port 2. Describe why this does not restore connectivity to the far switch."
    ],
    "memoryLadder": [
      "What does a VLAN separate?",
      "Why exclude the incoming port?",
      "What information does a trunk tag convey?",
      "Which component normally moves IP traffic between VLAN subnets?"
    ],
    "checks": [
      {
        "q": "Ports A, B and C belong to VLANs 5, 8 and 5. Which other access port receives A’s broadcast?",
        "options": [
          "B",
          "B and C",
          "C"
        ],
        "answer": 2,
        "optionExplanations": [
          "B belongs to a separate domain.",
          "This ignores VLAN membership.",
          "It is the only other VLAN 5 access port."
        ],
        "explanation": "Only C shares A’s VLAN."
      },
      {
        "q": "Two switches both have VLAN 7, but their only trunk excludes it. What follows?",
        "options": [
          "The matching number alone connects them.",
          "VLAN 7 broadcasts cannot cross that trunk.",
          "All VLANs fail."
        ],
        "answer": 1,
        "optionExplanations": [
          "A number cannot carry frames.",
          "Its allowed set excludes them.",
          "Other permitted VLANs can still cross."
        ],
        "explanation": "The inter-switch link must also carry VLAN 7."
      }
    ],
    "sources": [
      [
        "Cisco · VLANs, trunks and inter-VLAN routing",
        "https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/lan-wan/lan-wan/m_lsw-conf-rout-vlan.html"
      ],
      [
        "Juniper · Access ports, trunk ports and VLAN membership",
        "https://www.juniper.net/documentation/us/en/software/mist/mist-wired/topics/topic-map/switch-config-options.html"
      ]
    ],
    "reasoningSteps": [
      "Sketch the switch twice, once for each VLAN.",
      "Where does port 4 appear in the two drawings?",
      "If the far switch has no VLAN 10 endpoints, how many extra listeners does that trunk actually add?"
    ]
  },
  "cloud-default-gateway": {
    "question": "A packet is going to a remote server. Whose Ethernet address goes on its first frame?",
    "objectives": [
      "Choose a connected route, specific next hop or default gateway.",
      "Distinguish a packet’s destination IP from its first Ethernet destination."
    ],
    "prerequisite": "Recognize that addresses in a /24 share their first three octets.",
    "explanation": "A host consults its routing table before building an Ethernet frame. In this simple table, a directly connected route means the destination is on the local link. A route through a gateway names a router reachable on that link.\n\nThe IPv4 default route 0.0.0.0/0 matches every destination. A matching route with a longer prefix wins in our single-table model. The default therefore handles destinations for which no more specific route applies.\n\nOn ordinary IPv4 Ethernet, the host can use ARP to resolve the local next hop’s link-layer address. For a remote server the next hop is the chosen router. The frame carries that router’s MAC address while the enclosed IP packet keeps the server’s destination IP.",
    "why": "A missing default route can leave local connections working while off-link destinations without specific routes fail.",
    "example": "Host 192.0.2.8/24 has a default via .1 and a route for 198.51.100.0/24 via .2. It sends directly to 192.0.2.25, uses .2 for 198.51.100.7 and uses .1 for 203.0.113.9.",
    "misconception": "The default gateway does not replace the final IP destination. It receives the first frame so it can forward the packet.",
    "labPlan": [
      "Write the connected, specific and default routes from the example.",
      "For each destination, list the IP whose MAC address the sender needs. Expect .25, .2 and .1 on the local subnet.",
      "Remove the default route. Mark only 203.0.113.9 unreachable through this table.",
      "Restore the default and remove the specific route. The first hop for 198.51.100.7 becomes .1. Explain why this does not prove end-to-end delivery."
    ],
    "memoryLadder": [
      "What does /0 match?",
      "When does a connected route avoid a router?",
      "What IP does ARP resolve for an off-link destination?",
      "Which destination field survives ordinary routing without translation?"
    ],
    "checks": [
      {
        "q": "A host has matching /24 and /0 routes in this table. Which wins?",
        "options": [
          "The /24",
          "The /0",
          "Both always carry copies"
        ],
        "answer": 0,
        "optionExplanations": [
          "It fixes 24 destination bits.",
          "A default is the least specific route.",
          "This lookup selects one route."
        ],
        "explanation": "The longer matching prefix describes a more specific set of destinations."
      },
      {
        "q": "What is the destination MAC of the first frame to an off-link server via router R?",
        "options": [
          "The remote server’s MAC",
          "The sender’s own MAC",
          "R’s local interface MAC"
        ],
        "answer": 2,
        "optionExplanations": [
          "The server is beyond the local link.",
          "That is the frame’s source.",
          "R receives and forwards the packet."
        ],
        "explanation": "Ethernet delivery reaches the local router first."
      }
    ],
    "sources": [
      [
        "RFC 1122 · Local and remote routing decisions",
        "https://www.rfc-editor.org/rfc/rfc1122"
      ],
      [
        "RFC 826 · Ethernet address resolution",
        "https://www.rfc-editor.org/rfc/rfc826"
      ]
    ],
    "reasoningSteps": [
      "Write the three candidate routes under each destination and cross out prefixes that do not match.",
      "Which destinations use a router even though that router itself sits on the local Ethernet segment?",
      "If the gateway at .2 stops responding, what evidence would distinguish a correct route choice from successful delivery?"
    ]
  },
  "software-v08-deep-dive-python-dictionaries": {
    "question": "Your program read five labels. Why does its dictionary have only three entries?",
    "objectives": [
      "Trace repeated assignments to a dictionary key.",
      "Use get with a default to count occurrences without losing earlier counts."
    ],
    "prerequisite": "Recognize a variable assignment and a loop over a list of strings.",
    "explanation": "A Python dictionary associates each distinct key with one current value. Assigning to an existing key updates that entry. The dictionary’s length therefore counts keys even when the program has performed many more writes.\n\nA key must be hashable. Strings make convenient labels. A mutable list cannot serve directly as a key, although a list can be a value. For a composite key such as a pair of strings, a tuple of those strings works.\n\nTo count events, read the previous count before writing its replacement. The expression counts.get(label, 0) supplies zero for a missing key without inserting it. Assigning counts[label] = counts.get(label, 0) + 1 then records the increment.",
    "why": "A dictionary can summarize repeated equipment readings or accumulate category counts with one entry per label.",
    "example": "Process ['A', 'B', 'A', 'C', 'A'] from an empty dictionary. The A count progresses from 1 to 2 to 3. The final mapping is {'A': 3, 'B': 1, 'C': 1}. Its length is 3 and the values sum to 5.",
    "misconception": "Setting counts[label] = 1 on every iteration tracks presence but loses the frequency of repeated labels.",
    "labPlan": [
      "Trace counts for red, blue, red and red using a row after each assignment.",
      "Check for red 3 and blue 1. Confirm that the values sum to four.",
      "Read counts.get('green', 0) without assigning. Verify that length remains two.",
      "Replace every increment with assignment to 1. The sum falls to two. Explain what the new mapping measures."
    ],
    "memoryLadder": [
      "What does len return for a dictionary?",
      "What happens on a second assignment to an existing key?",
      "Why does get allow a first occurrence to start at one?",
      "What would distinguish a count table from a membership table?"
    ],
    "checks": [
      {
        "q": "Starting with d = {'x': 4}, execute d['x'] = 7. What is len(d)?",
        "options": [
          "0",
          "1",
          "2"
        ],
        "answer": 1,
        "optionExplanations": [
          "The key remains present.",
          "There is still only one key.",
          "A repeated assignment does not add a second x."
        ],
        "explanation": "The value changed under one existing key."
      },
      {
        "q": "Which expression reads a missing label as zero without adding it to d?",
        "options": [
          "d['new']",
          "d.setdefault('new', 0)",
          "d.get('new', 0)"
        ],
        "answer": 2,
        "optionExplanations": [
          "An absent key raises KeyError in a regular dict.",
          "This inserts the absent key.",
          "The default is returned without insertion."
        ],
        "explanation": "get can supply a default without mutating the mapping."
      }
    ],
    "sources": [
      [
        "Python · Mapping types and dictionary methods",
        "https://docs.python.org/3/library/stdtypes.html"
      ]
    ],
    "reasoningSteps": [
      "Put one tally beside a label every time it arrives.",
      "After each prefix of the input, compare the tally total with the number of labels processed so far.",
      "If you move all three A labels to the end, which properties of the dictionary might change even if the counts agree?"
    ]
  },
  "software-v08-deep-dive-python-sets": {
    "question": "How can you find everyone who registered but never checked in, even when the scanner recorded duplicates?",
    "objectives": [
      "Select the correct set operation for overlap and missing members.",
      "Explain which information disappears when a list becomes a set."
    ],
    "prerequisite": "Know how to compare two lists of names or identifiers.",
    "explanation": "A Python set stores distinct hashable elements. Converting a sequence of identifiers into a set collapses duplicate values. It also gives up any guarantee of the original sequence order. Keep the original list if you need timestamps or frequency.\n\nFor sets R and C, R & C gives their intersection, the members present in both. R | C gives their union. R − C, written R - C in Python, keeps members of R absent from C. Reversing the operands asks a different question.\n\nThe symmetric difference R ^ C collects members appearing on exactly one side. It flags disagreements in either direction but loses which side each item came from unless you compare again. Use sorted(result) for a predictable display of comparable string identifiers.",
    "why": "Separating missing check-ins from unregistered arrivals directs each group to the right follow-up.",
    "example": "Registrations R contain 1, 2 and 3. The scan history is 2, 2, 3, 4. After conversion the check-in set C contains 2, 3 and 4. The registered no-show is 1, the unexpected arrival is 4 and the overlap contains 2 and 3.",
    "misconception": "Two scans for B create one set member. A set cannot tell whether that person scanned once or twice.",
    "labPlan": [
      "Record registrations 1, 2, 3, 4 and scans 2, 2, 4, 5.",
      "Write both as sets. The scan set has three elements from four events.",
      "Calculate R - C and C - R. Expect {1, 3} and {5}. Verify the intersection is {2, 4}.",
      "Append another 5 to the scans. Recompute all three sets, then identify the count that changed only in the original list."
    ],
    "memoryLadder": [
      "Which collection keeps duplicate scans?",
      "What does intersection mean here?",
      "Which direction gives registered no-shows?",
      "Why would a discrepancy report need more than the symmetric difference?"
    ],
    "checks": [
      {
        "q": "R is {1, 2, 3} and C is {2, 4}. Which result lists registrations without scans?",
        "options": [
          "{1, 3}",
          "{4}",
          "{1, 3, 4}"
        ],
        "answer": 0,
        "optionExplanations": [
          "Both belong to R alone.",
          "That is C - R.",
          "That includes discrepancies in both directions."
        ],
        "explanation": "Remove every scanned member from the registration set."
      },
      {
        "q": "You need the number of scans for each visitor. Which input should you preserve?",
        "options": [
          "Only the union",
          "The original scan sequence",
          "The sorted set of scanned IDs"
        ],
        "answer": 1,
        "optionExplanations": [
          "It retains each identifier once.",
          "It retains the events that can be counted.",
          "Sorting cannot recover collapsed duplicates."
        ],
        "explanation": "Frequency depends on repeated events."
      }
    ],
    "sources": [
      [
        "Python · Set types and operations",
        "https://docs.python.org/3/library/stdtypes.html"
      ]
    ],
    "reasoningSteps": [
      "Pair each registration with at most one matching scanner identifier.",
      "Which member of the scan history is left over solely because a visitor scanned twice?",
      "Separate that case from an unregistered arrival, then check whether removing the duplicate changes either group’s membership."
    ]
  },
  "software-v08-deep-dive-python-finally-clause": {
    "question": "When a Python function returns from inside try, what happens to its cleanup code?",
    "objectives": [
      "Predict the order of try, except, else and finally.",
      "Explain how cleanup can accidentally hide an exception."
    ],
    "prerequisite": "Know that return exits a function and an exception can interrupt normal control flow.",
    "explanation": "A try block contains an operation that may fail. A matching except block handles a particular error. An optional else block runs when execution flows normally through try without an exception or early exit. Keep the protected operation small so the handler catches the errors you intend.\n\nDuring ordinary Python control flow, finally runs as execution leaves the statement. It runs on success, after a handled exception, while an unhandled exception propagates and before a pending return reaches the caller. An abrupt process termination can prevent that cleanup.\n\nIf finally finishes normally, Python resumes the pending outcome. A return in finally can replace an earlier return or suppress a pending exception. Reserve finally for cleanup and keep decisions about success in the main code. For resources with a context manager, a with block can express the lifetime directly.",
    "why": "An importer that reports success after a parsing failure can leave the next stage working with incomplete data.",
    "example": "Suppose try converts text to an integer, except ValueError records 'invalid', else records 'accepted' and finally records 'closed'. Input '8' yields accepted then closed. Input 'x' yields invalid then closed. An unrelated TypeError runs closed and propagates.",
    "misconception": "Running finally means control reached cleanup. It does not imply an earlier exception was handled or the operation succeeded.",
    "labPlan": [
      "Draw event columns for conversion, handler, else, cleanup and caller.",
      "Trace int('6'). Mark success, else and cleanup. Skip the handler.",
      "Trace int('six'). Mark ValueError, its handler and cleanup. Skip else.",
      "Trace int(None) with only a ValueError handler. Mark cleanup followed by a TypeError reaching the caller. Explain why a return in cleanup would hide this evidence."
    ],
    "memoryLadder": [
      "Which clause handles a named exception?",
      "What must happen for else to run?",
      "What happens before a return inside try reaches the caller?",
      "How could a return in finally conceal a failure?"
    ],
    "checks": [
      {
        "q": "try raises a handled ValueError. Which path follows?",
        "options": [
          "else then finally",
          "except only",
          "except then finally"
        ],
        "answer": 2,
        "optionExplanations": [
          "The try block failed.",
          "A handled failure still reaches cleanup.",
          "The handler completes before cleanup."
        ],
        "explanation": "The matching handler runs and cleanup follows. The success-only clause is skipped."
      },
      {
        "q": "A function prepares to return 9 from try. Its finally only logs a message successfully. What reaches the caller?",
        "options": [
          "9 after the message",
          "9 before the message",
          "None because finally has no return"
        ],
        "answer": 0,
        "optionExplanations": [
          "The log runs before control returns.",
          "Python completes finally first.",
          "An ordinary fall-through preserves the original value."
        ],
        "explanation": "Ordinary cleanup preserves the pending return."
      }
    ],
    "sources": [
      [
        "Python · Errors, exceptions and cleanup actions",
        "https://docs.python.org/3/tutorial/errors.html"
      ]
    ],
    "reasoningSteps": [
      "Draw a timeline for each input and mark the instant conversion finishes or fails.",
      "Could two runs end with the same log entry but leave the caller in different states?",
      "Which observation just outside the function would tell those runs apart?"
    ]
  },
  "software-v08-deep-dive-git-branch": {
    "question": "Two Git branches point at the same commit. What changes when you commit on just one?",
    "objectives": [
      "Draw local branch references before and after a commit.",
      "Use HEAD to predict which branch advances."
    ],
    "prerequisite": "Understand that a Git commit records a project snapshot and usually links to its parent.",
    "explanation": "A local branch is a movable name for a commit. Creating a second branch at the current commit adds another reference to the same history. Git need not duplicate all previous snapshots.\n\nIn ordinary attached use, HEAD refers to the current branch. Creating a branch with git branch draft leaves HEAD where it was. Switching to draft changes which branch a new commit advances. Creating a branch and switching to it are distinct operations.\n\nEach new ordinary commit records its parent. If two branches advance independently from the same starting point, their histories diverge but retain a common ancestor. This makes it possible to compare the two lines of work or integrate them later.",
    "why": "A precise reference diagram explains where a change went when a teammate cannot see it on the expected branch.",
    "example": "Begin with main at A. Create draft at A and switch to it. Commit B. Now draft points to B and main to A. Switch to main and commit C. B and C both have parent A. Neither new commit is an ancestor of the other.",
    "misconception": "Creating a branch with git branch does not automatically select it. Checking the current branch before committing prevents a common placement error.",
    "labPlan": [
      "Draw commit A and attach labels main and draft. Put HEAD on main.",
      "Move HEAD to draft and draw B with parent A. Move only the draft label to B.",
      "Switch to main and create C. Verify that C’s parent is A and draft still labels B.",
      "Return to the initial drawing. Create draft but omit the switch before B. Determine why main now advances instead."
    ],
    "memoryLadder": [
      "What does a local branch name reference?",
      "What does attached HEAD identify?",
      "Which branch advances after a normal commit?",
      "What makes two tips divergent rather than one ahead of the other?"
    ],
    "checks": [
      {
        "q": "While on main at A, run git branch draft and then commit B without switching. Where is draft?",
        "options": [
          "At B",
          "At A",
          "Deleted"
        ],
        "answer": 1,
        "optionExplanations": [
          "Only the current branch advances.",
          "The new name stays on its starting commit.",
          "Committing on another branch does not remove it."
        ],
        "explanation": "Creation alone did not change the active branch."
      },
      {
        "q": "B and C each have the same sole parent A. Which statement is true?",
        "options": [
          "B must be the parent of C.",
          "C automatically contains B’s changes.",
          "B and C share ancestor A."
        ],
        "answer": 2,
        "optionExplanations": [
          "C’s only parent is A.",
          "Sibling commits do not automatically integrate each other.",
          "Both parent links point to the same earlier commit."
        ],
        "explanation": "Following parent links from either tip reaches A."
      }
    ],
    "sources": [
      [
        "Pro Git · Branches in a nutshell",
        "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"
      ]
    ],
    "reasoningSteps": [
      "Draw the two new commits on separate cards, leaving the branch labels loose.",
      "Can you reconstruct each parent using only the branch that was selected immediately before the commit?",
      "If you swap the branch labels on your drawing, which facts about the history stay true?"
    ]
  },
  "leadership-v08-deep-dive-toil": {
    "question": "When is a repetitive task worth automating, and when is it worth removing entirely?",
    "objectives": [
      "Classify operational work by repetition, judgment and lasting value.",
      "Estimate the weekly effort saved after accounting for maintenance."
    ],
    "prerequisite": "Be able to convert minutes to hours and multiply task time by frequency.",
    "explanation": "Toil is operational work that keeps today’s service running without making tomorrow’s service easier to run. Strong signs include manual repetition, a predictable procedure and effort that grows in step with the workload. A difficult investigation can be operational yet create lasting knowledge.\n\nMeasure the full cost of the recurring activity. Count how often it occurs, how much active human time it takes and how demand changes with growth. Separate waiting on a machine from time a person must actually spend.\n\nBefore writing automation, ask why the task exists. A report with no readers may be retired after confirming its obligations. For a necessary task, compare the expected effort saved with implementation, upkeep and exception handling. Verify the result after the change.",
    "why": "Eliminating a small recurring interruption across many teams can free more engineering time than optimizing a rare long task.",
    "example": "Thirty manual checks a week take six minutes each, or 180 minutes. Automated checks still need 30 minutes of maintenance and 15 minutes of exception review weekly. Net savings are 135 minutes per week. A nine-hour build breaks even after 540 ÷ 135 = four weeks if demand stays constant.",
    "misconception": "Unpleasant work is not automatically toil. A demanding redesign can permanently eliminate a recurring failure.",
    "labPlan": [
      "List a manual export performed 20 times per week and a one-time redesign. Mark the activity that repeats with demand.",
      "At four minutes per export, record 80 minutes of active work.",
      "Subtract 20 minutes of expected weekly upkeep. A three-hour build needs three weeks to recover its cost.",
      "Halve demand and hold upkeep fixed. Net savings fall to 20 minutes per week. Recalculate the break-even point as nine weeks."
    ],
    "memoryLadder": [
      "What makes recurring work scale with demand?",
      "Which tasks leave a lasting improvement?",
      "What costs remain after automation?",
      "Why might falling demand change which task you tackle first?"
    ],
    "checks": [
      {
        "q": "Which task most clearly fits the definition of toil?",
        "options": [
          "Writing a reusable onboarding tool",
          "Investigating an unfamiliar failure",
          "Copying the same three fields by hand for every account"
        ],
        "answer": 2,
        "optionExplanations": [
          "This creates a lasting capability.",
          "The investigation may require new judgment.",
          "This repetitive work is a candidate for elimination or automation."
        ],
        "explanation": "Predictable manual work repeated for each new account grows with demand."
      },
      {
        "q": "A change saves 100 minutes weekly but needs 25 minutes of upkeep. How long to recover 300 minutes of build effort?",
        "options": [
          "3 weeks",
          "4 weeks",
          "12 weeks"
        ],
        "answer": 1,
        "optionExplanations": [
          "This ignores upkeep.",
          "300 divided by 75 equals four.",
          "That divides by upkeep alone."
        ],
        "explanation": "Net savings are 75 minutes each week."
      }
    ],
    "sources": [
      [
        "Google SRE · Eliminating toil",
        "https://sre.google/sre-book/eliminating-toil/"
      ]
    ],
    "reasoningSteps": [
      "Compare two calendars, one tracking the manual checks and one tracking time spent maintaining automation.",
      "Which weekly costs might grow if check volume doubles and the exception rate stays constant?",
      "Recalculate the break-even week once with fixed maintenance and once with maintenance proportional to volume."
    ]
  },
  "leadership-v08-deep-dive-load-shedding": {
    "question": "When a service cannot finish every request, which work should it decline first?",
    "objectives": [
      "Calculate an admission limit from a capacity estimate and reserve.",
      "Evaluate who bears the cost of rejected or degraded work."
    ],
    "prerequisite": "Understand a rate measured in requests per second and the purpose of a queue.",
    "explanation": "Overload can make requests wait beyond their deadlines. If clients retry while the original work continues, the system may spend capacity on results that no one will use. Load shedding limits admitted work so that accepted requests have a better chance to finish.\n\nA service can reject lower-priority work early or omit optional parts of a response. Choose priorities before a crisis. Determine which user tasks remain useful in a degraded mode and which require a clear failure instead of a partial answer.\n\nA simple admission model uses equal-cost requests, steady rates and a reserve for uncertainty. In production, costs and capacity change. Measure accepted latency, rejected requests by class, retries and actual user outcomes. Check whether any group is continually excluded.",
    "why": "Preserving checkout while deferring recommendations can keep an essential task available during a traffic burst.",
    "example": "A service can finish 120 equal-cost requests per second and reserves 20. Its admission limit is 100. With 70 essential and 55 optional requests per second, it can accept all 70 essential and 30 optional. The remaining 25 optional requests need a defined response.",
    "misconception": "A larger waiting room cannot create more processing capacity. It can turn prompt refusals into missed deadlines.",
    "labPlan": [
      "Draw 90 admission slots per second. Allocate 65 to essential work and accept 25 of 40 optional requests.",
      "Mark the 15 rejected requests as user-visible outcomes in your report.",
      "Raise essential demand to 95. Even after declining all optional work, five essential requests exceed the limit. Write a fair rule for this case.",
      "Assume every rejection returns immediately as another request. Show why offered traffic rises and specify how you would monitor retries."
    ],
    "memoryLadder": [
      "Why reject work before an expensive operation?",
      "How does a degraded response differ from a rejection?",
      "Who bears the cost of your priority rule?",
      "Why can a low latency among accepted requests conceal poor service?"
    ],
    "checks": [
      {
        "q": "An admission limit is 80 requests per second. There are 50 essential and 45 optional requests. How many optional requests fit after essential work?",
        "options": [
          "30",
          "45",
          "15"
        ],
        "answer": 0,
        "optionExplanations": [
          "Thirty optional requests fit.",
          "Accepting all would exceed the limit by 15.",
          "This is the number declined."
        ],
        "explanation": "The remaining slots are 80 − 50."
      },
      {
        "q": "Accepted latency improves while half of requests are rejected. Which conclusion is supported?",
        "options": [
          "The service recovered for everyone.",
          "Capacity doubled.",
          "We need rejection and user-success rates to judge recovery."
        ],
        "answer": 2,
        "optionExplanations": [
          "Rejected users are missing from that latency figure.",
          "Faster accepted work does not measure total capacity.",
          "Those measures account for people who never received a normal response."
        ],
        "explanation": "Only the accepted population is known to be faster."
      }
    ],
    "sources": [
      [
        "Google SRE · Handling overload",
        "https://sre.google/sre-book/handling-overload/"
      ],
      [
        "Google SRE · Addressing cascading failures",
        "https://sre.google/sre-book/addressing-cascading-failures/"
      ]
    ],
    "reasoningSteps": [
      "Draw one row for available work slots and another for incoming requests.",
      "Which slots must remain empty to preserve the stated reserve?",
      "If optional requests cost twice as much as essential ones, what unit would preserve the intended reserve?"
    ]
  },
  "leadership-v08-deep-dive-business-impact-analysis": {
    "question": "Which system should return first when a deadline depends on several services?",
    "objectives": [
      "Map a time-sensitive business process to its required resources.",
      "Work backward from a disruption limit to calculate the latest viable start."
    ],
    "prerequisite": "Read times on a clock and distinguish a service from the work it supports.",
    "explanation": "A business impact analysis starts with an activity people need to complete. Ask the process owner how consequences change after fifteen minutes, two hours or a day. A disruption that seems tolerable in the morning may become critical near a cutoff.\n\nTrace the people, records, applications, facilities and external suppliers that the activity needs. Mark which dependencies must be ready first and which can be restored in parallel. Include manual alternatives and the volume they can actually handle.\n\nWork backward from the point when consequences become unacceptable. Reserve time to validate restored data and complete the business task. A recovery target describes what the organization needs. Rehearsals provide evidence about whether current resources can meet it.",
    "why": "A quiet identity service may deserve earlier recovery than a busy dashboard when every time-critical application depends on sign-in.",
    "example": "Dispatch must finish by 16:00. Staff need 20 minutes to validate and release orders. The application needs 25 minutes after identity is available, and restoring identity takes 15 minutes. With no overlap or buffer, start identity by 15:00, application by 15:15 and validation by 15:40.",
    "misconception": "Ranking servers by their number of users misses dependencies, deadlines and differences in the impact of delayed work.",
    "labPlan": [
      "Set a fictional shipping cutoff at 11:00. Allocate 10 minutes to reconciliation, 20 to application recovery and 15 to identity recovery in that order backward.",
      "Mark latest starts at 10:50, 10:30 and 10:15 respectively.",
      "Add a required ten-minute contingency buffer. Move the first start to 10:05.",
      "A manual desk can process six of twenty pending orders before cutoff. Calculate the shortfall and ask the process owner which orders take priority."
    ],
    "memoryLadder": [
      "Whose input establishes the consequence of a missed deadline?",
      "What can make a shared dependency urgent?",
      "How does validation consume the available recovery window?",
      "Which evidence distinguishes a target from demonstrated capability?"
    ],
    "checks": [
      {
        "q": "An activity must finish by 14:00. It needs 15 minutes after its application returns. The application takes 30 minutes to restore. What is the latest start with no buffer?",
        "options": [
          "13:30",
          "13:15",
          "13:45"
        ],
        "answer": 1,
        "optionExplanations": [
          "This leaves no time for the activity.",
          "Forty-five minutes are required.",
          "This is when the restored application must be ready."
        ],
        "explanation": "Both sequential intervals must fit before the cutoff."
      },
      {
        "q": "What most directly tests whether the proposed recovery sequence can meet the business need?",
        "options": [
          "A timed exercise including dependency recovery and user validation",
          "A list of server names",
          "An untested target in a planning document"
        ],
        "answer": 0,
        "optionExplanations": [
          "This tests both technology and the dependent activity.",
          "It supplies no duration or completion evidence.",
          "A target records a requirement."
        ],
        "explanation": "Time a representative rehearsal through successful task completion."
      }
    ],
    "sources": [
      [
        "NIST SP 800-34 Rev. 1 · Contingency planning and business impact analysis",
        "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      ]
    ],
    "reasoningSteps": [
      "Put the dispatch deadline at the right edge of a timeline.",
      "Which task has to finish before application recovery can start, and which must wait for the application?",
      "If identity recovery slips five minutes, where could the team absorb the delay with every later task still taking its full duration?"
    ]
  },
  "leadership-v08-deep-dive-monitoring-symptoms": {
    "question": "Is a busy processor enough reason to wake the on-call engineer?",
    "objectives": [
      "Distinguish a user-visible symptom from a suspected internal cause.",
      "Calculate a failure fraction and identify a misleading aggregate."
    ],
    "prerequisite": "Know how to convert a ratio to a percentage.",
    "explanation": "A symptom describes a service outcome, such as a failed search or a slow save. A possible cause explains why it happened, such as a congested database. The same symptom can have several causes. A busy component can also be doing useful work with no user impact.\n\nTrack latency, traffic, errors and saturation together. Measure latency for successes separately when failures return quickly. Consider both total traffic and the affected subset. A small regional outage can disappear inside a large global average.\n\nA useful page calls for timely action. Specify the user task, measurement window, affected population and response. Keep internal diagnostic metrics available for investigation. Some leading indicators, such as rapidly vanishing capacity with a clear intervention, can also justify action before users are affected.",
    "why": "An alert that names the failing task can direct responders to user impact even when the suspected cause turns out to be unrelated.",
    "example": "One region has 50 failed saves among 100 attempts. Another has 9,900 successful attempts. The combined failure rate is 50 ÷ 10,000 = 0.5%. The first region experiences 50%. Both figures are correct but answer different questions.",
    "misconception": "A faster average response can accompany more failures if requests begin failing immediately. Inspect successful latency and error rate together.",
    "labPlan": [
      "Assume 90 successful requests take 200 ms each and 10 failures take 10 ms each. Calculate the mean of 181 ms.",
      "Increase fast failures to 40 while retaining 100 total requests. Verify the new mean is 124 ms.",
      "Compare success rates of 90% and 60%. Explain the apparently improved latency.",
      "Draft an alert naming the task, failure fraction and window. List a diagnostic metric to inspect without claiming it caused the failures."
    ],
    "memoryLadder": [
      "What does a user-visible symptom describe?",
      "Which four signals show service behavior and resource pressure?",
      "Why separate successful and failed request latencies?",
      "What might a global rate hide?"
    ],
    "checks": [
      {
        "q": "Which observation most directly measures the experience of people saving work?",
        "options": [
          "Database CPU reached 85%.",
          "The worker count increased.",
          "One in five saves failed."
        ],
        "answer": 2,
        "optionExplanations": [
          "Utilization is a potential explanatory signal.",
          "Capacity changes need outcome evidence.",
          "This measures the result of the task itself."
        ],
        "explanation": "A failed task is a direct outcome at the user boundary."
      },
      {
        "q": "Average latency falls as immediate errors increase. What should you compare next?",
        "options": [
          "Only overall latency again",
          "Successful latency alongside the failure fraction",
          "Only the fastest request"
        ],
        "answer": 1,
        "optionExplanations": [
          "The same aggregation still mixes both populations.",
          "This shows both speed and task success.",
          "One fast event cannot describe the affected population."
        ],
        "explanation": "Separate the two outcomes to avoid hiding failure behind speed."
      }
    ],
    "sources": [
      [
        "Google SRE · Monitoring distributed systems",
        "https://sre.google/sre-book/monitoring-distributed-systems/"
      ]
    ],
    "reasoningSteps": [
      "Write the two regional rates with their original numerators and denominators.",
      "What traffic distribution would an unweighted average of those percentages assume?",
      "If the healthy region’s traffic doubles with failures fixed, which apparent improvement would affected users never experience?"
    ]
  },
  "cyber-v08-deep-dive-authentication-factor": {
    "question": "A sign-in screen asks for a password and a second secret number. How many kinds of evidence does that provide?",
    "objectives": [
      "Classify authentication evidence as knowledge, possession or inherence.",
      "Explain why counting prompts cannot establish the number of factors."
    ],
    "prerequisite": "Understand that an account name identifies a claimed user and that credentials support the claim.",
    "explanation": "An authentication factor is a kind of evidence. A memorized secret is something a person knows. Demonstrated control of a registered authenticator is something a person has. A biometric characteristic such as a fingerprint is something a person is.\n\nTwo independent passwords still draw on knowledge alone. In contrast, a device that requires local activation with a PIN and then demonstrates control of its registered credential can combine knowledge and possession. The number of screens can be smaller than the number of factors.\n\nAsk what a particular sign-in actually verifies. Under NIST digital identity guidance, biometric comparison is used with a physical authenticator as part of multifactor authentication. A fingerprint image by itself does not meet that requirement. Factor diversity also leaves other questions, such as how the service handles recovery.",
    "why": "A design review can catch a misleading two-step sign-in claim before the team relies on it as a second kind of evidence.",
    "example": "An account name, password and second memorized code provide an identifier and two knowledge checks. A password plus proof of control of a registered physical authenticator provides two categories. Both workflows can involve several screens.",
    "misconception": "Typing digits does not reveal the factor category. A memorized PIN and a changing code produced by a registered device represent different evidence.",
    "labPlan": [
      "Use fictional labels only. Make columns for identifier, knowledge, possession and inherence.",
      "Place a username, memorized PIN, proof of control of a registered device and fingerprint comparison in the four columns.",
      "Pair two memorized secrets and count the distinct factor categories. Compare the result with a secret plus proof of device control.",
      "Sketch one registered authenticator requiring a local PIN. Explain which two checks must actually occur before claiming two factors."
    ],
    "memoryLadder": [
      "What does an account name establish by itself?",
      "Which category includes a memorized secret?",
      "How can one authenticator involve two factors?",
      "Why is the number of screens weak evidence of factor diversity?"
    ],
    "checks": [
      {
        "q": "A user provides two different memorized passwords. How many factor categories are represented?",
        "options": [
          "Zero",
          "One",
          "Two"
        ],
        "answer": 1,
        "optionExplanations": [
          "A verified memorized password does supply knowledge evidence.",
          "Both checks are from the same category.",
          "Different secret values do not create a new category."
        ],
        "explanation": "Both secrets rely on knowledge."
      },
      {
        "q": "Which pair combines knowledge with possession?",
        "options": [
          "Username and PIN",
          "Password and another memorized phrase",
          "Password and demonstrated control of a registered security device"
        ],
        "answer": 2,
        "optionExplanations": [
          "A username is an identifier.",
          "Both rely on knowledge.",
          "The two pieces of evidence come from different categories."
        ],
        "explanation": "The first item is remembered and the second requires control of a registered authenticator."
      }
    ],
    "sources": [
      [
        "NIST SP 800-63B-4 · Authentication and authenticator management",
        "https://pages.nist.gov/800-63-4/sp800-63b.html"
      ]
    ],
    "reasoningSteps": [
      "Label each prompt with the evidence the service actually checks.",
      "Would the same digits mean the same thing if one code were memorized and another came from a registered device?",
      "What would you need to know about the device before classifying that second workflow?"
    ]
  },
  "cyber-v08-deep-dive-csf-govern-function": {
    "question": "A supplier needs access to shared records. Who can accept the remaining risk, and when must they revisit that decision?",
    "objectives": [
      "Distinguish a policy and accountability decision from its technical implementation.",
      "Draft an exception record with decision authority, scope and a review trigger."
    ],
    "prerequisite": "Know that a safeguard can reduce risk without eliminating every possible consequence.",
    "explanation": "The Govern function of the NIST Cybersecurity Framework (CSF) 2.0 concerns how an organization directs and oversees cybersecurity risk. Begin with the work the organization needs to support, the obligations it has and the outcomes it considers unacceptable.\n\nDefine who can make decisions within those limits. A service owner may describe the business need, a technical team may implement restrictions and an authorized risk owner may decide whether a remaining exposure fits policy. The organization determines the actual roles.\n\nOversight connects the rule to evidence. Record the decision, reasoning and conditions that would require reconsideration. Review whether exceptions remain justified when a supplier’s work changes or the original deadline passes. A useful policy makes the next decision easier to trace.",
    "why": "Clear authority prevents a technical team from silently accepting a business risk while carrying out an access request.",
    "example": "A department permits a supplier to read selected shipment totals for 14 days. Its policy reserves exceptions for a named director. On day 9 the supplier requests access to individual records. That scope change goes back for review even though five days remain.",
    "misconception": "Starting a review does not itself authorize an exception. The decision must follow the organization’s defined authority and limits.",
    "labPlan": [
      "Create a fictional rule for temporary supplier access. Name an approver, permitted purpose and maximum duration.",
      "Write a request for ten days of summary access. Identify who assesses the need and who implements the decision.",
      "Add a request for an extra week and a new class of records. Highlight both changes requiring review under your rule.",
      "Design an oversight check. For example, examine whether all expired grants have evidence of removal, then assign responsibility for investigating gaps."
    ],
    "memoryLadder": [
      "What question does a risk limit help answer?",
      "How can the implementer and decision owner differ?",
      "Which supplier changes should reopen a decision?",
      "What evidence would demonstrate that the policy is being followed?"
    ],
    "checks": [
      {
        "q": "Which activity most directly supports Govern?",
        "options": [
          "Define who may accept a supplier exception and set review rules.",
          "Enumerate the systems used by the supplier.",
          "Apply an approved read-only role."
        ],
        "answer": 0,
        "optionExplanations": [
          "This determines decision authority and oversight.",
          "That contributes to understanding assets and dependencies.",
          "That implements a safeguard."
        ],
        "explanation": "Govern makes authority and expectations explicit across the organization."
      },
      {
        "q": "A supplier asks for a new category of data within an existing time window. What should happen under the example policy?",
        "options": [
          "Permit it because time remains.",
          "Return the scope change to the authorized reviewer.",
          "Treat the request itself as acceptance of the risk."
        ],
        "answer": 1,
        "optionExplanations": [
          "A valid date does not expand the approved scope.",
          "The new request exceeds the original decision.",
          "Asking for access confers no decision authority."
        ],
        "explanation": "The authorized purpose and scope matter throughout the approval period."
      }
    ],
    "sources": [
      [
        "NIST · Cybersecurity Framework 2.0",
        "https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20"
      ],
      [
        "NIST · Framework functions and changes in version 2.0",
        "https://www.nist.gov/cyberframework/faqs"
      ]
    ],
    "reasoningSteps": [
      "Underline the approved data fields and circle the date limit in the supplier agreement.",
      "Which of those boundaries changes on day nine?",
      "If the director approves the extra fields, what must the record say to prevent an accidental extension of the original end date?"
    ]
  },
  "cyber-v08-deep-dive-csf-identify-function": {
    "question": "Your equipment inventory is complete. What else must you learn to understand the risk to a service?",
    "objectives": [
      "Map assets, data and dependencies to a business outcome.",
      "Write a risk statement that separates observed conditions from uncertain assumptions."
    ],
    "prerequisite": "Know that a service can rely on people, software, data and outside providers.",
    "explanation": "The Identify function of NIST CSF 2.0 develops an understanding of current cybersecurity risk. An inventory helps establish scope. Connect each relevant asset to the work it supports and identify its owner so that changes can be verified.\n\nTrace dependencies and data flows. Two seemingly independent applications may use the same identity provider or receive data from one shared supplier. An overlooked dependency can change the impact of a disruption even if the equipment count stays constant.\n\nDescribe a plausible event, the condition that would let it affect the service and the consequence for users. Separate what has been observed from what still needs evidence. Findings from exercises and reviews can reveal improvements or assumptions to revisit.",
    "why": "A dependency map helps teams prioritize risks that affect several essential services through a single shared component.",
    "example": "A booking portal and a dispatch dashboard each have independent hosting. Both use the same sign-in provider. A review confirms that new sessions require it. A provider outage could block both groups from starting work. The effect on existing sessions remains unknown until tested.",
    "misconception": "Owning two copies of an application does not establish independent operation if both depend on the same outside service.",
    "labPlan": [
      "Draw two fictional services and link each to its host, owner and sign-in provider.",
      "Circle dependencies used by both. Mark which links came from records and which are assumptions.",
      "Remove the shared sign-in provider on paper. Trace effects on new users, then list missing facts about existing sessions.",
      "Give one owner a verification task. Revise the map after learning that only one service can continue existing sessions without the provider."
    ],
    "memoryLadder": [
      "What does an asset inventory establish?",
      "What dependency can connect otherwise independent systems?",
      "How would you state the impact on new users without overstating the effect on current users?",
      "Which evidence would change your risk assessment?"
    ],
    "checks": [
      {
        "q": "Which addition makes a list of application names more useful for identifying shared risk?",
        "options": [
          "Alphabetical sorting",
          "A total count of applications in each department",
          "A map of providers, data flows and owners"
        ],
        "answer": 2,
        "optionExplanations": [
          "It aids retrieval but adds no dependency information.",
          "Department totals hide the services those applications share.",
          "The map connects each service to relevant dependencies."
        ],
        "explanation": "Dependency relationships reveal where one disruption can affect multiple services."
      },
      {
        "q": "Evidence shows that new logins require a supplier. Existing sessions were never tested. What should the assessment say?",
        "options": [
          "New logins depend on the supplier. Existing session behavior needs verification.",
          "Every current session must fail immediately.",
          "No risk exists until an outage occurs."
        ],
        "answer": 0,
        "optionExplanations": [
          "This separates evidence from uncertainty.",
          "That extends the claim beyond the observation.",
          "Dependencies can reveal a potential impact before a disruption."
        ],
        "explanation": "State the supported consequence and keep the uncovered condition open."
      }
    ],
    "sources": [
      [
        "NIST · Cybersecurity Framework 2.0",
        "https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20"
      ],
      [
        "NIST · Framework functions and changes in version 2.0",
        "https://www.nist.gov/cyberframework/faqs"
      ]
    ],
    "reasoningSteps": [
      "Trace a new dispatcher and an already signed-in dispatcher through the same service diagram.",
      "Where is dependence on the sign-in provider confirmed for each path?",
      "What might happen when a session needs renewal halfway through the outage?"
    ]
  },
  "cyber-v08-deep-dive-csf-protect-function": {
    "question": "How would you demonstrate that a safeguard protects student work while still letting instructors do their jobs?",
    "objectives": [
      "Connect a specific risk to a preventive safeguard and its intended outcome.",
      "Design paired checks for permitted and prohibited actions using fictional data."
    ],
    "prerequisite": "Understand the difference between reading an existing record and changing it.",
    "explanation": "The Protect function of NIST CSF 2.0 covers safeguards that manage cybersecurity risk. Start from a concrete concern. For a shared assessment system, one concern is that someone outside the assigned teaching team might change a submitted score.\n\nChoose safeguards that address the concern at the right point. A role tied to the assigned course can limit editing. Staff training can explain how to request a correction, and controlled versions of important records can help preserve data. Each control needs an owner and a way to check whether it works.\n\nVerify useful access as well as restrictions. If everyone is blocked, unauthorized edits may stop while legitimate work also fails. A paired test checks both sides of the rule. Recheck after changes to assignments or permissions and note the limits of the evidence.",
    "why": "A role named ‘instructor’ gives little assurance on its own. Observed outcomes show whether the role is restricted to the assigned course.",
    "example": "A paper policy lets instructors edit their own courses, while readers can view published scores only. Assign Dana to course A. The expected edits are allowed in A and denied in B. After a transfer to B, the expected decisions reverse.",
    "misconception": "A written rule describes the desired result. Testing a permitted and an excluded case provides evidence about an implementation within that scope.",
    "labPlan": [
      "Make a fictional matrix with two instructors, two courses and one reader. Assign each instructor one course.",
      "Mark the six possible edit decisions. Under the sample rule only the two assigned instructor-course pairs qualify.",
      "Give both instructors edit rights to both courses on paper. Count two new unauthorized outcomes even though all required edits still work.",
      "Restore the original rule, remove one assignment and update the expected matrix. State which decisions must change and which must stay the same."
    ],
    "memoryLadder": [
      "What risk does the assigned-course restriction address?",
      "Why test an allowed action alongside a denied action?",
      "How might a role change invalidate yesterday’s checks?",
      "What does a passing two-course example leave untested?"
    ],
    "checks": [
      {
        "q": "Which activity implements a Protect safeguard for a course system?",
        "options": [
          "List every course in a spreadsheet.",
          "Restrict grade editing to instructors assigned to that course.",
          "Name the person who approves exceptions."
        ],
        "answer": 1,
        "optionExplanations": [
          "An inventory helps establish scope.",
          "This directly controls the action of concern.",
          "This sets a governance responsibility."
        ],
        "explanation": "A course-scoped permission limits changes to the intended records."
      },
      {
        "q": "All attempts to edit a practice course are denied, including the assigned instructor’s. What has the check shown?",
        "options": [
          "The intended policy works completely.",
          "All restrictions should be removed.",
          "The denied case passes, but the permitted case fails."
        ],
        "answer": 2,
        "optionExplanations": [
          "An authorized action failed.",
          "Unrestricted access would violate the other part of the requirement.",
          "The two outcomes expose an overly restrictive implementation."
        ],
        "explanation": "The safeguard must preserve the authorized workflow while excluding other actors."
      }
    ],
    "sources": [
      [
        "NIST · Cybersecurity Framework 2.0",
        "https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20"
      ],
      [
        "NIST · Framework functions and changes in version 2.0",
        "https://www.nist.gov/cyberframework/faqs"
      ],
      [
        "OWASP · Authorization testing and enforcement",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      ]
    ],
    "reasoningSteps": [
      "Write Dana’s edit decisions as a pair ordered by course A then course B.",
      "Would counting only the number of allowed edits detect a missed transfer?",
      "Which checks would distinguish a stale assignment from a new grant added without removing the old one?"
    ]
  }
};
window.LearnVideos = {
  "cloud-linux-processes": {
    "youtubeId": "lP7xoqkqDZQ",
    "title": "Linux Sysadmin Basics -- 6.1 Process Signals",
    "channel": "tutoriaLinux"
  },
  "cloud-dns-resolution": {
    "youtubeId": "mpQZVYPuDGU",
    "title": "How a DNS Server (Domain Name System) works.",
    "channel": "PowerCert Animated Videos"
  },
  "math-derivatives": {
    "youtubeId": "9vKqVkMQHKk",
    "title": "The paradox of the derivative | Chapter 2, Essence of calculus",
    "channel": "3Blue1Brown"
  },
  "math-integral": {
    "youtubeId": "rfG8ce4nNh0",
    "title": "Integration and the fundamental theorem of calculus | Chapter 8, Essence of calculus",
    "channel": "3Blue1Brown"
  },
  "math-matrices": {
    "youtubeId": "kYB8IZa5AuE",
    "title": "Linear transformations and matrices | Chapter 3, Essence of linear algebra",
    "channel": "3Blue1Brown"
  },
  "math-dot-product": {
    "youtubeId": "LyGKycYT2v0",
    "title": "Dot products and duality | Chapter 9, Essence of linear algebra",
    "channel": "3Blue1Brown"
  },
  "software-sql-joins": {
    "youtubeId": "2HVMiPPuPIM",
    "title": "SQL Joins Tutorial for Beginners - Inner Join, Left Join, Right Join, Full Outer Join",
    "channel": "Joey Blue"
  },
  "physics-kirchhoff": {
    "youtubeId": "Bt6V7D5av9A",
    "title": "Kirchhoff's voltage law | Circuit analysis | Electrical engineering | Khan Academy",
    "channel": "Khan Academy"
  },
  "cloud-k8s-deployments": {
    "youtubeId": "V0n-QEvqrdI",
    "title": "Kubernetes Tutorial For Beginners | What is a Kubernetes Deployment | Deployments vs ReplicaSets",
    "channel": "DevOps Topics"
  },
  "physics-newton": {
    "youtubeId": "EwGGh1dC3kQ",
    "title": "Newton's second law | Physics | Khan Academy",
    "channel": "Khan Academy"
  },
  "physics-torque": {
    "youtubeId": "TQQXpFhACSU",
    "title": "Torque | Physics | Khan Academy",
    "channel": "Khan Academy"
  },
  "software-idempotency": {
    "youtubeId": "6TkTtqTu1zw",
    "title": "Idempotency in API : The Key Concept for Backend Engineers | System Design",
    "channel": "InvolveInInnovation"
  },
  "cloud-observability-signals": {
    "youtubeId": "hLvwoow3XTk",
    "channel": "IBM Technology",
    "title": "OpenTelemetry: Simplifying Hybrid Cloud Monitoring"
  },
  "software-queue": {
    "youtubeId": "ypJwoz_SXTo",
    "title": "WHAT IS QUEUE? | Queue Data Structures | DSA Course | GeeksforGeeks",
    "channel": "GeeksforGeeks"
  },
  "software-transactions": {
    "youtubeId": "AcqtAEzuoj0",
    "title": "Database Transactions (ACID)",
    "channel": "Computer Science Lessons"
  },
  "leadership-incident-command": {
    "youtubeId": "Jma_olvayNY",
    "title": "Leading Cybersecurity Incidents as Incident Commander and Responding to a Cyber Crisis",
    "channel": "Hacker Valley Media"
  },
  "leadership-postmortem": {
    "youtubeId": "qgHWzQ2zcqQ",
    "title": "Postmortem Culture at Google | Ramon Medrano Llamas | Conf42 SRE 2022",
    "channel": "Conf42"
  },
  "leadership-error-budget": {
    "youtubeId": "zmhjJmHD8x4",
    "title": "SREcon15 - Error Budgets and Risks",
    "channel": "USENIX"
  },
  "leadership-v06-queue-growth-under-overload": {
    "youtubeId": "9ZvGq8pdjMg",
    "title": "13 Queuing Theory Explained, arrival rate, service rate, operating xtics, extra employee or machine",
    "channel": "Dr. KOA..."
  },
  "cyber-cia": {
    "youtubeId": "mrMnmxAE6HI",
    "title": "CIA Triad Explained: Confidentiality, Integrity, Availability with Real Examples",
    "channel": "Joseph H.Schuessler"
  },
  "cyber-authn-authz": {
    "youtubeId": "JvJyp68w1e4",
    "title": "Authentication vs Authorization: Logical Access Controls",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting"
  },
  "cyber-least-privilege": {
    "youtubeId": "BAcPSxoPZjs",
    "title": "What is The Principle of Least Privilege?",
    "channel": "CBT Nuggets"
  },
  "cyber-zero-trust": {
    "youtubeId": "rsp9sS9uOBo",
    "title": "Zero Trust Architecture Explained",
    "channel": "Andrew Hoffman"
  },
  "physics-kinematics": {
    "youtubeId": "GtoamALPOP0",
    "title": "Position vs. time graphs | One-dimensional motion | Physics | Khan Academy",
    "channel": "Khan Academy Physics"
  },
  "physics-power": {
    "youtubeId": "RpbxIG5HTf4",
    "title": "Power | Work and energy | Physics | Khan Academy",
    "channel": "khanacademymedicine"
  },
  "math-linear-systems": {
    "youtubeId": "uQhTuRlWMxw",
    "channel": "3Blue1Brown",
    "title": "Inverse matrices, column space and null space | Chapter 7, Essence of linear algebra"
  },
  "advanced-cache-latency": {
    "youtubeId": "SAk-6gVkio0",
    "title": "How CPU Memory & Caches Work - Computerphile",
    "channel": "Computerphile"
  },
  "advanced-pipeline": {
    "youtubeId": "xP0gdY5nP4I",
    "title": "CPU Pipelining: Processing Multiple Instructions at Once",
    "channel": "Troonics"
  },
  "advanced-amdahl": {
    "youtubeId": "2DlRDwHS2oU",
    "title": "L3.21 | Amdahl's law | Overall speedup of system | Amdahl's law example",
    "channel": "Success GATEway"
  },
  "advanced-strong-weak-scaling": {
    "youtubeId": "hOK0IgNf2qI",
    "title": "Scalability of Parallel Systems",
    "channel": "Computing For All"
  },
  "advanced-roofline": {
    "youtubeId": "lx1oEGtZNK8",
    "title": "Introduction to the Roofline Model",
    "channel": "NERSC"
  },
  "advanced-memory-hierarchy": {
    "youtubeId": "AXf_C5qOm8o",
    "title": "Lecture 17. Memory Hierarchy and Caches - Carnegie Mellon - Comp. Arch. 2015 - Onur Mutlu",
    "channel": "Carnegie Mellon Computer Architecture"
  },
  "advanced-simd": {
    "youtubeId": "u6LBmiKkAm8",
    "title": "Single Instruction Multiple Data (SIMD)",
    "channel": "Paderborn Center for Parallel Computing"
  },
  "advanced-write-back": {
    "youtubeId": "uM8K0Z5usu8",
    "title": "Writing to caches",
    "channel": "CompArchIllinois"
  },
  "advanced-memory-bandwidth": {
    "youtubeId": "bw7qqyYyIZg",
    "title": "CPU & GPU Memory Bandwidth explained",
    "channel": "Christopher Dobey"
  },
  "advanced-v05-cache-misses": {
    "youtubeId": "D2N-PLLYTBM",
    "title": "Cache Memory, Placement Policies, Misc cache topics, Computer Architecture Lec 6/16",
    "channel": "Renzym Education"
  },
  "advanced-v07-working-set": {
    "youtubeId": "vYieQy3Zyng",
    "title": "Understanding the Working Set Model in Operating Systems: Memory Management for Beginners",
    "channel": "CodeLucky"
  },
  "math-v06-vector-addition": {
    "youtubeId": "fNk_zzaMoSs",
    "title": "Vectors | Chapter 1, Essence of linear algebra",
    "channel": "3Blue1Brown"
  },
  "math-v06-implicit-differentiation": {
    "youtubeId": "mSVrqKZDRF4",
    "title": "Implicit differentiation | Advanced derivatives | AP Calculus AB | Khan Academy",
    "channel": "Khan Academy"
  },
  "math-v06-radians": {
    "youtubeId": "EnwWxMZVBeg",
    "title": "Introduction to radians | Unit circle definition of trig functions | Trigonometry | Khan Academy",
    "channel": "Khan Academy"
  },
  "math-v06-unit-circle-coordinates": {
    "youtubeId": "1m9p9iubMLU",
    "title": "Introduction to the unit circle | Trigonometry | Khan Academy",
    "channel": "Khan Academy"
  },
  "math-v06-exponential-functions": {
    "youtubeId": "6WMZ7J0wwMI",
    "title": "Exponential growth functions | Exponential and logarithmic functions | Algebra II | Khan Academy",
    "channel": "Khan Academy"
  },
  "math-complex": {
    "youtubeId": "fqwR6RNPJgc",
    "title": "Multiplying complex numbers graphically example: -3i | Precalculus | Khan Academy",
    "channel": "Khan Academy"
  },
  "physics-v06-lab-explore-wave-interference": {
    "youtubeId": "blur0MemUQA",
    "title": "Wave interference | Mechanical waves and sound | Physics | Khan Academy",
    "channel": "khanacademymedicine"
  },
  "physics-gravity": {
    "youtubeId": "PIpnGilqefE",
    "title": "Newton's law of gravitation | Physics | Khan Academy",
    "channel": "Khan Academy"
  },
  "physics-angular-momentum": {
    "youtubeId": "-7trrETEE7k",
    "title": "Conservation of angular momentum | AP Physics | Khan Academy",
    "channel": "Khan Academy"
  },
  "cloud-nat": {
    "youtubeId": "FTUV0t6JaDA",
    "title": "NAT Explained - Network Address Translation",
    "channel": "PowerCert Animated Videos"
  },
  "cloud-dhcp-dora": {
    "youtubeId": "e6-TaH5bkjo",
    "title": "DHCP Explained - Dynamic Host Configuration Protocol",
    "channel": "PowerCert Animated Videos"
  },
  "cloud-vlan": {
    "youtubeId": "jC6MJTh9fRE",
    "title": "VLAN Explained",
    "channel": "PowerCert Animated Videos"
  },
  "cloud-default-gateway": {
    "youtubeId": "pCcJFdYNamc",
    "title": "Default Gateway Explained",
    "channel": "PowerCert Animated Videos"
  },
  "software-v08-deep-dive-python-dictionaries": {
    "youtubeId": "daefaLgNkw0",
    "title": "Python Tutorial for Beginners 5: Dictionaries - Working with Key-Value Pairs",
    "channel": "Corey Schafer"
  },
  "software-v08-deep-dive-python-sets": {
    "youtubeId": "r3R3h5ly_8g",
    "title": "Python Tutorial: Sets - Set Methods and Operations to Solve Common Problems",
    "channel": "Corey Schafer"
  },
  "software-v08-deep-dive-python-finally-clause": {
    "youtubeId": "NIWwJbo-9_8",
    "title": "Python Tutorial: Using Try/Except Blocks for Error Handling",
    "channel": "Corey Schafer"
  },
  "software-v08-deep-dive-git-branch": {
    "youtubeId": "e2IbNHi4uCI",
    "channel": "freeCodeCamp.org",
    "title": "Git Branches Tutorial"
  },
  "leadership-v08-deep-dive-toil": {
    "youtubeId": "apDSHvff_W8",
    "title": "SRE: How Can You Reduce Toil? (Site Reliability Engineering)",
    "channel": "GEL (by Omniplex Learning)"
  },
  "leadership-v08-deep-dive-load-shedding": {
    "youtubeId": "mrICvj3eMsM",
    "title": "Ep. 28: Load Shedding Explained in About 22 Minutes",
    "channel": "Systemic Stack English"
  },
  "leadership-v08-deep-dive-business-impact-analysis": {
    "youtubeId": "oOD1A9rHH28",
    "title": "Business Continuity Business Impact Analysis",
    "channel": "Tom Olzak"
  },
  "leadership-v08-deep-dive-monitoring-symptoms": {
    "youtubeId": "OTqikK7bbik",
    "title": "Four Golden Signals for Monitoring Systems | Site Reliability Engineering (SRE)",
    "channel": "Interview Kickstart US"
  },
  "cyber-v08-deep-dive-authentication-factor": {
    "youtubeId": "yCJyPPvM-xg",
    "title": "Multi-factor Authentication - SY0-601 CompTIA Security+ : 2.4",
    "channel": "Professor Messer"
  },
  "cyber-v08-deep-dive-csf-govern-function": {
    "youtubeId": "pPPiaGU12Og",
    "title": "The NIST Cybersecurity Framework (CSF) 2.0",
    "channel": "National Institute of Standards and Technology"
  },
  "cyber-v08-deep-dive-csf-identify-function": {
    "youtubeId": "ZkMfU3pJZKk",
    "title": "NIST CSF 2.0: The 6 Core Functions Explained",
    "channel": "BeyondTrust"
  },
  "cyber-v08-deep-dive-csf-protect-function": {
    "youtubeId": "eip5Ffun1Dg",
    "title": "Lecture-16 | NIST CSF 2.0 – Protect Function – 1st Category | Hemang Doshi | 2024",
    "channel": "Hemang Doshi"
  }
};
