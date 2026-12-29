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
  },
  "cyber-v06-lab-make-an-authorization-decision": {
    "question": "Sam may correct a draft report. Can Sam also release it?",
    "objectives": [
      "Write the facts needed for a permission decision.",
      "Apply a rule when the resource or its state changes."
    ],
    "prerequisite": "Distinguish a signed-in account from a permission.",
    "explanation": "Choose a subject, an action and a particular record. A sign-in establishes the identity the application will use. The decision about releasing a report also needs the release policy and the current facts about that record.\n\nIn a fictional lab, authors can revise their own drafts. A designated reviewer can release a submitted report written by someone else. Write each permission as a set of required conditions. One missing condition is enough to rule out that permission.\n\nEvaluate the policy for each request using current information. A previous decision about a draft may be obsolete once its state changes. If no applicable rule grants the request, the application declines it.",
    "why": "Separating authorship from review gives another person a chance to catch an error before publication.",
    "example": "Sam wrote draft D7. Sam can correct D7 while it is a draft. After Sam submits it, assigned reviewer Jo can release it. Sam cannot release D7 even if Sam reviews other reports.",
    "misconception": "A role label alone leaves out ownership, assignment and document state.",
    "labPlan": [
      "Create paper records D7 by Sam and D8 by Jo.",
      "Mark D7 submitted and D8 draft. Assign Jo to review D7.",
      "Predict whether Jo can revise D7, release D7 and revise D8.",
      "Check for deny, allow and allow, respectively.",
      "Remove the review assignment. Explain why only the release decision changes."
    ],
    "memoryLadder": [
      "What does a login establish?",
      "Name the three parts of a request.",
      "Who may revise a draft here?",
      "What additional fact permits release?",
      "Explain why a decision can expire without a role change."
    ],
    "reasoningSteps": [
      "Underline the action in each request.",
      "Circle the facts that belong to the document.",
      "Move the report from draft to submitted and reevaluate each permission."
    ],
    "checks": [
      {
        "q": "Jo reviews D7. Can Jo release a different submitted report without an assignment?",
        "answer": 1,
        "explanation": "Each assignment is tied to a specific record.",
        "options": [
          "Yes, any submitted report",
          "No, the other report needs its own reviewer assignment.",
          "Yes, after signing in again."
        ],
        "optionExplanations": [
          "Submission establishes state. The assignment still has to match.",
          "The permission is scoped to the document under review.",
          "A new sign-in leaves the assignment unchanged."
        ]
      },
      {
        "q": "What changes when Sam submits D7?",
        "answer": 2,
        "explanation": "The author permission requires draft status.",
        "options": [
          "Jo becomes the author.",
          "The draft rule still permits edits.",
          "Sam loses the draft editing permission for D7."
        ],
        "optionExplanations": [
          "The author stays the same throughout this example.",
          "That rule applies only while the draft condition holds.",
          "D7 no longer meets every condition of that grant."
        ]
      }
    ],
    "sources": [
      [
        "OWASP · Authorization Cheat Sheet",
        "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
      ]
    ]
  },
  "cyber-v08-evidence-lab-csf-protect-function": {
    "question": "What would show that a safeguard actually covers the intended accounts?",
    "objectives": [
      "Connect a safeguard to a Protect outcome.",
      "Measure coverage against an explicit population."
    ],
    "prerequisite": "Read a simple ratio and distinguish a policy from a record of its use.",
    "explanation": "The Protect function groups outcomes related to safeguards. A team might restrict access to financial records, train staff or keep independent backup copies. Each can reduce a different form of harm.\n\nTurn the intended outcome into something observable. Suppose every active payroll approver must have a current authorization review. Define active, set the time window and list the account IDs in scope before counting the reviews.\n\nMatch reviewed accounts to the list and remove duplicate evidence. Report both the fraction covered and the exceptions. A coverage measure can tell you who was reviewed. A separate check must establish whether each decision was sound.",
    "why": "A team can reach its review target while overlooking an entire department if it starts from an incomplete list.",
    "example": "Twenty active approvers appear in the payroll roster. There are 20 review records, including two duplicates and one for a retired account. That leaves 17 covered accounts, or 85%. Three active accounts still need review.",
    "misconception": "Counting review events can conceal unreviewed people when an account appears more than once.",
    "labPlan": [
      "Write five active IDs A through E.",
      "Use review entries A, A, B, D and F.",
      "Cross off duplicates and out-of-scope IDs.",
      "Check for three covered accounts and 60% coverage.",
      "Add reviews for C and E and explain why F is still irrelevant."
    ],
    "memoryLadder": [
      "What does Protect cover?",
      "Who belongs in the denominator?",
      "How do duplicate reviews distort a percentage?",
      "Which record would establish the review date?",
      "What does complete coverage still leave uncertain?"
    ],
    "reasoningSteps": [
      "Choose the roster before looking at the review count.",
      "Match the review dates and IDs to eligible accounts.",
      "Explain which additional evidence would test whether an approval was justified."
    ],
    "checks": [
      {
        "q": "A sixth account joins the five active accounts before the cutoff. Four distinct active accounts were reviewed. What is the coverage?",
        "answer": 1,
        "explanation": "The relevant population is the six active accounts at the cutoff.",
        "options": [
          "80%",
          "About 67%",
          "100%"
        ],
        "optionExplanations": [
          "That uses the earlier population of five.",
          "Four divided by six is two thirds.",
          "Two active accounts still lack a qualifying review."
        ]
      },
      {
        "q": "Which evidence best tests whether an approver still needs access?",
        "answer": 0,
        "explanation": "The decision depends on current job duties.",
        "options": [
          "Current duties and an independent review decision",
          "The number of times the policy was downloaded",
          "The total number of payroll accounts"
        ],
        "optionExplanations": [
          "These records tie the permission to the work and the review.",
          "Reading the policy supplies no evidence about this person’s duties.",
          "The population size helps measure coverage only."
        ]
      }
    ],
    "sources": [
      [
        "NIST · Cybersecurity Framework 2.0",
        "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
      ]
    ]
  },
  "cyber-v06-cybersecurity-asset-inventory": {
    "question": "Does a list of 102 devices account for an office with 100 assigned laptops?",
    "objectives": [
      "Reconcile two inventories by stable identifier.",
      "Distinguish missing observations from unknown ownership."
    ],
    "prerequisite": "Compare two sets and identify duplicate records.",
    "explanation": "An asset inventory connects a resource to an owner, a purpose and a lifecycle state. A serial number or managed identifier can help link records even when the name or network address changes.\n\nA register states what the organization expects to manage. An observation reports what one source saw during a particular period. Match the two lists by identifier. The intersection, the register-only set and the observation-only set each answer a different question.\n\nAssign an owner to resolve each discrepancy. An expected laptop could be in storage. An unexpected ID might be a legitimate replacement awaiting registration. Preserve the date and source of the evidence while reconciling the records.",
    "why": "Coverage gaps affect support, replacement planning and the ability to contact the right person during an incident.",
    "example": "The register lists 100 IDs and the observation lists 102. They share 96. Four assigned IDs were unseen and six observed IDs were absent from the register. The two lists together contain 106 distinct IDs.",
    "misconception": "Subtracting the totals gives a net difference of two. That hides ten records requiring reconciliation.",
    "labPlan": [
      "Write expected IDs A through F.",
      "Use observations B, C, C, E, F, G.",
      "Collapse repeated observations.",
      "Check that A and D are unseen and G needs an owner.",
      "Compute coverage of expected IDs and confirm 4/6."
    ],
    "memoryLadder": [
      "What fact can change while the serial number stays fixed?",
      "What is the intersection?",
      "Which records need an ownership check?",
      "Why does the observation window matter?",
      "Explain why an unseen laptop can still be managed."
    ],
    "reasoningSteps": [
      "Draw two overlapping circles and put 96 in their intersection.",
      "Subtract the intersection separately from each list.",
      "Add the three regions once and compare the total with inclusion and exclusion."
    ],
    "checks": [
      {
        "q": "An inventory contains 80 IDs. A weekly report includes 74 of them and three additional IDs. How many inventory IDs went unseen?",
        "answer": 0,
        "explanation": "Count expected IDs outside the intersection.",
        "options": [
          "6",
          "3",
          "9"
        ],
        "optionExplanations": [
          "Subtract 74 matches from 80 expected IDs.",
          "Three IDs were seen only in the weekly report.",
          "Nine is the total discrepancy count in both directions."
        ]
      },
      {
        "q": "Why record the last observation date?",
        "answer": 2,
        "explanation": "The observation window determines what the report can support.",
        "options": [
          "It proves the device is currently connected.",
          "It identifies the person using the device.",
          "It helps distinguish an old sighting from recent evidence."
        ],
        "optionExplanations": [
          "An old observation cannot establish present connectivity.",
          "Time alone gives no ownership information.",
          "A dated record allows a freshness check."
        ]
      }
    ],
    "sources": [
      [
        "NIST · Cybersecurity Framework 2.0",
        "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
      ]
    ]
  },
  "cyber-v08-evidence-lab-csf-identify-function": {
    "question": "Two sites use different applications. What could still cause both sites to lose service?",
    "objectives": [
      "Draw a dependency shared by two services.",
      "Separate an observed dependency from a hypothetical failure."
    ],
    "prerequisite": "Identify an input a service needs to work.",
    "explanation": "The Identify function in CSF 2.0 helps an organization understand its current cybersecurity risks. A list of equipment is one input. A map of the services that depend on each item tells you why a failure might matter.\n\nDraw a line from each service to every dependency it requires. Look for nodes with more than one incoming line. Losing a shared dependency can disrupt several otherwise independent services.\n\nState what is known and what still needs evidence. A diagram can show that two services use the same provider. To estimate the impact of an outage you also need to know whether either service can keep operating without it.",
    "why": "Buying two applications can leave a shared point of failure intact.",
    "example": "Site A schedules orders and Site B prints shipping labels. Both obtain new sessions from one identity provider. During a provider outage, both sites could lose new sign-ins. The diagram alone cannot say when existing sessions will end.",
    "misconception": "Two product names provide little information about whether their dependencies are independent.",
    "labPlan": [
      "Draw orders, labels and the identity provider as three boxes.",
      "Add one arrow from each service to the provider.",
      "Add a local printer required only by labels.",
      "Cross out the printer and list affected work.",
      "Restore the printer on paper and cross out the provider. Explain the difference in scope."
    ],
    "memoryLadder": [
      "What does an arrow mean in this diagram?",
      "Which dependency is shared?",
      "Which failure affects one site only?",
      "What evidence would clarify the lifetime of existing sessions?",
      "Explain how a shared dependency changes recovery priorities."
    ],
    "reasoningSteps": [
      "Start with the work that must continue.",
      "Trace each service back to the first dependency both share.",
      "Ask what happens to an already signed-in user and to a new user separately."
    ],
    "checks": [
      {
        "q": "What evidence best supports the claim that both applications depend on one provider?",
        "answer": 0,
        "explanation": "The dependency must be established for both applications.",
        "options": [
          "Current service configurations naming the same provider",
          "The applications have similar names.",
          "One warehouse lost its printer."
        ],
        "optionExplanations": [
          "Each configuration directly identifies the dependency.",
          "Naming does not establish a shared dependency.",
          "The printer is a local dependency in this example."
        ]
      },
      {
        "q": "A third site has an independent sign-in service. What follows?",
        "answer": 2,
        "explanation": "Changing one dependency narrows only that failure scenario.",
        "options": [
          "All outages are now local.",
          "Site A now has a backup.",
          "The first provider outage need not affect new sign-ins at Site C."
        ],
        "optionExplanations": [
          "Other resources may still be shared.",
          "Site C’s provider has no stated role in Site A.",
          "Site C’s separate provider removes that particular dependency."
        ]
      }
    ],
    "sources": [
      [
        "NIST · Cybersecurity Framework 2.0",
        "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
      ]
    ]
  },
  "cyber-v08-deep-dive-cybersecurity-risk-communication": {
    "question": "How would you explain a scheduling outage to a director deciding whether to fund a backup process?",
    "objectives": [
      "Turn a technical dependency into a conditional business impact.",
      "Write a request that separates measured facts from assumptions."
    ],
    "prerequisite": "Multiply a rate by an elapsed time.",
    "explanation": "Start with a service someone relies on. A useful risk statement names an event, the condition that allows disruption and the consequence for the service. A decision maker should be able to identify who would feel the effect.\n\nUse measured quantities and label assumptions. A rate multiplied by time estimates work exposed to a disruption. Some tasks can wait or be completed another way. A count of exposed tasks therefore needs an additional assumption before it becomes an estimate of permanent loss.\n\nClose with a specific decision. Name the proposed action, the owner and the observation that would change the recommendation. CSF profiles can help people describe a gap between their present and desired outcomes.",
    "why": "A decision maker can compare an estimated service interruption with the cost of a trial when the assumptions are visible.",
    "example": "A scheduling office processes 40 bookings per hour. A two-hour outage puts 80 bookings at risk of delay. If a manual process handles 15 per hour, the backlog grows by 50. Ask the operations lead to fund a timed trial that tests that manual rate.",
    "misconception": "An estimate of delayed bookings does not establish revenue lost. Some customers may finish booking later.",
    "labPlan": [
      "Use a three-hour outage and 40 bookings per hour.",
      "Predict arrivals with no fallback.",
      "Test a manual rate of 10 per hour on paper.",
      "Check for 120 arrivals, 30 completions and 90 waiting.",
      "Write a two-sentence request that names the uncertainty and the decision owner."
    ],
    "memoryLadder": [
      "What makes a consequence conditional?",
      "Which unit belongs on a service rate?",
      "How many bookings arrive in half an hour?",
      "Which observation would support a fallback estimate?",
      "Explain delayed work and lost work to a budget owner."
    ],
    "reasoningSteps": [
      "Define the time interval before counting affected work.",
      "Calculate arrivals and completions separately.",
      "State which number came from the assumed manual process."
    ],
    "checks": [
      {
        "q": "At 30 arrivals and 12 manual completions per hour, how much new backlog forms in 90 minutes?",
        "answer": 1,
        "explanation": "Use the difference of the two rates for 1.5 hours.",
        "options": [
          "18 bookings",
          "27 bookings",
          "45 bookings"
        ],
        "optionExplanations": [
          "Eighteen is the net change in one hour.",
          "Multiply 18 bookings per hour by 1.5 hours.",
          "This counts arrivals without accounting for completed work."
        ]
      },
      {
        "q": "Which sentence states what the team can establish?",
        "answer": 2,
        "explanation": "Conditional language makes assumptions visible.",
        "options": [
          "The outage will cost exactly 80 customers.",
          "The fallback eliminates scheduling risk.",
          "If demand stays at 40 per hour, a two-hour outage exposes 80 bookings to delay."
        ],
        "optionExplanations": [
          "There is no evidence that every delayed booking is lost.",
          "The proposed rate is below normal demand.",
          "The interval, rate and limited claim are explicit."
        ]
      }
    ],
    "sources": [
      [
        "NIST · Cybersecurity Framework 2.0",
        "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
      ]
    ]
  },
  "cyber-ransomware-recovery": {
    "question": "Can a recovery drill meet its downtime target and still lose more data than allowed?",
    "objectives": [
      "Measure service restoration time and the data gap separately.",
      "Compare observed intervals with recovery objectives."
    ],
    "prerequisite": "Read times on a clock and calculate intervals in minutes.",
    "explanation": "A recovery time objective (RTO) gives the maximum acceptable interruption to a service. Define the end of the interruption in terms of useful work. A database can be online before the application can accept an order.\n\nA recovery point objective (RPO) limits how far back from the interruption the recoverable data may go. Use the timestamp of the last usable state. A more recent copy that fails validation cannot shorten the observed gap.\n\nMeasure both intervals in a rehearsal using synthetic records. Confirm that the restored application can complete a representative transaction. Report the two outcomes independently so the team knows which part of the recovery plan needs work.",
    "why": "Faster startup can leave the same records missing. More frequent copies can leave service downtime unchanged.",
    "example": "An interruption begins at 10:00. The last usable data is from 09:40. A test order succeeds at 10:35. Against a 45-minute RTO and a 15-minute RPO, the 35-minute interruption meets its target while the 20-minute data gap misses by five minutes.",
    "misconception": "The timestamp of the newest file can be misleading when that file cannot be restored.",
    "labPlan": [
      "Draw a timeline centered at 14:00.",
      "Place the last validated record at 13:52.",
      "Mark database readiness at 14:12 and successful checkout at 14:28.",
      "Compare against a ten-minute RPO and a twenty-minute checkout RTO.",
      "Check for an eight-minute data gap and a 28-minute service interruption. Explain which objective was missed."
    ],
    "memoryLadder": [
      "What event starts the RTO clock?",
      "What does RPO limit?",
      "Which timestamp ends this service interruption?",
      "Why reject a newer corrupted copy?",
      "Give a case that passes only one target."
    ],
    "reasoningSteps": [
      "Mark the interruption as the shared origin.",
      "Measure backward to the validated state and forward to useful service.",
      "Check which objective would change if only the application restart became faster."
    ],
    "checks": [
      {
        "q": "An outage starts at 16:00. The newest usable state is 15:48. What is the observed data gap?",
        "answer": 2,
        "explanation": "Measure backward from the interruption.",
        "options": [
          "48 minutes",
          "It depends on restart time.",
          "12 minutes"
        ],
        "optionExplanations": [
          "The minute field is a clock reading.",
          "Restart time affects downtime.",
          "Twelve minutes separate the two timestamps."
        ]
      },
      {
        "q": "A rehearsal restores the database in 12 minutes and the checkout service in 31. Checkout has a 30-minute RTO. What happened?",
        "answer": 0,
        "explanation": "The service objective is defined at working checkout.",
        "options": [
          "Missed by one minute",
          "Met by 18 minutes",
          "Missed by 19 minutes"
        ],
        "optionExplanations": [
          "The first successful checkout was at minute 31.",
          "This measures database readiness alone.",
          "Nineteen is the interval between the two milestones."
        ]
      }
    ],
    "sources": [
      [
        "NIST · Recovering from ransomware and other destructive events",
        "https://www.nccoe.nist.gov/publication/1800-11/VolA/index.html"
      ],
      [
        "NIST · Recovery time objective",
        "https://csrc.nist.gov/glossary/term/recovery_time_objective"
      ],
      [
        "NIST · Recovery point objective",
        "https://csrc.nist.gov/glossary/term/recovery_point_objective"
      ]
    ]
  },
  "cyber-ransomware-backup": {
    "question": "How many recovery copies survive if one administrative account can change every copy?",
    "objectives": [
      "Identify failure modes shared by multiple copies.",
      "Design a restore rehearsal using disposable data."
    ],
    "prerequisite": "Distinguish a file copy from a complete service restore.",
    "explanation": "Two copies can have different storage locations and the same administrative dependency. A local disk failure might spare one of them. A mistake made with permissions over both locations could affect both copies.\n\nCompare copies by location, access boundary and point in time. An offline copy is disconnected from routine online changes. Version history can preserve an earlier state when unwanted changes are synchronized to the newest copy.\n\nTest restoration in an isolated rehearsal. Choose sample records in advance and check both contents and application behavior after recovery. Keep a record of which copy was used, what passed, what failed and how long it took.",
    "why": "An independent recovery copy is useful only if the team can turn it into usable data when needed.",
    "example": "A school has a primary class list, a synchronized mirror and a disconnected weekly copy. A mistaken edit reaches the mirror. In an exercise, the weekly copy still has the original entries but lacks three later enrollments. The team can identify which entries need reconciliation.",
    "misconception": "A mirror can faithfully reproduce an unwanted edit. Its availability alone cannot prove that it contains the desired version.",
    "labPlan": [
      "Write a fictional four-row roster and make two paper copies.",
      "Mark one copy as a mirror and set the other aside.",
      "Change one row on the primary and the mirror.",
      "Check which copy still contains the original row.",
      "Add a new entry to the primary. Describe exactly what a restore from the older copy would miss."
    ],
    "memoryLadder": [
      "What does isolation protect against?",
      "When does a mirror help?",
      "Why keep more than one point in time?",
      "How would you verify the content of a restore?",
      "Which remaining risk grows as an offline copy ages?"
    ],
    "reasoningSteps": [
      "Name the failure under consideration.",
      "Mark which copies accept routine changes through the same path.",
      "Choose the latest independent version that passes the rehearsal checks."
    ],
    "checks": [
      {
        "q": "What is the strongest evidence that a toy database backup is usable?",
        "answer": 0,
        "explanation": "An independent rehearsal directly tests the recovery outcome.",
        "options": [
          "A successful isolated restore with expected rows and a working test query",
          "A job dashboard shows green.",
          "The archive is larger than yesterday."
        ],
        "optionExplanations": [
          "This verifies both the selected data and a representative use.",
          "Job completion alone says little about reconstruction.",
          "Size changes have many possible explanations."
        ]
      },
      {
        "q": "Two copies use different disks but share the same administrative permissions. Which failure is clearly separated?",
        "answer": 1,
        "explanation": "Their physical disks are distinct.",
        "options": [
          "An accidental change permitted on both copies",
          "A mechanical failure of only the first disk",
          "An incorrect update synchronized to both copies"
        ],
        "optionExplanations": [
          "The common permissions still allow that change.",
          "The second disk is outside that individual hardware failure.",
          "Synchronization can carry the mistake to both destinations."
        ]
      }
    ],
    "sources": [
      [
        "NIST · Recovering from ransomware and other destructive events",
        "https://www.nccoe.nist.gov/publication/1800-11/VolA/index.html"
      ],
      [
        "CISA and partners · #StopRansomware Guide",
        "https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf"
      ]
    ]
  },
  "cyber-v08-deep-dive-nist-audit-and-accountability-family": {
    "question": "Can two records with the same timestamp establish who approved a change?",
    "objectives": [
      "Select the event fields needed to reconstruct a decision.",
      "Explain what an audit record can and cannot establish."
    ],
    "prerequisite": "Read a timestamp and match an identifier across records.",
    "explanation": "Start with the question a reviewer must answer. A useful record identifies when an event occurred, the service involved, the acting account, the action, the object and the result. A request reference can connect records produced by different components.\n\nKeep the meaning of each event precise. A service can receive a request, approve it and later fail to save the change. An approval record alone establishes only that decision. A second event may be needed to verify the saved result.\n\nPlan for review as well as collection. Use consistent time conventions, protect access to the records and avoid recording secrets or unnecessary personal data. Audit evidence can identify an account without proving which person was operating it.",
    "why": "A vague entry such as “updated” can leave teams unable to distinguish an attempted change from a completed one.",
    "example": "Two requests arrive at 09:14 UTC. R7 records approval by account A2 for draft D3. R8 records a rejected request for D4. A separate entry says “R7 saved D3.” The shared R7 reference ties the stored change to the approved request even though the timestamps coincide.",
    "misconception": "Matching timestamps alone can join unrelated events when multiple requests occur in one clock interval.",
    "labPlan": [
      "Create three paper events for requests R7 and R8.",
      "Give the events the same timestamp.",
      "Cover the request IDs and explain any ambiguity.",
      "Uncover the IDs and trace D3 from approval to save.",
      "Change the save result to failed and revise your conclusion."
    ],
    "memoryLadder": [
      "What should an outcome field distinguish?",
      "Why use a request ID?",
      "When can timestamps collide?",
      "What would prove persistence in this example?",
      "Which sensitive values should stay out of the record?"
    ],
    "reasoningSteps": [
      "Choose the object of interest before matching events.",
      "Group entries by request reference and check that the object also matches.",
      "Separate evidence about an account from evidence about a person."
    ],
    "checks": [
      {
        "q": "R9 was approved, but the save event says failed. Which statement is supported?",
        "answer": 1,
        "explanation": "The two events cover different stages.",
        "options": [
          "The record was saved.",
          "Approval occurred and the recorded save attempt failed.",
          "The approver caused the failure."
        ],
        "optionExplanations": [
          "Approval is only the decision stage.",
          "This preserves the evidence from both stages.",
          "Neither event identifies the failure cause."
        ]
      },
      {
        "q": "Which extra field best links two simultaneous events for the same object?",
        "answer": 2,
        "explanation": "A request-specific reference differentiates the two attempts.",
        "options": [
          "The date alone",
          "A copy of the account password",
          "A distinct request reference propagated to both components"
        ],
        "optionExplanations": [
          "The date is shared by both.",
          "A password is sensitive and has no place in the event log.",
          "This lets the reviewer follow each request separately."
        ]
      }
    ],
    "sources": [
      [
        "NIST · Security and Privacy Controls, Audit and Accountability",
        "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final"
      ],
      [
        "OWASP · Logging Cheat Sheet",
        "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
      ]
    ]
  },
  "cyber-v08-deep-dive-csf-tiers": {
    "question": "Two teams use identical safeguards. Do they necessarily manage risk with the same rigor?",
    "objectives": [
      "Explain the different roles of CSF Profiles and Tiers.",
      "Evaluate what a limited sample of practices can establish."
    ],
    "prerequisite": "Distinguish a single observed result from a repeatable process.",
    "explanation": "A CSF Organizational Profile describes cybersecurity outcomes for a particular scope. A Current Profile records the present situation. A Target Profile describes the outcomes the organization seeks.\n\nCSF Tiers describe characteristics of governance and risk management. The four names are Partial, Risk Informed, Repeatable and Adaptive. They give context to how an organization makes decisions and responds to change. They are not percentages of controls installed.\n\nTo evaluate rigor, look for patterns across time, such as documented responsibilities, consistent reviews and evidence that lessons inform decisions. A single team’s successful exercise offers one observation. A wider conclusion needs evidence from the scope being assessed.",
    "why": "Leaders can distinguish a gap in the desired outcomes from a gap in how teams sustain those outcomes.",
    "example": "Two departments restored a sample file. One relied on a specialist who happened to be available. The other can show assigned owners, rehearsal records and changes made after earlier failures. The second provides stronger evidence of a repeatable practice. Neither example establishes an organization-wide Tier.",
    "misconception": "Completing 75% of a checklist does not translate into Tier 3. The checklist and Tier describe different things.",
    "labPlan": [
      "Create two columns for evidence of outcomes and evidence of process.",
      "Place a successful test result in the first column.",
      "Place a named owner and three dated exercises in the second.",
      "Add a target to restore a second service next quarter. Identify it as a desired outcome.",
      "Write one sentence about the observed scope without assigning the whole organization a Tier."
    ],
    "memoryLadder": [
      "What does a Target Profile describe?",
      "What do Tiers characterize?",
      "Which evidence shows repeatability?",
      "Why can the same outcome arise from different processes?",
      "Which additional teams would you need to observe?"
    ],
    "reasoningSteps": [
      "Write the observed outcome once for both teams.",
      "List the process evidence available for each.",
      "Underline any conclusion that reaches beyond the observed departments."
    ],
    "checks": [
      {
        "q": "A director asks which outcomes should be achieved next year. What is the most direct tool?",
        "answer": 0,
        "explanation": "The target states the desired outcomes within a defined scope.",
        "options": [
          "A Target Profile",
          "The list of four Tier names",
          "One completed exercise report"
        ],
        "optionExplanations": [
          "A Target Profile describes the future outcomes to pursue.",
          "Tier labels describe dimensions of rigor.",
          "The report describes evidence about a past event."
        ]
      },
      {
        "q": "What most strengthens the claim that reviews recur consistently?",
        "answer": 2,
        "explanation": "Evidence across multiple cycles supports a pattern.",
        "options": [
          "The price of the review software",
          "A single completed checklist",
          "A documented schedule and records from several cycles"
        ],
        "optionExplanations": [
          "Price does not show how often the review occurs.",
          "A single observation cannot establish recurrence.",
          "The schedule shows intent and the records show repeated execution."
        ]
      }
    ],
    "sources": [
      [
        "NIST · Cybersecurity Framework 2.0",
        "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"
      ]
    ]
  },
  "math-v06-lab-explore-dot-product-geometry": {
    "question": "Two survey lines both run northeast. How can you tell whether one follows the other closely enough to count as nearly parallel?",
    "objectives": [
      "Recover the angle between two nonzero vectors from their components.",
      "Separate a change in direction from a change in scale."
    ],
    "prerequisite": "Compute a vector length, take a square root and use inverse cosine in degree mode.",
    "explanation": "Draw two arrows u and v from one starting point. The third side of the triangle joining their tips has length ‖u − v‖. Expanding the square of that length in coordinates gives ‖u‖² + ‖v‖² − 2(u·v), where u·v is the sum of the products of corresponding components.\n\nThe law of cosines gives the same squared length as ‖u‖² + ‖v‖² − 2‖u‖‖v‖cos θ. Equating these two descriptions gives u·v = ‖u‖‖v‖cos θ. Dividing by both lengths isolates a comparison of direction that does not depend on the scale of either drawing.\n\nFor nonzero vectors, a positive dot product means the angle lies below 90°, a negative value means it lies above 90°, and zero means a right angle. The normalized value is between −1 and 1. A zero vector has no direction, so angle recovery fails there even though the dot product exists.",
    "why": "An orientation check should return the same angle whether a survey line is described by a one-meter arrow or a hundred-meter arrow.",
    "example": "Two offsets in meters are u = (3,4) and v = (4,3). Each length is 5 m and their dot product is 24 m². Thus cos θ = 24/25 = 0.96 and θ ≈ 16.26°. The lines miss a 10° tolerance. Independently, their endpoints differ by (−1,1), whose squared length 2 agrees with 25 + 25 − 48.",
    "misconception": "A large dot product can come from long arrows. Normalize before using its size to judge alignment.",
    "labPlan": [
      "Use the vector controls to set a = (3,4). Sketch candidate vectors b = (3,4), (4,−3) and (−3,−4).",
      "Rank the angles before moving the b sliders. Predict which pair should give a zero product.",
      "Try each b in the model. Check the a·b readings of 25, 0 and −25 against component multiplication.",
      "Use the two magnitude readings to normalize each product. Take inverse cosine in degree mode and verify 0°, 90° and 180°.",
      "Set b to (0,0). Record where the angle calculation fails and explain why the zero product alone cannot prove a right angle."
    ],
    "memoryLadder": [
      "How do you calculate a dot product from components?",
      "Which two lengths enter normalization?",
      "What does the sign tell you about the angle?",
      "What angle separates (1,0) and (1,1)?",
      "Can a normalized dot product of 1.2 describe two real nonzero vectors? Explain."
    ],
    "checks": [
      {
        "q": "A heading u = (2,1) is compared with v = (6,3). What angle should the instrument report?",
        "answer": 1,
        "explanation": "The second vector is a positive multiple of the first, so their directions coincide.",
        "options": [
          "90°",
          "0°",
          "180°"
        ],
        "optionExplanations": [
          "Their dot product is 15 rather than zero.",
          "Both lengths multiply to 15, giving a cosine of one.",
          "Opposite directions would require a negative multiplier."
        ]
      },
      {
        "q": "A program reports u·v = 12 for vectors of lengths 3 and 5. What value belongs inside inverse cosine?",
        "answer": 2,
        "explanation": "Normalize the dot product by the product of the two lengths.",
        "options": [
          "12",
          "1.5",
          "0.8"
        ],
        "optionExplanations": [
          "The raw product still contains the effect of both lengths.",
          "Dividing by 3 + 5 gives a value outside the cosine range.",
          "The ratio is 12/(3 × 5), which is dimensionless."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus · 12.3 The Dot Product",
        "https://math.libretexts.org/Bookshelves/Calculus/Calculus_%28OpenStax%29/12%3A_Vectors_in_Space/12.03%3A_The_Dot_Product"
      ]
    ],
    "reasoningSteps": [
      "Which parts of the survey triangle change if you double the length of v?",
      "How could the dot product double without changing the angle?",
      "Would reflecting both arrows across the east-west axis change their separation angle?"
    ]
  },
  "math-v08-deep-dive-random-variable": {
    "question": "Two independent inspections can produce four ordered outcomes. Why might a quality dashboard show only three possible counts?",
    "objectives": [
      "Map individual outcomes to numerical values.",
      "Build a probability table by combining outcomes that produce the same value."
    ],
    "prerequisite": "Multiply independent probabilities and add probabilities for disjoint outcomes.",
    "explanation": "Label each inspected part P for pass or F for fail. The ordered pair PF tells you which part failed. A random variable X assigns one number to each possible pair. If X counts failures, both PF and FP map to 1, even though the two records are distinguishable.\n\nFor a discrete random variable, list every attainable value once. The probability at a value is the sum of the probabilities of all outcomes assigned there. Those groups are disjoint and cover the sample space, so the probabilities must be nonnegative and sum to one.\n\nThe probability table preserves the information needed to answer questions about the count. It discards the order of the inspections. If the later part fails more often, a separate variable recording which inspection failed may matter more than the total.",
    "why": "Count-based dashboards can show how often rework is needed while hiding whether one particular station causes it.",
    "example": "Suppose the first part fails with probability 0.10 and the second with probability 0.20, independently. PP has probability 0.9 × 0.8 = 0.72. FP and PF have probabilities 0.08 and 0.18, so P(X = 1) = 0.26. FF contributes 0.02 to X = 2. The three probabilities sum to 1. The chance of at least one failure is 0.28.",
    "misconception": "Three possible counts do not imply three equally likely counts. Their probabilities depend on the underlying outcomes and how those outcomes are grouped.",
    "labPlan": [
      "Draw a two-level tree for two independent parts, each with a 0.25 chance of failure.",
      "Write a probability at each leaf and label the leaf with its failure count.",
      "Combine equal counts and check probabilities 0.5625, 0.375 and 0.0625 for 0, 1 and 2.",
      "Replace X with a flag that equals 1 whenever rework is needed. Verify the flag is 1 with probability 0.4375.",
      "Now suppose both always share the first part’s result. Rebuild the count table and explain why the middle entry vanishes despite unchanged individual failure rates."
    ],
    "memoryLadder": [
      "What does a random variable assign to an outcome?",
      "How can two different outcomes share a value?",
      "What must the entries in a probability table sum to?",
      "Which outcomes give exactly one pass?",
      "Which calculation must change if the inspections are dependent?"
    ],
    "checks": [
      {
        "q": "A fair coin is tossed twice. X counts heads. What is P(X = 1)?",
        "answer": 0,
        "explanation": "HT and TH are disjoint outcomes with probability one quarter each.",
        "options": [
          "1/2",
          "1/3",
          "1/4"
        ],
        "optionExplanations": [
          "Two of the four equally likely strings have one head.",
          "The three possible counts have different probabilities.",
          "That accounts for only one ordering."
        ]
      },
      {
        "q": "An order has 0, 1 or 2 defects with probabilities 0.6, 0.3 and 0.1. A flag records any defect. How often is the flag set?",
        "answer": 2,
        "explanation": "The flag merges the one-defect and two-defect events.",
        "options": [
          "0.1",
          "0.5",
          "0.4"
        ],
        "optionExplanations": [
          "This counts only orders with two defects.",
          "Weighting by the number of defects gives the mean count, a different quantity.",
          "Adding the two disjoint probabilities gives 0.3 + 0.1."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Introductory Statistics 2e · 4.1 Discrete Probability Distributions",
        "https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable"
      ]
    ],
    "reasoningSteps": [
      "Why does swapping the two failure rates leave the count distribution unchanged?",
      "What inspection detail would you need to distinguish PF from FP after storing only X?",
      "How can the probability of zero failures check your total for one or more?"
    ]
  },
  "math-exponents": {
    "question": "An image viewer uses powers of two for zoom. Which setting exactly undoes three steps of magnification?",
    "objectives": [
      "Extend a repeated multiplication pattern through zero into negative powers.",
      "Combine integer powers to track successive scale changes."
    ],
    "prerequisite": "Multiply fractions and distinguish an exponent from a coefficient.",
    "explanation": "Choose a positive scale factor a. At level 1 the multiplier is a. Moving up one level multiplies the current value by a, giving a², a³ and so on. Moving down one level must divide by a if reversing a step is to restore the original size.\n\nStarting at a¹ and dividing by a reaches a⁰ = 1. One further step gives a⁻¹ = 1/a. Repeating n times below zero gives a⁻ⁿ = 1/aⁿ. This rule works for any nonzero real base with integer exponents. A zero base cannot support those inverse steps.\n\nTwo consecutive scale changes multiply their factors. For the same nonzero base, aᵐ × aⁿ = aᵐ⁺ⁿ. Positive and negative steps cancel in pairs. The exponent records a change in level while the multiplier describes the actual change in length.",
    "why": "An editor that stores zoom levels as integers can reconstruct a requested image scale without repeatedly resizing an already rounded image.",
    "example": "A diagram starts 96 pixels wide at level 0. At level 3 its ideal width is 96 × 2³ = 768 pixels. Three levels down multiply this width by 2⁻³ = 1/8, restoring 96. One more level down gives 48 pixels. Combining all four downward steps gives the same factor 2³ × 2⁻⁴ = 2⁻¹.",
    "misconception": "A negative exponent reverses multiplication by the base. A positive starting width cannot turn negative under a positive zoom factor.",
    "labPlan": [
      "Make a table of levels from −3 through 3 for a base of 2.",
      "Start with multiplier one and fill both directions. Check that the two endpoints are 1/8 and 8.",
      "Multiply each pair of factors equally far from zero. Verify every pair gives one.",
      "Apply level −2 to a 101-pixel width and record both the ideal 25.25 pixels and the rounded 25 pixels.",
      "Reverse the scale from each value. Compare 101 with 100 and identify the step where information was lost."
    ],
    "memoryLadder": [
      "What does a positive integer exponent count?",
      "Why does a⁰ equal one for nonzero a?",
      "How can you express 3⁻² as a fraction?",
      "Combine 5³ and 5⁻⁵ into one multiplier.",
      "Why is 0⁻¹ excluded?"
    ],
    "checks": [
      {
        "q": "A 640-pixel line is drawn at scale 2⁻⁴. What is its ideal width?",
        "answer": 1,
        "explanation": "Four downward steps divide the original width by sixteen.",
        "options": [
          "160 pixels",
          "40 pixels",
          "10,240 pixels"
        ],
        "optionExplanations": [
          "This divides by four only once.",
          "The scale factor is 1/16.",
          "This applies four upward steps."
        ]
      },
      {
        "q": "A signal gain of 3² is followed by 3⁻¹. What is the combined gain?",
        "answer": 0,
        "explanation": "Multiply the gains, adding their exponents because the base is shared.",
        "options": [
          "3",
          "1/9",
          "6"
        ],
        "optionExplanations": [
          "Nine times one third leaves three.",
          "This multiplies the two exponents instead of adding them.",
          "Subtracting three from nine treats scaling as addition."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, College Algebra 2e · 1.2 Exponents and Scientific Notation",
        "https://openstax.org/books/college-algebra-2e/pages/1-2-exponents-and-scientific-notation"
      ]
    ],
    "reasoningSteps": [
      "Why should the middle level have multiplier one instead of zero?",
      "If a length doubles, what happens to the area of a square at that zoom?",
      "Would rounding each displayed width to a whole pixel preserve every round trip?"
    ]
  },
  "math-v06-function-domain-and-range": {
    "question": "If a controller moves only in whole steps, can its position ever be halfway between two settings?",
    "objectives": [
      "List valid inputs and reachable outputs of a discrete rule.",
      "Compare the same formula under discrete and continuous constraints."
    ],
    "prerequisite": "Substitute numbers into a linear formula and solve a simple equation.",
    "explanation": "A function pairs each allowed input with one output. The domain is the set of allowed inputs. The range collects only the values the rule actually produces on that domain. To model a device, begin with what the input means and how it can be set.\n\nFor a control with finitely many positions, list every setting and apply the rule once per setting. A graph of these input-output pairs consists of separate points. Joining them would add intermediate settings that the controller cannot select.\n\nTo test a proposed output, solve the equation for an input and check that input against the domain. An algebraically valid solution can fall outside the allowed settings. A continuous input may produce a whole interval where a stepped input produces gaps.",
    "why": "A position request can lie between a mechanism’s limits yet still be unreachable at its current step size.",
    "example": "A stage starts at 2 mm and advances 3 mm per click. The rule is p(n) = 2 + 3n for n in {0,1,2,3,4}. The range is {2,5,8,11,14} mm. Reaching 9.5 mm would require n = (9.5 − 2)/3 = 2.5. The stage cannot select that setting. A continuous control allowing every real n from 0 through 4 could reach it.",
    "misconception": "Minimum and maximum positions alone do not describe the range of a stepped device. Keep track of the gaps between positions.",
    "labPlan": [
      "Make two columns for click number and position using p(n) = 2 + 3n.",
      "Plot only the five allowed points and test whether 11 mm occurs.",
      "Change the domain to the four positive settings and identify the missing output.",
      "Restore zero and add half-click settings through 4. Count nine positions and verify that 9.5 mm now appears.",
      "Draw a continuous segment through the points. Name a position the segment reaches that even the half-click design cannot provide."
    ],
    "memoryLadder": [
      "What makes a setting an input?",
      "Which set contains all actual outputs?",
      "How do you check a target by solving backward?",
      "Which click gives 8 mm?",
      "What extra assumption does a line between settings introduce?"
    ],
    "checks": [
      {
        "q": "A lamp offers settings n = 0, 1, 2, 3 and output 4n + 1. Which output can it deliver?",
        "answer": 2,
        "explanation": "A valid target must correspond to one of the four integer settings.",
        "options": [
          "7",
          "17",
          "9"
        ],
        "optionExplanations": [
          "Solving backward requires n = 1.5.",
          "This would require a fourth step beyond zero.",
          "Setting n = 2 gives 4 × 2 + 1."
        ]
      },
      {
        "q": "A sensor now accepts n = 0 through 5 in whole steps. Which input change adds exactly one new output to p(n) = 2 + 3n?",
        "answer": 0,
        "explanation": "Adding one previously unavailable input adds a distinct position for this rule.",
        "options": [
          "Also allow n = 6.",
          "Allow every real number from 0 through 5.",
          "Retain only even settings."
        ],
        "optionExplanations": [
          "The new position is 20 mm and all previous positions remain.",
          "That adds infinitely many intermediate positions.",
          "Removing inputs here removes positions."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 1.2 Domain and Range",
        "https://openstax.org/books/precalculus-2e/pages/1-2-domain-and-range"
      ]
    ],
    "reasoningSteps": [
      "Which two settings bracket the 9.5 mm request?",
      "If you halve the step size but keep the same travel limit, how many settings would you need including zero?",
      "Which original positions remain reachable after that change?"
    ]
  },
  "math-v08-deep-dive-function-domain": {
    "question": "A formula for a real-valued sensor correction has both a square root and a denominator. Which readings must the software reject?",
    "objectives": [
      "Combine a square-root restriction with a nonzero-denominator restriction.",
      "Test boundary values and identify excluded points after simplification."
    ],
    "prerequisite": "Solve a linear inequality and recognize when a denominator is zero.",
    "explanation": "Start with the original expression and list each operation that could fail for real inputs. A real square root requires its radicand to be at least zero. Division requires a nonzero denominator. If a square root itself forms the denominator, its radicand must be strictly positive.\n\nAll restrictions must hold at once. Mark their common region on a number line. Use a filled endpoint for an allowed boundary and an open endpoint for an excluded one. A forbidden value can split a continuous interval into two pieces.\n\nAn algebraic simplification may hide an original restriction. If a common factor cancels, the shorter formula agrees with the original wherever the original is defined. Evaluating the shorter expression at a formerly excluded point would define a new function there.",
    "why": "Prechecking a formula’s domain helps separate a missing sensor value from a valid correction of zero.",
    "example": "Let c(x) = √(x − 2)/(x − 5). The numerator requires x ≥ 2 and the denominator rules out x = 5. The real domain is [2,5) ∪ (5,∞). At x = 2 the quotient is zero. At x = 4 it is −√2, a valid negative output. At x = 5 division fails.",
    "misconception": "A negative denominator is allowed. The square-root condition on the numerator does not impose a sign on the entire quotient.",
    "labPlan": [
      "Draw a number line with marks at 2 and 5. Shade the valid inputs for c.",
      "Test x = 1, 2, 4, 5 and 6 in the original formula. Verify c(6) = 2.",
      "Swap numerator and denominator to form (x − 5)/√(x − 2).",
      "Check that the new domain is (2,∞) and that x = 5 now gives zero.",
      "Compare both domains point by point and explain why 2 and 5 changed status."
    ],
    "memoryLadder": [
      "Which condition applies inside a real square root?",
      "What changes when the root is a denominator?",
      "Why must domain restrictions be combined by intersection?",
      "Can a formula give a negative result yet remain real?",
      "What issue can canceling a factor conceal?"
    ],
    "checks": [
      {
        "q": "Which input is valid for f(x) = √(x + 1)/(x − 3)?",
        "answer": 1,
        "explanation": "The radicand must be nonnegative and the denominator must be nonzero.",
        "options": [
          "−2",
          "−1",
          "3"
        ],
        "optionExplanations": [
          "Its radicand is −1.",
          "This gives zero divided by −4, a defined value.",
          "The denominator vanishes."
        ]
      },
      {
        "q": "A routine simplifies (x² − 9)/(x − 3) to x + 3. How should it preserve the original domain?",
        "answer": 2,
        "explanation": "Factoring and canceling are valid only where x − 3 is nonzero.",
        "options": [
          "Reject −3 and 3.",
          "Accept all real inputs.",
          "Reject only 3."
        ],
        "optionExplanations": [
          "At −3 the original numerator is zero and its denominator is −6.",
          "That adds a value at the original hole.",
          "The original denominator vanishes only there."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 1.2 Domain and Range",
        "https://openstax.org/books/precalculus-2e/pages/1-2-domain-and-range"
      ]
    ],
    "reasoningSteps": [
      "What changes if the entire fraction moves under the square root?",
      "Why can c(2) exist when the numerator is zero?",
      "How would an instrument limit of x ≤ 4 change the set of usable readings?"
    ]
  },
  "math-v08-deep-dive-function-range": {
    "question": "A temperature curve turns around midway through a test. Can the first and last readings reveal its full range?",
    "objectives": [
      "Find the exact output interval of a restricted quadratic.",
      "Test a proposed output by recovering all possible inputs."
    ],
    "prerequisite": "Evaluate squares and solve equations of the form z² = c.",
    "explanation": "The range asks which output levels the graph reaches. Imagine sweeping a horizontal line across the graph. A level belongs to the range if that line intersects at least one point whose input is allowed.\n\nFor T(t) = a(t − h)² + k with a positive, the square is smallest at t = h. That minimum k is attained only if the domain includes h. On a closed time interval, compare the turning point, when included, with both endpoints. A continuous quadratic takes all intermediate values.\n\nYou can also solve T(t) = y for t. Each possible sign of the square root gives a candidate time. A target can be reached twice, once or never after the time limits are applied. Excluding one endpoint does not remove its output if a different allowed time still produces it.",
    "why": "Sampling just the start and finish can miss the lowest temperature of a test cycle and overstate the minimum reading.",
    "example": "Use T(t) = (t − 3)² + 6 °C with t in minutes from 1 through 6. The endpoint values are 10 and 15 °C. At t = 3 the minimum is 6 °C, so the range is [6,15] °C. Solving T = 10 gives t = 1 and t = 5. Excluding the starting instant alone would leave 10 °C in the range.",
    "misconception": "A list of endpoint values can overlook a turning point inside the interval. Check whether the model reverses direction.",
    "labPlan": [
      "Plot T at whole minutes 1 through 6 and mark the lowest point.",
      "Draw the horizontal line at 7 °C. Verify the two crossings at minutes 2 and 4.",
      "Predict whether 14 °C is reached even though no whole-minute sample equals 14.",
      "Solve (t − 3)² = 8. Check that only 3 + √8 lies in the interval.",
      "Restrict the recording to minutes 4 through 6. Verify the new range [7,15] °C and explain why 6 °C disappeared."
    ],
    "memoryLadder": [
      "How does a horizontal line test membership in the range?",
      "Which quantity sets the turning time?",
      "What makes the endpoint farthest from the minimum important?",
      "Why can one output occur twice?",
      "How could discrete sampling change the list of measured values?"
    ],
    "checks": [
      {
        "q": "A test records y = (t − 2)² + 1 continuously for 0 ≤ t ≤ 3. What is the range?",
        "answer": 0,
        "explanation": "The vertex gives one and the farther endpoint gives five.",
        "options": [
          "[1,5]",
          "[2,5]",
          "[0,3]"
        ],
        "optionExplanations": [
          "At t = 2 the output reaches 1, and at t = 0 it reaches 5.",
          "Those endpoints omit the internal minimum.",
          "This is the input interval."
        ]
      },
      {
        "q": "For the same formula restricted to 3 ≤ t ≤ 5, how many times does y = 5 occur?",
        "answer": 1,
        "explanation": "The two algebraic candidates are t = 0 and t = 4.",
        "options": [
          "Zero",
          "Once",
          "Twice"
        ],
        "optionExplanations": [
          "The allowed time 4 produces five.",
          "Only 4 survives the time restriction.",
          "The candidate t = 0 falls outside the run."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 1.2 Domain and Range",
        "https://openstax.org/books/precalculus-2e/pages/1-2-domain-and-range"
      ],
      [
        "OpenStax, Precalculus 2e · 3.2 Quadratic Functions",
        "https://openstax.org/books/precalculus-2e/pages/3-2-quadratic-functions"
      ]
    ],
    "reasoningSteps": [
      "At which time does T stop decreasing?",
      "Which endpoint is farther from the turn, and how should its output compare?",
      "If the run ends just before minute six, can any earlier allowed time still give 15 °C?"
    ]
  },
  "math-v08-deep-dive-exponential-function": {
    "question": "A sensor’s excess signal falls to half its value every six minutes. How much should remain after just three minutes?",
    "objectives": [
      "Construct an exponential decay model from a half-life.",
      "Distinguish a decaying excess from a constant background."
    ],
    "prerequisite": "Use fractional powers and subtract a fixed baseline from a measurement.",
    "explanation": "A half-life H means the same proportion survives each interval of length H. For initial excess A, the first three half-life marks give A/2, A/4 and A/8. The exponent counts elapsed half-lives, so the model for time t is E(t) = A(1/2)^(t/H).\n\nFor a continuous exponential model, equal shorter intervals also multiply by a common factor. Two consecutive half-length intervals must multiply to one half. Their common positive factor is therefore √(1/2), about 0.7071. A straight line between the full-interval readings would imply a different midpoint.\n\nA detector may include a steady background B. In that case the displayed reading is B + E(t). Subtract B before checking ratios. Long after the initial signal, the excess approaches zero and the total approaches B. Repeated halving is a model to test against observations.",
    "why": "Failing to remove a baseline can make the same decaying signal appear to slow down near the bottom of a sensor’s range.",
    "example": "A sensor reads 90 units at time zero against a background of 10, so A = 80. With H = 6 min, the reading at 3 min is 10 + 80√(1/2) ≈ 66.57. At 6 min it is 50, and at 12 min it is 30. The excesses 80, 40 and 20 confirm the constant six-minute ratio.",
    "misconception": "A half-life applies to the decaying quantity. Dividing the whole reading by two also halves the fixed background and predicts readings that are too low.",
    "labPlan": [
      "Use a new initial reading of 132 units, a background of 4 and a half-life of 8 minutes.",
      "Make columns for elapsed minutes, excess and total. Fill the rows at 0, 8, 16 and 24 minutes.",
      "Check total readings of 132, 68, 36 and 20. Confirm the excess halves every row.",
      "Predict the four-minute reading with the square-root factor and verify approximately 94.51.",
      "Change only the background to 14 while preserving the original excess. Explain which column shifts by ten and which ratios stay fixed."
    ],
    "memoryLadder": [
      "What does the exponent t/H count?",
      "Why must t and H use the same unit?",
      "What fraction survives three half-lives?",
      "How do you recover the excess from a total reading?",
      "What value does the displayed signal approach after many half-lives?"
    ],
    "checks": [
      {
        "q": "A device goes from 70 to 40 units in one half-life while its background stays at 10. What comes next?",
        "answer": 2,
        "explanation": "The current excess of 30 halves to 15, then the background is added back.",
        "options": [
          "20 units",
          "10 units",
          "25 units"
        ],
        "optionExplanations": [
          "This halves the full reading, including the background.",
          "This subtracts the original 30-unit drop a second time.",
          "The next reading is 10 + 15."
        ]
      },
      {
        "q": "A signal has a half-life of 12 minutes. What factor applies to its excess over 18 minutes?",
        "answer": 0,
        "explanation": "The elapsed time spans 1.5 half-lives.",
        "options": [
          "About 0.354",
          "0.25",
          "0.75"
        ],
        "optionExplanations": [
          "The factor is (1/2)^1.5.",
          "This would require 24 minutes.",
          "That leaves more than half after more than one half-life."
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
      "How does subtracting 10 change the ratios of the six-minute readings?",
      "What must the product of two three-minute factors equal?",
      "What reading would a straight-line interpolation predict at minute three, and how could a measurement distinguish the models?"
    ]
  },
  "math-scientific-notation": {
    "question": "How do you estimate the memory needed for a very long recording without losing a factor of a thousand?",
    "objectives": [
      "Normalize products into scientific notation.",
      "Track units and check the order of magnitude of a data volume."
    ],
    "prerequisite": "Multiply decimals and add signed integers.",
    "explanation": "Write a nonzero number as a × 10ⁿ with integer n and 1 ≤ |a| < 10. The coefficient gives the significant digits and the exponent fixes their scale. Moving the decimal point left one place divides the coefficient by ten, so increase the exponent by one to preserve the value.\n\nWhen multiplying two quantities, multiply their coefficients, add the exponents and carry the units through the same operation. Normalize the result after multiplication. When dividing, divide coefficients and subtract the exponent of the denominator, including its sign.\n\nA unit conversion is another factor. A millisecond is 10⁻³ seconds and one decimal megabyte is 10⁶ bytes. A mebibyte uses 2²⁰ bytes instead. Specify which unit you use before comparing a recording with a storage limit.",
    "why": "Rough powers-of-ten estimates can reveal a unit error in an acquisition plan while the sample rate and duration can still be changed.",
    "example": "A recorder takes 2.5 × 10⁵ samples/s for 4.8 × 10² s. It collects 12 × 10⁷ = 1.2 × 10⁸ samples. At 4 bytes per sample, the raw payload is 4.8 × 10⁸ bytes, or 480 decimal MB. A second check gives 1 MB/s for 480 seconds. Both estimates omit headers.",
    "misconception": "When a coefficient of 12 becomes 1.2, the exponent must go up by one. Moving both numbers downward would shrink the result by a factor of 100.",
    "labPlan": [
      "A sensor produces 6.4 × 10⁴ samples/s and writes 2 bytes per sample. Calculate the byte rate.",
      "Check 1.28 × 10⁵ bytes/s. Multiply by 2.5 × 10³ seconds.",
      "Normalize the product and verify 3.2 × 10⁸ bytes.",
      "Convert the duration to milliseconds. Recompute after also converting the rate to bytes per millisecond.",
      "Confirm both routes give 320 decimal MB. Add a 5% overhead allowance and check 336 MB."
    ],
    "memoryLadder": [
      "What range does a normalized positive coefficient occupy?",
      "How do the exponents combine in a quotient?",
      "Express 0.000072 in scientific notation.",
      "Why should seconds disappear from a byte-volume calculation?",
      "How would doubling both sample rate and duration change the file size?"
    ],
    "checks": [
      {
        "q": "A trace lasts 3 × 10² seconds at 5 × 10⁴ bytes/s. What is its raw size in normalized form?",
        "answer": 1,
        "explanation": "The product 15 × 10⁶ needs one additional normalization step.",
        "options": [
          "1.5 × 10⁶ bytes",
          "1.5 × 10⁷ bytes",
          "8 × 10⁶ bytes"
        ],
        "optionExplanations": [
          "This reduced the coefficient without increasing the exponent.",
          "Fifteen million bytes gives a coefficient of 1.5.",
          "The rate and duration coefficients multiply."
        ]
      },
      {
        "q": "A 2 × 10⁻³ s interval contains 8 × 10² samples. What is the sample rate?",
        "answer": 2,
        "explanation": "Divide 8 by 2 and subtract −3 from 2.",
        "options": [
          "4 × 10⁻¹ samples/s",
          "1.6 × 10⁰ samples/s",
          "4 × 10⁵ samples/s"
        ],
        "optionExplanations": [
          "This adds the signed exponents instead of subtracting the denominator exponent.",
          "This multiplies the two quantities.",
          "Eight hundred samples in two milliseconds gives 400,000 per second."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, College Algebra 2e · 1.2 Exponents and Scientific Notation",
        "https://openstax.org/books/college-algebra-2e/pages/1-2-exponents-and-scientific-notation"
      ]
    ],
    "reasoningSteps": [
      "Which units cancel when rate is multiplied by duration?",
      "How many bytes per second does the recorder produce before the time factor enters?",
      "What scale error would arise if 480 milliseconds were entered as 480 seconds?"
    ]
  },
  "math-v06-logarithms-as-inverses": {
    "question": "How many times can a data set double before it crosses a storage limit that is not a power of two?",
    "objectives": [
      "Convert between logarithmic and exponential statements.",
      "Round a real-valued threshold correctly for a discrete doubling process."
    ],
    "prerequisite": "Evaluate integer powers and divide two quantities expressed in the same units.",
    "explanation": "For a base b > 0 with b ≠ 1, the expression log_b(x) asks for the unique real exponent y such that bʸ = x. Exponential outputs are positive, so a real logarithm accepts only x > 0. A base of one would give the same output for every exponent.\n\nTo solve A bᵗ = C with A and C positive, divide by A and take the logarithm of C/A. The ratio is dimensionless. If the calculator lacks the chosen base, use log_b(x) = ln(x)/ln(b). Raising b to the result checks the calculation.\n\nThe logarithm finds the crossing in a continuous extension of the model. If updates happen only in whole steps, compare the neighboring integer powers. A strict limit may even exclude a step that lands exactly on the threshold.",
    "why": "The rounding decision determines whether a capacity plan describes the last update that fits or the first one that exceeds the limit.",
    "example": "Start with 12 GB and double at each update. For a 300 GB limit, solve 2ⁿ = 300/12 = 25. The value ln(25)/ln(2) ≈ 4.64 lies between 4 and 5. Four updates produce 192 GB and five produce 384 GB. The last update within capacity is number four.",
    "misconception": "Rounding to the nearest integer can overshoot a limit. Identify whether the application asks for staying below a threshold or reaching it.",
    "labPlan": [
      "Start with 5 units and triple the value at each step. Set the upper limit to 200.",
      "Divide by the starting amount and bracket the ratio 40 between powers of three.",
      "Calculate ln(40)/ln(3) and check about 3.36 steps.",
      "Evaluate whole steps 3 and 4 to verify 135 and 405 units.",
      "Change the limit to 135. Compare the last allowed step under a strict inequality with the last allowed step when equality counts."
    ],
    "memoryLadder": [
      "Which exponent does log_b(x) return?",
      "Why must x be positive?",
      "What makes base one unsuitable?",
      "Evaluate log₂(1/8) by exponentiation.",
      "Which check confirms the last step that fits?"
    ],
    "checks": [
      {
        "q": "A file starts at 8 MB and doubles each round. Which expression solves for the exact round value at 100 MB in the continuous model?",
        "answer": 0,
        "explanation": "Divide the capacity by the initial file size before inverting the power.",
        "options": [
          "log₂(100/8)",
          "log₂(100)",
          "log₈(100/2)"
        ],
        "optionExplanations": [
          "This solves 2ⁿ = 12.5.",
          "That assumes an initial size of 1 MB.",
          "Eight is the initial size, while two is the growth factor."
        ]
      },
      {
        "q": "A 3 GB collection doubles each day. When does it first strictly exceed 48 GB?",
        "answer": 1,
        "explanation": "After four doublings the collection reaches exactly 48 GB.",
        "options": [
          "Day four",
          "Day five",
          "Day six"
        ],
        "optionExplanations": [
          "This reaches the boundary but does not exceed it.",
          "The next doubling brings the size to 96 GB.",
          "The limit has already been exceeded one day earlier."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 4.3 Logarithmic Functions",
        "https://openstax.org/books/precalculus-2e/pages/4-3-logarithmic-functions"
      ]
    ],
    "reasoningSteps": [
      "Why does taking the logarithm of 300 alone ignore the starting size?",
      "Which two powers of two bracket 25 without a calculator?",
      "How would the answer change if the storage rule required strictly less than 192 GB?"
    ]
  },
  "math-v06-determinants": {
    "question": "When a graphics transform flattens a drawing into a line, why can no inverse recover the original points?",
    "objectives": [
      "Compute a two-by-two determinant from its entries.",
      "Use its magnitude and sign to explain area scaling and orientation."
    ],
    "prerequisite": "Multiply a two-by-two matrix by a column vector and find a parallelogram’s area.",
    "explanation": "The columns of a two-by-two matrix A are the images of the two unit coordinate vectors. A unit square therefore becomes a parallelogram spanned by the columns. The determinant records the signed area of this image. Its magnitude gives the area scale for any shape under the same linear transformation.\n\nFor A = [[a,b],[c,d]], the signed area is ad − bc. A negative value indicates a reversal of orientation. Swapping the two columns reverses the sign while preserving the absolute area. A negative determinant is compatible with a perfectly reversible map.\n\nWhen the columns lie on the same line through the origin, the image has zero area. Different inputs then share an output. Conversely, a nonzero determinant guarantees a unique inverse for a square matrix in exact arithmetic. Rounding measurements can still cause trouble if the columns point in almost the same direction.",
    "why": "Before converting display coordinates back to local coordinates, a graphics tool needs to know whether the conversion has discarded an entire direction.",
    "example": "Let A = [[2,4],[1,2]]. Its determinant is 2×2 − 4×1 = 0. The second column is twice the first. Multiplying either (2,0) or (0,1) gives (4,2), so that output cannot identify the original input. Changing the lower-right entry to 3 gives determinant 2 and restores an area of two square units for the transformed unit square.",
    "misconception": "Zero area does not mean every point maps to the origin. A whole line of possible outputs can remain after one dimension disappears.",
    "labPlan": [
      "Draw the columns of B = [[3,1],[0,2]] as arrows from the origin. Complete their parallelogram.",
      "Compute its area from the horizontal base and vertical height. Confirm six square units.",
      "Exchange the columns and evaluate both determinants. Compare +6 with −6.",
      "Replace the second column with (6,0). Check that both arrows now lie on one axis.",
      "Find two distinct inputs giving (6,0) under the modified map and explain why an inverse would have to choose between them."
    ],
    "memoryLadder": [
      "What do a transform’s columns describe?",
      "Which expression gives the two-by-two determinant?",
      "What does a negative sign tell you?",
      "How does a determinant of −3 affect a region of area 4?",
      "How could you prove noninvertibility with just two inputs?"
    ],
    "checks": [
      {
        "q": "A drawing with area 5 goes through A = [[1,2],[3,4]]. What is the resulting area?",
        "answer": 2,
        "explanation": "The determinant is 4 − 6 = −2, so the area multiplier is two.",
        "options": [
          "−10 square units",
          "5 square units",
          "10 square units"
        ],
        "optionExplanations": [
          "The negative sign belongs to orientation. Geometric area is nonnegative.",
          "That would require determinant magnitude one.",
          "Multiply the original area by |−2|."
        ]
      },
      {
        "q": "A transform has columns (2,5) and (−4,−10). What fails when trying to reverse it?",
        "answer": 0,
        "explanation": "The second column is −2 times the first, so an entire input direction maps to zero.",
        "options": [
          "Different inputs can share an output.",
          "The output must always be negative.",
          "The transform reverses orientation but keeps area."
        ],
        "optionExplanations": [
          "For example, input (2,1) maps to the same point as the origin.",
          "A positive multiple of the first column has positive components.",
          "The columns are dependent, so the area vanishes."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Linear Algebra · Properties of Determinants",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-18-properties-of-determinants/"
      ],
      [
        "MIT OpenCourseWare, Linear Algebra · Inverse Matrix and Volume",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-20-cramers-rule-inverse-matrix-and-volume/"
      ]
    ],
    "reasoningSteps": [
      "What happens to the difference vector (2,−1) under the first matrix?",
      "How does the new lower-right entry separate the two previously identical outputs?",
      "Would reversing the column order change which of the two matrices is invertible?"
    ]
  },
  "math-v08-deep-dive-linear-function": {
    "question": "A test rig reports different totals at unevenly spaced times. Which calculation reveals whether it adds data at a constant rate?",
    "objectives": [
      "Recover a linear model from observations with unequal input spacing.",
      "Use a residual to test a prediction on a separate measurement."
    ],
    "prerequisite": "Subtract ordered pairs of readings and divide by a nonzero time interval.",
    "explanation": "A linear model y = mx + b changes its output by m units for every unit increase in x. Subtract two model values and the intercept cancels, leaving Δy = mΔx. A rate estimate therefore needs both the change in output and the interval over which it happened.\n\nAfter calculating m, solve b = y − mx using either observed point. The intercept is the model’s output at x = 0. If the experiment starts later, this value may be an extrapolation that requires a physical explanation. A line with nonzero b can have constant slope without being directly proportional.\n\nTwo points with distinct inputs always determine a line. Test its predictive value with another observation. The residual is the measured value minus the prediction. A systematic pattern of residuals across several readings can reveal a changing rate.",
    "why": "Separating fixed overhead from ongoing data growth improves estimates of how much storage an experiment will require.",
    "example": "At 2 min a log occupies 19 MB and at 7 min it occupies 49 MB. The slope is (49 − 19)/(7 − 2) = 6 MB/min. The intercept is 19 − 6×2 = 7 MB. At 10 min the model predicts 67 MB. A measured 69 MB gives a +2 MB residual, which calls for another observation before assuming the rate has changed.",
    "misconception": "A larger change in total size need not mean a higher rate. The longer observation interval may account for the difference.",
    "labPlan": [
      "Create a table of times 1, 3, 8 and 12 minutes with sizes 9, 17, 37 and 53 MB.",
      "Calculate the three changes in size, then divide each by its own elapsed time.",
      "Verify all three slopes equal 4 MB/min and recover the model y = 4t + 5.",
      "Test a fifth point of 68 MB at 15 min. Compute a residual of +3 MB.",
      "Compare a one-time 3 MB addition with a rise in rate from minute 12 to 15. Predict the size at minute 18 under both explanations, assuming each change persists as applicable. Check 80 and 83 MB.",
      "For contrast, move the x slider in the curve model from 1 to 3. Its tangent slope goes from 2 to 6. Explain why each tangent is a line yet no single slope describes the whole curve."
    ],
    "memoryLadder": [
      "What units should a slope carry?",
      "Why does subtracting two model readings remove the intercept?",
      "When is the intercept an extrapolation?",
      "What line has slope 3 and passes through (2,11)?",
      "What extra information does a third measurement provide?"
    ],
    "checks": [
      {
        "q": "A counter rises from 16 at second 3 to 36 at second 8. What constant rate fits those observations?",
        "answer": 1,
        "explanation": "The count changes by 20 over five seconds.",
        "options": [
          "2.5 counts/s",
          "4 counts/s",
          "20 counts/s"
        ],
        "optionExplanations": [
          "Dividing 20 by 8 assumes the interval began at zero.",
          "The ratio is (36 − 16)/(8 − 3).",
          "This is the total increase without the time denominator."
        ]
      },
      {
        "q": "The model predicts y = 5t + 8. At t = 6 the measured value is 35. What is the residual?",
        "answer": 2,
        "explanation": "At t = 6 the prediction is 38. Subtract it from the observation.",
        "options": [
          "+3",
          "+5",
          "−3"
        ],
        "optionExplanations": [
          "This reverses the order of subtraction.",
          "This omits the intercept and compares with 30.",
          "The measurement is three units below the prediction."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 2.1 Linear Functions",
        "https://openstax.org/books/precalculus-2e/pages/2-1-linear-functions"
      ]
    ],
    "reasoningSteps": [
      "What fixed contribution might explain the initial 7 MB?",
      "How could you recover the same intercept from the later reading?",
      "Would a +2 MB residual mean the model predicted too much or too little storage?"
    ]
  },
  "math-v08-deep-dive-quadratic-function": {
    "question": "A tracking camera samples a ball before and after its highest point. How can a quadratic estimate the peak it missed?",
    "objectives": [
      "Rewrite a quadratic in vertex form by completing the square.",
      "Decide whether the vertex gives an attainable maximum during a recorded interval."
    ],
    "prerequisite": "Expand a squared binomial and substitute values into a quadratic.",
    "explanation": "In a quadratic h(t) = at² + bt + c, the coefficient a is nonzero. At equally spaced times the differences between successive heights change by a constant amount. The sign of a tells whether the graph bends upward or downward.\n\nCompleting the square gives h(t) = a(t − p)² + q, where p = −b/(2a) and q = h(p). Values equally far from p have the same squared offset, which explains the symmetry. When a is negative the largest value over the entire real line occurs at p.\n\nA model may be valid for only part of that parabola. Check whether p lies within the measured interval. Compare the vertex, if included, with the endpoints. Extending a flight equation past the first impact can describe positions that a bouncing ball never actually reaches.",
    "why": "The highest sample in a video can fall below the true peak. A fitted trajectory makes the gap explicit, along with the assumptions behind the estimate.",
    "example": "Use the idealized height h(t) = −5t² + 15t + 2 in meters with t in seconds. Factoring −5 and completing the square gives −5(t − 1.5)² + 13.25. At 1 s and 2 s both readings are 12 m. The peak between them is 13.25 m at 1.5 s, so the one-second sampling grid misses 1.25 m.",
    "misconception": "The constant c is the height at time zero. It equals the peak of a downward-opening parabola only when the vertex occurs at zero.",
    "labPlan": [
      "Use h(t) = −2t² + 8t + 1 over 0 through 4 seconds. Predict which way it bends.",
      "Tabulate whole-second heights and verify 1, 7, 9, 7 and 1 m.",
      "Find the first differences and then their differences. Check that the second differences are all −4 m.",
      "Rewrite the model as −2(t − 2)² + 9 and confirm its symmetry.",
      "Limit the observations to 0 through 1.5 seconds. Verify the largest allowed value is now 8.5 m at the final time.",
      "For a second parabola, set the projectile model to 20 m/s and 30°. It uses ground-level launch and g = 9.81 m/s². Check the peak time 10/9.81 s against half the displayed flight time."
    ],
    "memoryLadder": [
      "Which coefficient rules out a straight line?",
      "What does the sign of the squared term tell you?",
      "How is the vertex read from vertex form?",
      "Which two times are symmetric about t = 3 if one is 1.2 s?",
      "Why might a model’s vertex lie outside the experiment?"
    ],
    "checks": [
      {
        "q": "A camera model is h(t) = −3(t − 4)² + 18. Over 2 ≤ t ≤ 5, when is its highest point?",
        "answer": 0,
        "explanation": "A nonpositive squared contribution is largest when it vanishes.",
        "options": [
          "4 s",
          "−4 s",
          "5 s"
        ],
        "optionExplanations": [
          "The squared offset is zero inside the recording window.",
          "This uses the wrong sign for the horizontal shift and lies outside the window.",
          "At the last instant the height has already fallen by 3 m."
        ]
      },
      {
        "q": "For h(t) = 2(t − 1)² + 3, what is the smallest value on 2 ≤ t ≤ 4?",
        "answer": 1,
        "explanation": "The vertex is excluded, so use the allowed input closest to one.",
        "options": [
          "3",
          "5",
          "21"
        ],
        "optionExplanations": [
          "That requires the unavailable input 1.",
          "At t = 2 the squared offset is one.",
          "This is the larger endpoint value at t = 4."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 3.2 Quadratic Functions",
        "https://openstax.org/books/precalculus-2e/pages/3-2-quadratic-functions"
      ]
    ],
    "reasoningSteps": [
      "Why do equal heights at 1 s and 2 s put the axis halfway between them?",
      "How does the coefficient −5 convert a 0.5 s timing offset into a height difference?",
      "Could this same peak be observed if the recording ended at 1.2 s?"
    ]
  },
  "physics-v08-deep-dive-gravitational-potential-energy-near-earth": {
    "question": "Two observers choose different floors as zero height. Can they still agree on the energy gained by a rising load?",
    "objectives": [
      "Calculate the gravitational energy change of a load near Earth.",
      "Verify that a new height reference leaves the change invariant."
    ],
    "prerequisite": "Subtract signed heights and use kilograms, meters and seconds.",
    "explanation": "Near Earth’s surface over a modest vertical distance, approximate the downward gravitational force by a constant mg. With height h measured upward, gravity does work −mgΔh during a rise. The gravitational potential energy of the Earth–load system changes by the opposite amount, ΔU = mgΔh.\n\nChoose a zero level and write U = mgh. A height below that level gives a negative value. If both heights are measured from a new origin a distance d higher, both energies decrease by the same amount mgd. Their difference stays fixed.\n\nA horizontal detour contributes no gravitational work because the gravitational force is vertical. A route with friction can still require extra energy from a motor. Separate the gravitational change, which depends on the endpoints, from the work done by other forces along the route.",
    "why": "Energy calculations for lifts and ramps can be compared across drawings with different reference levels if the initial and final center-of-mass heights are known.",
    "example": "A 4 kg load rises from 1 m to 3.5 m above a floor. With g = 9.8 m/s², it gains 4 × 9.8 × 2.5 = 98 J. Taking the floor as zero gives 39.2 J and 137.2 J. Taking a shelf 2 m above the floor as zero gives −39.2 J and 58.8 J. Both differences are 98 J.",
    "misconception": "Negative potential energy is possible when the load is below the chosen zero level. The sign alone does not tell you which way the load is moving.",
    "labPlan": [
      "In the projectile model choose 20 m/s and 30°. Use its value of g = 9.81 m/s² and assign a hypothetical mass of 2 kg.",
      "Read the peak height above launch, approximately 5.1 m. Compute the gain in gravitational energy and check about 100 J.",
      "Choose zero height 2 m above launch. Record the starting and peak heights as −2 m and about 3.1 m.",
      "Subtract the new energies and compare the result with the original gain. Explain any small display-rounding difference.",
      "Trace the flight back to launch height. Explain why the net gravitational change is zero even though the gain on the way up was positive."
    ],
    "memoryLadder": [
      "Which height enters mgh for a compact load?",
      "What sign does gravitational work have on a rising load?",
      "When is treating g as constant appropriate?",
      "How much energy does a 3 kg mass gain over 2 m at g = 9.8 m/s²?",
      "Why can two different routes require different motor work?"
    ],
    "checks": [
      {
        "q": "A 2 kg part descends from 7 m to 4 m at g = 9.8 m/s². What is ΔU?",
        "answer": 1,
        "explanation": "The signed height change is 4 − 7 = −3 m.",
        "options": [
          "+58.8 J",
          "−58.8 J",
          "−137.2 J"
        ],
        "optionExplanations": [
          "That is the work done by gravity during the descent.",
          "Multiply the weight 19.6 N by the signed change −3 m.",
          "This would describe descending all the way to the zero level."
        ]
      },
      {
        "q": "A chosen zero level moves upward by 1 m while a 5 kg part stays still. What changes at g = 9.8 m/s²?",
        "answer": 2,
        "explanation": "The new height coordinate is one meter smaller at the same physical location.",
        "options": [
          "The load gains 49 J of motion.",
          "Its potential energy coordinate rises by 49 J.",
          "The assigned energy falls by 49 J."
        ],
        "optionExplanations": [
          "Changing coordinates provides no force or motion.",
          "A higher zero level reduces the height coordinate.",
          "Both initial and final values shift equally, so the physical change stays zero."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 8.1 Potential Energy of a System",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/8-1-potential-energy-of-a-system/"
      ]
    ],
    "reasoningSteps": [
      "Why is the first energy negative in the shelf coordinates?",
      "How much did each energy shift when the reference rose two meters?",
      "If the same load reached 3.5 m by a longer ramp, which measured quantity could reveal friction?"
    ]
  },
  "physics-v08-evidence-lab-gravitational-potential-energy-near-earth": {
    "question": "Can a projectile’s maximum height account for all its launch energy?",
    "objectives": [
      "Use measured peak height to estimate a gravitational energy gain.",
      "Test an energy budget against the velocity component remaining at the peak."
    ],
    "prerequisite": "Resolve a launch speed into horizontal and vertical components and compute kinetic energy ½mv².",
    "explanation": "Consider an ideal projectile near Earth with no air resistance and a constant downward acceleration g. The vertical launch speed vᵧ is v sin θ when the launch angle is measured above horizontal. At the highest point the vertical speed is instantaneously zero.\n\nGravity is vertical, so the horizontal speed v cos θ persists throughout the flight. The increase in gravitational energy comes from the lost vertical kinetic energy. For a rise H, this predicts mgH = ½m(v sin θ)². Dividing by mg gives H = (v sin θ)²/(2g).\n\nUse the displayed height as one calculation route and the launch components as a second. A difference can arise from rounded readings. Both routes here use the same ideal model, so agreement checks arithmetic and implementation. A physical experiment would need independent measurements to test the assumptions.",
    "why": "A height-only estimate can undercount a projectile’s initial energy if a large fraction remains in horizontal motion.",
    "example": "Launch a modeled 1 kg ball at 20 m/s at 30°. The vertical component is 10 m/s, so the predicted gain is 50 J out of 200 J total. With g = 9.81 m/s² the ideal rise is about 5.097 m. The displayed 5.1 m gives 50.031 J. The remaining 150 J is horizontal kinetic energy.",
    "misconception": "A zero vertical speed at the top does not imply the ball stops. Only the vertical part of the velocity has vanished.",
    "labPlan": [
      "Set the projectile model to 20 m/s at 30°. Record the maximum height and calculate mgH for a 1 kg mass.",
      "Leave the speed fixed and predict how changing the angle to 60° affects the vertical energy.",
      "Set 60° and verify a displayed height near 15.3 m, giving about 150 J.",
      "Calculate ½m(v cos θ)² at 60° and check that the two energy terms total about 200 J.",
      "Repeat the calculation at 45°. Check an equal split of the launch energy and record the discrepancy from using the rounded height.",
      "Double the hypothetical mass on paper. Predict which energy terms double and why the model height remains fixed."
    ],
    "memoryLadder": [
      "Which launch component determines the peak height?",
      "What force would be needed to change horizontal momentum?",
      "How does gravitational energy scale with mass at fixed height?",
      "What happens to peak height if launch speed doubles at fixed angle?",
      "What independent data would let you test the no-drag approximation?"
    ],
    "checks": [
      {
        "q": "An ideal projectile carries 80 J initially and retains 30 J of horizontal kinetic energy at its peak. What is its gravitational energy gain?",
        "answer": 0,
        "explanation": "The increase equals the lost kinetic energy.",
        "options": [
          "50 J",
          "80 J",
          "110 J"
        ],
        "optionExplanations": [
          "Subtract the kinetic energy that remains from the launch total.",
          "This assumes both velocity components vanish.",
          "Adding the remaining energy would double count it."
        ]
      },
      {
        "q": "A model reports a peak rise of 4.0 m rounded to the nearest 0.1 m. For 2 kg at g = 10 m/s², what energy uncertainty comes from that rounding alone?",
        "answer": 1,
        "explanation": "The maximum rounding offset is half a display increment, or 0.05 m.",
        "options": [
          "About 2 J",
          "About 1 J",
          "About 0.05 J"
        ],
        "optionExplanations": [
          "This uses the entire 0.1 m increment as the one-sided error.",
          "A 20 N weight times 0.05 m gives a one-sided bound of 1 J.",
          "The height uncertainty must be multiplied by weight."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 8.1 Potential Energy of a System",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/8-1-potential-energy-of-a-system/"
      ]
    ],
    "reasoningSteps": [
      "What fraction of the initial speed is vertical at 30°?",
      "Why is the corresponding fraction of energy smaller than that speed fraction?",
      "What range of energy estimates could a height rounded to the nearest 0.1 m support for 1 kg?"
    ]
  },
  "physics-v08-deep-dive-doppler-effect": {
    "question": "Why does a passing sound source shift frequency by different amounts on approach and departure?",
    "objectives": [
      "Derive the observed frequency for a moving source from the spacing of successive wavefronts.",
      "Compare approaching and receding readings with a stationary observer."
    ],
    "prerequisite": "Relate frequency, period and wavelength for a periodic wave.",
    "explanation": "Use still air, a stationary receiver and a source moving directly toward it at speed u below the sound speed c. During one emission period T, the previous wavefront travels cT while the source advances uT. In front, the distance between successive wavefronts is (c − u)T.\n\nThe receiver gets wavefronts at speed c divided by their spacing. With emitted frequency f = 1/T, the received frequency on approach is f c/(c − u). Behind a receding source, successive fronts are separated by (c + u)T, giving f c/(c + u).\n\nAdding and subtracting the same speed in the denominator produces unequal changes in the quotient. If the receiver moves instead, it changes how rapidly it meets the fronts. The moving-source formula here applies only to the stated stationary-receiver geometry.",
    "why": "Frequency traces can distinguish an approaching source from a departing one even when the source emits a constant tone.",
    "example": "For f = 440 Hz, c = 343 m/s and u = 30 m/s, the approach reading is 440 × 343 / 313 ≈ 482.2 Hz. The departure reading is 440 × 343 / 373 ≈ 404.6 Hz. Relative to 440 Hz the shifts are about +42.2 and −35.4 Hz.",
    "misconception": "The source changes the spacing between successive wavefronts. In still air the fronts themselves continue traveling at the medium’s sound speed.",
    "labPlan": [
      "Set Source frequency to 440 Hz and Source speed to 0 m/s. Switch Direction and check that both readings stay at 440 Hz.",
      "Set 30 m/s and predict the sign of each shift before switching Direction.",
      "Record the displayed readings near 482 Hz and 405 Hz. Explain why integer rounding affects their differences.",
      "Change Source frequency to 220 Hz at the same speed. Verify that each unrounded prediction halves.",
      "Try 70 m/s at 220 Hz. Check about 276 Hz approaching and 183 Hz receding. Compare the two shift magnitudes without changing the source tone."
    ],
    "memoryLadder": [
      "How far does a wavefront move in one period?",
      "Which spacing shrinks on approach?",
      "Why does the denominator contain source speed?",
      "Which observed frequency equals the emitted frequency at zero speed?",
      "What needs to change in the model if the receiver moves?"
    ],
    "checks": [
      {
        "q": "A 300 Hz source approaches a stationary listener at 20 m/s in air with c = 320 m/s. Which frequency arrives?",
        "answer": 2,
        "explanation": "The compressed spacing gives 300 × 320/(320 − 20).",
        "options": [
          "About 282 Hz",
          "300 Hz",
          "320 Hz"
        ],
        "optionExplanations": [
          "This uses the receding denominator.",
          "That is the emitted frequency before the spacing changes.",
          "The denominator becomes 300 m/s and the quotient gives 320 cycles per second."
        ]
      },
      {
        "q": "Two sources approach at the same speed in the same air. One emits twice the frequency of the other. What happens to their observed frequencies?",
        "answer": 0,
        "explanation": "Both frequencies are multiplied by the same Doppler factor.",
        "options": [
          "The higher observation is twice the lower one.",
          "Their observations coincide.",
          "Each gains the same number of hertz."
        ],
        "optionExplanations": [
          "The ratio of emitted frequencies is preserved.",
          "Shared motion does not erase different emission periods.",
          "A fixed factor produces a larger absolute change for the higher frequency."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 17.7 The Doppler Effect",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/17-7-the-doppler-effect/"
      ]
    ],
    "reasoningSteps": [
      "Where is the source when it emits the second front?",
      "Why does the smaller denominator magnify the shift on approach?",
      "What assumption becomes questionable when the source passes beside the receiver rather than moving directly along their connecting line?"
    ]
  },
  "physics-v08-evidence-lab-wave-speed-frequency-wavelength": {
    "question": "An oscilloscope gives a time between crests. What else do you need to find the distance between them?",
    "objectives": [
      "Convert an observed period into frequency.",
      "Check wave speed using independently specified wavelength and period data."
    ],
    "prerequisite": "Convert milliseconds to seconds and work with reciprocals.",
    "explanation": "At a fixed point, the period T is the elapsed time from one crest to the next. The frequency f counts cycles per second, so f = 1/T. A spatial snapshot at one instant gives a different quantity. Wavelength λ is the distance between adjacent points at the same phase, such as successive crests.\n\nFor a periodic traveling wave, a crest advances one wavelength in one period. The phase speed is therefore v = λ/T = fλ. Hertz times meters gives meters per second. A time trace alone cannot establish wavelength without knowing the speed or making a spatial measurement.\n\nCompare measurements under controlled conditions. For a wave with fixed propagation speed, doubling frequency halves the wavelength. In a different medium the speed may change, so use the speed appropriate to each observation. An unlabeled drawing of a wave cannot supply distances in meters.",
    "why": "Matching a time trace to a spatial measurement helps detect mistakes in sensor units or an assumption about the propagation medium.",
    "example": "A crest passes every 4.0 ms. This gives T = 0.0040 s and f = 250 Hz. A separate spatial measurement places successive crests 1.36 m apart. Their product is 340 m/s. A second reading of 2.0 ms and 0.68 m gives 500 × 0.68 = 340 m/s again.",
    "misconception": "A crest and the next trough in a sinusoid are half a wavelength apart. Use matching phase points when measuring a full wavelength.",
    "labPlan": [
      "Set Frequency to 250 Hz in the wave model. Check the displayed period against 1000/250 milliseconds.",
      "Set 500 Hz and verify 2.00 ms. Leave amplitude fixed during the comparison.",
      "Pair those two readings with the separate example wavelengths 1.36 m and 0.68 m. Calculate the two speeds.",
      "At 400 Hz, predict a wavelength under the same 340 m/s assumption. Check 0.85 m and a model period of 2.50 ms.",
      "Suppose a real spatial measurement gives 0.80 m at 400 Hz. Compute 320 m/s and identify which assumptions or measurements to recheck."
    ],
    "memoryLadder": [
      "What does one period measure?",
      "Which two spatial points define a wavelength?",
      "Why must milliseconds be converted before taking the reciprocal in hertz?",
      "Find λ for 200 Hz at 300 m/s.",
      "Which extra measurement could test a speed inferred from a time trace?"
    ],
    "checks": [
      {
        "q": "A sensor records six complete cycles in 0.030 s. Adjacent crests are 1.5 m apart. What is the wave speed?",
        "answer": 1,
        "explanation": "The frequency is 6/0.030 = 200 Hz and each cycle advances 1.5 m.",
        "options": [
          "50 m/s",
          "300 m/s",
          "About 133 m/s"
        ],
        "optionExplanations": [
          "This assumes only one cycle occurs in 0.030 s.",
          "Multiply 200 cycles per second by 1.5 meters per cycle.",
          "Dividing frequency by wavelength gives the wrong dimensions."
        ]
      },
      {
        "q": "At a fixed propagation speed, a period falls from 8 ms to 2 ms. What happens to the wavelength?",
        "answer": 2,
        "explanation": "The relation λ = vT makes wavelength proportional to period at a fixed speed.",
        "options": [
          "It grows fourfold.",
          "It stays fixed.",
          "It becomes one quarter as long."
        ],
        "optionExplanations": [
          "Frequency grows fourfold while wavelength decreases.",
          "A fixed speed alone does not freeze the spatial spacing.",
          "The wave advances for one quarter of the original time per cycle."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 16.1 Traveling Waves",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/16-1-traveling-waves/"
      ],
      [
        "OpenStax, University Physics I · 17.2 Speed of Sound",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/17-2-speed-of-sound/"
      ]
    ],
    "reasoningSteps": [
      "Why would the product of period and wavelength have the wrong units for speed?",
      "Which of the two observations places more crests in a one-meter span?",
      "Can the equal speeds alone prove the measurements came from the same medium?"
    ]
  },
  "physics-v08-deep-dive-sound-frequency-and-pitch": {
    "question": "If a sound wave has twice as many cycles in the same interval, which properties of the tone change?",
    "objectives": [
      "Distinguish a measured frequency from the perception of pitch.",
      "Relate a change in frequency to the period and wavelength of a pure tone."
    ],
    "prerequisite": "Read a time axis and count complete cycles of a repeating pattern.",
    "explanation": "A microphone records pressure changes over time. For a pure sinusoidal tone the frequency is the number of complete oscillations per second. Pitch describes how high or low that tone sounds. For ordinary audible pure tones, increasing frequency generally raises perceived pitch.\n\nAmplitude describes the size of the pressure excursions. Changing amplitude alone changes the vertical scale of a sinusoidal trace while leaving its period fixed. Loudness is a perception influenced by amplitude and also by frequency and the listener. Equal amplitudes at two frequencies need not sound equally loud.\n\nFor a fixed sound speed v, the wavelength is v/f. A higher-frequency tone fits more cycles into the same time and more wavelengths into the same distance. Treat frequency as a measured quantity and any description of pitch as a comparison made by a listener.",
    "why": "When diagnosing a periodic hum, a taller waveform can indicate a change in signal strength even if its repetition rate remains stable.",
    "example": "A trace shows five cycles in 20 ms, so f = 5/0.020 = 250 Hz and T = 4 ms. A second trace shows ten cycles in 20 ms, giving 500 Hz and 2 ms. At 343 m/s their wavelengths are 1.372 m and 0.686 m. For pure tones at comparable audible levels, the second is generally perceived as higher.",
    "misconception": "The height of a trace does not set its frequency. Changing the vertical gain can make a recorded signal look larger without changing any cycle times.",
    "labPlan": [
      "Set the wave model to 220 Hz and amplitude 20%. Record the period, about 4.55 ms.",
      "Keep amplitude fixed and change to 440 Hz. Check the period near 2.27 ms and predict the direction of the pitch change.",
      "At 440 Hz raise amplitude to 40%. Identify which vertical and timing features change.",
      "Use 343 m/s to estimate wavelengths at 220 and 440 Hz. Verify about 1.56 and 0.78 m.",
      "Return to 220 Hz with amplitude at 40%. Describe the difference from the initial display using separate words for height and repetition rate. All comparisons can be made visually."
    ],
    "memoryLadder": [
      "What does the unit hertz count?",
      "How is pitch different from a pressure measurement?",
      "What happens to period when frequency doubles?",
      "Why might equal pressure amplitudes sound different?",
      "Which signal feature changes when only the vertical display gain increases?"
    ],
    "checks": [
      {
        "q": "A recorded pure tone changes from six to nine cycles per 30 ms while its peak pressure stays fixed. What changed?",
        "answer": 0,
        "explanation": "The same duration now contains more cycles, raising the frequency from 200 to 300 Hz.",
        "options": [
          "Frequency increased and pitch will generally be higher.",
          "Only the amplitude increased.",
          "The period increased."
        ],
        "optionExplanations": [
          "The cycle count rose by a factor of 1.5 at the same peak pressure.",
          "The pressure peaks stayed fixed and the cycle count changed.",
          "A larger number of cycles in the same interval means a shorter period."
        ]
      },
      {
        "q": "A 400 Hz source emits into air with a sound speed of 340 m/s. What is its wavelength?",
        "answer": 1,
        "explanation": "Use λ = v/f for the stated medium.",
        "options": [
          "About 1.18 m",
          "0.85 m",
          "2.5 m"
        ],
        "optionExplanations": [
          "This reverses speed and frequency.",
          "Dividing 340 m/s by 400 cycles/s gives 0.85 m per cycle.",
          "The number 2.5 describes the period in milliseconds."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 17.1 Sound Waves",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/17-1-sound-waves/"
      ],
      [
        "OpenStax, University Physics I · 17.3 Sound Intensity",
        "https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity"
      ],
      [
        "OpenStax, University Physics I · 17.2 Speed of Sound",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/17-2-speed-of-sound/"
      ]
    ],
    "reasoningSteps": [
      "Which trace would cross the centerline more often in the same time interval?",
      "How could two traces have different amplitudes but identical crest times?",
      "If the sound speed changed while the source kept its frequency, which spatial measurement would change?"
    ]
  },
  "physics-v08-evidence-lab-sound-frequency-and-pitch": {
    "question": "A technician blames a higher-pitched tone on a gain adjustment. What comparison would test that explanation?",
    "objectives": [
      "Design paired trials that isolate frequency from amplitude.",
      "Use timing measurements to evaluate a pitch claim without relying on listening alone."
    ],
    "prerequisite": "Calculate frequency from elapsed time and distinguish a cycle from a single crest.",
    "explanation": "A useful test changes one factor at a time. First hold the frequency fixed while adjusting the vertical amplitude. Next hold amplitude fixed and change frequency. The first pair isolates a gain change. The second provides a comparison showing how the timing responds when the frequency really changes.\n\nMeasure the elapsed time between corresponding points separated by several cycles. If N full cycles occupy Δt seconds, f = N/Δt. Starting and ending at crests makes the interval count one less than the number of marked crests. Spanning several cycles reduces the influence of a fixed endpoint timing error.\n\nA shorter period supports a higher physical frequency. For an audible pure tone this generally predicts a higher pitch. A display alone cannot report what a listener perceived. Record any listening observation separately from the numerical result and keep the comparison available without audio.",
    "why": "A controlled comparison can distinguish a gain change in a recording chain from a real shift in the rate of a vibrating source.",
    "example": "In trace A the first and sixth crest occur at 2 and 22 ms. Five cycles occupy 20 ms, giving 250 Hz. Trace B doubles the vertical height but keeps those crest times, also giving 250 Hz. Trace C matches A’s height yet places its sixth crest at 12 ms after a first crest at 2 ms. Five cycles in 10 ms give 500 Hz. Only C shows a frequency increase.",
    "misconception": "Six marked crests bound five complete crest-to-crest intervals. Counting the marks as cycles would overestimate the frequency.",
    "labPlan": [
      "Make a table with columns for trial, frequency setting, amplitude setting, period and predicted pitch relative to trial A.",
      "Use 250 Hz and 20% for A. Check 4.00 ms and predict the duration of five cycles.",
      "Use 250 Hz and 40% for B. Verify that five cycles still take 20 ms despite the increased height.",
      "Use 500 Hz and 20% for C. Verify a 2.00 ms period and a five-cycle span of 10 ms.",
      "Add D at 500 Hz and 40%. Compare C with D and B with D to isolate each factor a second time.",
      "Identify which result would contradict a gain-only explanation. Keep predicted pitch separate from any actual listening observations."
    ],
    "memoryLadder": [
      "Which two settings must remain documented for each trial?",
      "How many complete intervals lie between the first and fourth crest?",
      "Why measure several cycles at once?",
      "Which pair tests amplitude at constant frequency?",
      "What evidence would show a frequency change even without audio?"
    ],
    "checks": [
      {
        "q": "The second crest occurs at 1 ms and the tenth at 17 ms. What frequency does the trace imply?",
        "answer": 2,
        "explanation": "Eight complete intervals occupy 16 ms, or 0.016 s.",
        "options": [
          "625 Hz",
          "562.5 Hz",
          "500 Hz"
        ],
        "optionExplanations": [
          "Ten is the final crest label, not the number of elapsed cycles.",
          "This counts nine marked crests rather than eight intervals.",
          "Divide 8 cycles by 0.016 seconds."
        ]
      },
      {
        "q": "Which comparison best isolates the effect of changing amplitude on the displayed period?",
        "answer": 0,
        "explanation": "Hold frequency constant and change only amplitude.",
        "options": [
          "300 Hz at 20% versus 300 Hz at 50%",
          "300 Hz at 20% versus 600 Hz at 20%",
          "300 Hz at 20% versus 600 Hz at 50%"
        ],
        "optionExplanations": [
          "The two trials share a repetition rate and differ only in amplitude.",
          "That isolates a frequency change.",
          "Changing both settings prevents attributing a difference to amplitude alone."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, University Physics I · 17.1 Sound Waves",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/17-1-sound-waves/"
      ],
      [
        "OpenStax, University Physics I · 17.3 Sound Intensity",
        "https://openstax.org/books/university-physics-volume-1/pages/17-3-sound-intensity"
      ],
      [
        "OpenStax, University Physics I · 16.1 Traveling Waves",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/16-1-traveling-waves/"
      ]
    ],
    "reasoningSteps": [
      "Why use the same time scale for all three traces?",
      "What variable is controlled in the comparison of A and C?",
      "If both endpoint readings are shifted by exactly 1 ms, how will their difference change?"
    ]
  },
  "cloud-v06-lab-kubernetes-resource-scheduling": {
    "question": "Why can a Pod stay pending when the cluster has more than enough free CPU and memory in total?",
    "objectives": [
      "Calculate which nodes can satisfy both requests of one Pod.",
      "Distinguish resource filtering from the scheduler’s choice among eligible nodes."
    ],
    "prerequisite": "Subtract quantities in the same units and read CPU cores and gibibytes (GiB) as separate capacities.",
    "explanation": "A Pod runs on one node. For a first scheduling model, subtract resources already requested by existing Pods from each node’s allocatable CPU and memory. Keep the two results together as a pair. A graph of low current CPU use can coexist with little room for new requests.\n\nA node passes the resource check only if the Pod fits both remaining amounts. A CPU surplus on one node cannot make up for a memory shortage on another. Limits govern runtime behavior and can differ from requests. Here every request is explicit, so no limit is needed to calculate fit.\n\nResource fit produces candidates. A cluster can also filter by placement rules and score the survivors. The page’s simulator uses three fixed budgets and its own demonstration preference. Treat the number of feasible nodes as the result to predict. Repeated trials do not reserve resources.",
    "why": "An engineer deciding whether to add capacity needs to know whether the workload can fit on any single machine.",
    "example": "Node A has 4 CPU and 8 GiB allocatable, with 1 CPU and 6 GiB already requested. Node B has 8 CPU and 16 GiB, with 7 CPU and 9 GiB requested. Their remaining pairs are (3, 2) and (1, 7). A Pod asking for 2 CPU and 4 GiB fails on memory at A and CPU at B despite a combined 4 CPU and 9 GiB.",
    "misconception": "Free memory and idle CPU from a usage graph describe runtime activity. Scheduling must account for commitments to existing workloads.",
    "labPlan": [
      "Use the simulator or write down its available pairs for A, B and C as (4, 8), (8, 16) and (2, 4).",
      "Set the Pod to 2 CPU and 4 GiB. Predict which nodes fit before pressing Schedule Pod. Check for three candidates.",
      "Keep CPU at 2 and raise memory to 5 GiB. Find the node that drops out and the resource that excluded it.",
      "At 5 CPU and 8 GiB only B qualifies. Increase memory to 17 GiB and check that the feasible set becomes empty.",
      "On paper give B a preexisting reservation of 4 CPU and 1 GiB. Repeat the 5 CPU and 8 GiB trial. Explain why the simulator’s unchanged budget now gives a different result."
    ],
    "memoryLadder": [
      "What does allocatable capacity exclude from the scheduler’s budget?",
      "Why check CPU and memory independently?",
      "Which request does a memory-rich but CPU-poor node fail?",
      "For 500 millicores per Pod, how many fit in 2 CPU if memory is ample?",
      "What evidence would establish that an eligible node was actually selected?"
    ],
    "checks": [
      {
        "q": "A node has 6 CPU and 12 GiB allocatable. Existing requests total 4 CPU and 7 GiB. Which new request fits?",
        "options": [
          "3 CPU and 4 GiB",
          "2 CPU and 5 GiB",
          "1 CPU and 6 GiB"
        ],
        "answer": 1,
        "optionExplanations": [
          "This exceeds remaining CPU by one core.",
          "Both requests fit exactly.",
          "Memory is one GiB short."
        ],
        "explanation": "Subtract the existing commitments first. The remaining budget is 2 CPU and 5 GiB."
      },
      {
        "q": "Four nodes each have 1 CPU and 8 GiB remaining. One Pod requests 2 CPU and 2 GiB. What does the resource filter produce?",
        "options": [
          "Four candidates",
          "Two candidates by pairing nodes",
          "No candidates"
        ],
        "answer": 2,
        "optionExplanations": [
          "All pass memory, but every CPU budget is too small.",
          "The filter cannot combine two nodes into a host for one Pod.",
          "Every node falls one CPU short."
        ],
        "explanation": "One machine must satisfy the entire Pod request."
      }
    ],
    "sources": [
      [
        "Kubernetes · Resource requests, limits and scheduling",
        "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      ]
    ],
    "reasoningSteps": [
      "Which node has the greater remaining CPU budget after subtracting commitments?",
      "What would have to change on that same node for the Pod to fit?",
      "Could freeing CPU on the other node produce a second solution without moving memory?"
    ]
  },
  "cloud-backup-321": {
    "question": "Three copies of a project sit in one studio. Which copy survives a loss of the entire building?",
    "objectives": [
      "Audit a backup arrangement against the three counts in the 3-2-1 rule.",
      "Identify a shared failure that could still make several copies unusable."
    ],
    "prerequisite": "Distinguish the current working data from a retained copy that can be restored.",
    "explanation": "The traditional 3-2-1 rule calls for three copies in total, including the working copy, on at least two kinds of storage media, with at least one copy offsite. Start with a particular dataset and version. Two copies of an older project cannot restore a drawing created this morning.\n\nNext, mark what each copy depends on. Two drives in the same building share a location risk. Copies managed through one account may share a deletion risk. Offsite describes location. Offline describes reachability. Record both properties separately.\n\nA restoration exercise checks what counting cannot. Use a harmless sample, recover it into a separate workspace and compare it with a known result. Record the version, elapsed time and which dependencies were required. One successful sample establishes evidence for that sample only.",
    "why": "A team can spend money adding storage while leaving the project vulnerable to the same interruption as before.",
    "example": "A design team has the current project on an SSD, a nightly copy on a magnetic disk in the same studio and a weekly export on tape stored elsewhere. That gives three copies, three media types and one offsite copy. If the studio is lost Thursday morning and the last offsite export was Monday morning, up to three days of new work may be missing.",
    "misconception": "Three folders on one volume share the device. Copying a file into more folders cannot protect against losing that volume.",
    "labPlan": [
      "Sketch a fictional design file on a laptop SSD and two external hard disks kept beside it.",
      "Count three copies, two media types and zero offsite copies. Cross out all devices in the room and count the survivors.",
      "Move one external disk to a second location in the drawing. Repeat the room-loss scenario and identify the surviving version.",
      "Give the offsite version a Friday 18:00 timestamp and the interruption a Monday 06:00 timestamp. Verify the 60-hour gap.",
      "Suppose the team can tolerate a 24-hour gap. Propose a shorter offsite copy interval and specify how you would check that the latest copy can be opened."
    ],
    "memoryLadder": [
      "Does the original count toward three?",
      "What risk does the offsite copy address?",
      "How can two locations share one administrative failure?",
      "Why check the timestamp on each surviving copy?",
      "What evidence would demonstrate a usable recovery of a specific drawing?"
    ],
    "checks": [
      {
        "q": "An original SSD and two backup tapes are all in one facility. Which change fills the missing part of 3-2-1?",
        "options": [
          "Store one current tape at a separate site.",
          "Add another tape to the same cabinet.",
          "Use a different folder on the SSD."
        ],
        "answer": 0,
        "optionExplanations": [
          "One copy now survives loss of the original facility.",
          "This increases copy count without changing location risk.",
          "The additional folder still depends on the same room and device."
        ],
        "explanation": "The setup already has three copies and two media types. It lacks a second location."
      },
      {
        "q": "Only a Tuesday 08:00 offsite version survives an interruption on Wednesday at 14:00. How old is the surviving version?",
        "options": [
          "6 hours",
          "24 hours",
          "30 hours"
        ],
        "answer": 2,
        "optionExplanations": [
          "That counts only the difference between clock readings.",
          "There are six additional hours after Wednesday morning.",
          "The timestamp gap is 24 + 6 hours."
        ],
        "explanation": "One day plus six hours separates the two timestamps."
      }
    ],
    "sources": [
      [
        "Backblaze · The 3-2-1 backup strategy",
        "https://www.backblaze.com/blog/the-3-2-1-backup-strategy/"
      ],
      [
        "UK NCSC · Maintaining separate recoverable copies",
        "https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks"
      ]
    ],
    "reasoningSteps": [
      "Which drawing would you ask the team to recover first to test the age of the offsite copy?",
      "What changes if the last complete export quietly failed on Monday?",
      "Which copies depend on the studio even though their storage technologies differ?"
    ]
  },
  "cloud-v05-offline-backups-and-ransomware": {
    "question": "A disconnected backup survived a ransomware incident. What would establish that it is safe and useful to restore?",
    "objectives": [
      "Distinguish physical isolation, encryption and recoverability.",
      "Choose a candidate recovery point from a timeline and state what remains unverified."
    ],
    "prerequisite": "Read a backup timestamp and distinguish the time a fault began from the time someone noticed it.",
    "explanation": "An offline backup is kept outside the normal live system’s reach between backup operations. That separation can protect a retained version when ordinary files and connected copies are damaged together. Encryption serves a different purpose by protecting the contents if media are exposed. Recovery also depends on authorized access to the means of decryption.\n\nWork backward from evidence about the earliest affected data. A recent successful job may have copied already damaged files. Retaining several generations gives a recovery team alternatives. A timestamp alone cannot establish that a candidate predates the incident.\n\nUse an isolated recovery exercise with trusted systems and approved procedures. Verify that authorized staff can access the selected generation, read the data and complete a representative workflow. Compare known records against an independent reference. Keep the affected environment separate during evaluation and document any uncertainty before return to service.",
    "why": "A backup job can finish successfully even when it preserves an unusable version. Testing exposes that distinction before a team depends on it.",
    "example": "In a fictional exercise, Monday’s export contains 80 orders and Tuesday’s contains 88. Corruption is first known to affect Wednesday’s records, but staff notice it on Friday. Tuesday is a candidate. If an independent Tuesday reconciliation lists 90 orders, the two-order discrepancy needs investigation before declaring that export usable.",
    "misconception": "The newest reachable file is not necessarily the newest trustworthy version. A passing media check also cannot establish that every business record is correct.",
    "labPlan": [
      "Use only a paper timeline. Mark Monday, Tuesday and Thursday copies and a Friday detection time.",
      "Place the first confirmed damaged record on Wednesday. Select an earlier candidate and explain why Thursday needs further scrutiny.",
      "Move the earliest confirmed damage to Tuesday morning before the export. Identify which earlier candidate remains.",
      "Write three fictional acceptance checks for a clean recovery exercise, covering authorized access, expected records and one application task.",
      "Suppose a sample file opens but totals disagree. Record the test as incomplete and name the independent evidence you would request."
    ],
    "memoryLadder": [
      "What does disconnecting a copy help protect?",
      "Which recovery dependency does encryption introduce?",
      "Why keep more than one generation?",
      "How can detection time differ from the earliest affected record?",
      "Which check tests business completeness beyond opening a file?"
    ],
    "checks": [
      {
        "q": "A Thursday backup completed after the first known record damage. A Tuesday copy is available. What is the defensible next step in a rehearsal?",
        "options": [
          "Declare Thursday clean because the job completed.",
          "Evaluate Tuesday in isolation against independent records.",
          "Declare Tuesday safe from its date alone."
        ],
        "answer": 1,
        "optionExplanations": [
          "Job success does not validate the records it copied.",
          "This tests an earlier candidate while preserving uncertainty.",
          "The earliest known damage may not be the first actual damage."
        ],
        "explanation": "Timing narrows the candidates. A controlled check is needed to establish usability."
      },
      {
        "q": "The test team can read its archive but cannot complete a sample order lookup. Which conclusion fits?",
        "options": [
          "The archive is accessible, while service recovery remains unproven.",
          "The service is fully recovered.",
          "The archive must be physically damaged."
        ],
        "answer": 0,
        "optionExplanations": [
          "These observations cover distinct layers of recovery.",
          "The essential task still fails.",
          "An application or dependency issue could explain the failure."
        ],
        "explanation": "Readable storage is one prerequisite. The workflow check still failed."
      }
    ],
    "sources": [
      [
        "UK NCSC · Backups and recovery following ransomware",
        "https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks"
      ],
      [
        "NIST SP 800-34 Rev. 1 · Contingency plans and exercises",
        "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      ]
    ],
    "reasoningSteps": [
      "Which observation supports treating Tuesday as a candidate?",
      "Does a discrepancy of two reveal which individual orders are absent?",
      "What would you compare if two files contained equal counts but different order identifiers?"
    ]
  },
  "cloud-v05-lab-correlate-metrics-logs-and-traces": {
    "question": "Two requests fail within one second. How can you tell which log message belongs to the slow trace?",
    "objectives": [
      "Connect a measured symptom to a specific request using trace and span identifiers.",
      "Distinguish what one correlated example shows from what a population metric establishes."
    ],
    "prerequisite": "Read millisecond timestamps and divide a count of affected requests by a total.",
    "explanation": "Start with a metric for one operation, region and time window. Count eligible requests once, then count the ones that crossed the chosen threshold. This locates a change and describes its size. A single aggregate cannot reconstruct an individual request.\n\nSelect a trace from the same population and interval. A trace identifier links work across the request, while each span identifier distinguishes one operation within that trace. If trace context is recorded with a log event, match the trace first and the specific span when available.\n\nTwo events can share a timestamp without belonging to the same request. Conversely, clocks can differ slightly across services. Confirm the service, operation and timing after matching identifiers. Compare additional slow and healthy requests before treating the observed pattern as a likely explanation.",
    "why": "Matching evidence by request can keep a team from pursuing an unrelated error that happened to appear on the same dashboard.",
    "example": "During one minute, 12 of 300 searches took over a second, a 4% slow fraction. Trace T7 includes a catalog span S2 from 100 to 980 ms. Two retry logs appear at 400 ms, one tagged T8/S2 and one T7/S2. Only T7/S2 links directly to the selected span. Its 880 ms duration still leaves other work to account for in a 1,200 ms trace.",
    "misconception": "A matching timestamp suggests where to look. Even a matching trace and span show association without establishing that the logged event caused the delay.",
    "labPlan": [
      "Write a metric card for 20 slow searches out of 400 in the west region and calculate the 5% fraction.",
      "Draw trace A lasting 1,100 ms with a lookup span L from 80 to 930 ms. Add trace B lasting 200 ms.",
      "Place log cards A/L and B/L at 120 ms. Select the card for A’s lookup and explain which identifier ruled out the other.",
      "Calculate 850 ms inside A’s lookup and 250 ms outside it. Mark the uncovered time without assigning it a cause.",
      "Find a hypothetical fast trace that also contains a retry. Explain which additional comparison would test whether retry frequency or duration differs between the groups."
    ],
    "memoryLadder": [
      "What defines the denominator of the slow fraction?",
      "What does a shared trace ID connect?",
      "Which field narrows a log event to one operation?",
      "What can clock differences do to a timestamp-only match?",
      "How would a healthy comparison group change your interpretation?"
    ],
    "checks": [
      {
        "q": "Trace P contains spans S1 and S2. Which record best associates a delay with S2 specifically?",
        "options": [
          "A nearby log with no identifiers",
          "A record marked P/S1",
          "A record marked P/S2"
        ],
        "answer": 2,
        "optionExplanations": [
          "Several requests could share that time.",
          "It belongs to the same request but a different operation.",
          "Both the request and the operation match."
        ],
        "explanation": "A matching pair narrows the event to the intended request and operation."
      },
      {
        "q": "A dashboard shows 30 slow requests among 600. One sampled slow trace includes a timeout. What can you report?",
        "options": [
          "All 30 slow requests timed out.",
          "Five percent were slow and one sampled case included a timeout.",
          "Only one request was slow."
        ],
        "answer": 1,
        "optionExplanations": [
          "One trace cannot characterize the other 29.",
          "Both parts are supported by the supplied evidence.",
          "The dashboard counted 30 across the interval."
        ],
        "explanation": "The metric establishes a fraction and the trace establishes an individual observation."
      }
    ],
    "sources": [
      [
        "OpenTelemetry · Context propagation",
        "https://opentelemetry.io/docs/concepts/context-propagation/"
      ],
      [
        "OpenTelemetry · Trace fields in log records",
        "https://opentelemetry.io/docs/specs/otel/logs/data-model/"
      ]
    ],
    "reasoningSteps": [
      "Which measurement would still be available if no traces were sampled?",
      "Would a match on S2 alone distinguish the two log cards?",
      "If the retry disappeared but the span duration stayed fixed, how would that affect your hypothesis?"
    ]
  },
  "cloud-terraform-declarative": {
    "question": "How can the same Terraform configuration produce three different plans?",
    "objectives": [
      "Derive dependencies from references in a small design.",
      "Predict which changes a normal plan might propose as the observed starting state changes."
    ],
    "prerequisite": "Distinguish a description of the desired result from a sequence of commands.",
    "explanation": "Terraform configuration describes managed objects, their arguments and the relationships between them. A reference to another resource’s attribute creates a dependency that Terraform can use to order operations. Moving the referring block higher in a file leaves that relationship intact.\n\nIn a normal plan, Terraform uses state to associate declared resources with remote objects. Providers report the current values of known objects when refresh succeeds. Terraform compares what it observes against the configuration and proposes operations to reconcile differences.\n\nThe proposal depends on the starting conditions and the provider’s supported changes. An attribute change can require replacement or permit an in-place update. Some values remain unknown until an earlier action completes. Review the proposed operations before deciding to apply anything.",
    "why": "An unchanged configuration can produce a surprising proposal after an outside edit. Reading the plan against the observed state helps explain why.",
    "example": "A model declares network N and subnet S, with S referencing N’s ID. In an empty environment with empty state, expect two creates, N before S. With both managed objects present and matching, expect no changes. If S alone is missing on a successful refresh, expect one create for S using the existing network.",
    "misconception": "Writing the network block first does not create a dependency by itself. The subnet’s reference supplies the relationship.",
    "labPlan": [
      "Draw a network, subnet and compute instance. The subnet consumes the network ID and the instance consumes the subnet ID.",
      "Connect each consumer to the ID it needs. Predict a valid creation sequence, then list the declarations in reverse order and check which dependencies remain.",
      "Start with all three tracked and matching. Record a zero-change plan under the stated assumptions.",
      "Remove only the instance from the observed inventory. Predict a single create, assuming its dependencies still match.",
      "Change a subnet argument on paper. Identify the provider or plan information needed to decide whether that means an update or replacement."
    ],
    "memoryLadder": [
      "What does a resource reference express?",
      "What connects a resource address to a managed object?",
      "What does a successful refresh contribute?",
      "Why can a value remain unknown during planning?",
      "How can two workspaces with identical files require different actions?"
    ],
    "checks": [
      {
        "q": "A service refers to a queue ID. The service declaration appears first in the file. What governs the dependency?",
        "options": [
          "The service appears first and must be created first.",
          "A file name determines the order.",
          "The service’s reference to the queue ID."
        ],
        "answer": 2,
        "optionExplanations": [
          "Text order does not override a dependency.",
          "File names organize configuration within the module.",
          "Terraform can infer an ordering constraint from that expression."
        ],
        "explanation": "The reference expresses that the service needs the queue’s result."
      },
      {
        "q": "Yesterday’s plan was empty. Today a successful refresh confirms one tracked, still-required object is missing. Nothing else changed. What proposal fits?",
        "options": [
          "Create the missing object.",
          "Ignore it because the files did not change.",
          "Recreate every object in the configuration."
        ],
        "answer": 0,
        "optionExplanations": [
          "This would bring the observed inventory toward the desired state.",
          "Planning also considers the observed infrastructure.",
          "The other objects still match."
        ],
        "explanation": "The desired object is absent and still declared."
      }
    ],
    "sources": [
      [
        "HashiCorp · Terraform language",
        "https://developer.hashicorp.com/terraform/language"
      ],
      [
        "HashiCorp · References and dependencies",
        "https://developer.hashicorp.com/terraform/language/expressions/references"
      ],
      [
        "HashiCorp · Planning behavior",
        "https://developer.hashicorp.com/terraform/cli/commands/plan"
      ]
    ],
    "reasoningSteps": [
      "For the three starting states, which input to planning actually changed?",
      "Could the subnet refer to a network ID that has yet to be assigned?",
      "What would you inspect before accepting an unexpected replacement of the existing network?"
    ]
  },
  "cloud-v05-terraform-init": {
    "question": "Why does a freshly cloned Terraform project need initialization when every configuration file is already there?",
    "objectives": [
      "Identify the backend, child module and provider work performed during initialization.",
      "Predict when a locked provider version will be reused and when it needs review."
    ],
    "prerequisite": "Recognize a working directory, a version constraint and a downloaded dependency.",
    "explanation": "Version control supplies the configuration and commonly a dependency lock file. The local working directory may still lack installed providers and downloaded child modules. Initialization prepares that directory and configures how Terraform accesses the selected backend for state.\n\nSuppose a trusted lock file records a provider version satisfying every current version constraint. Under normal initialization Terraform reuses that selection. Its recorded checksums also help verify downloaded provider packages. The lock file tracks provider selections. A remote module’s allowed versions are controlled separately in the module call.\n\nReinitialize after adding a provider or changing a module source. A backend change can require an explicit decision about state migration or reconfiguration. Successful initialization establishes readiness for further operations. A separate plan is needed to inspect intended resource changes.",
    "why": "Two teammates can share the same configuration and still get different results if their provider selections or backend settings differ.",
    "example": "A fictional provider is constrained to versions at least 2.0 and below 3.0. The project locks 2.4.0. A new 2.6.0 release alone does not force a routine init to select it. If a child module now requires at least 2.5.0, the locked 2.4.0 fails the combined constraints. Review an updated selection before proceeding.",
    "misconception": "Initialization prepares dependencies. A successful init provides no evidence that a proposed resource change is safe or that the desired resources already exist.",
    "labPlan": [
      "Draw separate boxes for configuration files, provider selections, installed packages and state. Mark what a fresh checkout normally contains.",
      "Use a provider range from 1.0 inclusive to 2.0 exclusive and a locked version of 1.3.0. Check whether the lock fits.",
      "Add an available release of 1.8.0 without changing the constraints. Predict the version selected by ordinary initialization.",
      "Give a child module a minimum of 1.6.0. Mark 1.3.0 incompatible and identify 1.8.0 as a candidate for a reviewed upgrade.",
      "Raise the child minimum to 2.0. Show why no provider update can satisfy both constraints until the declared requirements are reconciled."
    ],
    "memoryLadder": [
      "What is missing from a fresh working directory even when the source is complete?",
      "What role does the backend play?",
      "Which dependencies does the lock file select?",
      "Why can a new child module make an old provider selection invalid?",
      "What should you inspect after initialization to see proposed resource changes?"
    ],
    "checks": [
      {
        "q": "The allowed range is 3.0 through versions below 4.0. Version 3.2.1 is locked and available. Version 3.8.0 just appeared. What does a normal init prefer?",
        "options": [
          "3.8.0 because it is newer",
          "3.2.1 from the lock file",
          "4.0.0 by default"
        ],
        "answer": 1,
        "optionExplanations": [
          "A newer compatible release alone does not displace a valid lock.",
          "It satisfies the current requirements.",
          "The upper bound excludes that version."
        ],
        "explanation": "The existing compatible provider selection is reused without an upgrade request."
      },
      {
        "q": "A teammate adds a remote child module to a previously initialized project. What prepares the local directory for this dependency?",
        "options": [
          "Change the resource count.",
          "Treat the lock file as a copy of the module source.",
          "Run initialization again and inspect its results."
        ],
        "answer": 2,
        "optionExplanations": [
          "That changes desired infrastructure, not the module installation.",
          "It tracks provider selections and checksums.",
          "This prepares the new module dependency."
        ],
        "explanation": "Initialization retrieves required child modules and checks provider requirements."
      }
    ],
    "sources": [
      [
        "HashiCorp · The init command",
        "https://developer.hashicorp.com/terraform/cli/commands/init"
      ],
      [
        "HashiCorp · Dependency lock file",
        "https://developer.hashicorp.com/terraform/language/files/dependency-lock"
      ]
    ],
    "reasoningSteps": [
      "Draw the original provider interval and place the locked version on it.",
      "Which end of the interval changes when the child adds a minimum?",
      "Could the constraints overlap even when the recorded version falls outside the overlap?"
    ]
  },
  "cloud-v05-terraform-modules": {
    "question": "How can two teams share one Terraform module while keeping their infrastructure separate?",
    "objectives": [
      "Trace an input through a child module to a named output.",
      "Distinguish a reusable module’s source from the instances created by separate calls."
    ],
    "prerequisite": "Understand the difference between a function definition and two uses of that function.",
    "explanation": "A Terraform module groups configuration files in a directory. The root module is the configuration where work begins. It can call a child module by specifying a source and supplying inputs. Child modules can in turn call other modules.\n\nDesign the interface around the caller’s needs. Input variables accept choices such as a site name or subnet count. Outputs expose results such as a network ID. Callers refer to a named output through the module call rather than depending on the child’s internal resource labels.\n\nTwo calls with different names can reuse one source while giving their resources separate addresses. They still need distinct remote names whenever the service requires uniqueness. If both callers depend on a shared implementation, a change to it can affect both plans.",
    "why": "An explicit interface lets a team improve how networks are built while keeping downstream consumers attached to a stable output.",
    "example": "A root module calls the same site module as east and west. Each creates one network and a caller-selected number of subnets. East requests two and west requests three, for two networks and five subnets in total. A downstream service using module.west.network_id receives only the west call’s published value.",
    "misconception": "A shared source directory does not make two named module calls point at the same managed resources. Instance addresses and remote naming rules both deserve attention.",
    "labPlan": [
      "Draw a module with inputs site and subnet_count and output network_id. Place the resource details inside its boundary.",
      "Call it twice as red and blue with one and four subnets. Count two networks and five subnets.",
      "Connect a fictional reporting service to module.blue.network_id. Trace which call must supply that value.",
      "Change only red’s subnet count to three. Under the stated model, expect the desired subnet total to become seven.",
      "Rename the internal network label on paper while preserving the output. Explain which caller expression remains stable and why the resource address change still deserves plan review."
    ],
    "memoryLadder": [
      "What determines the boundary of a module?",
      "Which value crosses from child to caller?",
      "What distinguishes two calls to the same source?",
      "Where would a remote naming collision still occur?",
      "Which changes could affect both callers at once?"
    ],
    "checks": [
      {
        "q": "A child called south exposes an output named endpoint. Which reference uses that interface in its parent?",
        "options": [
          "module.south.endpoint",
          "var.endpoint",
          "local.south"
        ],
        "answer": 0,
        "optionExplanations": [
          "This selects endpoint from the south call.",
          "This refers to an input of the current module.",
          "This refers to a local value rather than the child output."
        ],
        "explanation": "Use the call name followed by the declared output name."
      },
      {
        "q": "Two calls each create one service and N workers. They receive N values of 2 and 5. What is the combined desired inventory?",
        "options": [
          "One service and seven workers",
          "Two services and seven workers",
          "Two services and ten workers"
        ],
        "answer": 1,
        "optionExplanations": [
          "Sharing source code does not merge the two services.",
          "Each call contributes one service and its own workers.",
          "Only one caller requested five workers."
        ],
        "explanation": "Count the service once per call and sum the worker inputs."
      }
    ],
    "sources": [
      [
        "HashiCorp · Terraform modules",
        "https://developer.hashicorp.com/terraform/language/modules"
      ],
      [
        "HashiCorp · Writing modules",
        "https://developer.hashicorp.com/terraform/language/modules/develop"
      ],
      [
        "HashiCorp · References to child outputs",
        "https://developer.hashicorp.com/terraform/language/expressions/references"
      ]
    ],
    "reasoningSteps": [
      "Which parts of the east and west diagrams must have identical structure?",
      "Could changing a subnet count leave a service’s network ID untouched?",
      "If the output name changed, how would you locate every affected caller?"
    ]
  },
  "cloud-v05-terraform-providers": {
    "question": "One configuration needs two regions of the same cloud. Does that mean installing two different Terraform providers?",
    "objectives": [
      "Distinguish a provider requirement from a configured provider instance.",
      "Choose between reading an existing object and declaring a managed resource."
    ],
    "prerequisite": "Know that a service API allows a program to read or change remote objects.",
    "explanation": "Terraform providers are plugins that implement resource and data source types for a service. A provider requirement identifies the source of a plugin and constrains its compatible versions. Terraform selects a version that meets the requirements across the configuration.\n\nA provider configuration supplies settings such as a target region. A second configuration can use an alias to distinguish it from the default. The same installed plugin can therefore interact with more than one destination. Make the intended binding explicit when a resource should use an alternate configuration.\n\nA data source queries information that another team may manage. A managed resource describes an object whose lifecycle this configuration controls. A reference can feed a value read through a data source into a managed resource. Check the target for both sides before trusting that relationship.",
    "why": "A correct resource definition can still target the wrong location if its provider binding defaults to a different region.",
    "example": "A root module selects one cloud plugin. The default configuration targets east and the alias cloud.west targets west. A read-only network lookup uses cloud.west and returns network W7. A new worker referencing W7 must also target west in this fictional regional service. Leaving it on the east default creates an inconsistent pair.",
    "misconception": "A provider alias distinguishes settings for one provider. It cannot by itself select a second version of the same plugin or transfer ownership of a remote object.",
    "labPlan": [
      "Draw a plugin box with one version selection and two configuration boxes labeled default and west.",
      "Place a network lookup and a managed worker beneath west. Connect the network result to the worker.",
      "Remove the worker’s explicit binding on paper. With east as default, mark the region mismatch.",
      "Restore the west binding and add a second lookup for a centrally managed image. State whether this configuration should own that image.",
      "Introduce a child module that needs the west configuration. Sketch the explicit provider mapping across the call boundary and identify which setting you would inspect in review."
    ],
    "memoryLadder": [
      "What identifies the provider plugin?",
      "Which setting distinguishes two configurations of one provider?",
      "When is a data source preferable to a managed resource?",
      "Which part of the design chooses the destination region?",
      "What mismatch can arise between a lookup and a resource consuming its value?"
    ],
    "checks": [
      {
        "q": "A team needs one plugin version configured for two regions. Which design directly models that?",
        "options": [
          "Use two unrelated plugin sources.",
          "Declare two versions of the same provider for different regions.",
          "Use a default configuration and a named alias."
        ],
        "answer": 2,
        "optionExplanations": [
          "The same provider already supports both regions.",
          "Region selection is a configuration concern.",
          "The alternate configuration can be selected by resources in the second region."
        ],
        "explanation": "Separate configurations can supply different region settings for one provider."
      },
      {
        "q": "A service needs an existing network ID. Another team owns that network and this provider offers a lookup. What fits the ownership boundary?",
        "options": [
          "Use the network data source.",
          "Create a duplicate managed network.",
          "Change only the provider version."
        ],
        "answer": 0,
        "optionExplanations": [
          "It retrieves the needed attributes without taking over the network lifecycle.",
          "That would introduce another object instead of referencing the existing one.",
          "A version choice does not identify the network."
        ],
        "explanation": "Read the existing network through the lookup and pass its ID to the managed service."
      }
    ],
    "sources": [
      [
        "HashiCorp · Providers",
        "https://developer.hashicorp.com/terraform/language/providers"
      ],
      [
        "HashiCorp · Provider configuration and aliases",
        "https://developer.hashicorp.com/terraform/language/providers/configuration"
      ],
      [
        "HashiCorp · Data sources",
        "https://developer.hashicorp.com/terraform/language/data-sources"
      ],
      [
        "HashiCorp · Passing providers into modules",
        "https://developer.hashicorp.com/terraform/language/modules/develop/providers"
      ]
    ],
    "reasoningSteps": [
      "Which fact is common to both regions and which setting varies?",
      "Where does the network ID cross from a lookup into a managed object?",
      "Could both objects succeed in isolation yet refer to incompatible destinations?"
    ]
  },
  "cloud-v05-terraform-state": {
    "question": "If a team renames a Terraform resource label, how can a reviewer tell whether the existing object will keep its identity?",
    "objectives": [
      "Connect a Terraform resource address to the remote object it represents.",
      "Interpret a planned address move separately from an operation on the remote service."
    ],
    "prerequisite": "Distinguish a local label in configuration from an identifier assigned by a service.",
    "explanation": "Terraform state associates resource instance addresses in configuration with real managed objects. A provider can use that association to inspect the object and report its attributes during a normal refresh. State also retains information such as dependencies needed for later operations.\n\nA label change can alter the configuration address while leaving the desired remote name unchanged. Without an explicit move or another recognized association, the old address can appear removed and the new one unbound. Matching display names alone cannot prove that Terraform will preserve the existing object.\n\nA moved block describes a deliberate change of address. Before approving a refactor, compare the planned move, remote identity and any other proposed operations. A move can coexist with an unrelated replacement triggered by changed arguments. These are separate review questions.",
    "why": "Recognizing an address-only refactor helps a reviewer spot accidental replacement of a resource that holds important data.",
    "example": "In a fictional provider, example_store.archive maps to remote object D42. The desired label becomes example_store.records. A declared move from archive to records lets Terraform associate the new address with D42. With identical arguments and no drift, expect an address move and no remote create or delete. Check the actual plan before relying on that prediction.",
    "misconception": "Two matching names do not establish that two state addresses represent the same object. The intended relationship is a single managed address for each remote object.",
    "labPlan": [
      "Create a paper state table with example_store.a mapped to D1 and example_store.b mapped to D2.",
      "Rename b to reports in the desired column only. Circle the old unmatched address and the new address with no recorded binding.",
      "Add a move from b to reports. Trace reports back to D2 and verify that a still maps to D1.",
      "Now change an argument the fictional service requires replacing. Separate the address change from the resulting remote replacement.",
      "Write acceptance criteria for an address-only change. Require the expected destination, preserved remote identity and no unexpected create or delete operations."
    ],
    "memoryLadder": [
      "What key connects a configuration instance to its remote object?",
      "Why can the observed remote attributes differ from a previous state snapshot?",
      "What does a moved block communicate?",
      "Which plan evidence would contradict an address-only change?",
      "Why avoid two active addresses claiming one remote object?"
    ],
    "checks": [
      {
        "q": "A resource moves to a new label with an explicit address move and unchanged arguments. The provider confirms no drift. What evidence best matches the intent?",
        "options": [
          "Two independent addresses both manage the object.",
          "The plan shows the expected move and no remote replacement.",
          "The plan deletes the original and creates a namesake."
        ],
        "answer": 1,
        "optionExplanations": [
          "That creates ambiguous ownership.",
          "The new address retains the existing object.",
          "That changes remote identity despite the similar name."
        ],
        "explanation": "The association changes while the remote object remains in place."
      },
      {
        "q": "A reviewer sees both the expected move and a replacement in the same plan. What should they examine?",
        "options": [
          "Ignore the replacement once a move is present.",
          "Conclude every move necessarily recreates the object.",
          "Inspect which attribute or other condition requires replacement."
        ],
        "answer": 2,
        "optionExplanations": [
          "Both operations matter to the review.",
          "A move can preserve remote identity.",
          "This separates the address refactor from a proposed change to the object."
        ],
        "explanation": "An address migration does not prevent other arguments from requesting a replacement."
      }
    ],
    "sources": [
      [
        "HashiCorp · Purpose of Terraform state",
        "https://developer.hashicorp.com/terraform/language/state/purpose"
      ],
      [
        "HashiCorp · Refactoring with moved blocks",
        "https://developer.hashicorp.com/terraform/language/modules/develop/refactoring"
      ],
      [
        "HashiCorp · Reviewing a plan",
        "https://developer.hashicorp.com/terraform/cli/commands/plan"
      ]
    ],
    "reasoningSteps": [
      "Which identifier would the remote service recognize before and after the rename?",
      "If the desired display name stays constant, what evidence still links it to D42?",
      "How would a second change in the same plan complicate your comparison?"
    ]
  },
  "software-caching": {
    "question": "Your catalog responds in two milliseconds. Is it showing the latest price?",
    "objectives": [
      "Trace hits, misses and stale reads under a fixed expiration policy.",
      "Compute average lookup time when every miss pays for a cache check and a database read."
    ],
    "prerequisite": "Read a timeline in seconds and calculate a weighted average in milliseconds.",
    "explanation": "In a cache-aside design, the application checks a key in a fast store. A hit supplies a saved result. On a miss, the application loads the value from the source and stores it for later requests. The key must include every relevant distinction, such as the product and currency.\n\nAssume a fixed 60-second lifetime from insertion, without early eviction or invalidation. A source update during that minute can leave the old value available to readers until expiry. A shorter lifetime limits this particular stale interval but can generate more backend reads.\n\nFor a simple latency model, count the cache lookup on every request and the database read on misses. Add those costs before averaging. A high hit rate can improve latency while leaving correctness unresolved. Set a freshness requirement for each use of the value.",
    "why": "A catalog may tolerate a brief delay in a displayed estimate. The price accepted at checkout needs its own current source of truth.",
    "example": "At second 0 the cache stores $20. At second 15 the database changes to $18. A hit at second 40 still returns $20. A read at second 61 misses and loads $18. Across a separate 100 requests, a 2 ms lookup every time and a 50 ms database read on 10 misses cost 200 + 500 = 700 ms in total, averaging 7 ms.",
    "misconception": "A hit means the key has a usable entry under the cache policy. That policy may allow data older than the business task permits.",
    "labPlan": [
      "Use an empty cache with a fixed 30-second lifetime. Load a product priced at $12 at second 0.",
      "Change the source to $15 at second 10. Predict the results for reads at seconds 12, 29 and 31.",
      "Check for $12, $12 and $15. Explain why a hit at second 29 did not renew the entry in this model.",
      "Repeat with an explicit invalidation immediately after the update, assuming no concurrent writes. Which request now triggers the next load?",
      "For 20 requests with four misses, a 1 ms lookup and a 40 ms source read, calculate (20 + 160) ÷ 20 = 9 ms. Identify which costs the model omits."
    ],
    "memoryLadder": [
      "What triggers a cache fill?",
      "Which event starts the fixed lifetime in this example?",
      "Why might two currencies require different keys?",
      "What happens to a hit after the underlying price changes?",
      "Which extra evidence would justify using a cached price at checkout?"
    ],
    "checks": [
      {
        "q": "A value loads at second 5 with a 20-second fixed lifetime. Its source changes at second 11. No invalidation occurs. What can a hit at second 23 return?",
        "options": [
          "Only the changed value",
          "The value stored at second 5",
          "A mandatory miss"
        ],
        "answer": 1,
        "optionExplanations": [
          "The model has no notification of the source update.",
          "The entry is 18 seconds old and still eligible.",
          "The lifetime has two seconds left."
        ],
        "explanation": "The entry expires at second 25. It can still contain the original value."
      },
      {
        "q": "Every request pays 3 ms to check the cache. A fifth also pays 60 ms for storage. What is the modeled mean?",
        "options": [
          "15 ms",
          "12 ms",
          "63 ms"
        ],
        "answer": 0,
        "optionExplanations": [
          "3 + 0.2 × 60 equals 15.",
          "This omits the lookup paid by every request.",
          "That is the latency of an individual miss."
        ],
        "explanation": "Amortize the storage read over five requests and add the constant lookup."
      }
    ],
    "sources": [
      [
        "Microsoft Azure Architecture Center · Cache-Aside pattern",
        "https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside"
      ]
    ],
    "reasoningSteps": [
      "Where on the price timeline do a fast response and an outdated result coexist?",
      "Would a faster database make a cached price more current without changing the expiration policy?",
      "What changes in the latency equation if writing each missed value back to the cache takes another millisecond?"
    ]
  },
  "software-v06-lab-read-a-postgresql-query-plan": {
    "question": "A query plan reports three rows and 200 loops. How much work passed through that node?",
    "objectives": [
      "Read the roles of a scan, a filter and a parent operation in a PostgreSQL plan.",
      "Compare estimated and actual rows at the same scale before totaling repeated executions."
    ],
    "prerequisite": "Recognize rows in a table, a filter condition and an index used to locate records.",
    "explanation": "Plain EXPLAIN shows a proposed execution tree. Start at the indented children and follow rows toward their parents. A sequential scan can read a table and filter it. An index scan can use an index condition to narrow the search. The planner compares estimated costs, which are expressed in planner units rather than milliseconds.\n\nEXPLAIN ANALYZE actually executes the statement and adds measurements. In a repeated inner scan, the displayed actual row count is an average per execution. Multiply it by loops to estimate total rows emitted, allowing for display rounding. Compare estimated rows to actual rows per execution when evaluating the estimate.\n\nRows emitted differ from rows examined. A filter may discard most candidates. A parent’s elapsed time can include work in its children, so adding every displayed duration can count work twice. Use the provided fictional plan for this lab. No database is needed.",
    "why": "Misreading rows per loop can hide an expensive repeated lookup and direct performance work toward the wrong operation.",
    "example": "A nested loop receives 200 outer rows. Its inner index scan estimates 1 row and reports actual rows=3 loops=200. The per-run estimate is low by a factor of three. About 600 rows passed out of the inner scan across all runs. Further join conditions could still reduce the final output.",
    "misconception": "A sequential scan can be a sensible choice for a small table or a query returning most rows. The scan name alone cannot establish a performance problem.",
    "labPlan": [
      "Draw a parent Nested Loop with two children. Label the outer scan 40 rows and the inner scan estimated rows=2, actual rows=5, loops=40.",
      "Compare the inner estimate and observation per execution. Check that 5 ÷ 2 gives a factor of 2.5.",
      "Multiply 5 by 40 for about 200 emitted rows. If three additional rows are removed by a filter per loop, estimate 120 discarded rows.",
      "Use the page’s simplified index model for keys 35 and 22, or compare both to boundaries 20 and 40. They take the same branch, but only 35 appears in its leaf.",
      "Explain why the illustration cannot tell you which scan PostgreSQL would choose. Name a missing input such as table size or the fraction of rows expected to match."
    ],
    "memoryLadder": [
      "What does plain EXPLAIN estimate?",
      "Which variant executes the query?",
      "How do you interpret actual rows when loops exceeds one?",
      "How can a scan examine more rows than it emits?",
      "Why might a parent duration already include a child duration?"
    ],
    "checks": [
      {
        "q": "An inner node estimates 4 rows and reports actual rows=6 loops=10. Which interpretation is correct?",
        "options": [
          "Six rows in total and a 1.5-fold disparity",
          "Sixty rows in total and a 15-fold disparity",
          "About 60 rows in total and a 1.5-fold disparity"
        ],
        "answer": 2,
        "optionExplanations": [
          "The total omits the ten executions.",
          "This compares a total to a per-run estimate.",
          "Both quantities use the appropriate scale."
        ],
        "explanation": "Compare 6 with 4 per invocation and multiply 6 by 10 to estimate the total."
      },
      {
        "q": "A reviewer sees only a plain EXPLAIN with a total cost of 80. Which conclusion is justified?",
        "options": [
          "The query finished in 80 ms.",
          "The planner assigned 80 cost units to the plan.",
          "Exactly 80 rows were returned."
        ],
        "answer": 1,
        "optionExplanations": [
          "The estimate is not wall-clock time.",
          "This restates the available evidence.",
          "Rows and cost are separate fields."
        ],
        "explanation": "The cost belongs to the planner model. No timed observation is supplied."
      }
    ],
    "sources": [
      [
        "PostgreSQL · Using EXPLAIN and interpreting loops",
        "https://www.postgresql.org/docs/current/using-explain.html"
      ]
    ],
    "reasoningSteps": [
      "Which line of the plan supplies the multiplier for total inner work?",
      "If the outer side returned half as many rows, what would you expect to change in the simple nested loop?",
      "Where could rows disappear between the inner scan and the final result?"
    ]
  },
  "software-observability-code": {
    "question": "A search fails once in ten thousand requests. What should the code record so you can explain that one failure?",
    "objectives": [
      "Design a small metric with bounded dimensions and a structured event for individual failures.",
      "Estimate how adding a unique request identifier changes the number of metric series."
    ],
    "prerequisite": "Distinguish an individual event from a count aggregated across events.",
    "explanation": "Begin with the question a responder should be able to answer. A request counter broken down by route template and outcome can reveal which operation is failing. Choose a bounded set of labels. A literal URL containing an order number may create a different metric series for every order.\n\nUse a structured event for details about one operation. Record the normalized route, result, duration with units and an approved correlation identifier. Trace and span identifiers can connect the event with timed work in other services. Keep credentials and unnecessary personal details out of examples and telemetry.\n\nCheck the design against both common and exceptional paths. A counter incremented only after success hides failures. A duration recorded in mixed units can suggest an imaginary slowdown. Decide what counts as one attempt and verify that every path records that outcome once.",
    "why": "A low-volume failure needs enough detail to investigate without turning thousands of distinct request IDs into thousands of metric labels.",
    "example": "A counter has four route templates and three outcome classes. With all other dimensions fixed it can produce up to 12 label combinations. If every one of 10,000 calls adds its own unique request ID, the sample can produce 10,000 distinct combinations. Move that ID into the event record and use the 12-way aggregate to locate the problem window.",
    "misconception": "A log line per request does not automatically yield a reliable failure rate. You still need a defined population, consistent outcomes and a count of all attempts.",
    "labPlan": [
      "Write four fictional calls to /orders/7, /orders/8, /search and /search. Mark their outcomes success, timeout, success and error.",
      "Replace numeric order IDs in the metric with the template /orders/{id}. Count one order success and one order timeout.",
      "Add a fifth call to /orders/9 that succeeds. Check whether a new route label is necessary.",
      "Create a structured timeout event with route, duration_ms, result and trace ID. Describe which field links it to a downstream span.",
      "Write the invariant that successes plus errors plus timeouts equal five attempts. Remove the timeout event path’s counter update and check which total now fails."
    ],
    "memoryLadder": [
      "Why use route templates?",
      "Which field ties one event to a distributed trace?",
      "How can unique labels multiply storage needs?",
      "What event path can a success-only counter miss?",
      "How would you test that failures are recorded exactly once?"
    ],
    "checks": [
      {
        "q": "A single counter has five routes and four result classes. No other labels vary. What is the maximum number of label combinations?",
        "options": [
          "20",
          "9",
          "5"
        ],
        "answer": 0,
        "optionExplanations": [
          "Five groups of four yield 20.",
          "Adding the counts misses combinations.",
          "That ignores the result dimension."
        ],
        "explanation": "Each route can pair with every class, so multiply the two counts."
      },
      {
        "q": "You need to locate one failed request across services while limiting metric growth. Which design fits?",
        "options": [
          "Make every request ID a counter label.",
          "Keep only an overall success count.",
          "Use a route and outcome counter plus a trace-linked error event."
        ],
        "answer": 2,
        "optionExplanations": [
          "That creates an unbounded dimension.",
          "The failed request cannot be followed.",
          "The counter locates the pattern and the event identifies the request."
        ],
        "explanation": "Keep aggregate dimensions bounded and preserve request context in records designed for individual events."
      }
    ],
    "sources": [
      [
        "Prometheus · Label cardinality guidance",
        "https://prometheus.io/docs/practices/naming/"
      ],
      [
        "OpenTelemetry · Log record fields",
        "https://opentelemetry.io/docs/specs/otel/logs/data-model/"
      ],
      [
        "OpenTelemetry · Metric attributes",
        "https://opentelemetry.io/docs/concepts/signals/metrics/"
      ]
    ],
    "reasoningSteps": [
      "How many route templates would remain if all 10,000 calls went to one endpoint?",
      "Which record could distinguish two failures in the same millisecond?",
      "Would a retry count as another attempt or another user operation under your definition?"
    ]
  },
  "software-message-queues": {
    "question": "A worker saved a thumbnail and then disconnected. Why might the queue deliver the same job again?",
    "objectives": [
      "Separate publication confirmation, delivery and consumer acknowledgment.",
      "Design a repeatable result for a job that can be delivered more than once."
    ],
    "prerequisite": "Know that a producer submits work, a broker holds messages and workers perform the jobs.",
    "explanation": "A producer can enqueue a job and return a tracking ID while a worker processes it later. Acceptance by the broker and completion by the worker are distinct events. In RabbitMQ, a publisher confirm concerns publication. A consumer acknowledgment tells the broker that a delivery has been handled.\n\nConsider manual acknowledgments on a work queue. A worker receives a delivery, finishes its output and then acknowledges it. If the connection closes before the broker receives the acknowledgment, outstanding work can be requeued. The next worker may see a job whose effect already exists.\n\nDesign the effect to tolerate another attempt. For a deterministic image transformation, a stable key derived from the image version and transformation settings can identify the intended output. Use an atomic operation or equivalent coordination when two workers could race. A separate effect such as a notification requires its own duplicate handling.",
    "why": "Separating accepted from complete keeps an upload page from promising that an image is ready while it is still waiting for a worker.",
    "example": "Job J4 requests a 200-pixel thumbnail for image version 7. Worker A stores the result under key image7-width200 and disconnects before acknowledgment. Worker B gets J4 again and validates the completed output at that key. It can acknowledge the job without adding a second thumbnail. A new version 8 needs a different key.",
    "misconception": "Receiving two deliveries does not prove the producer submitted two jobs. The broker may have lost confirmation of the first worker’s result.",
    "labPlan": [
      "Draw lanes for producer, broker, worker and output storage. Give the job an ID independent of its delivery attempts.",
      "Place publication confirmation before worker completion. Mark the earliest point when the producer knows that publication succeeded.",
      "Write the output, then cut the worker connection on the drawing before the acknowledgment. Return the delivery to the waiting queue.",
      "Replay the job using a new random filename on each attempt. Count two files. Repeat using one validated, version-specific output key.",
      "Move the acknowledgment before the write and simulate a worker failure. Explain why this alternative can leave no output and no outstanding job."
    ],
    "memoryLadder": [
      "What does a publisher confirm cover?",
      "Who sends a consumer acknowledgment?",
      "Which failure window can cause duplicate effects?",
      "Why include the image version in the output key?",
      "How would you handle a second effect such as sending an email?"
    ],
    "checks": [
      {
        "q": "A RabbitMQ consumer using manual acknowledgments disconnects with one unacknowledged delivery. Under ordinary requeue behavior, what should the application be ready for?",
        "options": [
          "Guaranteed deletion of the job",
          "Another delivery of the job",
          "Proof that the first worker wrote nothing"
        ],
        "answer": 1,
        "optionExplanations": [
          "The broker is missing the consumer acknowledgment.",
          "The worker must tolerate a repeated attempt.",
          "Delivery bookkeeping cannot establish the external write outcome."
        ],
        "explanation": "An outstanding message may reach another consumer after the original connection closes."
      },
      {
        "q": "A service produces two sizes for each image version. Which output key distinguishes intended results but stays stable across retries?",
        "options": [
          "Image ID only",
          "New random key on every delivery",
          "Image ID, version and requested size"
        ],
        "answer": 2,
        "optionExplanations": [
          "Different versions and sizes would collide.",
          "Repeated deliveries would create additional outputs.",
          "Identical transformations share a key while distinct outputs remain separate."
        ],
        "explanation": "Include the inputs that change the transformation and exclude the delivery attempt."
      }
    ],
    "sources": [
      [
        "RabbitMQ · Consumer acknowledgments and publisher confirms",
        "https://www.rabbitmq.com/docs/confirms"
      ],
      [
        "RabbitMQ · Work queues",
        "https://www.rabbitmq.com/tutorials/tutorial-two-python"
      ],
      [
        "RabbitMQ · Reliability and redelivery",
        "https://www.rabbitmq.com/docs/reliability"
      ]
    ],
    "reasoningSteps": [
      "Which system knows the thumbnail exists before the broker hears from the worker?",
      "Does the second delivery change the intended output or only who is attempting it?",
      "How could a simultaneous pair of workers defeat a simple check-then-write sequence?"
    ]
  },
  "software-arrays-linked": {
    "question": "Is inserting a record in the middle of a linked list always faster than inserting it in an array?",
    "objectives": [
      "Count the shifts required by an insertion in a packed array.",
      "Separate finding a position in a singly linked list from changing its links."
    ],
    "prerequisite": "Use zero-based positions, where the first item has index 0.",
    "explanation": "A packed array stores consecutive slots. With fixed-size slots, the address of index i follows from the base address plus i times the slot width. A program can reach that position directly. Inserting at index i while keeping order requires moving the suffix one slot to the right when there is space.\n\nA singly linked list stores a value and a next link at each node. If the predecessor is already known, insert a new node by linking it to the old successor and then linking its predecessor to it. Existing values stay in place.\n\nIf the caller supplies only a numeric position, the list may first need a walk from the head. Array resizing and allocation also cost work. Choose a representation by asking what the caller knows and which operations dominate. Count link traversals and shifts separately before making timing claims.",
    "why": "A playlist editor that receives a reference to the current song faces a different problem from a reader repeatedly asking for song number 800.",
    "example": "Insert X at index 2 in [A, B, C, D, E] with one spare slot. Move E, D and C, in that order. The array becomes [A, B, X, C, D, E]. For a linked list with B already in hand, set X.next to C and B.next to X. Starting only from A adds a traversal to find B.",
    "misconception": "Constant-time insertion after a known node says nothing about the time needed to find that node. The search may dominate the update.",
    "labPlan": [
      "Write eight ordered cards numbered 0 through 7, leaving a spare slot at the end.",
      "Insert X at index 6 without losing either old value. Count two shifts and identify which card must move first.",
      "Repeat at index 1. Check that seven values moved and express the count as n minus i.",
      "Redraw the eight cards as a singly linked chain. From the head, count five link traversals to reach the predecessor for insertion at index 6.",
      "Repeat with the predecessor supplied directly. Compare the unchanged link edits with the eliminated search, then name the operation that favors the array."
    ],
    "memoryLadder": [
      "Why can a fixed-size array slot be located directly?",
      "Which array suffix moves during insertion?",
      "Why save the old successor before changing the predecessor?",
      "How many shifts does appending require when capacity remains?",
      "What extra work appears when a linked-list caller supplies only an index?"
    ],
    "checks": [
      {
        "q": "A packed array of 12 elements has spare capacity. Insert at index 9 and preserve order. How many existing elements move?",
        "options": [
          "3",
          "9",
          "12"
        ],
        "answer": 0,
        "optionExplanations": [
          "The displaced suffix has length 12 − 9.",
          "That counts the untouched prefix.",
          "Only insertion at the very front would move all twelve."
        ],
        "explanation": "Indices 9, 10 and 11 must shift to open the requested slot."
      },
      {
        "q": "A singly linked list receives a direct reference to node P. What information is needed to insert X immediately after P without losing the rest?",
        "options": [
          "The index of every node",
          "The old value of P.next",
          "Only a reference to the tail"
        ],
        "answer": 1,
        "optionExplanations": [
          "The direct reference already locates the predecessor.",
          "X can point to that successor before P points to X.",
          "The tail cannot generally reveal P’s immediate successor."
        ],
        "explanation": "The new node must retain the original connection to the suffix."
      }
    ],
    "sources": [
      [
        "Open Data Structures · Array-backed lists",
        "https://opendatastructures.org/ods-java/2_1_ArrayStack_Fast_Stack_O.html"
      ],
      [
        "Open Data Structures · Singly linked lists",
        "https://opendatastructures.org/ods-java/3_1_SLList_Singly_Linked_Li.html"
      ]
    ],
    "reasoningSteps": [
      "Which slot is safe to write before any value has been moved?",
      "What happens to C if the list changes B.next before retaining the previous link?",
      "How would the comparison change if the next operation were to fetch a distant numbered item?"
    ]
  },
  "software-tree": {
    "question": "How can two search trees holding identical keys require very different numbers of comparisons?",
    "objectives": [
      "Trace successful and unsuccessful lookups under the binary search tree ordering rule.",
      "Compare the tree shapes produced by different insertion orders."
    ],
    "prerequisite": "Compare whole numbers and recognize a root, a child and an empty link.",
    "explanation": "A tree connects a root to descendants. In a binary search tree with distinct numeric keys, every key in the left subtree is smaller than the node’s key and every key in the right subtree is larger. The rule applies to entire subtrees.\n\nStart at the root. Equality ends a successful search. For a smaller target follow the left link, otherwise follow the right. An empty link proves absence if the ordering rule holds. Each comparison discards the opposite subtree.\n\nSearch cost follows the length of the path. A nearly balanced tree keeps long paths short relative to the number of keys. Inserting increasing keys into an ordinary unbalanced tree can instead produce a chain. The ordering rule alone gives no height guarantee.",
    "why": "An index that performs well on shuffled test data can slow down badly when live keys arrive already sorted.",
    "example": "Insert 4, 2, 6, 1, 3, 5, 7 into an empty ordinary search tree. Finding 7 visits 4, 6 and 7. Insert the same keys in ascending order instead. The tree becomes a rightward chain and finding 7 visits all seven nodes. Count one comparison per visited node in this model.",
    "misconception": "A binary tree limits each node to two children. Efficient ordered search needs both the ordering rule and a reasonably short path.",
    "labPlan": [
      "Draw the tree produced by 8, 4, 12, 2, 6, 10, 14 without rebalancing.",
      "Trace a search for 10. Check the path 8, 12, 10.",
      "Search for 11. After visiting 10 the right link is empty. State which earlier comparison ruled out 14.",
      "Insert 11 at that empty link and walk the tree left subtree, node, right subtree. Verify the resulting order is increasing.",
      "Build a second tree by inserting the same eight keys in increasing order. Compare search lengths for 14 and for 2. Explain why the less balanced tree can still win a particular lookup."
    ],
    "memoryLadder": [
      "What rule covers every key in the left subtree?",
      "When can a missing link establish absence?",
      "What determines the number of comparisons in one search?",
      "Which insertion order can produce a chain?",
      "How can a sorted traversal help check the tree’s ordering?"
    ],
    "checks": [
      {
        "q": "The root is 30 and its left child is 20. Could 35 legally be the right child of 20?",
        "options": [
          "Yes, because 35 exceeds 20.",
          "Yes, if the opposite subtree is empty.",
          "No, 35 would lie inside the left subtree of 30."
        ],
        "answer": 2,
        "optionExplanations": [
          "That checks only the immediate parent.",
          "An empty subtree cannot relax the root’s ordering rule.",
          "Every key there must be smaller than 30."
        ],
        "explanation": "An ancestor’s bound continues to apply throughout its subtree."
      },
      {
        "q": "Insert 1, 2, 3, 4, 5 into an empty unbalanced binary search tree. How many nodes does a search for 6 visit?",
        "options": [
          "5",
          "3",
          "6"
        ],
        "answer": 0,
        "optionExplanations": [
          "Every stored key is smaller than the target.",
          "This assumes a more balanced shape.",
          "The empty link holds no key to compare."
        ],
        "explanation": "The search follows all five right links before encountering the empty final link."
      }
    ],
    "sources": [
      [
        "Open Data Structures · Unbalanced binary search trees",
        "https://opendatastructures.org/ods-java/6_2_BinarySearchTree_Unbala.html"
      ]
    ],
    "reasoningSteps": [
      "Which keys disappear from consideration after comparing 7 with root 4?",
      "How much work does the first comparison save when the root is 1 instead?",
      "Would looking up 1 reverse the comparison between these two shapes?"
    ]
  },
  "software-feature-flags": {
    "question": "New search code is on every server. Why do only some students see it, and how would you decide whether to expand access?",
    "objectives": [
      "Distinguish deploying code from exposing a behavior through a flag.",
      "Compare outcomes using each rollout group’s own request count."
    ],
    "prerequisite": "Calculate a percentage and distinguish a user count from a request count.",
    "explanation": "A feature flag selects between available code paths at runtime. The deployment must include both paths. A release rule can expose the new behavior to a limited group while everyone else continues to use the established version.\n\nA percentage rollout can assign users consistently using a stable identifier. In a simple teaching model, users occupy buckets 0 through 99 and the first five buckets receive the new path. Bucket membership need not be perfectly uniform. Different users can also issue very different numbers of requests.\n\nMeasure the result separately for each version. Choose a response to unacceptable errors or latency before expanding the rollout. A flag can direct future requests back to the old path if it remains compatible. It cannot automatically undo changes already written to storage.",
    "why": "A small rollout can reveal failure patterns before every user encounters them, provided the team measures the exposed group separately.",
    "example": "A campus search pilot handles 500 new-path requests with 15 failures and 9,500 old-path requests with 95 failures. The new rate is 3% and the old rate is 1%. The blended 110 ÷ 10,000 = 1.1% hides much of the difference. This comparison warrants investigation even though the pilot has fewer failures in absolute terms.",
    "misconception": "A 5% user rollout does not guarantee exactly 5% of requests. A small number of heavy users can change the traffic split.",
    "labPlan": [
      "Assign five fictional users to buckets 1, 3, 5, 17 and 80. Enable the new path for bucket numbers below 5.",
      "Check that two of the five users qualify. Explain why this tiny sample differs from the configured percentage.",
      "Give the qualifying users 40 requests each and the remaining users 10 each. Calculate the pilot’s share as 80 of 110 requests.",
      "Assume four pilot failures and one other failure. Compare 4 ÷ 80 with 1 ÷ 30 before deciding which path had the higher observed rate.",
      "Write a pause rule for a larger pilot, including a minimum observation window and the behavior to restore. List one side effect a flag reversal cannot undo."
    ],
    "memoryLadder": [
      "What must already be deployed for a flag to switch behavior?",
      "Why keep assignment stable across visits?",
      "How can the user fraction differ from the traffic fraction?",
      "Which denominator belongs to each version’s failure rate?",
      "What must remain compatible for a rollback through the flag to work?"
    ],
    "checks": [
      {
        "q": "The pilot reports 8 failures in 200 requests. The old path reports 30 in 1,500. Which observed rate is higher?",
        "options": [
          "The old path because 30 exceeds 8",
          "The pilot at 4% versus 2%",
          "Both have the same rate"
        ],
        "answer": 1,
        "optionExplanations": [
          "The old path handles far more requests.",
          "8 ÷ 200 exceeds 30 ÷ 1,500.",
          "The pilot rate is twice the other rate."
        ],
        "explanation": "Normalize each count by its own traffic before comparing the paths."
      },
      {
        "q": "A pilot wrote new-format records before the flag was switched off. What should the team verify?",
        "options": [
          "That disabling the flag deletes the deployed code.",
          "That every pilot user sent the same number of requests.",
          "That the established path can still read the new records."
        ],
        "answer": 2,
        "optionExplanations": [
          "A flag can change behavior while leaving the binary installed.",
          "Equal traffic would not establish data compatibility.",
          "Their stored format persists beyond the flag change."
        ],
        "explanation": "Changing the route for future requests does not migrate earlier writes."
      }
    ],
    "sources": [
      [
        "LaunchDarkly · Percentage rollouts",
        "https://launchdarkly.com/docs/home/releases/percentage-rollouts"
      ],
      [
        "Martin Fowler · Feature toggles",
        "https://martinfowler.com/articles/feature-toggles.html"
      ]
    ],
    "reasoningSteps": [
      "Which path contributes more failures to the combined count?",
      "Would the blended rate rise if pilot traffic doubled while both group rates stayed fixed?",
      "What differences between user populations might complicate a causal claim?"
    ]
  },
  "software-v08-deep-dive-git-commit": {
    "question": "After staging a file you edit it again. Which version enters the next ordinary Git commit?",
    "objectives": [
      "Trace a file through the working tree, staging area and current commit.",
      "Explain how a snapshot and its parent link serve different purposes in history."
    ],
    "prerequisite": "Recognize a file revision and the distinction between a saved local edit and a recorded commit.",
    "explanation": "Think of three views of a tracked file. HEAD usually identifies the current commit, the index holds the staged snapshot for the next commit and the working tree contains the files you edit. Right after a clean checkout, the three views of that file agree.\n\nAn ordinary git add of a file stages its content at that moment. Later edits can leave the index and working tree different. In the usual workflow, git diff compares unstaged changes with the index and git diff --cached compares staged changes with HEAD.\n\nA plain git commit records the staged snapshot with history information. An ordinary non-merge commit links to its previous tip as parent. An initial commit has no parents and a merge can have several. Recording a snapshot locally does not publish it to a remote repository.",
    "why": "Reviewing the staged version prevents an unfinished edit from being mistaken for a tested change and keeps unrelated work out of a commit.",
    "example": "A file contains version A at HEAD. You edit it to B and stage B, then edit it to C. Immediately before a plain commit the three views are A, B and C. The new commit contains B and points to the earlier commit as parent. The working tree still contains C, so an unstaged change remains.",
    "misconception": "Staging a file captures a version of its content. It does not create a live subscription to every subsequent edit.",
    "labPlan": [
      "On paper, draw columns HEAD, index and working tree. Start two tracked files x and y at version 1 everywhere.",
      "Change both working copies to version 2. Stage only x. Predict which file appears in the staged comparison.",
      "Edit x again to version 3. Record the staged comparison for x as 1 to 2 and its unstaged comparison as 2 to 3.",
      "Simulate a plain commit with no additional options. Verify the snapshot contains x at 2 and y at 1.",
      "Compare working copies with the new snapshot. Both files still differ. Explain which command would show the remaining unstaged edits."
    ],
    "memoryLadder": [
      "What does the index represent?",
      "When does git add capture content?",
      "Which comparison shows what is staged relative to HEAD?",
      "How many parents can an initial commit have?",
      "Why might git status still report a modified file immediately after a commit?"
    ],
    "checks": [
      {
        "q": "HEAD contains red. You stage blue and then edit the working copy to green. What does an ordinary git commit record?",
        "options": [
          "Blue",
          "Green",
          "Red"
        ],
        "answer": 0,
        "optionExplanations": [
          "That content was captured in the index.",
          "The latest working copy has not been staged.",
          "That is the previous committed value."
        ],
        "explanation": "The staged snapshot stays blue until a later staging operation changes it."
      },
      {
        "q": "You need to review the staged changes against the current commit before a plain commit. Which comparison fits?",
        "options": [
          "git diff",
          "git log",
          "git diff --cached"
        ],
        "answer": 2,
        "optionExplanations": [
          "By default this shows working-tree changes relative to the index.",
          "That shows existing commit history.",
          "This displays the staged changes relative to the current commit."
        ],
        "explanation": "The cached comparison examines the proposed snapshot against HEAD."
      }
    ],
    "sources": [
      [
        "Pro Git · Recording changes",
        "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository"
      ],
      [
        "Git · Commit behavior",
        "https://git-scm.com/docs/git-commit"
      ],
      [
        "Pro Git · Commit and tree objects",
        "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects"
      ]
    ],
    "reasoningSteps": [
      "At which event do the three views first hold three different versions?",
      "If a teammate receives only the new commit, which edit remains invisible to them?",
      "How would staging C just before committing change both comparisons?"
    ]
  },
  "software-v08-deep-dive-git-cherry-pick": {
    "question": "How can you bring one fix to a maintenance branch without taking every unfinished change around it?",
    "objectives": [
      "Identify the change introduced by one ordinary commit relative to its parent.",
      "Predict when a clean cherry-pick might still leave the target branch incorrect."
    ],
    "prerequisite": "Read a branch diagram and identify the parent of an ordinary commit.",
    "explanation": "Suppose a feature branch contains several commits and one is a useful correction. For an ordinary one-parent commit, compare its snapshot with its parent to isolate the change it introduced. That change is the starting point for a cherry-pick.\n\nBy default a successful nonempty cherry-pick applies that change to the current branch and records a new commit there. Its parent is the destination tip, so its history can differ from the source. The operation does not automatically bring across earlier commits that supplied dependencies.\n\nOverlapping edits can require conflict resolution. A clean textual result is also possible when a newly referenced helper is missing on the destination. Review the resulting diff and exercise the corrected behavior and its dependencies. Use an isolated example before considering a maintenance release.",
    "why": "A narrow maintenance fix is most useful when its behavior can be verified without importing unfinished features.",
    "example": "Starting from A, a feature branch adds helper B, correction C and dashboard D. Maintenance already has a different commit M after A. Picking C onto M normally produces C′ with parent M. If C calls a function introduced by B and the maintenance branch lacks it, the destination can fail even though the edit applied cleanly.",
    "misconception": "A cherry-pick transfers a selected change. It does not certify that all of the change’s assumptions hold in the destination history.",
    "labPlan": [
      "Draw A with two descendants. One line runs through B, C and D. The other ends at M.",
      "Write one behavior per feature commit. Let B add a unit conversion, C call it in a correction and D add unrelated styling.",
      "Compare B with C and circle only the new call. Place that call on top of M as C′.",
      "List which definitions are now required on M. Predict the result if the conversion is missing even though the changed lines fit.",
      "Repeat with a self-contained correction using existing arithmetic. Check the expected outputs for a normal value and a boundary value, then verify the styling remains absent."
    ],
    "memoryLadder": [
      "Which two snapshots define an ordinary commit’s change?",
      "What determines the parent of a newly picked commit?",
      "Why can an earlier helper matter even when no lines conflict?",
      "What evidence distinguishes a clean textual application from a working correction?",
      "Which unrelated behavior should remain absent after a narrow maintenance change?"
    ],
    "checks": [
      {
        "q": "A maintenance branch ends at R. A normal nonempty cherry-pick brings over correction F from another line. What is the new commit’s parent?",
        "options": [
          "F itself",
          "R",
          "Every previous feature commit"
        ],
        "answer": 1,
        "optionExplanations": [
          "F provides the change and stays on its source line.",
          "R was the destination tip immediately before the pick.",
          "A single ordinary pick does not merge the feature history."
        ],
        "explanation": "The selected change is recorded on top of the current destination history."
      },
      {
        "q": "A picked fix refers to a constant added by an earlier unpicked commit. The textual application succeeded. Which check is most relevant?",
        "options": [
          "Confirm the constant is defined on the destination and test the affected behavior.",
          "Compare only the two commit messages.",
          "Assume the earlier commit arrived automatically."
        ],
        "answer": 0,
        "optionExplanations": [
          "This checks the actual dependency and result.",
          "Matching prose cannot demonstrate the constant exists.",
          "A single selected change need not include earlier definitions."
        ],
        "explanation": "A dependency can be missing without creating a textual conflict."
      }
    ],
    "sources": [
      [
        "Git · Cherry-pick semantics and conflicts",
        "https://git-scm.com/docs/git-cherry-pick"
      ],
      [
        "Pro Git · Commit objects and parents",
        "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects"
      ]
    ],
    "reasoningSteps": [
      "What part of C is visible in the comparison against B?",
      "Where would the helper definition appear if you compared A with B instead?",
      "What would you test if M already had a helper with the same name but different units?"
    ]
  },
  "advanced-v06-lab-cuda-block-synchronization": {
    "question": "How can a 64-thread block sum six samples without reading an unfinished slot?",
    "objectives": [
      "Locate a read that depends on another CUDA thread.",
      "Place a block barrier so every reader sees a complete tile."
    ],
    "prerequisite": "Use zero-based array positions and know that a block can share temporary storage.",
    "explanation": "Imagine 64 workers writing into 64 shared slots. Each worker owns one write, but thread 0 will read every slot to compute a sum. Owning different writes prevents writers from colliding. It leaves open the question of when the reader may start.\n\nCUDA’s __syncthreads() brings participating threads in a block to a barrier. Their earlier shared-memory writes are visible to the block when the wait ends. Put this call after filling the slots and before any thread consumes a neighbor’s value.\n\nFor a short final tile, assign zero to every unused slot. All 64 threads still reach the barrier. The condition that selects thread 0 for summation comes afterward. If the block reuses the tile in a loop, protect unfinished reads from the next round of writes too.",
    "why": "An intermittent wrong total can come from a legal execution order even when every input value is correct.",
    "example": "Load 4, 7, 1, 9, 2 and 5 into slots 0 through 5. Threads 6 through 63 write 58 zeros. After the barrier, thread 0 reads all 64 values and gets 28. Without the wait it could reach slot 5 before its writer, so the sum would have no reliable prediction.",
    "misconception": "A barrier inside the six valid writers’ branch leaves the other 58 threads following a different path through the wait. A block barrier requires uniform participation here.",
    "reasoningSteps": [
      "Identify each writer and the reader that depends on it.",
      "Give slots without a sample the additive identity, zero.",
      "Order all slot writes before the first read, then restrict the reduction to thread 0."
    ],
    "labPlan": [
      "Draw slots 0 through 5 and a final row representing the 58 unused slots.",
      "Schedule thread 0’s read of slot 5 before thread 5’s write. Mark the value unknown.",
      "Insert a wait after all 64 writes. Trace the reads again and check for 28.",
      "Move the final sample to slot 63 and zero slot 5. Confirm that waiting still gives 28.",
      "Sketch a second tile. Locate the earliest safe point for other threads to overwrite the first tile after thread 0 finishes reading."
    ],
    "memoryLadder": [
      "Who writes slot 63 in the original tile?",
      "Why is zero suitable for a sum?",
      "Which threads must reach this barrier?",
      "If the operation changes to a product, what should fill unused slots?",
      "Why might a loop need a second wait before loading the next tile?"
    ],
    "checks": [
      {
        "q": "Only three samples remain. Which layout preserves the barrier rule?",
        "answer": 1,
        "explanation": "All threads finish preparing a defined slot and reach the same wait.",
        "options": [
          "Wait inside the three-writer branch",
          "Pad with zeros and wait as a block",
          "Wait after thread 0 has read the tile"
        ],
        "optionExplanations": [
          "The other 61 active threads would skip the wait.",
          "Every slot is defined before the common barrier releases.",
          "A late wait cannot repair an earlier read."
        ]
      },
      {
        "q": "Block 0 has crossed its barrier. What can its reader infer about block 1?",
        "answer": 2,
        "explanation": "A block barrier establishes ordering within its own block.",
        "options": [
          "Block 1 has finished",
          "Block 1 has started",
          "Neither is guaranteed"
        ],
        "optionExplanations": [
          "Block 1 may still have work left.",
          "The scheduler may start block 1 later.",
          "The other block does not participate in this wait."
        ]
      }
    ],
    "sources": [
      [
        "NVIDIA CUDA Programming Guide · Synchronization functions",
        "https://docs.nvidia.com/cuda/cuda-programming-guide/05-appendices/cpp-language-extensions.html"
      ]
    ]
  },
  "advanced-v06-cuda-grids-and-blocks": {
    "question": "How many threads should a kernel launch to brighten a strip of 1,003 pixels?",
    "objectives": [
      "Translate a block number and a local thread index into one pixel index.",
      "Cover a partial block without accessing the end of the array."
    ],
    "prerequisite": "Multiply whole numbers and interpret the first element of an array as index 0.",
    "explanation": "A grid is the set of blocks launched for a kernel. In a one-dimensional layout every block has the same width, and thread numbers restart at zero inside each block. The local number alone would send several threads to the same pixel.\n\nGive block b a starting offset of b × blockDim.x. Add threadIdx.x to that offset to get pixel i. Each block then owns a consecutive range. Since those ranges do not overlap, the blocks can run in any order for this operation.\n\nWith one thread per pixel, round the block count up to cover the last pixel. Guard the memory access with i < pixelCount. This launch uses extra threads in exchange for keeping every block the same size.",
    "why": "An off-by-one error at the boundary can spoil a final strip even when every full block renders correctly.",
    "example": "At 128 threads per block, 7 blocks cover 896 pixels. The remaining 107 require block 7, for 8 blocks and 1,024 threads total. Thread 106 of block 7 reaches 896 + 106 = 1,002, the last valid pixel. The 21 larger indices skip the access.",
    "misconception": "Block 7 need not run last. Its number determines the portion of the strip it owns, independent of scheduling.",
    "reasoningSteps": [
      "Divide 1,003 by 128 and retain the remainder.",
      "Allocate one extra block for the 107 remaining pixels.",
      "Test both sides of the boundary with local indices 106 and 107."
    ],
    "labPlan": [
      "Write the first and last index in blocks 0, 1 and 7.",
      "Reverse the order of those three blocks. Check whether any pixel changes owner.",
      "Change the width to 96 threads. Determine the block count before checking the remainder.",
      "Verify 11 blocks, with 43 valid threads in the last block and 53 unused.",
      "Set the length to 960. Explain why 10 blocks now suffice without a partial block."
    ],
    "memoryLadder": [
      "Where does threadIdx.x start in block 4?",
      "What does blockDim.x measure?",
      "Which pixel is assigned to block 3, thread 5 at width 128?",
      "Why does i ≤ pixelCount admit one invalid index?",
      "How would you find the block and local thread that own pixel 777?"
    ],
    "checks": [
      {
        "q": "At width 128, which thread handles pixel 512?",
        "answer": 0,
        "explanation": "Four full blocks account for the first 512 pixels.",
        "options": [
          "Block 4, thread 0",
          "Block 3, thread 127",
          "Block 4, thread 1"
        ],
        "optionExplanations": [
          "The offset is 4 × 128 = 512.",
          "This thread owns pixel 511.",
          "Adding 1 advances to pixel 513."
        ]
      },
      {
        "q": "A new strip has 1,025 pixels and width 128 per block. How many threads skip the access?",
        "answer": 2,
        "explanation": "Nine blocks supply 1,152 slots for 1,025 pixels.",
        "options": [
          "0",
          "1",
          "127"
        ],
        "optionExplanations": [
          "Eight full blocks leave one pixel uncovered.",
          "Only one thread in block 8 has a pixel to process.",
          "Subtract 1,025 from 1,152 to count the unused slots."
        ]
      }
    ],
    "sources": [
      [
        "NVIDIA CUDA Programming Guide · Thread and grid index intrinsics",
        "https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/intro-to-cuda-cpp.html"
      ]
    ]
  },
  "advanced-v06-cuda-managed-memory-migration": {
    "question": "Why might displaying an intermediate image double the data moved by two GPU passes?",
    "objectives": [
      "Trace where managed pages reside under an explicit migration model.",
      "Separate estimated transfer volume from measured execution time."
    ],
    "prerequisite": "Recognize CPU and GPU as separate processors and multiply a page count by a page size.",
    "explanation": "CUDA managed memory lets the CPU and GPU refer to the same allocation. A common address gives no guarantee that the data is already near the next processor that will use it. On systems with page migration, accessing a page may bring it to another memory location.\n\nConsider a simplified machine with two memory pools. Every access from the other processor moves a whole page there, and pages remain resident until that happens. We run one phase at a time and wait for each GPU pass to finish before the CPU reads the image.\n\nReal systems can use remote access, prefetching or different migration sizes. Treat this model as a prediction to test. Compare traces for two schedules with the same final output, looking at transfer direction and volume alongside elapsed time.",
    "why": "Reading a preview on the CPU can make the next GPU pass wait even when neither GPU algorithm changes.",
    "example": "A CPU initializes eight model pages of 64 KiB each. Two GPU passes followed by one CPU read move 512 KiB to the GPU and 512 KiB back, totaling 1 MiB. Reading the full image on the CPU between passes adds another round trip, giving 2 MiB under this model.",
    "misconception": "A shared pointer tells both processors how to name the image. The pointer alone cannot predict how many bytes cross a link.",
    "reasoningSteps": [
      "Mark all eight pages as CPU-resident after initialization.",
      "Move only pages whose next reader or writer is on the other processor.",
      "Sum each direction separately, including the return to the GPU after the preview."
    ],
    "labPlan": [
      "Draw eight columns and one row for each of CPU setup, GPU pass 1, GPU pass 2 and CPU display.",
      "Mark every change of residence and confirm 16 page moves.",
      "Insert a CPU preview of just two pages after pass 1. Count the extra transfers.",
      "Check for 20 moves totaling 1,280 KiB. Which two pages return to the GPU?",
      "Suppose the preview can read remotely without migration. Redraw the residence table and list what else you need to estimate link traffic."
    ],
    "memoryLadder": [
      "What does a managed pointer identify?",
      "Which phase first needs the CPU-initialized pages on the GPU?",
      "Why does a second GPU pass add no moves here?",
      "How many extra moves does a one-page preview cause?",
      "Which observation would challenge the assumption of whole-page migration?"
    ],
    "checks": [
      {
        "q": "A preview reads one byte from each of three pages. How much extra migration does that add if the GPU then touches all pages?",
        "answer": 1,
        "explanation": "Each of the three pages moves out and back at 64 KiB per move.",
        "options": [
          "3 bytes",
          "384 KiB",
          "192 KiB"
        ],
        "optionExplanations": [
          "The model transfers entire pages for those reads.",
          "Six transfers at 64 KiB account for both directions.",
          "This covers the trip to the CPU alone."
        ]
      },
      {
        "q": "A trace shows no GPU-to-CPU migrations during a synchronized preview. Which conclusion is defensible?",
        "answer": 0,
        "explanation": "A real machine may supply the data by a path outside the simple model.",
        "options": [
          "Check whether the CPU reads remotely",
          "The preview must be free",
          "The two processors must use different pointers"
        ],
        "optionExplanations": [
          "Remote reads can account for access without a change in residence.",
          "Access can consume time and bandwidth even without migration.",
          "Placement can vary while the same address remains valid."
        ]
      }
    ],
    "sources": [
      [
        "NVIDIA CUDA Programming Guide · Unified Memory",
        "https://docs.nvidia.com/cuda/cuda-programming-guide/04-special-topics/unified-memory.html"
      ]
    ]
  },
  "advanced-v06-cuda-warp-execution": {
    "question": "Can two groups of 32 bright pixels require different amounts of branch work?",
    "objectives": [
      "Identify which lanes follow each path in a 32-thread warp.",
      "Estimate active lane use while stating the limits of an instruction-count model."
    ],
    "prerequisite": "Read a simple if/else statement and calculate a percentage.",
    "explanation": "CUDA groups neighboring threads into warps of 32. Think of each thread as one lane. When all active lanes choose the same branch, one path supplies the work for the warp.\n\nIf some lanes brighten pixels while others darken them, a warp can issue instructions for both paths, with lanes outside each path inactive for those instructions. This is branch divergence. Two entire warps taking different paths can each stay uniform.\n\nUse a simple cost model in which each path contains four distinct instructions and a mixed warp issues both sets. Ignore branches themselves, memory effects and compiler transformations. Counting useful lane operations describes one source of wasted capacity. It cannot by itself predict wall-clock speed.",
    "why": "Grouping similar work can reduce divergence, but data rearrangement can consume the time you hoped to save.",
    "example": "Among 64 pixels, 32 need brightening and 32 need darkening. Group them by treatment and the two warps issue 4 + 4 = 8 instructions. Alternate them and each warp issues both paths, for 8 + 8 = 16. Both layouts perform 256 useful lane operations. The alternating case uses 256 of 512 available lane slots, or 50%.",
    "misconception": "Equal numbers of pixels on each path say little about divergence until you know how the pixels are distributed within warps.",
    "reasoningSteps": [
      "Split the 64 pixels at the boundary between lanes 31 and 32 of the full strip.",
      "List distinct branch paths taken inside each warp.",
      "Multiply the instruction count by 32 to find available slots, then compare with useful operations."
    ],
    "labPlan": [
      "Draw two rows of 32 pixels and assign one treatment to each row.",
      "Swap one pixel from each row with the other. Predict which warps now execute both paths.",
      "Verify that the two mixed warps still issue 16 instructions in the model.",
      "Change brightening to six instructions and darkening to two. Compute the useful operations for a 31-bright, 1-dark warp.",
      "Check 31 × 6 + 2 = 188 useful operations out of 256 slots. Explain how the unequal paths changed the percentage."
    ],
    "memoryLadder": [
      "How many threads form a full CUDA warp?",
      "How do you recognize a uniform branch?",
      "Why can one dissenting lane add an entire path?",
      "What fraction of slots is useful for the 188-operation case?",
      "What measurement would tell you whether sorting the pixels pays for itself?"
    ],
    "checks": [
      {
        "q": "Warp A takes only the bright path. Warp B takes only the dark path. How many warps diverge?",
        "answer": 2,
        "explanation": "Divergence is evaluated among lanes of the same warp.",
        "options": [
          "Two",
          "One",
          "Zero"
        ],
        "optionExplanations": [
          "Each individual warp takes one path.",
          "Neither warp contains both treatments.",
          "Their choices differ across warps, with uniform choices inside each."
        ]
      },
      {
        "q": "One warp has 24 bright and 8 dark pixels. Each path has four instructions. How many useful lane operations occur?",
        "answer": 1,
        "explanation": "All 32 pixels need four operations each.",
        "options": [
          "96",
          "128",
          "256"
        ],
        "optionExplanations": [
          "That counts the bright pixels alone.",
          "The 8 dark pixels supply the remaining 32 operations.",
          "Eight issued instructions offer 256 slots, half of which are inactive."
        ]
      }
    ],
    "sources": [
      [
        "NVIDIA CUDA Programming Guide · SIMT architecture and warp execution",
        "https://docs.nvidia.com/cuda/cuda-programming-guide/03-advanced/advanced-kernel-programming.html"
      ]
    ]
  },
  "advanced-v05-lab-observe-process-vs-thread-behavior": {
    "question": "Two workers each report 11. Why can the coordinator still see 10?",
    "objectives": [
      "Predict how a worker’s update appears in a thread and in a forked child.",
      "Design an observation that separates shared memory from identical starting values."
    ],
    "prerequisite": "Read an assignment like total = total + 1 and recognize when a worker has finished.",
    "explanation": "A process holds a program’s memory and resources. Threads in the same process share global variables and heap storage. Each thread also has its own execution state and stack for its calls.\n\nOn Linux, fork creates a child process with a separate address space. An ordinary private global starts with the same value in parent and child. The operating system can share physical pages until a write requires a private copy, so two identical starting values tell us little about later changes.\n\nCompare two fresh runs with one worker each. Keep the coordinator idle until the worker has finished. In the thread run, joining the worker lets the coordinator inspect the shared result. In the process run, waiting for the child confirms completion. Returning a computed value requires an explicit communication path.",
    "why": "An application can announce that every job finished and still present an old total if workers only modified private copies.",
    "example": "Set a private global total to 10 before each run. A worker thread adds 1 and reports 11. After joining, the coordinator reads 11. In the other run a forked child also reports 11, but after waiting for it the parent reads 10. Both workers completed the same arithmetic.",
    "misconception": "Matching numeric addresses in a parent and a forked child do not establish that writes to private memory are shared.",
    "reasoningSteps": [
      "Identify the variable as an ordinary global rather than an explicitly shared mapping.",
      "Draw one box for the threaded total and separate boxes after fork.",
      "Trace the worker’s write to the box the coordinator will inspect after completion."
    ],
    "labPlan": [
      "Make a table with columns for worker type, starting total, worker report and coordinator result.",
      "Repeat the two runs on paper with an initial 7 and an increment of 4.",
      "Check for worker reports of 11 in both rows and coordinator results of 11 and 7.",
      "Add a pipe to the process row. Have the child send the increment 4 and the parent apply it once.",
      "Predict the mistake if the parent instead adds the child’s entire reported total. Verify that 7 + 11 gives 18."
    ],
    "memoryLadder": [
      "Which storage do threads in one process share?",
      "Why can a child initially read the same global as its parent?",
      "Where does a private write by the child become visible?",
      "What does waiting for a child establish?",
      "How could two processes cooperate on a total without sharing a writable variable?"
    ],
    "checks": [
      {
        "q": "Starting from 6, a child sets its private total to 20 and exits. The parent only waits. What does it read?",
        "answer": 0,
        "explanation": "A write to the child’s private global is confined to its address space.",
        "options": [
          "6",
          "20",
          "26"
        ],
        "optionExplanations": [
          "The parent never wrote a replacement value.",
          "That value belongs to the child’s copy.",
          "Waiting does not combine process memory."
        ]
      },
      {
        "q": "Two threads each need scratch space for an independent calculation. Which choice gives each call its own value?",
        "answer": 2,
        "explanation": "An ordinary automatic variable belongs to the current invocation.",
        "options": [
          "One file-level variable",
          "A single heap object passed to both",
          "An automatic local variable in each call"
        ],
        "optionExplanations": [
          "The threads can access the same global object.",
          "Both pointers designate one object.",
          "Each invocation has its own local storage."
        ]
      }
    ],
    "sources": [
      [
        "Linux man-pages · POSIX threads",
        "https://man7.org/linux/man-pages/man7/pthreads.7.html"
      ],
      [
        "Linux man-pages · fork",
        "https://man7.org/linux/man-pages/man2/fork.2.html"
      ]
    ]
  },
  "advanced-v06-lamport-logical-clocks": {
    "question": "Does a log entry stamped 5 prove that its author saw an entry stamped 2?",
    "objectives": [
      "Assign Lamport timestamps to local, send and receive events.",
      "Use message paths to distinguish causality from a numerical ordering."
    ],
    "prerequisite": "Follow arrows between ordered lists and find the larger of two numbers.",
    "explanation": "Draw a separate line for each process. Earlier events on a line precede later ones, and a message send precedes its receipt. Following those arrows across several events gives the happened-before relation.\n\nUse a counter starting at zero on each process. For this version of a logical clock, increment it by one for a local action or send. Attach the send value to the message. On receipt set the counter to one more than the larger of its old value and the attached timestamp.\n\nEvery arrow leads to a strictly larger timestamp, so any causal path also leads to a larger value. The reverse test fails. A process can advance its clock on its own, without hearing from another process. Two events with no path in either direction are concurrent in this model.",
    "why": "A merged event log can suggest a plausible sequence while leaving open which service actually had information from another.",
    "example": "Process A edits a record at 1 and sends it at 2. B has already done four local actions, so receipt gets max(4, 2) + 1 = 5. C independently reaches 5 after five local actions. B’s 5 follows A’s send by a message arrow. C’s 5 has no such connection.",
    "misconception": "A difference of three logical ticks between send and receipt gives no duration in milliseconds.",
    "reasoningSteps": [
      "Draw the local sequence on A and the message from A to B.",
      "Use the larger predecessor value at B’s receive event.",
      "Look for a path to C before claiming that its larger timestamp implies knowledge of the edit."
    ],
    "labPlan": [
      "Draw A, B and C with the events in the example and label every timestamp.",
      "Give B a reply immediately after receipt. Mark its send timestamp.",
      "Deliver that reply to A with no intervening local actions there. Check that B sends at 6 and A receives at 7.",
      "Let C send at 6 to B after B’s reply. Calculate B’s new receive value.",
      "Check for 7 at B. Compare the two events stamped 7 and explain why neither can precede the other."
    ],
    "memoryLadder": [
      "Which two kinds of edges establish happened-before?",
      "What gets attached to a sent message?",
      "How do you merge a larger received timestamp?",
      "Can distinct concurrent events have different stamps?",
      "What evidence would connect A’s edit to C’s fifth local event?"
    ],
    "checks": [
      {
        "q": "A process at 3 receives a message stamped 9. What value labels receipt under our rule?",
        "answer": 2,
        "explanation": "The receive timestamp must exceed both inputs by taking their maximum and adding one.",
        "options": [
          "4",
          "9",
          "10"
        ],
        "optionExplanations": [
          "Incrementing only the local clock would put receipt before its send.",
          "A tie with the send fails strict ordering.",
          "The remote counter is larger, giving 9 + 1."
        ]
      },
      {
        "q": "Two distinct events on separate processes both have stamp 8. What does the clock rule establish?",
        "answer": 0,
        "explanation": "Timestamps strictly increase along every happened-before path.",
        "options": [
          "Neither event causally precedes the other",
          "They happened at the same physical instant",
          "They belong to the same transaction"
        ],
        "optionExplanations": [
          "A path in either direction would force different stamps.",
          "Logical counters give no shared wall-clock reading.",
          "The number contains no transaction identifier."
        ]
      }
    ],
    "sources": [
      [
        "Leslie Lamport · Time, Clocks, and the Ordering of Events in a Distributed System",
        "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      ]
    ]
  },
  "advanced-v07-lab-elect-a-raft-leader": {
    "question": "With five Raft servers and two offline, can a candidate win after hearing from just one peer?",
    "objectives": [
      "Count distinct votes against the size of a fixed cluster.",
      "Explain how majority overlap prevents two leaders in one term."
    ],
    "prerequisite": "Recognize a majority as more than half and distinguish senders by name.",
    "explanation": "A Raft term labels an election period. A server that starts an election advances its term, becomes a candidate, votes for itself and asks peers for votes. In a fixed cluster, an election requires a majority of the full membership in the same term.\n\nA voter grants at most one candidate its vote for a term. A retransmitted reply carries the same vote. An older term’s support cannot be carried forward, and a server learning of a higher term updates its term and becomes a follower.\n\nTwo groups each containing more than half the members must overlap. For two candidates to win the same term, at least one server in that overlap would have to vote for both. The single-vote rule prevents this. A split vote can still delay a win until a later election.",
    "why": "Counting only reachable servers can make a disconnected minority look entitled to direct the cluster.",
    "example": "Servers A through E form a five-member cluster. D and E are offline. In term 12, candidate A has its own vote and B’s reply. Two votes fall short of the required three. C’s vote for A in term 12 would make A leader. A repeat reply from B changes nothing.",
    "misconception": "A timeout starts an opportunity to seek votes. It grants no authority to lead without a majority.",
    "reasoningSteps": [
      "Freeze the membership at five and calculate the smallest integer above 2.5.",
      "Build a set of voter names for candidate A in term 12.",
      "Add C only if its reply grants a vote in the current election."
    ],
    "labPlan": [
      "Lay out five voter cards and mark A’s self-vote for term 12.",
      "Add two copies of B’s grant for term 12. Count distinct supporters.",
      "Give C a grant for A from term 11. Confirm that A still has two eligible votes.",
      "Replace C’s card with a term 12 grant for A. Circle the winning group.",
      "Try to form a second three-server group without reusing a circled voter. Explain why this fails."
    ],
    "memoryLadder": [
      "What does the term number distinguish?",
      "How many peers must support A in addition to its own vote?",
      "Why do offline voters still affect the threshold?",
      "What happens when the candidate learns of a higher term?",
      "Can a four-member cluster elect a leader after a two-against-two split?"
    ],
    "checks": [
      {
        "q": "A seven-member cluster has five reachable servers. How many distinct current-term votes does a candidate need, including its own?",
        "answer": 1,
        "explanation": "The threshold is the smallest whole number above half the configured membership.",
        "options": [
          "3",
          "4",
          "5"
        ],
        "optionExplanations": [
          "Three is a majority of five reachable servers only.",
          "Four exceeds half of seven.",
          "All reachable servers need not agree."
        ]
      },
      {
        "q": "In a five-member cluster, A has A and B in term 9. A receives a reply carrying term 10. What happens next?",
        "answer": 0,
        "explanation": "A higher term supersedes the current election.",
        "options": [
          "A advances to term 10 and becomes a follower",
          "A adds the reply to its term 9 votes",
          "A stays in term 9 until it times out"
        ],
        "optionExplanations": [
          "The term change ends A’s current candidacy.",
          "Support from a different term cannot complete this vote set.",
          "Learning a higher term requires an immediate update."
        ]
      }
    ],
    "sources": [
      [
        "Ongaro and Ousterhout · In Search of an Understandable Consensus Algorithm, §5.2",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  "advanced-v07-context-switch": {
    "question": "A task resumes halfway through a sum. How does the processor know which value to add next?",
    "objectives": [
      "Trace saved execution state across a switch between two tasks.",
      "Calculate the elapsed time consumed by a pair of switches."
    ],
    "prerequisite": "Read a timeline in microseconds and follow a running total in a register.",
    "explanation": "A running task uses processor state such as a program counter, registers and a stack pointer. The program counter identifies where execution continues. A register might hold an intermediate sum that the next instruction expects to find.\n\nAn interrupt can give the operating system control. The scheduler can continue the current task or select another runnable task. When the task changes, hardware and operating system code preserve the state needed to resume the outgoing task and restore the incoming task’s state.\n\nSaving and restoring state takes time. A timeline can show intervals of useful work and separate intervals spent switching. For this exercise, assign the same measured cost to each change of task and ignore other overhead. Real costs vary with the machine and workload.",
    "why": "A timeline that omits switch intervals can make a short job look as if it exceeded its expected work time.",
    "example": "Task A runs for 40 µs, reaching sum 13 just before adding 5. Switching to B costs 3 µs. B uses the same register for 90 during its 20 µs turn. Switching back costs 3 µs. At 66 µs A resumes with 13 and adds 5 to reach 18. The two switches account for 6/66, about 9.1% of elapsed time.",
    "misconception": "A timer interrupt can return control to the same task. Counting interrupts alone can overstate the number of task switches.",
    "reasoningSteps": [
      "Record the next instruction and sum as one consistent snapshot of A.",
      "Allow B to use the processor registers while A’s saved values remain intact.",
      "Restore A’s snapshot and place both 3 µs intervals on the elapsed-time axis."
    ],
    "labPlan": [
      "Mark the start and end of A’s first 40 µs on a time axis.",
      "Insert the switch to B, B’s work and the switch back. Mark boundaries at 43, 63 and 66 µs.",
      "Draw the wrong result that would follow from restoring the instruction but leaving B’s 90 in the register.",
      "Repeat the schedule with a 1 µs switch cost. Locate A’s return at 62 µs.",
      "Keep 60 µs of useful work but divide it into five alternating slices starting and ending with A. At 3 µs per switch, confirm 72 µs elapsed."
    ],
    "memoryLadder": [
      "Which value tells A where to resume?",
      "Why save an intermediate register value?",
      "How many task changes occur on an A-to-B-to-A timeline?",
      "Why is 6 divided by 66 when computing the overhead share?",
      "How could a timer interrupt leave the switch count unchanged?"
    ],
    "checks": [
      {
        "q": "A runs 30 µs, B runs 30 µs and A runs 10 µs. Each transition takes 2 µs. What is the elapsed time?",
        "answer": 2,
        "explanation": "The three work intervals contain two changes of task.",
        "options": [
          "70 µs",
          "76 µs",
          "74 µs"
        ],
        "optionExplanations": [
          "That is useful work alone.",
          "Three slices need only two intervening transitions.",
          "Add 4 µs of switching to 70 µs of work."
        ]
      },
      {
        "q": "A resumes at the add-5 instruction with B’s 90 still in the register. What result reveals the fault?",
        "answer": 1,
        "explanation": "This substitution preserves the next instruction while corrupting its input.",
        "options": [
          "18",
          "95",
          "13"
        ],
        "optionExplanations": [
          "That is the result with A’s proper state restored.",
          "The stale 90 receives A’s next addition of 5.",
          "That is A’s value before the pending addition."
        ]
      }
    ],
    "sources": [
      [
        "Arpaci-Dusseau and Arpaci-Dusseau · Operating Systems: Three Easy Pieces, Limited Direct Execution",
        "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf"
      ]
    ]
  },
  "leadership-v08-evidence-lab-load-shedding": {
    "question": "Which requests should a photo service turn away to keep uploads working during a rush?",
    "objectives": [
      "Convert request counts into demand for a shared resource.",
      "Test whether a shedding policy still protects priority work when retries arrive."
    ],
    "prerequisite": "Multiply a request rate by the cost of each request and compare the result with a limit.",
    "explanation": "Load shedding is a deliberate decision to reject or reduce some work when a service is approaching overload. A priority policy gives the team an explicit answer to whose work should continue. Here an accepted upload matters more than an optional preview.\n\nRequests have different costs. Measure demand in units of processing work per second so that a cheap preview and a more expensive upload do not count as equals. The service team sets an admission budget below its measured maximum to leave some room for variation.\n\nTo evaluate a policy, keep separate counts of offered requests, admitted work and successful uploads. A drop in total processing time may just mean fewer requests got through. Watch retries as well, because an immediate retry adds new demand during the same rush.",
    "why": "An admission policy can preserve the feature people came to use while making the cost to other users visible.",
    "example": "The service admits 900 work units per second. Each of 180 uploads costs 4 units, leaving 900 − 720 = 180 for previews at 1 unit each. Of 300 preview requests, admit 180 and decline 120. With negligible rejection cost and no retries, all 180 uploads fit. Compare completed uploads and preview declines with this prediction.",
    "misconception": "Declining 120 requests saves different amounts of work depending on which requests are declined.",
    "reasoningSteps": [
      "Translate priority uploads into 720 units of demand.",
      "Reserve this demand before allocating the remaining 180 units.",
      "Compare the 300 offered previews with the 180 the service can admit."
    ],
    "labPlan": [
      "Make columns for offered, accepted, declined and completed requests in each class.",
      "Reproduce the 900-unit budget and record the predicted acceptance count for each class.",
      "Increase uploads to 210 per second. Verify that 60 previews fit and 240 must be declined.",
      "Let half of those 240 retry once in the next identical second. Recalculate the offered preview count and the number declined.",
      "Compare the policy with the criticality discussion in the linked SRE chapter. Identify which assumption you would test first if successful uploads fell."
    ],
    "memoryLadder": [
      "What does a work unit represent in this example?",
      "Why keep the admission budget below the measured maximum?",
      "How much work does one declined preview save here?",
      "How many uploads alone would fill the 900-unit budget?",
      "Which two measurements would expose a retry surge hidden by steady admitted traffic?"
    ],
    "checks": [
      {
        "q": "At 200 uploads and 160 previews per second, how many previews must be declined?",
        "answer": 1,
        "explanation": "The 800 upload units leave room for 100 of 160 previews.",
        "options": [
          "100",
          "60",
          "0"
        ],
        "optionExplanations": [
          "One hundred previews can be admitted.",
          "The remaining 60 would exceed the budget.",
          "Counting requests equally hides 600 additional units of upload cost."
        ]
      },
      {
        "q": "Priority uploads rise to 230 per second. What can this policy guarantee on its own?",
        "answer": 2,
        "explanation": "Even removing every preview leaves 920 units of upload work.",
        "options": [
          "Every upload still fits",
          "Declining 20 previews restores spare capacity",
          "The budget cannot admit every upload"
        ],
        "optionExplanations": [
          "The budget admits at most 225 uploads.",
          "Priority work alone already exceeds capacity.",
          "A separate overload decision is needed for uploads."
        ]
      }
    ],
    "sources": [
      [
        "Google Site Reliability Engineering · Handling Overload",
        "https://sre.google/sre-book/handling-overload/"
      ]
    ]
  },
  "leadership-v08-deep-dive-current-profile": {
    "question": "What can a team honestly report when six of eight services have recovery records?",
    "objectives": [
      "Describe a current outcome within a defined scope and review period.",
      "Distinguish unsuccessful tests from missing evidence."
    ],
    "prerequisite": "Read a service inventory and recognize a dated test record.",
    "explanation": "A Current Profile in the NIST Cybersecurity Framework describes the outcomes an organization is achieving. A team can scope the profile to a particular service group. Naming the group and the period makes the claim easier for a second reviewer to check.\n\nFor this exercise, the team asks whether each of eight services demonstrated recovery of a sample record during the quarter. A successful test provides evidence for that particular outcome. A documented unsuccessful attempt and a missing report call for different follow-up.\n\nKeep the denominator visible. A report that describes only services with test records can conceal gaps in coverage. A note about missing evidence preserves uncertainty and gives the reviewer a concrete next step. These evidence categories are a local reporting choice.",
    "why": "An accurate baseline helps the next team spend time on the right task, whether that means collecting a record or fixing a recovery process.",
    "example": "Five reports show successful recovery, one records a failed check and two services have no report. Evidence covers 6/8 services, or 75%. Demonstrated success covers 5/8, or 62.5%. Report the remaining two as unknown and request records from their owners. The result describes the quarter and this sample-record test.",
    "misconception": "Five successes among six documented attempts yields about 83%. That answers a narrower question than the fraction of all eight services with a demonstrated success.",
    "reasoningSteps": [
      "Fix the scope at eight named services for one quarter.",
      "Separate the six reports into five successes and one failed check.",
      "Report test coverage, demonstrated success and the two unknowns together."
    ],
    "labPlan": [
      "Label eight rows A through H. Mark A through E successful, F unsuccessful and G and H unknown.",
      "Calculate evidence coverage and success coverage using eight as the denominator.",
      "Receive a report for G showing a successful test from the previous quarter. Decide whether it belongs in this period.",
      "Replace G’s report with a success from this quarter. Verify evidence coverage of 7/8 and demonstrated success of 6/8.",
      "Write a one-sentence Current Profile entry and assign different follow-ups to the owners of F and H."
    ],
    "memoryLadder": [
      "Which services belong in the denominator?",
      "What outcome did the sample test check?",
      "Why keep the quarter on the report?",
      "What distinguishes a failed check from an unknown result?",
      "What additional evidence would support a claim about full-service recovery?"
    ],
    "checks": [
      {
        "q": "A team finds 12 reports for 15 services. Nine reports show success, each for a different service. What share of all services has demonstrated success?",
        "answer": 0,
        "explanation": "Count the nine supported successes against all 15 in scope.",
        "options": [
          "60%",
          "75%",
          "80%"
        ],
        "optionExplanations": [
          "Nine out of fifteen equals 60%.",
          "Nine divided by twelve describes the submitted reports.",
          "Twelve divided by fifteen describes report coverage if each is for a distinct service."
        ]
      },
      {
        "q": "One owner promises to complete a test next month. How should the current review record it?",
        "answer": 2,
        "explanation": "The proposed action has no result for the quarter under review.",
        "options": [
          "Record a successful result",
          "Mark the service as having failed the test",
          "Keep the result unknown and track the scheduled test"
        ],
        "optionExplanations": [
          "A promise supplies no demonstrated result.",
          "The owner did not report an unsuccessful attempt.",
          "This preserves both the evidence boundary and the follow-up."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 1301 · Scoping and creating an Organizational Profile",
        "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1301.pdf"
      ]
    ]
  },
  "leadership-v08-deep-dive-target-profile": {
    "question": "What would ‘better recovery’ mean for a ticket desk with a 45-minute booking window?",
    "objectives": [
      "Turn a business constraint into a testable desired outcome.",
      "Separate a Target Profile entry from an implementation task and evidence of achievement."
    ],
    "prerequisite": "Subtract intervals in minutes and identify the service owner for a customer workflow.",
    "explanation": "A Target Profile records outcomes an organization wants to achieve under the NIST Cybersecurity Framework. Start with the people who depend on a service and the harm a disruption can cause them. A useful target can be stated before anyone chooses a product.\n\nAt this ticket desk, a booking window lasts 45 minutes from opening. Staff need 10 minutes to process the first waiting requests once the booking system returns. The manager wants another 5 minutes of margin. These are local planning assumptions, so the team writes them alongside the target.\n\nDefine the clock and the evidence of completion. For an opening-time outage, the team starts the clock at opening and stops it when an agent completes a test booking and receives a valid confirmation. A dated exercise record lets a reviewer evaluate the result.",
    "why": "A supplier can deliver a working server while agents still have no way to confirm a seat. A workflow target gives both teams the same finish line.",
    "example": "Subtract 10 minutes for waiting requests and 5 minutes of margin from 45 minutes. The desk sets a 30-minute target for a confirmed test booking after an opening outage. At a 09:00 opening, a 09:28 confirmation meets it. A 09:32 confirmation misses it by two minutes, even if the application launched at 09:20.",
    "misconception": "The 30-minute target is the ticket desk’s decision. NIST supplies a way to organize the outcome without imposing that duration.",
    "reasoningSteps": [
      "Identify the deadline for the booking workflow.",
      "Reserve time for the queue and the agreed margin before setting the recovery allowance.",
      "Specify the observable confirmation that stops the clock."
    ],
    "labPlan": [
      "Sketch the 45-minute window with separate segments for service recovery, queue processing and margin.",
      "Write the desired outcome with its scope, start condition, stop condition and time limit.",
      "Move queue processing from 10 to 16 minutes while keeping the margin. Recalculate the limit.",
      "Confirm a 24-minute limit. Classify a test booking confirmed at 09:25 after a 09:00 opening.",
      "Draft one implementation task and one piece of evidence. Explain why neither alone states the desired outcome."
    ],
    "memoryLadder": [
      "Who needs to complete a booking?",
      "Which event starts this exercise clock?",
      "What proves that the booking workflow works?",
      "What does a five-minute reduction in the booking window do to the target?",
      "Why would a mid-window outage require a fresh timing assumption?"
    ],
    "checks": [
      {
        "q": "A second desk has 60 minutes, 12 minutes of queue work and 8 minutes of margin. What recovery allowance remains?",
        "answer": 1,
        "explanation": "The two reserved intervals together consume 20 minutes.",
        "options": [
          "48 minutes",
          "40 minutes",
          "52 minutes"
        ],
        "optionExplanations": [
          "That leaves no allowance for the margin.",
          "The remaining 40 minutes fit all three constraints.",
          "This calculation omits the queue."
        ]
      },
      {
        "q": "Which statement belongs in a Target Profile for the first desk?",
        "answer": 2,
        "explanation": "The target expresses a desired service outcome with a verifiable limit.",
        "options": [
          "A server purchase is scheduled",
          "Last Tuesday’s confirmation took 28 minutes",
          "Agents should confirm a test booking within 30 minutes of an opening outage"
        ],
        "optionExplanations": [
          "This describes an implementation task.",
          "This is an observed result for a current assessment.",
          "The statement names the workflow, condition and desired limit."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 1301 · Creating a Target Profile",
        "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1301.pdf"
      ]
    ]
  },
  "leadership-v08-deep-dive-profile-gap-analysis": {
    "question": "Should a team fix the largest percentage gap before a smaller gap that affects tomorrow’s opening?",
    "objectives": [
      "Compare two scoped Current and Target Profile entries.",
      "Prioritize a corrective action using impact, urgency and available effort."
    ],
    "prerequisite": "Calculate differences in percentage points and read a short work estimate.",
    "explanation": "A profile gap is a difference between a desired outcome and what the organization can demonstrate today. Make the comparison on the same population and under the same conditions. If the scope changed, reconcile the lists before treating a difference as progress.\n\nThe size of a gap is one input to a decision. A missing recovery exercise for a service needed tomorrow may matter more than several missing records for a service that can wait. A defensible choice explains the consequences of delay and the resources available.\n\nTranslate the choice into an action with an owner and a check. Completing the task supplies evidence for review. Update the Current Profile only when that evidence supports the intended outcome. Keep the deferred work visible with a reason and a date for reconsideration.",
    "why": "Counting missing items alone can send the only available engineer to work that leaves the most time-critical dependency unresolved.",
    "example": "Three of four booking desks have demonstrated recovery, against a target of four. Four of eight archives have done so, against eight. The gaps are 25 and 50 percentage points. With two hours left before opening, one two-hour desk test can cover tomorrow’s missing desk if it passes. Archive work can wait a week. Assign the desk test now and schedule the archive review.",
    "misconception": "Choosing the desk first does not close the gap. A recorded successful test is still needed to move coverage from three to four.",
    "reasoningSteps": [
      "Compute the two shortfalls using each group’s own denominator.",
      "Check how soon each untested service must be available.",
      "Spend the two hours where a successful exercise would address the immediate dependency and specify what counts as success."
    ],
    "labPlan": [
      "Draw two rows showing current count, target count, uncovered count and percentage-point gap.",
      "Identify the uncovered desk and assign a test owner, a deadline and a required recovery record.",
      "Suppose the desk test fails. Keep coverage at 3/4 and add a follow-up for the cause.",
      "Now assume the desk closes tomorrow and a critical archive delivery moves forward to tonight. One archive test takes two hours.",
      "Revisit the choice and calculate archive coverage after one more successful test. Verify 5/8, leaving a 37.5-point gap."
    ],
    "memoryLadder": [
      "Which scope must match within a profile comparison?",
      "How many archives lack demonstrated recovery?",
      "Why does 25 percentage points correspond to one desk?",
      "Which changed deadline could reverse the priority?",
      "What evidence would justify closing the desk action?"
    ],
    "checks": [
      {
        "q": "Two of five services meet an outcome today. The target covers four of those five. How large is the coverage gap?",
        "answer": 0,
        "explanation": "Current coverage is 40% and target coverage is 80%.",
        "options": [
          "40 percentage points",
          "Two percentage points",
          "60 percentage points"
        ],
        "optionExplanations": [
          "The difference spans two of the five services.",
          "Two is the count of additional successes required.",
          "That is the gap to all five, beyond the stated target."
        ]
      },
      {
        "q": "A completed desk test lacks a result. What should the reviewer do?",
        "answer": 1,
        "explanation": "A task completion date alone cannot demonstrate the required outcome.",
        "options": [
          "Raise coverage to four of four",
          "Request the result and retain three demonstrated successes",
          "Record a failed exercise"
        ],
        "optionExplanations": [
          "There is no evidence of the fourth success.",
          "The existing count remains supported while the reviewer obtains the missing evidence.",
          "An absent result cannot establish a failure either."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 1301 · Analyzing profile gaps and creating an action plan",
        "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1301.pdf"
      ]
    ]
  },
  "leadership-v08-evidence-lab-business-impact-analysis": {
    "question": "A print shop loses two systems at 14:00. Which one has to come back first?",
    "objectives": [
      "Work backward from business deadlines to identify recovery priorities.",
      "Identify a shared dependency and test whether one recovery team can meet both deadlines."
    ],
    "prerequisite": "Read a 24-hour clock and add or subtract minutes from a deadline.",
    "explanation": "A business impact analysis starts with what people need to accomplish. At a print shop, missing a courier departure delays a day’s orders. Missing the internal draft report postpones one planning meeting. Ask the process owners when each consequence begins and what work remains once their system returns.\n\nMap each workflow to required resources. The shipping desk needs a label service, a shared order catalog and time to print and pack. The reporting team needs the catalog, a reporting service and time to review the output. A shared resource may need to return before either front end.\n\nWork backward to find when each workflow needs its tools. Then simulate the proposed restoration sequence with the people actually available. A time estimate is planning evidence. A timed recovery exercise can establish whether the team can achieve it.",
    "why": "Restoring the easiest application first can cost a delivery day even if both applications eventually return before their nominal deadlines.",
    "example": "The courier leaves at 15:00 and packing takes 20 minutes, so shipping needs labels by 14:40. The 16:00 report needs 15 minutes of review, so reporting needs its service by 15:45. One team restores the catalog in 15 minutes, labels in 20 and reports in 30. From 14:00 the services are ready at 14:35 and 15:05, with five minutes to spare for shipping.",
    "misconception": "The courier’s departure time is too late as a target for restoring labels. The staff still have to pack the orders.",
    "reasoningSteps": [
      "Subtract each owner’s remaining work from the corresponding deadline.",
      "Place the shared catalog ahead of both services in the dependency order.",
      "Add the restoration durations in sequence and compare each finish time with the business need."
    ],
    "labPlan": [
      "Draw the catalog with arrows to the label and report services. Add packing and review after their respective services.",
      "Place the original restoration tasks on one timeline starting at 14:00.",
      "Swap labels and reporting after the catalog. Calculate when labels become usable.",
      "Check for a 15:05 label recovery and a 15:25 packing finish. Record the consequence of missing the courier.",
      "Find the resource and dependency questions in the NIST guide’s business impact analysis section. Ask which assumption the shop should validate in a timed drill."
    ],
    "memoryLadder": [
      "What process is interrupted when labels are unavailable?",
      "Which dependency is shared by the two processes?",
      "Why does a 15:00 departure imply a 14:40 service deadline?",
      "How much longer could catalog recovery take before the original plan misses shipping?",
      "What would a second team change if both services still need the catalog?"
    ],
    "checks": [
      {
        "q": "A courier moves departure to 14:50. Packing still takes 20 minutes. How does the original 14:35 label recovery compare?",
        "answer": 2,
        "explanation": "Labels must be available by 14:30 to finish packing by 14:50.",
        "options": [
          "Fifteen minutes early",
          "Exactly on time",
          "Five minutes late"
        ],
        "optionExplanations": [
          "That measures time to departure while ignoring packing.",
          "Only a 14:30 recovery would leave the required 20 minutes exactly.",
          "Packing would end at 14:55."
        ]
      },
      {
        "q": "Which observation most directly validates the assumed 20-minute packing interval?",
        "answer": 0,
        "explanation": "The estimate concerns actual staff work after labels become usable.",
        "options": [
          "Time a representative batch from label availability to packed orders",
          "Check the duration of catalog restoration",
          "Ask the courier when the van arrived last week"
        ],
        "optionExplanations": [
          "This measures the interval in the model with a realistic workload.",
          "Catalog timing concerns an earlier dependency.",
          "A past arrival time gives no measurement of packing effort."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 800-34 Rev. 1 · Conducting the business impact analysis",
        "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      ]
    ]
  },
  "leadership-v08-deep-dive-contingency-plan": {
    "question": "When can a lending desk safely retire its paper checkout log after an outage?",
    "objectives": [
      "Distinguish activation, recovery and return to normal operations.",
      "Reconcile temporary records before declaring the service restored."
    ],
    "prerequisite": "Match records by a unique transaction number and compare two sets of entries.",
    "explanation": "A contingency plan explains who decides to switch to alternate procedures and how staff learn that the change is in effect. In this example a desk supervisor opens a numbered paper log after ten minutes of failed checkouts and tells all clerks to use it.\n\nDuring recovery, staff keep lending through the temporary process while a separate team restores the application. Each paper record gets a unique number so the desk can recognize a checkout that already reached the system. A designated clerk controls the transition between the two modes.\n\nReconstitution means returning to normal operations with checks that the service works and the records agree. At this desk the clerk closes the paper batch at a stated cutoff, compares each entry with the application and checks a new transaction. The supervisor resolves outstanding differences before deactivating the plan.",
    "why": "Replaying a paper checkout that already succeeded can create a duplicate loan even after the application is fully available.",
    "example": "Checkouts stop at 10:00. At 10:10 the supervisor activates the paper plan. At the 10:35 cutoff the log has entries 501 through 512. The system already contains matching entries 503, 507 and 511. The clerk adds the other nine, verifies all 12 identifiers and loan details, then checks a fresh checkout before the supervisor returns the desk to normal.",
    "misconception": "A green application status confirms only one part of recovery. It provides no count of the transactions staff recorded during the outage.",
    "reasoningSteps": [
      "Apply the ten-minute trigger and identify the person authorized to activate the plan.",
      "Freeze the paper batch at a cutoff so the comparison uses a stable set of records.",
      "Match identifiers and details, add only missing checkouts and verify the normal workflow."
    ],
    "labPlan": [
      "Draw a timeline with the failed checkout, activation and paper cutoff. Label the responsible role at each point.",
      "List numbers 501 through 512 and cross off the three exact matches.",
      "Check that the nine remaining records can be added without replaying a matched loan.",
      "Change the item recorded for 507 in the application. Mark it for review instead of treating it as an exact match.",
      "Draft the handoff back to normal operation. Include the unresolved record, who must settle it and the final checkout test."
    ],
    "memoryLadder": [
      "Who activates the paper process?",
      "What is the purpose of a numbered log?",
      "Why set a cutoff before reconciling?",
      "Which details would expose two different loans with the same identifier?",
      "What must the supervisor verify before deactivating the plan?"
    ],
    "checks": [
      {
        "q": "A batch contains 18 checkouts. Seven are exact matches and one has conflicting details. How many are plainly missing?",
        "answer": 1,
        "explanation": "Separate the seven matches and the disputed entry before counting absent identifiers.",
        "options": [
          "11",
          "10",
          "18"
        ],
        "optionExplanations": [
          "Eleven includes the entry that requires investigation.",
          "Eighteen less eight accounted-for identifiers leaves ten absent ones.",
          "Replaying all entries risks duplicating existing loans."
        ]
      },
      {
        "q": "The application is back, but a new test checkout cannot be confirmed. What fits this plan?",
        "answer": 0,
        "explanation": "The normal workflow must pass its acceptance check before the supervisor ends the contingency.",
        "options": [
          "Keep the alternate procedure available and investigate the failed check",
          "Deactivate because the application opened",
          "Discard the numbered log and start over"
        ],
        "optionExplanations": [
          "The supervisor can preserve service while the team corrects the fault.",
          "Opening an application proves less than completing a checkout.",
          "The log is needed to preserve and reconcile the loan history."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 800-34 Rev. 1 · Activation, recovery and reconstitution phases",
        "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      ]
    ]
  },
  "leadership-v08-deep-dive-contingency-plan-testing": {
    "question": "Does a 12-minute walkthrough prove that a team can recover a booking service within half an hour?",
    "objectives": [
      "Distinguish evidence from a tabletop discussion and a timed functional test.",
      "Turn a missed recovery target into an assigned correction and retest."
    ],
    "prerequisite": "Read a sequence of elapsed times and distinguish an observable result from a prediction.",
    "explanation": "In a tabletop exercise, a facilitator describes a disruption and participants explain their actions. This can reveal who would authorize recovery, which instructions are unclear and whether people can find the alternate contact. The discussion clock measures how long the conversation took.\n\nA functional test can exercise the actual recovery steps in an isolated environment with sample data. Define success in advance. This team starts its 30-minute clock at the exercise alert and stops it after a booking is confirmed and its stored details match the test record.\n\nRecord intermediate times so a missed target leads to a specific improvement. Assign the change to an owner and repeat the same test under comparable conditions. A successful repeat supports a claim about the tested environment and workload. Other conditions may still need exercises.",
    "why": "A short discussion can build confidence while leaving the longest technical step completely unmeasured.",
    "example": "The team talks through the plan in 12 minutes. In a separate exercise, notification takes 6 minutes, restoring the service takes 21 and checking a booking takes 7. Sequential work totals 34 minutes, missing the target by 4. The coordinator updates an obsolete call list. A retest taking 2 + 21 + 7 = 30 minutes meets the target with no margin.",
    "misconception": "Pausing the clock during validation would measure a different goal from the agreed end-to-end recovery target.",
    "reasoningSteps": [
      "Ask which actions participants actually performed during each exercise.",
      "Sum the intervals from the alert through the final record check.",
      "Compare the two functional runs using the same start event, finish condition and workload."
    ],
    "labPlan": [
      "Draft the facilitator’s prompt for a booking outage and identify the person who authorizes the exercise response.",
      "Introduce an unavailable primary contact during the discussion. Record whether the alternate is clear.",
      "Draw the 6-, 21- and 7-minute intervals for the functional test and identify the overrun.",
      "Replace only notification time with two minutes. Check whether a one-minute delay in validation would now break the target.",
      "Write a retest record with the owner, timing boundaries, sample booking result and remaining uncertainty."
    ],
    "memoryLadder": [
      "Which exercise can expose an unclear handoff without running the service?",
      "What event starts the test clock?",
      "What observation ends the clock?",
      "How much time did the revised contact list save in the example?",
      "Why repeat the exercise with a larger sample workload?"
    ],
    "checks": [
      {
        "q": "An exercise restores the application at minute 26 and confirms the booking at minute 32. How does it score?",
        "answer": 2,
        "explanation": "The defined finish is the validated booking at minute 32.",
        "options": [
          "Four minutes early",
          "On time because restoration finished",
          "Two minutes late"
        ],
        "optionExplanations": [
          "That compares application availability with the deadline.",
          "The required end-to-end check still had to run.",
          "Thirty-two minutes exceeds the target by two."
        ]
      },
      {
        "q": "Which finding can a discussion-only exercise directly support?",
        "answer": 1,
        "explanation": "A tabletop can reveal decision and coordination problems without timing real restores.",
        "options": [
          "A full restore takes 21 minutes",
          "Two leads disagree about who can authorize the switch",
          "Every stored booking survives recovery"
        ],
        "optionExplanations": [
          "Actual duration requires an observed restoration.",
          "The participants can identify conflicting expectations during discussion.",
          "Checking data integrity requires evidence from the recovered records."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 800-34 Rev. 1 · Plan testing, training and exercises",
        "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      ]
    ]
  },
  "leadership-v08-deep-dive-incident-coordination": {
    "question": "Two teams want to change the same service during an outage. Who decides what happens next?",
    "objectives": [
      "Assign coordination, operations and communication responsibilities.",
      "Sequence competing interventions and define a clear handoff between incident leads."
    ],
    "prerequisite": "Read a time-stamped event log and calculate a failure fraction from a sample.",
    "explanation": "Incident coordination gives responders one shared objective and a way to make decisions as evidence changes. An incident commander maintains the overall picture, sets priorities and delegates work. A shared incident record keeps the current impact, owners and next decisions visible.\n\nThe operations lead coordinates technical changes while the communications lead updates stakeholders. Separate responsibilities allow engineers to focus on restoring service while someone else keeps track of what users are experiencing and when the next update is due.\n\nTwo simultaneous changes can make it difficult to interpret the next observation. In this exercise the commander asks operations to sequence the proposals, record the intervention and compare equivalent samples. A change of commander includes an explicit handoff and acknowledgment so responders know who is coordinating.",
    "why": "Clear ownership can prevent conflicting changes and give customers a reliable update time even when the cause remains uncertain.",
    "example": "At 10:00, 40 of 200 reservations fail. One team proposes restoring the previous release and another proposes adding capacity. Operations coordinates the release change first and holds the second proposal. At 10:05, 6 of 200 comparable reservations fail. Failures fell from 20% to 3%. The commander asks for another observation while communications reports improvement and schedules the next update for 10:10.",
    "misconception": "A fall after a release change supports a useful observation. Timing alone cannot prove which factor caused the improvement.",
    "reasoningSteps": [
      "Record the initial 40 failures and the 200 attempts so the next team can compare rates.",
      "Give one operations lead responsibility for the sequence and log each change.",
      "Separate the observed improvement from the unresolved cause when reporting to stakeholders."
    ],
    "labPlan": [
      "Assign commander, operations and communications roles to three participants and name their first deliverables.",
      "Enter both proposals in one incident log with the second explicitly on hold.",
      "Calculate the change in failure rate from 40/200 to 6/200. Verify the decrease of 17 percentage points.",
      "Draft a 10:05 update stating impact, uncertainty and the next update time without promising resolution.",
      "Hand command to a new participant at 10:07. Have them repeat the active decision, pending proposal and 10:10 commitment."
    ],
    "memoryLadder": [
      "Who owns the overall incident priorities?",
      "Who coordinates the technical intervention?",
      "What denominator makes the two failure counts comparable?",
      "Why hold the second proposal while observing the first?",
      "How would you confirm that command has transferred successfully?"
    ],
    "checks": [
      {
        "q": "At 10:10, 8 of 400 reservations fail. What should the communications lead report compared with 10:05?",
        "answer": 0,
        "explanation": "The failure count rose while the fraction fell from 3% to 2%.",
        "options": [
          "The observed failure rate fell by one percentage point",
          "The failure rate rose because eight exceeds six",
          "All reservations are now working"
        ],
        "optionExplanations": [
          "Eight divided by 400 is 2%, below the earlier 3%.",
          "The later sample contains twice as many attempts.",
          "Eight attempts still failed."
        ]
      },
      {
        "q": "A new commander arrives while the capacity proposal is on hold. Which action best preserves coordination?",
        "answer": 2,
        "explanation": "An explicit transfer makes active choices, ownership and commitments visible.",
        "options": [
          "Assume arrival transferred command",
          "Let both teams start changes independently",
          "Brief the incoming commander, obtain acknowledgment and announce the handoff"
        ],
        "optionExplanations": [
          "Responders could continue to follow different leads.",
          "This removes the agreed sequence and makes results harder to interpret.",
          "The new commander accepts the current state and the team knows who leads."
        ]
      }
    ],
    "sources": [
      [
        "Google Site Reliability Workbook · Incident Response",
        "https://sre.google/workbook/incident-response/"
      ]
    ]
  },
  "math-v08-evidence-lab-linear-function": {
    "question": "Can a calibration curve pass both endpoint checks and still distort every reading in between?",
    "objectives": [
      "Test a straight-line calibration using interior measurements.",
      "Distinguish constant gain from constant offset using residuals."
    ],
    "prerequisite": "Compute the slope between two points and evaluate a linear formula.",
    "explanation": "A calibration line y = mx + b has one slope throughout its range. Each increase of one input unit changes the output by m, regardless of where the interval starts. An offset b moves the whole line up or down without changing this rate.\n\nDraw the line through the lowest and highest measured inputs. For each interior reading, subtract the line’s prediction from the measured output. The endpoint residuals vanish by construction. The interior residuals provide independent checks of the proposed rule.\n\nA curved response can produce residuals of the same sign over the interior. A single unusual reading might also reflect measurement noise. Repeat the measurements, compare the deviations with the instrument’s resolution and describe the input range actually tested.",
    "why": "Checking a sensor only at the ends of its travel can miss a substantial error near the middle.",
    "example": "A bench test reports 1, 6 and 17 mV at 0, 2 and 4 mm. The endpoint slope is (17 − 1)/4 = 4 mV/mm, so the line predicts 9 mV at 2 mm. The measured midpoint is 3 mV lower. The two half-interval slopes, 2.5 and 5.5 mV/mm, independently expose the deviation.",
    "misconception": "Two distinct input readings determine a line even when the underlying response curves between them.",
    "labPlan": [
      "Use the curve model for y = x². Calculate and record the heights on paper at x = 0, 1, 2, 3 and 4.",
      "Join the first and last points with a calibration line. Check y = 4x.",
      "Subtract the line from the curve at the three interior points. Verify residuals of −3, −4 and −3.",
      "Move the x slider to 2. Compare the tangent slope there with the endpoint slope. Both equal 4 despite the large residual.",
      "Repeat on the smaller interval from 0 to 2. Confirm a midpoint residual of −1 and explain why the shorter span helps."
    ],
    "memoryLadder": [
      "What changes when an offset is added?",
      "Which readings were used to set the endpoint line?",
      "Why do their residuals vanish?",
      "Which slope would link (1,3) to (4,15)?",
      "What measurement pattern would weaken a constant-gain model?"
    ],
    "checks": [
      {
        "q": "A sensor reads 2 at x = 0 and 14 at x = 6. It reads 7 at x = 3. What is the midpoint residual?",
        "answer": 2,
        "explanation": "The line predicts 8. Subtract that prediction from the observation.",
        "options": [
          "+1",
          "0",
          "−1"
        ],
        "optionExplanations": [
          "This reverses observed minus predicted.",
          "Only the fitted endpoints are guaranteed to have zero residual.",
          "The observed 7 lies one unit below the line."
        ]
      },
      {
        "q": "Every reading in a test rises by 0.5 mV. What happens when the endpoint line is fitted again?",
        "answer": 0,
        "explanation": "An equal vertical shift preserves every difference between readings.",
        "options": [
          "The intercept rises by 0.5 mV and residuals stay fixed.",
          "The slope rises by 0.5 mV per input unit.",
          "All residuals disappear."
        ],
        "optionExplanations": [
          "Both predictions and observations rise equally.",
          "The output differences used to find slope remain unchanged.",
          "A common offset preserves any curvature."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 2.1 Linear Functions",
        "https://openstax.org/books/precalculus-2e/pages/2-1-linear-functions"
      ]
    ],
    "reasoningSteps": [
      "How far below the endpoint line is the actual middle reading?",
      "Would subtracting 1 mV from every measurement remove the slope discrepancy?",
      "Which measurement would you repeat first to distinguish a bad reading from a curved response?"
    ]
  },
  "math-v08-deep-dive-logarithm": {
    "question": "Why does each tenfold rise in a measurement advance a logarithmic display by exactly one division?",
    "objectives": [
      "Translate a difference of logarithms into a ratio.",
      "Recover a physical measurement from its position on a logarithmic scale."
    ],
    "prerequisite": "Use powers of ten and divide measurements expressed in matching units.",
    "explanation": "Pick a positive reference x₀ and display the coordinate s = log₁₀(x/x₀). This asks which power of ten converts the reference into the measurement. The ratio is dimensionless. Values below the reference give negative coordinates while the reference itself maps to zero.\n\nFor positive a and b, write a = 10ᵘ and b = 10ᵛ. Their product is 10 raised to u + v, so its logarithm is the sum of their logarithms. Division similarly turns into subtraction. Thus the distance between two display coordinates is log₁₀(x₂/x₁).\n\nEqual horizontal spacing now indicates equal ratios. Halfway between two marks, the measurement is their geometric mean, because multiplying by the same positive factor twice must traverse the full ratio. A linear midpoint calculation would produce a different reading.",
    "why": "Logarithmic axes let a single graph display many orders of magnitude while preserving comparisons of multiplicative change.",
    "example": "Use a 2 mV reference. A 20 mV signal lands at coordinate 1 and a 2,000 mV signal at 3. The halfway coordinate is 2, corresponding to 2 × 10² = 200 mV. Both adjacent ratios are ten. The arithmetic midpoint, 1,010 mV, would sit much closer to the upper mark.",
    "misconception": "A negative display coordinate can represent a positive measurement smaller than the reference. The real logarithm still requires a positive input.",
    "labPlan": [
      "Take 5 units as the reference. Mark coordinates −2 through 2 at equal distances.",
      "Label the physical values and verify 0.05, 0.5, 5, 50 and 500.",
      "Put a mark halfway between 5 and 50 on this scale. Compute 5√10 ≈ 15.81.",
      "Divide 15.81 by 5 and 50 by 15.81. Check that the ratios agree up to rounding.",
      "Switch the reference to 50. Verify each original coordinate moves left one division while the gaps remain unchanged."
    ],
    "memoryLadder": [
      "What exponent does a logarithm recover?",
      "Why divide by a reference?",
      "What does a difference of two log coordinates measure?",
      "Which positive value lies halfway between 1 and 100 on a log scale?",
      "How would a factor of 1000 change a base-ten coordinate?"
    ],
    "checks": [
      {
        "q": "A log₁₀ plot uses 4 units as its reference. What physical value belongs at coordinate −1?",
        "answer": 1,
        "explanation": "Convert back by multiplying the reference by 10⁻¹.",
        "options": [
          "−4",
          "0.4",
          "40"
        ],
        "optionExplanations": [
          "A negative coordinate indicates a ratio below one.",
          "One division left divides the reference by ten.",
          "That is one division to the right."
        ]
      },
      {
        "q": "Two positive measurements are separated by three divisions on a base-ten log axis. What is the larger-to-smaller ratio?",
        "answer": 2,
        "explanation": "A difference of three means the logarithm of the ratio is three.",
        "options": [
          "3",
          "30",
          "1000"
        ],
        "optionExplanations": [
          "This is the coordinate difference.",
          "Three divisions compound rather than add ten three times.",
          "Raising ten to the third power restores the ratio."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 4.3 Logarithmic Functions",
        "https://openstax.org/books/precalculus-2e/pages/4-3-logarithmic-functions"
      ],
      [
        "OpenStax, Precalculus 2e · 4.5 Logarithmic Properties",
        "https://openstax.org/books/precalculus-2e/pages/4-5-logarithmic-properties"
      ]
    ],
    "reasoningSteps": [
      "What ratio corresponds to moving two marks left?",
      "If the reference doubles, which pairwise distances can change?",
      "Why would a zero reading require separate handling on this display?"
    ]
  },
  "math-v08-deep-dive-system-of-linear-equations": {
    "question": "Two machines made 70 parts in a shift. Can the energy meter tell how many came from each machine?",
    "objectives": [
      "Build simultaneous constraints from count and energy records.",
      "Test whether a mathematical solution is a feasible production count."
    ],
    "prerequisite": "Combine like terms, multiply an equation by a constant and solve for one unknown.",
    "explanation": "Let x and y be part counts for two machines. A count total gives x + y = N. If each machine uses a known amount of energy per part and fixed overhead has already been removed, the energy meter supplies a second equation ax + by = E.\n\nMultiply the count equation by a and subtract it from the energy equation. The x terms cancel and (b − a)y = E − aN remains. The right side is the extra energy above a run made entirely on the first machine. Each substitution of a second-machine part contributes b − a.\n\nWhen a and b coincide, the energy record cannot distinguish the machines. When they differ, substitute the candidate into both equations and check count restrictions. A negative or fractional result can reveal inconsistent measurements or a missing source of energy use.",
    "why": "Reconciling separate counters can reveal a data-quality problem that either record alone would conceal.",
    "example": "Machine A uses 2 Wh per part and B uses 5 Wh. The meter shows 224 Wh for 70 parts. An all-A run would use 140 Wh. Each B part adds 3 Wh, so y = (224 − 140)/3 = 28 and x = 42. Check 42 + 28 = 70 and 84 + 140 = 224 Wh.",
    "misconception": "A unique solution over the real numbers may be impossible as a production schedule. Check whole counts and nonnegative values separately.",
    "labPlan": [
      "Use 24 parts with costs of 3 and 7 Wh each. Compute the all-A and all-B limits.",
      "Try an observed total of 112 Wh. Subtract the 72 Wh baseline and solve for the second count.",
      "Verify 14 parts on A and 10 on B by checking both original constraints.",
      "Replace 112 with 114 Wh. The solution now requires 10.5 B parts. Explain why rounding would break the energy equation.",
      "Give both machines the same 3 Wh cost. Compare totals of 72 and 75 Wh to distinguish many solutions from none."
    ],
    "memoryLadder": [
      "Which equation counts all parts?",
      "What does the coefficient difference measure?",
      "When does elimination leave no unknowns?",
      "Why must a candidate satisfy both equations?",
      "What missing factor might explain an impossible total?"
    ],
    "checks": [
      {
        "q": "Twenty items cost either 2 or 6 Wh each. The batch used 68 Wh. How many used 6 Wh?",
        "answer": 0,
        "explanation": "The 40 Wh baseline leaves 28 Wh, with four extra watt-hours for each higher-cost item.",
        "options": [
          "7",
          "13",
          "14"
        ],
        "optionExplanations": [
          "Seven higher-cost items add exactly 28 Wh.",
          "This is the number of lower-cost items.",
          "Dividing by 2 uses the baseline cost instead of the difference."
        ]
      },
      {
        "q": "Both machines now consume 4 Wh per item. A 12-item batch used 48 Wh. What can the two totals establish?",
        "answer": 1,
        "explanation": "The energy equation is four times the count equation.",
        "options": [
          "Each made six.",
          "The split cannot be determined.",
          "The records conflict."
        ],
        "optionExplanations": [
          "An even split fits, but so does every other feasible split.",
          "No independent constraint separates the two counts.",
          "All splits produce exactly 48 Wh."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 9.1 Systems of Linear Equations in Two Variables",
        "https://openstax.org/books/precalculus-2e/pages/9-1-systems-of-linear-equations-two-variables"
      ]
    ],
    "reasoningSteps": [
      "What is the highest possible energy reading for 70 parts under this model?",
      "Why can the added 84 Wh be assigned to substitutions one at a time?",
      "If the meter includes an unreported startup cost, which machine’s count will be overestimated?"
    ]
  },
  "math-v08-deep-dive-determinant": {
    "question": "Two sensors each respond to two inputs. Can their readings be untangled into the original pair?",
    "objectives": [
      "Use a determinant to decide whether two equations can recover two inputs.",
      "Verify a two-by-two inverse by reconstructing the measured outputs."
    ],
    "prerequisite": "Multiply a matrix by a column vector and eliminate one variable from two equations.",
    "explanation": "Suppose two channels report p = ax + by and q = cx + dy. Form dp − bq. The terms in y cancel, leaving (ad − bc)x. The combination aq − cp isolates (ad − bc)y. Both calculations require division by the same quantity to recover the inputs.\n\nThat common quantity is det A for A = [[a,b],[c,d]]. When it is nonzero, the inverse is [[d,−b],[−c,a]] divided by det A. Multiplying this candidate by A gives ones on the diagonal and zeros elsewhere. A negative divisor is perfectly usable.\n\nIf the determinant vanishes, the equations lack independent information about the two inputs. Some reading pairs may be impossible, while a compatible pair has multiple real input pairs. Check compatibility in the original equations before interpreting an inverse failure.",
    "why": "A pair of sensors with different gains can still report redundant information when both react to the same mixture in the same proportions.",
    "example": "For p = 2x + y and q = x + 3y, the determinant is 6 − 1 = 5. Readings p = 9 and q = 17 give x = (27 − 17)/5 = 2 and y = (34 − 9)/5 = 5. Reconstructing yields 2×2 + 5 = 9 and 2 + 3×5 = 17.",
    "misconception": "A zero determinant describes the measurement map. Whether a particular pair of reported values is possible is a separate question.",
    "labPlan": [
      "Write A = [[1,2],[2,5]]. Calculate its determinant and check one.",
      "Use x = 3 and y = −1 to generate readings of 1 and 1.",
      "Recover the inputs using [[5,−2],[−2,1]] and compare with the original pair.",
      "Change the final 5 in A to 4. Show the second reading is now always twice the first.",
      "Test reported pairs (1,1) and (1,2) under the changed map. Identify the impossible pair and give two input pairs for the possible one."
    ],
    "memoryLadder": [
      "Which subtraction isolates the first input?",
      "Where does the determinant enter the inverse?",
      "What result confirms a proposed inverse?",
      "Is a determinant of −2 compatible with recovery?",
      "What might happen if two channels report the same mixture?"
    ],
    "checks": [
      {
        "q": "Two outputs satisfy p = x + y and q = x − y. What inputs produce p = 7 and q = 3?",
        "answer": 2,
        "explanation": "Adding the readings recovers 2x and subtracting them recovers 2y.",
        "options": [
          "(7,3)",
          "(2,5)",
          "(5,2)"
        ],
        "optionExplanations": [
          "These are the readings and would produce outputs 10 and 4.",
          "This reverses the sign of the second reading.",
          "Their sum is 7 and their difference is 3."
        ]
      },
      {
        "q": "A two-channel map has rows (1,3) and (2,6). Which output pair could it produce?",
        "answer": 1,
        "explanation": "The second row is exactly twice the first.",
        "options": [
          "(2,3)",
          "(−1,−2)",
          "(0,6)"
        ],
        "optionExplanations": [
          "For a first reading of 2 the second must be 4.",
          "The pair satisfies the row relationship, for instance at input (−1,0).",
          "A zero first reading forces a zero second reading."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Linear Algebra · Properties of Determinants",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-18-properties-of-determinants/"
      ],
      [
        "OpenStax, Precalculus 2e · 9.7 Solving Systems with Inverses",
        "https://openstax.org/books/precalculus-2e/pages/9-7-solving-systems-with-inverses"
      ]
    ],
    "reasoningSteps": [
      "Which subtraction eliminates y without first solving for it?",
      "Why does exchanging the two output labels change the determinant sign but preserve recoverability?",
      "If both channels are doubled, how must their formulas change to recover the original inputs?"
    ]
  },
  "math-v08-evidence-lab-determinant": {
    "question": "You calculate a determinant of 1.0082 from the displayed rotation matrix. Did the drawing grow?",
    "objectives": [
      "Compare the exact determinant of a rotation with a rounded calculation.",
      "Distinguish an orientation reversal from a loss of invertibility."
    ],
    "prerequisite": "Read a two-by-two matrix and use sin² θ + cos² θ = 1.",
    "explanation": "A rotation through θ takes the first unit basis vector to (cos θ, sin θ). The second becomes (−sin θ, cos θ). Both columns have unit length and meet at a right angle, so the image of the unit square still encloses one unit of area.\n\nThe determinant of that rotation matrix is cos² θ + sin² θ = 1. It is nonzero for every angle. Rotating by the opposite angle gives the inverse. A reflection also preserves ordinary area but reverses orientation, which changes the determinant to −1.\n\nThe model displays matrix entries to two decimal places. Substituting the displayed numbers into the determinant formula tests a rounded matrix. Compare its result with the exact trigonometric identity before inferring a change in the underlying geometry.",
    "why": "When checking a graphics pipeline, a rounded preview can suggest a scale error that does not exist in the full-precision transformation.",
    "example": "At 45° the exact sine and cosine both equal √2/2. The displayed columns are (0.71,0.71) and (−0.71,0.71). Their determinant is 2×0.71² = 1.0082. Using the exact values gives 2×(√2/2)² = 1. The apparent area increase of 0.82% comes from using rounded entries.",
    "misconception": "An approximate determinant slightly above one does not establish that the model scales the image. First identify which numerical values entered the calculation.",
    "labPlan": [
      "Move Rotation angle to 0°, 45° and 90°. Copy the displayed matrices into a table.",
      "Use ad − bc for each display. Check 1, 1.0082 and 1, treating a displayed negative zero as zero.",
      "Try 30°. Verify that 0.87² + 0.50² gives 1.0069 for the rounded entries.",
      "Evaluate the same angles symbolically using the sine and cosine identity. Compare the exact area scale with the table.",
      "Negate the first column of the 90° matrix on paper. Confirm the determinant becomes −1 and explain why the new transformation still has an inverse."
    ],
    "memoryLadder": [
      "What vectors form the columns of a rotation?",
      "Which identity fixes its determinant?",
      "Why can the displayed calculation differ?",
      "What does reversing one column do to the sign?",
      "How could you undo a 35° rotation?"
    ],
    "checks": [
      {
        "q": "A display shows [[0.80,−0.60],[0.60,0.80]]. What determinant follows from those entries?",
        "answer": 0,
        "explanation": "Subtract the negative cross product from the diagonal product.",
        "options": [
          "1.00",
          "0.28",
          "1.40"
        ],
        "optionExplanations": [
          "The sum 0.64 + 0.36 equals one.",
          "This treats the negative entry as positive.",
          "Adding the two positive entries does not measure area."
        ]
      },
      {
        "q": "Two exact transformations have determinants +1 and −1. What can you infer about a unit square?",
        "answer": 2,
        "explanation": "Ordinary area scales by the absolute determinant while orientation follows its sign.",
        "options": [
          "Only the first can be inverted.",
          "The second collapses the square.",
          "Both preserve area and they differ in orientation."
        ],
        "optionExplanations": [
          "Both determinants are nonzero.",
          "Collapse would require determinant zero.",
          "The absolute values agree while the signs differ."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Linear Algebra · Properties of Determinants",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-18-properties-of-determinants/"
      ],
      [
        "MIT OpenCourseWare, Linear Algebra · Inverse Matrix and Volume",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-20-cramers-rule-inverse-matrix-and-volume/"
      ]
    ],
    "reasoningSteps": [
      "What happens to the column lengths after both entries round upward?",
      "Do the rounded columns still have zero dot product at 45°?",
      "Why is the exact result independent of the rotation angle?"
    ]
  },
  "math-v08-deep-dive-continuity": {
    "question": "A sensor formula fails at exactly one input. Can you repair it by assigning a single output there?",
    "objectives": [
      "Check both one-sided limits and the assigned value at an interior point.",
      "Distinguish a removable discontinuity from a jump."
    ],
    "prerequisite": "Factor a difference of squares and interpret values approached from either side.",
    "explanation": "A function is continuous at an interior input c when f(c) is defined, the two-sided limit exists and that limit equals f(c). The limit describes nearby outputs as the input approaches c without requiring the value at c itself.\n\nA formula can fail directly at c yet follow a simpler expression at every nearby input. If both sides approach the same finite number, that number is the only choice for a continuous extension. Keep the original restriction visible while simplifying.\n\nIf the left and right limits disagree, choosing a new value at c leaves the neighboring outputs unchanged. A single replacement cannot close a jump. Also, continuity alone does not require a smooth tangent. A continuous graph can have a sharp corner.",
    "why": "Distinguishing a missing value from a genuine jump helps determine whether mathematically justified interpolation is possible at a sensor threshold.",
    "example": "For x ≠ 3, let f(x) = (x² − 9)/(x − 3). Factoring gives x + 3 away from 3. At 2.99 and 3.01 the outputs are 5.99 and 6.01. Both sides approach 6. A fallback value f(3) = 0 leaves a break. Assigning f(3) = 6 produces continuity.",
    "misconception": "An undefined quotient at one point does not settle whether a limit exists. The limit uses surrounding values.",
    "labPlan": [
      "On paper evaluate (x² − 4)/(x − 2) at x = 1.9, 1.99, 2.01 and 2.1.",
      "Check outputs of 3.9, 3.99, 4.01 and 4.1. Predict the missing value.",
      "Factor the numerator and justify that prediction from the simplified expression for x ≠ 2.",
      "Try values 3 and 4 at the missing point. Identify which creates a continuous extension.",
      "Replace the right side with x + 3 and compare the two limits anew. Explain why the earlier repair no longer works."
    ],
    "memoryLadder": [
      "What three conditions define continuity at an interior point?",
      "Does changing one point alter a neighboring limit?",
      "Which restriction survives canceling a factor?",
      "How could a limit exist while the function is undefined?",
      "Why does a jump need more than a replacement point?"
    ],
    "checks": [
      {
        "q": "A device gives f(x) = 2x − 1 except at x = 4, where it returns 9. What quantity must change to make it continuous?",
        "answer": 1,
        "explanation": "The surrounding line approaches 7 from both directions.",
        "options": [
          "The limit must be set to 9.",
          "The value at 4 must become 7.",
          "The slope must become zero."
        ],
        "optionExplanations": [
          "A point assignment cannot reset the limit of the surrounding line.",
          "That matches the existing two-sided limit.",
          "A nonzero slope is compatible with continuity."
        ]
      },
      {
        "q": "Outputs approach 2 from the left and 5 from the right at a switch. Which assignment removes the break?",
        "answer": 0,
        "explanation": "The one-sided limits disagree independently of the assigned point.",
        "options": [
          "No single value works.",
          "3.5",
          "5"
        ],
        "optionExplanations": [
          "Continuity requires a common limit first.",
          "Averaging the limits matches neither side.",
          "This matches only the right side."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 2.4 Continuity",
        "https://openstax.org/books/calculus-volume-1/pages/2-4-continuity"
      ]
    ],
    "reasoningSteps": [
      "Why is cancellation allowed at 2.99 but forbidden at exactly 3?",
      "Which part of the continuity check changes if the fallback moves from 0 to 6?",
      "What would happen if the right-hand formula were x + 4 instead?"
    ]
  },
  "math-v08-evidence-lab-continuity": {
    "question": "How can two calibration ranges meet at a threshold without introducing a step in the reported signal?",
    "objectives": [
      "Choose a coefficient that makes a piecewise calibration continuous.",
      "Distinguish matching output values from matching gains at a switch."
    ],
    "prerequisite": "Substitute into a linear formula and solve a one-variable equation.",
    "explanation": "A two-range instrument can use one formula below a switch and another at or above it. Evaluate the left branch as it approaches the threshold and the right branch as it leaves. For linear branches, substituting the boundary into each expression gives the corresponding limit.\n\nSet these two predictions equal to solve for the unknown offset. Check which branch supplies the actual output at the threshold. If that branch is defined there by its usual linear formula, the matched limits also agree with the assigned value.\n\nContinuity removes a sudden step in output. The rate at which output changes may still switch abruptly. To measure that difference, compute slopes using pairs on each side separately. A slope through points straddling the boundary can hide the gain change.",
    "why": "A calibration can respond more gently at higher readings while still avoiding an artificial jump at the range switch.",
    "example": "For x < 10 use y = 2x + 1, and for x ≥ 10 use y = 0.5x + b. The left branch approaches 21 and the right approaches 5 + b. Matching them gives b = 16. At 9.9, 10 and 10.1 the outputs become 20.8, 21 and 21.05. The two increments differ because the gains are 2 and 0.5.",
    "misconception": "Equal slopes do not guarantee a seamless switch. Parallel branches with different intercepts still have a jump.",
    "labPlan": [
      "Create a new piecewise model with y = 3x − 2 below x = 4 and y = x + b at and above 4.",
      "Predict the output immediately below the switch and solve for b. Check b = 6.",
      "Evaluate both branches at distances of 0.1 and 0.01 from the switch. Check 9.97 and 10.01 for the closer pair.",
      "Raise b to 6.2. Compute the remaining jump as the test points approach 4.",
      "Restore b = 6. Compare the two one-sided slopes and sketch the corner even though both outputs meet."
    ],
    "memoryLadder": [
      "Which expression determines the value exactly at 4?",
      "What equality determines the offset?",
      "Why can the slopes differ at a continuous join?",
      "What does a gap persisting at smaller distances suggest?",
      "How could you alter the gain while preserving the same join value?"
    ],
    "checks": [
      {
        "q": "For x < 5 use y = 4x. Above and including 5 use y = 2x + b. Which b prevents a jump?",
        "answer": 2,
        "explanation": "At the switch the branches must agree, so 20 = 10 + b.",
        "options": [
          "5",
          "20",
          "10"
        ],
        "optionExplanations": [
          "The second branch would start at 15.",
          "This is the target output, before allowing for the 2x contribution.",
          "The right branch then begins at 20."
        ]
      },
      {
        "q": "Two straight segments meet at (3,8) with slopes 1 and 4, and the assigned value at 3 is 8. What does the graph show?",
        "answer": 1,
        "explanation": "The limits and function value agree while the rates differ.",
        "options": [
          "A jump because the slopes differ.",
          "A continuous join with a corner.",
          "One straight line across the switch."
        ],
        "optionExplanations": [
          "A jump requires a difference in the limiting heights.",
          "Both segments meet but have distinct tangent directions.",
          "A single line cannot have two different slopes."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 2.4 Continuity",
        "https://openstax.org/books/calculus-volume-1/pages/2-4-continuity"
      ]
    ],
    "reasoningSteps": [
      "Why does the switch point belong to only one branch?",
      "Which side changes output more for a 0.1-unit input step?",
      "What would a single slope calculated from 9.9 to 10.1 hide?"
    ]
  },
  "math-v08-deep-dive-chain-rule": {
    "question": "A circular spot widens at a constant speed. Why does the illuminated area grow faster as the spot expands?",
    "objectives": [
      "Identify an outer area rule and an inner radius function.",
      "Calculate an instantaneous area rate with units that survive the chain rule."
    ],
    "prerequisite": "Differentiate a square and evaluate a function at a given time.",
    "explanation": "When the radius depends on time, the area A = πr² is a composition A(r(t)). A small change in time first changes the radius. That change in radius then affects area. The two local rates describe different parts of the process.\n\nThe chain rule gives dA/dt = (dA/dr)(dr/dt) = 2πr(t)r′(t). The first factor measures area change per unit radius, and the second measures radius change per unit time. Their product has units of area per time.\n\nA thin added ring has an area close to circumference times its thickness. At a larger radius the same radial change covers a longer circumference. For a finite increase Δr, the exact added area includes an extra π(Δr)². This term vanishes relative to the linear contribution as the step shrinks at a positive starting radius.",
    "why": "An expanding scan can cover a rapidly growing area even while the radial actuator runs at constant speed.",
    "example": "Let r(t) = 2 + 0.5t in centimeters for t in seconds. At t = 6 the radius is 5 cm, so the area rate is 2π×5×0.5 = 5π cm²/s. Over the next 0.2 s the radius grows by 0.1 cm. The tangent estimate gives π cm² while the exact area increase is (5.1² − 5²)π = 1.01π cm².",
    "misconception": "The derivative 2πr describes change with respect to radius. A time rate also needs the radial speed.",
    "labPlan": [
      "Use r(t) = 1 + 2t in centimeters. Compute r and dA/dt at 0, 1 and 2 s.",
      "Check radii of 1, 3 and 5 cm with rates 4π, 12π and 20π cm²/s.",
      "Use the x² model at x = 3 to read the outer square’s slope of 6. Multiply by π and the radial speed to recover 12π.",
      "At t = 1, estimate the next 0.1 s of area growth from the rate. Compare 1.2π with the exact 1.24π.",
      "Halve the interval and verify the missing area falls from 0.04π to 0.01π cm²."
    ],
    "memoryLadder": [
      "Which function acts first in A(r(t))?",
      "Where is the outer derivative evaluated?",
      "What are the units of dA/dr?",
      "If radial speed is zero at one instant, what is the area rate then?",
      "What geometric feature explains the factor 2πr?"
    ],
    "checks": [
      {
        "q": "A disk has radius 4 m and its radius is increasing at 3 m/s. What is dA/dt?",
        "answer": 0,
        "explanation": "Multiply the current circumference by radial speed.",
        "options": [
          "24π m²/s",
          "8π m²/s",
          "16π m²/s"
        ],
        "optionExplanations": [
          "The product is 2π×4×3.",
          "This gives the circumference without the inner time rate.",
          "The number 16π is the current area in square meters."
        ]
      },
      {
        "q": "A spot has positive radius and shrinks at 0.2 cm/s. What happens to its area?",
        "answer": 2,
        "explanation": "The area derivative with respect to radius is positive while the time derivative of radius is negative.",
        "options": [
          "It increases because the formula contains a square.",
          "It stays fixed because the speed is constant.",
          "It decreases at a rate whose magnitude depends on radius."
        ],
        "optionExplanations": [
          "The area is positive, but its rate can be negative.",
          "Constant radial speed can change the radius at every instant.",
          "The derivative is −0.4πr in square centimeters per second."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 3.6 The Chain Rule",
        "https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule"
      ]
    ],
    "reasoningSteps": [
      "Where do the units of centimeters cancel in the two rate factors?",
      "At the same radius, how would reversing the actuator change the sign of the rate?",
      "Why does the tangent estimate fall slightly below the exact area increase?"
    ]
  },
  "math-v08-evidence-lab-chain-rule": {
    "question": "How can a numerical experiment catch a missing factor in a chain-rule calculation?",
    "objectives": [
      "Predict the slope of a scaled square using the chain rule.",
      "Compare analytic and numerical slopes while isolating the inner rate."
    ],
    "prerequisite": "Compute a secant slope and expand a squared binomial.",
    "explanation": "Consider a device with an internal signal u = 3t − 2 and output y = u². The square’s derivative 2u gives sensitivity to the internal signal. The device moves through that signal at three units per second. Its time slope must include both effects.\n\nThe analytic prediction is y′(t) = 2(3t − 2) × 3. Test it by evaluating the original output at nearby times. The forward slope [y(t+h) − y(t)]/h includes a finite-step error. For this quadratic the error term is exactly 9h.\n\nA centered estimate [y(t+h) − y(t−h)]/(2h) cancels the equal quadratic contributions from either side. It recovers the exact derivative for a quadratic in exact arithmetic. That cancellation is a special feature of this test, and numerical rounding still matters on a computer.",
    "why": "A computation can be algebraically tidy yet use the wrong input variable. A second calculation from the original signal helps identify the missing scale factor.",
    "example": "At t = 1 the internal value is 1. The outer slope alone gives 2, while the time derivative is 6. With h = 0.1 the readings at 0.9 and 1.1 s are 0.49 and 1.69. Their centered slope is (1.69 − 0.49)/0.2 = 6. The forward slope from t = 1 is 6.9.",
    "misconception": "A centered difference spans two steps. Dividing its output difference by h doubles the slope estimate.",
    "labPlan": [
      "Test y = (2t + 1)² at t = 1. Predict the slope from the two rates.",
      "Use the square model at x = 3 to check the outer slope. Multiply by the inner rate and verify 12.",
      "Compute the forward slopes at h = 0.1 and 0.01. Check 12.4 and 12.04.",
      "Use the endpoints 0.9 and 1.1 to obtain a centered slope of 12.",
      "Replace the inner rule with u = 5 − 2t. Verify that the internal value stays at 3 at t = 1 while the time slope changes to −12."
    ],
    "memoryLadder": [
      "What is the inner rate in u = 3t − 2?",
      "Which variable does the outer derivative use?",
      "Why is the centered denominator twice h?",
      "How does a negative inner rate affect the product?",
      "What makes the centered estimate exact for this quadratic?"
    ],
    "checks": [
      {
        "q": "For y = (4t − 1)² at t = 1, which time slope should a centered check recover?",
        "answer": 1,
        "explanation": "The inner value is 3 and its rate is 4.",
        "options": [
          "6",
          "24",
          "9"
        ],
        "optionExplanations": [
          "This is the outer derivative at 3 before the inner factor.",
          "Multiplying 2×3 by 4 gives 24.",
          "That is the output value at t = 1."
        ]
      },
      {
        "q": "Two readings at 1.95 s and 2.05 s differ by 0.8 output units. What centered slope do they estimate at 2 s?",
        "answer": 0,
        "explanation": "The samples are separated by 0.10 s.",
        "options": [
          "8 units/s",
          "16 units/s",
          "0.08 units/s"
        ],
        "optionExplanations": [
          "Divide the difference by the full 0.10 s interval.",
          "This uses only the interval from the center to one endpoint.",
          "This multiplies the output change by time."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 3.6 The Chain Rule",
        "https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule"
      ]
    ],
    "reasoningSteps": [
      "Why does the x² model report 2 at x = 1 when the time derivative here is 6?",
      "What happens to the forward error if h falls by a factor of ten?",
      "Which symmetric terms cancel before division in the centered estimate?"
    ]
  },
  "math-v08-deep-dive-antiderivative": {
    "question": "Two tanks fill at exactly the same changing rate. Why can their level records stay different all day?",
    "objectives": [
      "Recover a total quantity from a time-dependent rate and an initial value.",
      "Check a proposed antiderivative by differentiation and a reference reading."
    ],
    "prerequisite": "Differentiate integer powers and evaluate a polynomial at a specified time.",
    "explanation": "An antiderivative of a rate r(t) is a function F with F′(t) = r(t) throughout the interval. Reversing the power rule for a term tⁿ gives tⁿ⁺¹/(n + 1) when n ≠ −1 on a suitable interval. Differentiate the candidate to verify the coefficient.\n\nAdding a constant leaves the derivative unchanged. On one interval, any two antiderivatives of the same rate differ by a constant. Their difference has derivative zero, so it cannot drift as time passes. A rate alone tells you the change but leaves the starting inventory open.\n\nUse one reliable reading to select a curve from that family. If the reading is taken after time zero, substitute both the time and the measured amount before solving for the constant. Check the result against both the original rate and the observation.",
    "why": "An instrument that measures flow can reconstruct stored volume when a separate reading fixes the initial amount and the measured rate accounts for all inflow and outflow.",
    "example": "Suppose net inflow is r(t) = 6t + 2 L/min for t in minutes. An antiderivative is V(t) = 3t² + 2t + C. A reading of 30 L at minute 2 gives 30 = 12 + 4 + C, so C = 14 L. At minute 4 the tank holds 70 L. Differentiating V recovers 6t + 2.",
    "misconception": "The integration constant equals the reading at zero for this chosen polynomial form. A reading at another time must first be adjusted for the accumulated change.",
    "labPlan": [
      "Use a second model with net flow r(t) = t² L/min on 0 ≤ t ≤ 3 and starting volume 7 L.",
      "Differentiate V(t) = t³/3 + 7 and verify both the flow and initial inventory.",
      "Compute the increase through minute 3. Check 9 L added and 16 L present.",
      "Use the x² integral model with 8 and then 32 rectangles. Compare its left-sum estimate with the increase alone.",
      "Change the initial inventory to 20 L. Predict the new total at minute 3 and explain why the rectangle estimates remain unchanged."
    ],
    "memoryLadder": [
      "Which relationship defines an antiderivative?",
      "Why can an arbitrary constant be added?",
      "What is one antiderivative of 4t³?",
      "How do you use a reading taken at minute five?",
      "Which two conditions verify an inventory model?"
    ],
    "checks": [
      {
        "q": "A counter has rate 8t per second and starts at 5. Which model fits?",
        "answer": 2,
        "explanation": "An antiderivative of 8t is 4t², and the initial reading selects the constant.",
        "options": [
          "8t² + 5",
          "4t²",
          "4t² + 5"
        ],
        "optionExplanations": [
          "Differentiating this gives 16t.",
          "This has the correct rate but starts at zero.",
          "It gives both the requested rate and the initial count."
        ]
      },
      {
        "q": "The rate is 2t and the total at t = 3 is 20. What is C in F(t) = t² + C?",
        "answer": 1,
        "explanation": "Substitute the measured time so 20 = 9 + C.",
        "options": [
          "20",
          "11",
          "14"
        ],
        "optionExplanations": [
          "This treats the reading at time three as an initial value.",
          "The first nine units are already included in t².",
          "Subtracting the instantaneous rate does not remove the accumulated change."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 4.10 Antiderivatives",
        "https://openstax.org/books/calculus-volume-1/pages/4-10-antiderivatives"
      ]
    ],
    "reasoningSteps": [
      "If the minute-two reading were 35 L, which term in V would change?",
      "How could two tanks share the same rate yet differ by exactly 5 L at every time?",
      "Which test catches a wrong constant that a derivative check misses?"
    ]
  },
  "math-v08-deep-dive-definite-integral": {
    "question": "How much does a left-endpoint estimate miss when a sensor rate is climbing throughout a run?",
    "objectives": [
      "Compute a left Riemann sum with explicit widths and units.",
      "Bound an integral using paired left and right approximations."
    ],
    "prerequisite": "Calculate rectangle areas and evaluate a square at evenly spaced points.",
    "explanation": "A rate sampled at discrete times gives a way to approximate an accumulated total. Partition the run into intervals, multiply each sampled rate by its interval width and sum the contributions. If a rate is negative, its contribution subtracts from the net accumulation.\n\nFor a continuous rate, these sums approach the definite integral as the maximum interval width tends to zero. For an increasing rate, a left endpoint gives the smallest rate on each interval and a right endpoint gives the largest. The two sums bracket the true integral.\n\nFor equal widths Δt, neighboring terms cancel in the difference between the right and left sums. Only Δt times the final rate minus Δt times the starting rate survives. Halving the width halves this bracket, even before you know the exact integral.",
    "why": "Logging a rapidly increasing data rate at long intervals can underestimate total volume. The gap between two sums tells you how much precision this sampling argument can support.",
    "example": "Let r(t) = t² MB/s for 0 through 3 seconds. Three one-second intervals give a left sum of 0 + 1 + 4 = 5 MB and a right sum of 1 + 4 + 9 = 14 MB. The exact integral is [t³/3] from 0 to 3, or 9 MB. The bracket is 9 MB wide, matching 1 × (9 − 0).",
    "misconception": "Adding more rectangles can reduce error without giving an exact value at any finite count. The side of the error depends on how the rate changes.",
    "labPlan": [
      "Set Rectangles to 3 in the x² model and verify the left sum of 5.",
      "Increase to 6. Record approximately 6.875 and calculate the right sum by adding (3/6)×9.",
      "Check that the resulting bracket from 6.875 to 11.375 contains 9.",
      "Try 12 and 24 rectangles. Verify that the bracket widths are 2.25 and 1.125.",
      "Find the first whole rectangle count that makes the width strictly below 1. Test 27 and 28 using the bound 27/n."
    ],
    "memoryLadder": [
      "What are the units of a rectangle contribution?",
      "How is a left endpoint chosen?",
      "Which monotonicity assumption supports the lower bound?",
      "What happens to the bracket when the width is halved?",
      "Why can negative rates reduce the total?"
    ],
    "checks": [
      {
        "q": "A rising rate has endpoint samples 2, 5 and 11 MB/s at 0, 2 and 4 s. What is the left sum?",
        "answer": 0,
        "explanation": "Use the first two rates and the common width of two seconds.",
        "options": [
          "14 MB",
          "32 MB",
          "7 MB"
        ],
        "optionExplanations": [
          "Multiply the sum of the rates, 7 MB/s, by the interval width of 2 s.",
          "This uses the right endpoints 5 and 11.",
          "This omits the two-second widths."
        ]
      },
      {
        "q": "An increasing rate rises from 1 to 9 L/min. Equal intervals are 0.25 min wide. How far apart are the left and right sums?",
        "answer": 2,
        "explanation": "The interior terms cancel, leaving width times the endpoint difference.",
        "options": [
          "8 L",
          "2.5 L",
          "2 L"
        ],
        "optionExplanations": [
          "This omits the factor 0.25 min.",
          "This adds the endpoint rates instead of subtracting them.",
          "Multiply 0.25 by 9 − 1."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 5.2 The Definite Integral",
        "https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral"
      ],
      [
        "OpenStax, Calculus I · 4.10 Antiderivatives",
        "https://openstax.org/books/calculus-volume-1/pages/4-10-antiderivatives"
      ]
    ],
    "reasoningSteps": [
      "Which sample drops out of the left estimate when the final endpoint is excluded?",
      "Why do the interior samples disappear when you subtract the two sums?",
      "Would a falling rate make the left sum an upper or a lower bound?"
    ]
  },
  "math-v08-deep-dive-dot-product": {
    "question": "If a motor pulls diagonally while a cart travels along a track, how much work does that particular force do?",
    "objectives": [
      "Calculate constant-force work by pairing force and displacement components.",
      "Explain positive, zero and negative contributions using a direction check."
    ],
    "prerequisite": "Resolve vectors into perpendicular components and multiply signed numbers.",
    "explanation": "For a constant force F acting through displacement d, the work done by that force is F·d. In perpendicular unit axes, multiply each force component by the displacement along the same axis and add the signed products. Each term has units of newton-meters, or joules.\n\nThe equivalent geometric expression is ‖F‖‖d‖cos θ. It selects the force component along the displacement. A force perpendicular to the motion contributes zero work under this model. A force opposing travel makes a negative contribution.\n\nIdentify whose work you calculated. Other forces may add or remove energy too. When the force varies along the path, divide the path into small displacements and use the local force on each. One constant vector times the net displacement need not describe a changing force.",
    "why": "A drive’s full force magnitude can overstate its mechanical work when part of the pull acts across the allowed motion.",
    "example": "A cart moves d = (4,2) m while a motor exerts F = (3,−1) N. The x contribution is 12 J and the y contribution is −2 J, giving 10 J of work. For a direction check, ‖F‖ = √10 N and ‖d‖ = √20 m, so cos θ = 10/√200 ≈ 0.707. The acute angle agrees with positive work.",
    "misconception": "Multiplying the two magnitudes gives the largest possible positive work for those lengths. The actual direction determines whether the work is smaller, zero or negative.",
    "labPlan": [
      "Use the vector model with a = (3,−1) as force and b = (4,2) as displacement. Read a·b and supply the physical units.",
      "Reverse b to (−4,−2). Check that the work changes from +10 J to −10 J.",
      "Choose b = (1,3). Verify the two component contributions cancel.",
      "Keep that displacement and double-check the angle by comparing the arrows against a right angle.",
      "Replace a with (0,−2) to represent a second force on its own. For b = (1,3), compute −6 J and combine it with the first force’s work of zero."
    ],
    "memoryLadder": [
      "Which components are multiplied together?",
      "What unit does force times displacement produce?",
      "When does a nonzero constant force do zero work?",
      "What sign corresponds to opposing travel?",
      "Why should the work of one motor be distinguished from net work?"
    ],
    "checks": [
      {
        "q": "A cart moves 5 m horizontally to the right under a constant force (4,3) N. How much work does this force do?",
        "answer": 1,
        "explanation": "The vertical displacement is zero, so the horizontal component determines the work.",
        "options": [
          "25 J",
          "20 J",
          "15 J"
        ],
        "optionExplanations": [
          "This treats the entire 5 N force as horizontal.",
          "The dot product is 4×5 + 3×0.",
          "The vertical force acts across the motion."
        ]
      },
      {
        "q": "A force (−2,1) N acts through (3,2) m. What is its work?",
        "answer": 0,
        "explanation": "The component products are −6 J and +2 J.",
        "options": [
          "−4 J",
          "+8 J",
          "−8 J"
        ],
        "optionExplanations": [
          "The opposing horizontal contribution dominates.",
          "Adding absolute values loses both direction and cancellation.",
          "The positive vertical contribution offsets part of the negative work."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus · 12.3 The Dot Product",
        "https://math.libretexts.org/Bookshelves/Calculus/Calculus_%28OpenStax%29/12%3A_Vectors_in_Space/12.03%3A_The_Dot_Product"
      ],
      [
        "OpenStax, University Physics I · 7.1 Work",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/7-1-work/"
      ]
    ],
    "reasoningSteps": [
      "Why does the upward displacement subtract from the work of this particular motor?",
      "Which term changes sign if the cart moves downward by two meters instead?",
      "Could this motor do positive work while the cart’s speed stays constant? What would other forces need to do?"
    ]
  },
  "math-v08-deep-dive-eigenvalue-and-eigenvector": {
    "question": "Which directions survive repeated transformations without turning away from their original line?",
    "objectives": [
      "Test an eigenvector by comparing a transformed vector with a scalar multiple.",
      "Interpret repeated updates for positive, negative and zero eigenvalues."
    ],
    "prerequisite": "Multiply a two-by-two matrix by a vector and recognize scalar multiples.",
    "explanation": "A nonzero vector v is an eigenvector of a square matrix A if Av = λv for some scalar λ. This says the transformed vector lies on the line through v and the origin. A negative λ reverses the arrow. A zero λ sends it to the origin.\n\nTo test a candidate, compute Av first. Use any nonzero component of v to infer a possible λ, then verify every component, including those that were zero. The zero vector is excluded because it satisfies the equation for every scalar and cannot identify a direction.\n\nApplying A twice gives A(λv) = λAv = λ²v. After n applications the multiplier is λⁿ. For a real eigenvalue, magnitude greater than one amplifies that component and magnitude below one shrinks it. A negative sign alternates the direction at each step.",
    "why": "In a two-channel update, common motion and differences between channels can develop at different rates even though the same matrix acts on both.",
    "example": "Let A = [[2,1],[1,2]]. For v = (1,1), Av = (3,3), so λ = 3. For w = (1,−1), Aw = (1,−1), so λ = 1. The input (2,0) equals v + w. After two updates it becomes 9v + w = (10,8). Direct multiplication gives (4,2) and then (10,8).",
    "misconception": "A length change alone does not establish an eigenvector. The same scalar must match every coordinate, and an arrow that turns off its line fails the test.",
    "labPlan": [
      "Set Rotation angle to 0° in the matrix model. Predict the multiplier on the horizontal vector (1,0).",
      "At 180°, multiply the displayed matrix by (1,0). Check that the eigenvalue is −1.",
      "Repeat at 90°. The image (0,1) cannot equal a real multiple of (1,0).",
      "Try the vector (1,1) at 90° and check that its image (−1,1) also changes line.",
      "Use the geometric fact that a quarter turn is perpendicular to every nonzero starting arrow in the plane. Explain why this rules out all real eigenvectors for that rotation."
    ],
    "memoryLadder": [
      "Why is the zero vector excluded?",
      "How do you test a candidate containing a zero coordinate?",
      "What does a negative eigenvalue do to direction?",
      "How does an eigenvalue of 0.5 act after three steps?",
      "Can a matrix have no real eigenvectors in the plane?"
    ],
    "checks": [
      {
        "q": "A transformation sends (2,−1) to (−6,3). What is the eigenvalue for this vector?",
        "answer": 2,
        "explanation": "Both coordinates must be multiplied by the same number.",
        "options": [
          "3",
          "−6",
          "−3"
        ],
        "optionExplanations": [
          "A positive factor of three would give (6,−3).",
          "This is the first output component, not its ratio to the input.",
          "Multiplication by −3 maps both components correctly."
        ]
      },
      {
        "q": "A nonzero eigenvector has eigenvalue −2. What is its multiplier after four applications?",
        "answer": 1,
        "explanation": "Repeated applications raise the eigenvalue to the fourth power.",
        "options": [
          "−8",
          "16",
          "−16"
        ],
        "optionExplanations": [
          "Adding four copies of the eigenvalue does not model composition.",
          "Four reversals restore the direction and four doublings give sixteen.",
          "An even number of negative factors gives a positive result."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Linear Algebra · 21 Eigenvalues and Eigenvectors",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-21-eigenvalues-and-eigenvectors/"
      ]
    ],
    "reasoningSteps": [
      "Which combination of channels stays fixed in the worked example?",
      "Why would doubling the starting eigenvector leave its eigenvalue unchanged?",
      "How could you predict the third update of (2,0) without doing three matrix products?"
    ]
  },
  "cloud-v05-terraform-apply": {
    "question": "Your teammate reviewed a Terraform plan this morning. How do you know which proposal an afternoon apply would use?",
    "objectives": [
      "Distinguish automatic planning from applying a saved plan.",
      "Reconcile a partial operation report against the expected resource changes."
    ],
    "prerequisite": "Read a plan summary with additions, changes and deletions.",
    "explanation": "A normal Terraform plan describes proposed changes. Running apply without supplying a plan asks Terraform to produce a fresh proposal. In the standard interactive workflow, the operator sees that proposal and decides whether to continue. An earlier plan printed to a terminal is a record of an earlier comparison.\n\nSupplying a saved plan file to apply chooses the recorded proposal. Terraform treats handing it that file as approval, so review has to happen before execution. The plan belongs to a particular configuration and state context. If Terraform rejects an outdated plan, review a new proposal against the current situation.\n\nApply asks providers to carry out operations in dependency order where required. A failed run can leave some operations completed. Compare the actual outcome with the approved scope and the next plan before deciding what is still necessary. Use the paper exercise below without contacting any infrastructure.",
    "why": "A reviewer can approve an addition while a later comparison proposes a replacement. Knowing which proposal is being evaluated keeps those decisions separate.",
    "example": "At 09:00 a preview adds two workers. At 11:00 the desired count rises by one more worker. With an unchanged starting inventory, a fresh plan now proposes three additions. The earlier two-worker preview cannot establish approval for the third. If one worker is created before an error, inspect the inventory before estimating the remaining work.",
    "misconception": "A failed apply does not establish that every earlier operation was rolled back. A successful plan also does not establish that any operation ran.",
    "labPlan": [
      "Write an initial inventory of two workers and a desired count of five. Record an expected three additions.",
      "Change the desired count to six after the first review. Calculate the new proposal of four additions from the same starting state.",
      "Create two cards labeled saved proposal and fresh proposal. State which approval would cover each one.",
      "Assume a reviewed attempt created two workers before a provider error. Mark four workers present and compare them with the goal of six.",
      "Reconcile the remaining two additions, assuming no other changes. List the evidence needed before accepting the next proposal."
    ],
    "memoryLadder": [
      "What does a printed preview establish?",
      "Which workflow produces a fresh proposal at apply time?",
      "When must a saved plan be reviewed?",
      "How could completed changes survive an error?",
      "What new observation could invalidate a remaining-work calculation?"
    ],
    "checks": [
      {
        "q": "An earlier terminal preview added one worker. A fresh interactive proposal adds three. What should the reviewer evaluate?",
        "options": [
          "The current three additions and why the scope changed.",
          "Only the earlier one-worker preview.",
          "Whether the terminal text used the same colors."
        ],
        "answer": 0,
        "optionExplanations": [
          "This evaluates the actions actually proposed.",
          "That review predates the expanded scope.",
          "Presentation cannot establish equivalence."
        ],
        "explanation": "The current proposal contains two additional changes beyond the earlier preview."
      },
      {
        "q": "An operation planned five additions. Two are confirmed created before an error. No other changes occurred. How many additions remain to meet that original goal?",
        "options": [
          "Five",
          "Two",
          "Three"
        ],
        "answer": 2,
        "optionExplanations": [
          "This assumes the confirmed changes were undone.",
          "This counts completed operations.",
          "The remaining gap is five minus two."
        ],
        "explanation": "Subtract the two confirmed additions from the five intended."
      }
    ],
    "sources": [
      [
        "HashiCorp · Apply modes and approval",
        "https://developer.hashicorp.com/terraform/cli/commands/apply"
      ],
      [
        "HashiCorp · Saved plans",
        "https://developer.hashicorp.com/terraform/cli/commands/plan"
      ]
    ],
    "reasoningSteps": [
      "Which number in the morning review described the intended change?",
      "If inventory changed at noon, could the intended count stay constant while the proposed additions changed?",
      "What result would you need to distinguish a failed first action from a later failure?"
    ]
  },
  "cloud-v05-opentelemetry-signals": {
    "question": "Six page loads average 110 milliseconds. How many met a 100-millisecond target?",
    "objectives": [
      "Choose a counter, histogram, log or trace for a concrete service question.",
      "Place observations into explicit OpenTelemetry histogram buckets and compute a threshold fraction."
    ],
    "prerequisite": "Calculate an arithmetic mean and read inequalities including an endpoint.",
    "explanation": "OpenTelemetry carries several kinds of evidence. A metric summarizes measurements across operations. A log records an event, and a trace connects timed operations for a request. Within metrics, a counter can track how many loads completed and a histogram can retain information about their distribution.\n\nFor this exercise, use an explicit histogram with boundaries at 100 and 200 milliseconds. OpenTelemetry’s explicit buckets include the upper boundary. Count durations through 100, then those greater than 100 through 200, then those above 200. Each measurement belongs in one bucket.\n\nA boundary placed at the service target lets you count qualifying observations directly. When the target falls inside a bucket, the bucket total usually cannot establish how many values passed. Collecting traces can explain particular slow cases but cannot reconstruct every missing observation from an aggregate.",
    "why": "A team deciding whether most students can load a lesson quickly needs the fraction under its target, even when the mean looks acceptable.",
    "example": "The durations 40, 60, 80, 100, 160 and 220 ms sum to 660 ms, giving a mean of 110 ms. Bucket counts are 4, 1 and 1. Four of six loads met the 100 ms target. Six loads of exactly 110 ms would have the same mean with zero meeting that target.",
    "misconception": "An average describes a total divided by a count. It cannot show how many observations fell on one side of an arbitrary threshold.",
    "labPlan": [
      "Draw buckets ending at 50 and 150 ms plus an overflow bucket.",
      "Classify 10, 50, 51, 90, 150 and 300 ms. Confirm counts of 2, 3 and 1.",
      "Calculate the fraction at or below 150 ms as 5 of 6. Check that all buckets sum to the total.",
      "Hide the raw durations and ask how many met 100 ms. Bound the answer between two and five using the remaining counts alone.",
      "Add a 100 ms boundary and reclassify the original durations. Check for four qualifying observations and identify the slow request you would investigate with a trace."
    ],
    "memoryLadder": [
      "What does a counter tell you about completed loads?",
      "Where does a measurement equal to an explicit upper bound belong?",
      "How can two datasets have equal means and different pass rates?",
      "What does an overflow bucket collect?",
      "Which signal would help locate the slow operation inside one page load?"
    ],
    "checks": [
      {
        "q": "An explicit OpenTelemetry histogram has bounds 20 and 50 ms. Where does exactly 50 ms belong?",
        "options": [
          "At or below 20 ms",
          "Above 20 and through 50 ms",
          "Above 50 ms"
        ],
        "answer": 1,
        "optionExplanations": [
          "The value exceeds the first bound.",
          "The upper endpoint belongs here.",
          "Overflow begins strictly above the boundary."
        ],
        "explanation": "The finite upper boundary is inclusive for an explicit bucket."
      },
      {
        "q": "A report has 80 loads through 100 ms, 15 above 100 through 200 ms and 5 above 200 ms. What fraction completed within 200 ms?",
        "options": [
          "15%",
          "80%",
          "95%"
        ],
        "answer": 2,
        "optionExplanations": [
          "This leaves out the fastest bucket.",
          "This counts only the first bucket.",
          "80 plus 15 of 100 qualify."
        ],
        "explanation": "Include both buckets whose upper bounds meet the threshold."
      }
    ],
    "sources": [
      [
        "OpenTelemetry · Metric instruments",
        "https://opentelemetry.io/docs/concepts/signals/metrics/"
      ],
      [
        "OpenTelemetry · Histogram boundaries",
        "https://opentelemetry.io/docs/specs/otel/metrics/data-model/"
      ],
      [
        "OpenTelemetry · Signal types",
        "https://opentelemetry.io/docs/concepts/signals/"
      ]
    ],
    "reasoningSteps": [
      "Could the total of 660 ms be distributed evenly across all six page loads?",
      "Which boundary lets you distinguish the actual distribution from that evenly divided version?",
      "What would you lose if you stored only the sum and count?"
    ]
  },
  "cloud-v06-opentelemetry-traces-metrics-and-logs": {
    "question": "Two services logged the same request. Why does the trace viewer show two separate requests?",
    "objectives": [
      "Trace context through a caller, a transport and a receiving service.",
      "Distinguish evidence of a missing connection from evidence that a downstream operation never ran."
    ],
    "prerequisite": "Recognize a request crossing a service boundary and an identifier used to connect records.",
    "explanation": "A trace describes a unit of work through spans. In a simple parent-child trace, each span has its own identifier and shares a trace identifier with the others. The child also records which span was its parent. These links describe how operations relate even when many requests overlap.\n\nFor a call between processes, the sender typically injects the active context into a carrier such as request headers. The receiver extracts it before starting the child span. If no usable parent context reaches the receiver, instrumentation may start a new trace for the downstream work.\n\nUse independent evidence when diagnosing a gap. A metric can show that the receiving endpoint processed calls. A structured event containing a shared application request label can support a match. Missing spans may also reflect sampling or export problems. One disconnected view cannot decide among all these causes.",
    "why": "An expensive downstream operation can appear unrelated to its caller, leaving a team investigating the wrong service boundary.",
    "example": "A fictional checkout uses trace T1 and outbound span S8. Inventory logs the same application label R42 but creates span S9 in a new trace T2 with no parent. That pattern is consistent with missing context. In a controlled repeat with propagation restored, expect S9’s counterpart to share the caller’s trace and name its outbound span as parent.",
    "misconception": "Simply reusing an application label in two log messages does not create a trace relationship. The tracing system needs the appropriate context at span creation.",
    "labPlan": [
      "Draw an API span A in trace T, its outbound span B and a warehouse span C. Set B’s parent to A and C’s parent to B.",
      "Write the trace ID and parent ID beside each span. Check that all three span IDs remain distinct.",
      "Remove the context from the outbound call on the diagram. Let the receiver start a new trace U, keeping the same order label in its log.",
      "Count one warehouse request in both diagrams. Explain why that metric alone cannot reveal the missing parent link.",
      "Restore the link and hide C from the exported view. Compare this with a broken link and name the receiver-side evidence that could distinguish them."
    ],
    "memoryLadder": [
      "Which identifier groups spans in one trace?",
      "Which field describes the immediate caller relationship?",
      "What does the sender inject into a carrier?",
      "Why could a metric remain unchanged when trace propagation breaks?",
      "How could sampling affect an otherwise valid trace?"
    ],
    "checks": [
      {
        "q": "A parent span has trace ID T and span ID A. What describes a direct child in this simple model?",
        "options": [
          "Trace T, span B, parent A",
          "Trace B, span A, no parent",
          "Trace T, span A, parent A"
        ],
        "answer": 0,
        "optionExplanations": [
          "This preserves identity and direction.",
          "That begins a separate trace.",
          "The child needs a distinct span identifier."
        ],
        "explanation": "The child inherits T, receives its own span ID and records A as parent."
      },
      {
        "q": "The trace viewer lacks an inventory span, but the service logged the matching order label. Which next observation best separates missing context from missing export?",
        "options": [
          "The total number of users registered",
          "The receiver’s span context and whether that span reached the exporter",
          "Only the caller’s average duration"
        ],
        "answer": 1,
        "optionExplanations": [
          "This cannot show how the call was instrumented.",
          "This tests the link and the delivery path independently.",
          "An average cannot establish the downstream parent link."
        ],
        "explanation": "A local span with a valid parent can exist even if the viewer never receives it."
      }
    ],
    "sources": [
      [
        "OpenTelemetry · Trace context propagation",
        "https://opentelemetry.io/docs/concepts/context-propagation/"
      ],
      [
        "OpenTelemetry · Spans and trace relationships",
        "https://opentelemetry.io/docs/concepts/signals/traces/"
      ],
      [
        "OpenTelemetry · Log fields",
        "https://opentelemetry.io/docs/specs/otel/logs/data-model/"
      ]
    ],
    "reasoningSteps": [
      "Which identifier is shared in the log evidence even though the traces differ?",
      "Where could a valid parent context have been lost between the two processes?",
      "What result would you expect if context worked perfectly but only the receiver’s exporter failed?"
    ]
  },
  "cloud-terraform-state": {
    "question": "If two engineers share identical Terraform files, why can they still disagree about which resources exist?",
    "objectives": [
      "Separate configuration history from the record of managed objects.",
      "Model what shared state and a supported state lock each prevent."
    ],
    "prerequisite": "Know that a desired resource description and the service’s identifier for that object are distinct.",
    "explanation": "Configuration tells Terraform what should be managed. State records which remote object belongs to each tracked instance. Two copies of the source code can describe the same desired worker without sharing the association to the worker already created.\n\nA remote backend lets participants use a common state location. They must still select the intended backend and workspace. Two independent workspaces can legitimately track different deployments of the same configuration. Confirm the intended environment before treating different inventories as an error.\n\nWhere a backend supports state locking, Terraform can coordinate operations that might write the shared state. A competing writer must wait or fail to acquire the lock. The lock concerns that state. It does not prevent someone changing an object through a separate service interface or operating against another state.",
    "why": "A duplicate creation proposal may indicate that a reviewer is looking at the wrong state, even when the repository is current.",
    "example": "Sam’s state associates worker.blue with remote ID W18. Lee has the same files but starts with an empty local state. Lee’s plan can propose creating worker.blue again because it lacks that association. Pointing both reviewers at the intended existing shared state makes W18 visible to both. The next check is whether the provider still reports W18 as expected.",
    "misconception": "A shared repository distributes configuration. It does not ensure every working directory is using the same state or that concurrent writes are coordinated.",
    "labPlan": [
      "Draw one desired worker and two fictional state tables. Put W18 only in the first table.",
      "Predict which table could cause an unexpected creation proposal. Record why equal configuration files do not resolve it.",
      "Replace the two tables with one shared state and label the workspace training. Verify both readers now see W18.",
      "Draw two simultaneous write attempts on a backend supporting locking. Give the first a lock and mark the second waiting or failed.",
      "Move the second reader into an empty sandbox workspace. Explain why a lock on training cannot resolve the new difference and which environment label you would check."
    ],
    "memoryLadder": [
      "What binds an address to an existing object?",
      "Why can two workspaces have different inventories?",
      "What problem does a shared backend address?",
      "Which operations can contend for a state lock?",
      "Can an outside edit still occur while Terraform holds the lock?"
    ],
    "checks": [
      {
        "q": "Two reviewers see the same configuration revision. One plan proposes a new object while the other recognizes an existing one. What comparison comes first?",
        "options": [
          "The number of comments in the configuration",
          "The order of declarations",
          "The backend, workspace and recorded object identity"
        ],
        "answer": 2,
        "optionExplanations": [
          "Comments cannot identify the managed object.",
          "Reordering does not reconcile separate state records.",
          "These determine whether the reviews are looking at the same association."
        ],
        "explanation": "Check whether both reviews used the same intended state and remote target."
      },
      {
        "q": "An active run holds a supported lock on state A. Which operation is directly constrained?",
        "options": [
          "A second Terraform operation trying to write state A",
          "A provider-console edit outside Terraform",
          "An unrelated deployment using state B"
        ],
        "answer": 0,
        "optionExplanations": [
          "Both operations need exclusive access to the same record.",
          "The state lock does not control the provider’s entire service.",
          "A separate state has its own coordination boundary."
        ],
        "explanation": "The lock coordinates competing writers using that state."
      }
    ],
    "sources": [
      [
        "HashiCorp · Purpose of state",
        "https://developer.hashicorp.com/terraform/language/state/purpose"
      ],
      [
        "HashiCorp · Remote state",
        "https://developer.hashicorp.com/terraform/language/state/remote"
      ],
      [
        "HashiCorp · State locking",
        "https://developer.hashicorp.com/terraform/language/state/locking"
      ],
      [
        "HashiCorp · State and workspaces",
        "https://developer.hashicorp.com/terraform/language/state/workspaces"
      ]
    ],
    "reasoningSteps": [
      "Could both reviewers have the correct resource label while only one knows W18?",
      "If Lee’s workspace was deliberately created for training, how would your interpretation change?",
      "Which part of the discrepancy would remain if both files were read-only?"
    ]
  },
  "software-v06-git-branches": {
    "question": "You checked out an old commit to investigate a bug and made a useful edit. Which branch owns the new commit?",
    "objectives": [
      "Distinguish an attached HEAD from a detached one in a commit diagram.",
      "Predict how creating a branch at a chosen commit affects its reachability by name."
    ],
    "prerequisite": "Read a chain of Git commits from each child to its parent.",
    "explanation": "A branch is a movable reference to a commit. In ordinary attached use HEAD refers to a local branch. When you record a new commit, the branch advances to that commit and the previous tip becomes its parent.\n\nYou can also inspect a particular commit directly. In this detached state, HEAD refers to the commit itself. Further commits can still be created, but no local branch automatically advances with them. The snapshot is real even though it has no new branch name.\n\nTo retain an experiment by name, create a branch at its tip while that tip is current. Creating a branch and switching to it are distinct operations, though git switch -c can do both together. A branch created at the wrong starting commit will preserve the wrong history.",
    "why": "Investigating an older release should leave the main development line untouched while giving a useful experiment a name that teammates can discuss.",
    "example": "Main ends at C after A, B and C. Inspect B directly and create experimental commit X. Its parent is B. Main still points to C and detached HEAD points to X. Create and switch to a branch called measurement at X. Now moving back to main leaves the experiment reachable through measurement.",
    "misconception": "Detached HEAD does not make new commits temporary files. It changes which reference moves, so leaving without naming the experiment can make it harder to find later.",
    "labPlan": [
      "Draw A, B and C as a chain. Use separate paper labels for main and HEAD, with HEAD attached to main.",
      "Move HEAD directly to B while leaving main at C. Add X with B as its parent.",
      "Add Y after X in detached mode. Check that main is still at C and HEAD is at Y.",
      "Give Y a branch named test-run. Follow parent links from that name and verify that X and B are reachable but C is not.",
      "Move the test-run label back to B in the drawing. Which experimental commits can no longer be reached through either named branch?"
    ],
    "memoryLadder": [
      "What does a branch name identify?",
      "Where does detached HEAD point?",
      "Which reference advances after a detached commit?",
      "What history becomes reachable by naming an experimental tip?",
      "How does creating a branch differ from selecting it?"
    ],
    "checks": [
      {
        "q": "Main ends at D. You inspect B directly, then create X. No branch was created. Where is main?",
        "options": [
          "At B",
          "At X",
          "At D"
        ],
        "answer": 2,
        "optionExplanations": [
          "Inspecting an earlier commit did not move main.",
          "HEAD is detached from main.",
          "The original branch retains its tip."
        ],
        "explanation": "A detached commit moves HEAD without moving main."
      },
      {
        "q": "A detached experiment produced X then Y. You want one new branch name that reaches both. Where should it point?",
        "options": [
          "X",
          "Y",
          "The commit before X"
        ],
        "answer": 1,
        "optionExplanations": [
          "Following parent links from X cannot reach its later child.",
          "The newest experiment includes X in its history.",
          "Neither experimental change is an ancestor of that starting point."
        ],
        "explanation": "Following parents from Y reaches X."
      }
    ],
    "sources": [
      [
        "Git · Switching branches and detached HEAD",
        "https://git-scm.com/docs/git-switch"
      ],
      [
        "Git · Branch creation",
        "https://git-scm.com/docs/git-branch"
      ],
      [
        "Pro Git · Branch references",
        "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell"
      ]
    ],
    "reasoningSteps": [
      "Could X and C have different contents even though they share the same parent?",
      "Where does following main’s parent links take you after X is created?",
      "Which label would you move to preserve X without changing the release under investigation?"
    ]
  },
  "software-btree-index": {
    "question": "A report needs the first three readings at or above a threshold. How can an ordered index avoid sorting every reading?",
    "objectives": [
      "Trace a lower-bound search followed by an ordered scan.",
      "Decide when a PostgreSQL B-tree can support a range condition and a matching sort order."
    ],
    "prerequisite": "Read greater-than and greater-than-or-equal conditions and sort numbers in ascending order.",
    "explanation": "A B-tree index arranges keys so comparisons can narrow the search to a small region. PostgreSQL uses B-tree by default for a conventional index. Equality and inequalities on supported ordered types can use this structure. A comparison can find the start of a range even when that exact value is absent.\n\nAfter locating the first qualifying key, an ordered scan can continue through subsequent entries until a bound or row limit is reached. A suitable single-column B-tree can be scanned forward or backward. The requested ordering, including any treatment of nulls, must match what the scan can provide.\n\nThe planner may prefer a different path when a large share of the table is needed. Count matching keys in the simplified example, then check an execution plan for the actual scan and sort operations. An index diagram cannot predict database cost by itself.",
    "why": "An ordered lookup is especially useful for a short list selected from a much larger sequence of measurements.",
    "example": "Suppose indexed readings are 5, 10, 15, 25, 30, 35, 45, 50 and 60. For values at least 22 in ascending order with a limit of three, start at 25 and take 25, 30 and 35. An equality search for 22 would find nothing. A range search can still return rows.",
    "misconception": "An absent equality key does not make a range empty. The first stored value above the missing boundary may be exactly the row the report needs.",
    "labPlan": [
      "In the page’s conceptual tree, compare 22 and 35 to the root separators 20 and 40. Pick the same middle child for both.",
      "Use Find key for 22 and 35 or inspect the middle values 25, 30 and 35. Confirm the different equality outcomes.",
      "Using the separate sorted example above, list all values from 22 inclusive to 45 exclusive. Check for 25, 30 and 35.",
      "Change the lower bound to strictly greater than 30 and the upper bound to 50 inclusive. Verify 35, 45 and 50.",
      "Reverse the order and take two values. Check for 50 and 45. Explain why a different table or larger selection might lead the planner to choose a sort."
    ],
    "memoryLadder": [
      "Which comparisons can an ordered B-tree support?",
      "What is a lower bound when a key is missing?",
      "How does a strict bound handle equality?",
      "When can an ordered scan stop early?",
      "What evidence identifies the chosen PostgreSQL plan?"
    ],
    "checks": [
      {
        "q": "Keys are 8, 12, 19, 22 and 29. A query requests keys greater than 12 and below 29 in ascending order. What qualifies?",
        "options": [
          "12, 19 and 22",
          "19 and 22",
          "19, 22 and 29"
        ],
        "answer": 1,
        "optionExplanations": [
          "12 is excluded by the lower bound.",
          "Both keys fall inside the open interval.",
          "29 is excluded by the upper bound."
        ],
        "explanation": "Both boundary comparisons are strict."
      },
      {
        "q": "A table has an ordered index on reading. A query requests almost every row. Which conclusion is justified?",
        "options": [
          "A sequential scan may still be selected.",
          "The index forces an index scan.",
          "A B-tree supports only exact equality."
        ],
        "answer": 0,
        "optionExplanations": [
          "Reading most rows can favor a sequential pass.",
          "An available index is a candidate.",
          "Ordered inequalities can also use B-tree indexes."
        ],
        "explanation": "The planner estimates the available access paths for the specific query."
      }
    ],
    "sources": [
      [
        "PostgreSQL · B-tree index operators",
        "https://www.postgresql.org/docs/current/indexes-types.html"
      ],
      [
        "PostgreSQL · Ordering and LIMIT",
        "https://www.postgresql.org/docs/current/indexes-ordering.html"
      ],
      [
        "PostgreSQL · B-tree implementation",
        "https://www.postgresql.org/docs/current/btree.html"
      ]
    ],
    "reasoningSteps": [
      "Which stored value first passes the comparison with 22?",
      "What would happen to the result if 22 itself were inserted?",
      "Would changing the rule from at least to strictly greater alter both datasets in the same way?"
    ]
  },
  "software-exceptions": {
    "question": "How can a program tell the difference between a legitimate reading of zero and a reading it could not parse?",
    "objectives": [
      "Choose an exception handler for invalid text without hiding a different programming error.",
      "Preserve the original cause when translating an exception into a domain-specific failure."
    ],
    "prerequisite": "Recognize function calls, Python integers and a return value.",
    "explanation": "If zero is valid data, returning zero on every conversion failure erases useful information. A Python exception gives failure a separate path. Calling int on a decimal integer string can produce an integer, while malformed numeric text raises ValueError.\n\nA try block marks the operation whose failure you intend to handle. A matching except clause handles that type or its subclasses. If nothing matches, the exception can travel to the caller. Keep the protected operation narrow enough that you can explain where the failure came from.\n\nAn input layer might translate ValueError into a more meaningful exception such as ReadingError, defined by the application. Raising the new exception from the original preserves a causal link. The caller can report the affected row while diagnostics retain the conversion failure.",
    "why": "A measurement pipeline can distinguish an idle motor from a missing sample and avoid introducing false zeroes into an average.",
    "example": "Read the strings '6', '0', 'bad' and '12'. A narrow ValueError handler marks the third sample invalid. The three valid readings sum to 18, so their mean is 6. Silently substituting zero for the failed conversion gives 18 ÷ 4 = 4.5. Report the invalid count alongside the mean.",
    "misconception": "Handling every exception as bad input can conceal an unrelated programming problem. Decide explicitly which failures the input layer knows how to interpret.",
    "labPlan": [
      "On paper classify '9', '0', 'oops' and '3' as integer values or conversion failures.",
      "Compute the valid-only mean of 4 and an invalid count of one. Compare the replacement-zero mean of 3.",
      "Replace 'oops' with the actual Python value None. Check that int(None) raises TypeError, outside a ValueError-only handler.",
      "Write a two-level error report for malformed text with an application-level row number and the underlying conversion error.",
      "Choose whether a summary should omit a bad sample or reject the whole batch. State the reporting rule needed to keep the decision visible."
    ],
    "memoryLadder": [
      "Why is zero a poor error marker for these readings?",
      "Which error does malformed integer text raise?",
      "What happens to an exception with no matching local handler?",
      "Why narrow a try block?",
      "What information survives explicit exception chaining?"
    ],
    "checks": [
      {
        "q": "Inputs are '2', 'bad', '8' and '0'. A report averages valid integers only. Which result is correct?",
        "options": [
          "5 with one invalid",
          "2.5 with no invalid",
          "10 ÷ 3 with one invalid"
        ],
        "answer": 2,
        "optionExplanations": [
          "This also discarded the valid zero.",
          "This silently substituted zero for the failed conversion.",
          "Three valid readings sum to ten."
        ],
        "explanation": "The valid zero stays in the denominator. Only malformed text is excluded."
      },
      {
        "q": "A parser catches only ValueError. The conversion int(None) raises TypeError. What happens in the absence of another local handler?",
        "options": [
          "TypeError propagates to the caller.",
          "The ValueError handler runs.",
          "The conversion returns zero."
        ],
        "answer": 0,
        "optionExplanations": [
          "An outer handler may then decide what to do.",
          "TypeError is a different exception category.",
          "Python raises an error for that input."
        ],
        "explanation": "The exception does not match the stated handler."
      }
    ],
    "sources": [
      [
        "Python · Handling and chaining exceptions",
        "https://docs.python.org/3/tutorial/errors.html"
      ],
      [
        "Python · Built-in exceptions",
        "https://docs.python.org/3/library/exceptions.html"
      ]
    ],
    "reasoningSteps": [
      "Which two inputs become indistinguishable under the zero-substitution policy?",
      "If the numerator stays fixed, why does the mean change?",
      "What additional count would let a reader judge how representative the remaining samples are?"
    ]
  },
  "software-v06-python-coroutines": {
    "question": "Two independent requests each spend most of their time waiting. Can one event loop finish both sooner?",
    "objectives": [
      "Distinguish constructing a coroutine object from scheduling its execution.",
      "Compare sequential awaits with overlapping independent waits on one event loop."
    ],
    "prerequisite": "Understand how a function can return a value after a delay.",
    "explanation": "Calling a function defined with async def and no yield expression creates a coroutine object. The call by itself does not run its body. Awaiting the coroutine drives its execution. Scheduling it as a task lets the event loop coordinate it alongside other work.\n\nAn event loop uses cooperative scheduling. While a task waits for an incomplete operation, another ready task can run. Awaiting an already completed operation need not create a pause. A long synchronous computation inside a coroutine can keep other tasks from progressing.\n\nAwaiting A to completion before starting B gives sequential waits. For independent operations, asyncio.gather can schedule supplied coroutines concurrently. Its successful result list follows the order of its inputs, even if the second operation finishes first. The real duration also includes scheduling and processing costs.",
    "why": "A page that loads a course outline and an independent progress summary can overlap their waiting time without confusing which result belongs to which panel.",
    "example": "Suppose the outline waits 300 ms and progress waits 100 ms. Sequential waits take about 400 ms. If both start together and overhead is negligible, progress finishes at 100 ms and the outline at 300 ms. Awaiting gather(outline(), progress()) yields the outline result first in the list even though it finishes later.",
    "misconception": "Concurrency can overlap waiting. It does not automatically divide a CPU-heavy loop across multiple processors.",
    "labPlan": [
      "Draw a 0–600 ms timeline for task A waiting 400 ms and task B waiting 150 ms.",
      "Start B only after A completes. Mark the finish at 550 ms.",
      "Start both at zero and mark completion of the pair at 400 ms. Compute the modeled saving of 150 ms.",
      "Suppose B needs A’s output before its wait can begin. Explain why this dependency restores the sequential timing.",
      "Return to independent tasks and reverse the order passed to gather. Predict the result order and compare it with the unchanged finish times."
    ],
    "memoryLadder": [
      "What does calling a coroutine function produce?",
      "How does a task differ from an unscheduled coroutine object?",
      "When can a waiting task let others run?",
      "Which duration dominates two overlapping pure waits?",
      "Why might scheduling two tasks fail to improve an application?"
    ],
    "checks": [
      {
        "q": "Independent coroutines wait 80 ms and 220 ms with negligible overhead. Both start together. When can the pair first be complete?",
        "options": [
          "80 ms",
          "220 ms",
          "300 ms"
        ],
        "answer": 1,
        "optionExplanations": [
          "Only the first result is ready.",
          "The shorter wait fits inside the longer one.",
          "This adds waits as though they did not overlap."
        ],
        "explanation": "Completion requires the longer wait to finish."
      },
      {
        "q": "A call uses gather(slow(), fast()). Both succeed and fast finishes first. What is the result order?",
        "options": [
          "Fast then slow",
          "Only the slow result",
          "Slow then fast"
        ],
        "answer": 2,
        "optionExplanations": [
          "That describes completion order.",
          "Both successful results are collected.",
          "Input order determines the list positions."
        ],
        "explanation": "Successful gather results correspond to the supplied order."
      }
    ],
    "sources": [
      [
        "Python asyncio · Coroutines, tasks and gather",
        "https://docs.python.org/3/library/asyncio-task.html"
      ]
    ],
    "reasoningSteps": [
      "Which marks on the timeline correspond to creating work and which correspond to completing it?",
      "If the display waits for gather to return, when could the progress panel first appear?",
      "What change in dependencies would erase the 100 ms saving?"
    ]
  },
  "software-v06-git-merge": {
    "question": "Why does one Git merge simply advance a branch while another adds a commit with two parents?",
    "objectives": [
      "Use ancestry to decide whether a fast-forward is possible.",
      "Compare two branch tips against a common base to reason about a three-way merge."
    ],
    "prerequisite": "Know that a branch name points to a commit and that parent links run toward earlier history.",
    "explanation": "Begin with the current branch as the destination. If its tip is already an ancestor of the incoming tip, the destination can move directly to that newer commit. With ordinary fast-forward behavior, Git need not create a separate commit to join those histories.\n\nWhen each side has advanced independently, neither tip contains the other. A three-way merge can compare a common base with both tips. If their changes combine successfully, a normal two-branch merge records a commit with the prior destination tip and the incoming tip as parents.\n\nDifferent edits to overlapping text can require a decision. Independent edits can also combine cleanly but contradict each other in behavior. Check the merged result against the intended outcome. Options such as fast-forward-only or an explicit request for a merge commit can change how an eligible history is handled.",
    "why": "An ancestry diagram helps reviewers understand a release history and recognize changes that still require integration testing even with no text conflicts.",
    "example": "Main points to B and a feature continues from B through C to D. Main can advance to D. Now rewind the drawing and add E on main after B instead. E and D share B but neither contains the other. A normal successful merge into main creates M with parents E and D.",
    "misconception": "Having different branch names does not establish divergence. Two names can point to one commit, or one tip can already include the other’s history.",
    "labPlan": [
      "Draw A, B, C and D as one line with main at B and topic at D.",
      "Follow parent links from D. Confirm that B lies on the path, then move main to D without adding a commit.",
      "Restore the original drawing and create E from B on main. Mark the common base of E and D.",
      "Let E change a function’s unit from seconds to milliseconds and D add a caller expecting seconds. Sketch the two-parent merge and predict a behavioral mismatch even if separate files merge cleanly.",
      "Write a test for one second of elapsed time in the intended interface. Explain what expected value would expose an incorrect unit assumption."
    ],
    "memoryLadder": [
      "Which branch receives the merge result?",
      "What ancestry condition permits a fast-forward?",
      "What are the three inputs to a simple three-way merge?",
      "Which tips become parents of the merge commit?",
      "Why can a conflict-free merge still require an integration test?"
    ],
    "checks": [
      {
        "q": "Current main is at F. Topic is at H with parent G and grandparent F. Can main advance to H without a merge commit?",
        "options": [
          "No, because two commits intervene.",
          "Yes, the history already contains F.",
          "Only if F and H have identical files."
        ],
        "answer": 1,
        "optionExplanations": [
          "Distance does not prevent a fast-forward.",
          "Moving the branch pointer can include G and H.",
          "Ancestry, rather than equal contents, determines eligibility."
        ],
        "explanation": "Following H’s parent links reaches F, so the current tip is an ancestor."
      },
      {
        "q": "Two branches changed separate files but disagree about a function’s return units. Git combines the text automatically. What remains necessary?",
        "options": [
          "Test the caller with known inputs and expected units.",
          "Assume no conflict means correct behavior.",
          "Compare only commit dates."
        ],
        "answer": 0,
        "optionExplanations": [
          "This checks the exact assumption that may have changed.",
          "Textual compatibility does not verify units.",
          "Timestamps cannot establish what the function returns."
        ],
        "explanation": "A text merge cannot establish that the combined behavior meets the interface contract."
      }
    ],
    "sources": [
      [
        "Git · Merge behavior, fast-forwards and conflicts",
        "https://git-scm.com/docs/git-merge"
      ]
    ],
    "reasoningSteps": [
      "What happens to the ancestry test when E is added?",
      "Could pointing main directly at D still preserve E in main’s parent chain?",
      "How can you verify both previous tips remain reachable from M?"
    ]
  },
  "software-v06-postgresql-mvcc": {
    "question": "Two reports read the same row during an update. How can both return different values without reading an unfinished change?",
    "objectives": [
      "Trace row visibility across a writer’s commit boundary.",
      "Compare plain reads under PostgreSQL Read Committed and Repeatable Read."
    ],
    "prerequisite": "Know that a transaction may commit its changes or roll them back.",
    "explanation": "PostgreSQL uses multiversion concurrency control (MVCC). A statement reads a snapshot that determines which row versions are visible. An update can create a newer version while an earlier version remains available to a reader with an older snapshot.\n\nIn Read Committed, an ordinary SELECT generally sees data committed before that statement began, along with the transaction’s own earlier writes. If another transaction commits between two SELECT statements, the second can see a new version even inside the same reading transaction.\n\nUnder Repeatable Read, the transaction uses a snapshot established at its first non-transaction-control statement. Later plain reads can keep seeing the earlier version after another transaction commits. These examples involve read-only reports. Competing writers and locking reads have additional rules.",
    "why": "Two parts of a report can disagree if an update commits between them. Choosing the snapshot boundary is part of defining what the report means.",
    "example": "Stock starts at 40. A writer changes it to 35 but has not committed when the report’s first SELECT begins. That read returns 40. The writer commits. A second SELECT in the same Read Committed transaction can return 35. In a separate replay using Repeatable Read with the same first read, the second result remains 40.",
    "misconception": "An open transaction does not by itself guarantee that every statement sees the same snapshot. The isolation level and timing matter.",
    "labPlan": [
      "Draw a writer lane and a report lane. Start with a committed balance of 12 units.",
      "Have the writer update the balance to 8 without committing. Place a plain report read here and record 12.",
      "Commit the writer, then add a second report read. Under Read Committed, check for 8.",
      "Repeat the drawing with Repeatable Read and the first read in its original position. Check for 12 on both reads.",
      "Move the report’s first data statement after the commit. Reevaluate both isolation levels and explain why both now see 8."
    ],
    "memoryLadder": [
      "What determines which row version a reader can see?",
      "Which event exposes another transaction’s changes to future snapshots?",
      "When does a Read Committed SELECT establish its view?",
      "What establishes a Repeatable Read transaction’s snapshot?",
      "Why are competing updates outside this simple read-only model?"
    ],
    "checks": [
      {
        "q": "A plain Read Committed SELECT starts at noon. Another transaction commits its change a minute later. The read finishes two minutes after noon. Which version does the SELECT see?",
        "options": [
          "The previously committed version",
          "The new value because the read finished later",
          "Both versions as separate output rows"
        ],
        "answer": 0,
        "optionExplanations": [
          "The visible view was established when the statement started.",
          "Finish time is not the snapshot boundary.",
          "MVCC visibility rules select the appropriate version."
        ],
        "explanation": "The snapshot for this statement precedes the other transaction’s commit."
      },
      {
        "q": "A Repeatable Read transaction begins, then another writer commits before the reader’s first data statement. Which value can that first plain read see?",
        "options": [
          "Only the value at BEGIN",
          "The writer’s uncommitted intermediate values",
          "The committed new value"
        ],
        "answer": 2,
        "optionExplanations": [
          "BEGIN alone did not fix this data snapshot.",
          "A committed change does not expose earlier private intermediate states.",
          "The first data statement starts after the commit."
        ],
        "explanation": "In this scenario the reader has yet to establish its transaction snapshot when the writer commits."
      }
    ],
    "sources": [
      [
        "PostgreSQL · Introduction to MVCC",
        "https://www.postgresql.org/docs/current/mvcc-intro.html"
      ],
      [
        "PostgreSQL · Transaction isolation and snapshots",
        "https://www.postgresql.org/docs/current/transaction-iso.html"
      ]
    ],
    "reasoningSteps": [
      "Place the writer’s commit on a timeline between the two reads.",
      "Which reader takes a new view after that event?",
      "If the writer rolled back instead, what difference between the reports would disappear?"
    ]
  },
  "cloud-containers-vms": {
    "question": "Three services use different libraries. Do they need three operating system kernels?",
    "objectives": [
      "Draw the kernel and process boundaries of containers, virtual machines and a combined deployment.",
      "Estimate memory overhead under explicit assumptions and identify a requirement that overrides the estimate."
    ],
    "prerequisite": "Know that a process runs application code and a kernel manages access to system resources.",
    "explanation": "A virtual machine receives virtual hardware and runs a guest operating system with its own kernel. Two virtual machines can therefore use different guest kernels even when they share one physical host.\n\nIn a conventional Linux container environment, isolated application processes use the kernel of the Linux host running those containers. Images can provide different user-space libraries and tools. The host can itself be a virtual machine, as on many desktop development setups.\n\nA shared kernel can reduce repeated operating system overhead, but it also creates a shared dependency. Consider required kernel features, platform compatibility and operational isolation alongside memory. A combined design can group compatible applications into containers within each suitable virtual machine.",
    "why": "A developer can solve a library conflict through separate images while recognizing that a requirement for a different kernel calls for a different boundary.",
    "example": "Three services each need 200 MiB for their own work. Assume 350 MiB per guest operating system, 25 MiB extra per container and no other counted costs. Three separate VMs use 3 × 550 = 1,650 MiB. One guest with three containers uses 350 + 3 × 225 = 1,025 MiB. The modeled difference is 625 MiB. These are teaching assumptions, not benchmark values.",
    "misconception": "Different Linux distributions inside two container images can supply different libraries while their processes still rely on the same running kernel.",
    "labPlan": [
      "Draw a physical host with two VMs, each running two ordinary Linux containers. Mark the two guest kernels.",
      "Label the four applications A through D. Give A and B conflicting library versions and put those libraries in their respective images.",
      "Suppose D needs a different guest kernel from C. Redraw the groups so compatible applications can share a guest and D has the required kernel.",
      "Use the example costs for four applications. Compare four standalone guests at 2,200 MiB with two guests carrying four containers at 1,600 MiB.",
      "List excluded costs such as runtime overhead and shared memory effects. Specify what you would measure on actual workloads before using these estimates."
    ],
    "memoryLadder": [
      "Which layer supplies a VM’s guest kernel?",
      "What can vary between two container images on one Linux host?",
      "Why can a container host itself be a VM?",
      "Which costs were multiplied once per guest?",
      "What requirement could rule out the lowest modeled memory total?"
    ],
    "checks": [
      {
        "q": "Two applications need different user-space library versions but support the same Linux kernel. Which design can meet that requirement?",
        "options": [
          "They must use different physical machines.",
          "Two suitable images on one Linux container host",
          "Two processes forced to use one incompatible library"
        ],
        "answer": 1,
        "optionExplanations": [
          "A library difference alone does not require separate hardware.",
          "User-space dependencies can differ across the images.",
          "That leaves the original conflict unresolved."
        ],
        "explanation": "Each container can include its own compatible libraries while using the host kernel."
      },
      {
        "q": "Two guest VMs run three conventional containers each. How many guest kernels directly serve those six containers?",
        "options": [
          "Six",
          "One",
          "Two"
        ],
        "answer": 2,
        "optionExplanations": [
          "This counts each container as a separate guest.",
          "This ignores the two guest operating systems.",
          "There is one guest kernel per VM."
        ],
        "explanation": "Each guest supplies the kernel for the three containers running inside it."
      }
    ],
    "sources": [
      [
        "Docker · Container processes and virtual machines",
        "https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/"
      ]
    ],
    "reasoningSteps": [
      "Which memory costs stay constant when an application moves from a VM into a container?",
      "How many guest operating systems disappear in the three-service comparison?",
      "Would the savings stay the same if every service needed a different kernel?"
    ]
  },
  "cloud-v05-bash-pipelines": {
    "question": "A command printed an error, but the pipeline returned success. Which status did Bash report?",
    "objectives": [
      "Track standard output and standard error through an ordinary pipe.",
      "Predict the final status with default Bash behavior and with pipefail enabled."
    ],
    "prerequisite": "Know that shell commands read input, write output and return a numeric status.",
    "explanation": "An ordinary Bash pipe connects the left command’s standard output to the right command’s standard input. Standard error is a separate stream unless explicitly redirected. A diagnostic can appear on screen without becoming input to the next command.\n\nEach stage has its own exit status. For an ordinary foreground pipeline without negation, Bash normally returns the last command’s status. A counting command can read an empty stream successfully even when the producer failed.\n\nWith pipefail enabled, the pipeline reports the rightmost nonzero stage status, or zero if every stage succeeded. Rightmost means position in the written pipeline. It need not be the stage that finished last. In Bash, PIPESTATUS can capture individual foreground pipeline results if inspected immediately.",
    "why": "A report of zero records can mean a valid empty dataset or a producer that failed before emitting data. The count alone cannot distinguish them.",
    "example": "Compare printf 'a\\nb\\n' | wc -l with false | wc -l in an ordinary Bash session. The first counts two newlines. The second counts zero, with stage statuses 1 and 0. Default Bash reports zero for both pipelines. With pipefail, the second pipeline reports 1.",
    "misconception": "A downstream stage cannot infer whether an empty stream was intentional. Its own successful exit describes only the work it performed.",
    "labPlan": [
      "Draw two arrows out of the producer, one for standard output and one for standard error. Connect only standard output to the counter.",
      "Trace printf 'red\\nblue' | wc -l. Predict one newline even though two color names appear.",
      "Add a final newline after blue and check that the count rises to two.",
      "Compare an empty successful producer with a failed producer that emits nothing. Record the same count but different first-stage statuses.",
      "For three fictional stages returning 7, 3 and 0, calculate status 0 under the default rule and 3 with pipefail. Repeat with all zeroes."
    ],
    "memoryLadder": [
      "Which stream enters an ordinary pipe?",
      "Where can a diagnostic go instead?",
      "What does wc -l actually count?",
      "How does the default pipeline status get selected?",
      "Why can the rightmost failing stage differ from the last stage to finish?"
    ],
    "checks": [
      {
        "q": "Three Bash stages return 5, 0 and 2 from left to right. What is the pipeline status with pipefail?",
        "options": [
          "5",
          "0",
          "2"
        ],
        "answer": 2,
        "optionExplanations": [
          "This chooses the first failing stage.",
          "One successful middle stage cannot erase the failures.",
          "The last nonzero status in pipeline order wins."
        ],
        "explanation": "The rightmost nonzero result is the final stage’s 2."
      },
      {
        "q": "A producer writes one newline to standard output and four diagnostics to standard error. With an ordinary pipe to wc -l and no redirection, what is counted?",
        "options": [
          "One newline",
          "Five lines",
          "Zero because diagnostics appeared"
        ],
        "answer": 0,
        "optionExplanations": [
          "Only that newline enters the counter.",
          "That would combine the two streams.",
          "The diagnostic stream does not cancel ordinary output."
        ],
        "explanation": "The pipe sends only the producer’s standard output into the counter."
      }
    ],
    "sources": [
      [
        "Bash manual · Pipelines and PIPESTATUS",
        "https://man7.org/linux/man-pages/man1/bash.1.html"
      ],
      [
        "GNU wc · Newline counting",
        "https://man7.org/linux/man-pages/man1/wc.1.html"
      ]
    ],
    "reasoningSteps": [
      "Which program can successfully process an empty stream?",
      "If you hid all printed output, what information would distinguish the two producer outcomes?",
      "What happens to the evidence if another command runs before you inspect the per-stage statuses?"
    ]
  },
  "cloud-v07-lab-calculate-hpa-replica-targets": {
    "question": "A workload runs four replicas at 75% CPU utilization. Why does a 50% target suggest six replicas?",
    "objectives": [
      "Calculate an HPA recommendation using the current-to-target metric ratio.",
      "Distinguish the raw calculation, configured bounds and the controller’s actual behavior."
    ],
    "prerequisite": "Divide percentages expressed on the same scale and round a positive number up to a whole count.",
    "explanation": "The Kubernetes Horizontal Pod Autoscaler estimates how many replicas a workload needs from observed metrics. For a CPU utilization target, utilization is expressed relative to CPU requests. In this exercise assume equal requests, complete metrics, ready Pods and a workload that spreads evenly as replicas change.\n\nMultiply the current replica count by the measured value divided by the target. Round the result up to the next whole replica if needed. A ratio above one suggests more capacity. A ratio below one can suggest fewer replicas, though rounding may preserve the current count.\n\nThe page’s model bounds the calculated count by the configured minimum and maximum. A real controller also considers tolerance, readiness, missing measurements and scaling policies. A desired replica count is a request for change. Newly requested Pods still need placement and time to become ready.",
    "why": "The calculation can explain the direction of a scaling decision while a capacity limit or policy explains why the running count differs.",
    "example": "Four equal replicas at 75% use the equivalent of 4 × 0.75 = 3 full CPU requests. At a target of 50% each, the same work would need 3 ÷ 0.5 = 6 replicas. If the maximum is five, the model returns five. Evenly spreading unchanged work over five gives an estimated 60% utilization, above target.",
    "misconception": "A 50% CPU target describes usage relative to the configured requests in this model. It does not mean half of the physical node’s total CPU.",
    "labPlan": [
      "Use the on-page model with four current replicas, 75% measured, 50% target, minimum one and maximum twenty. Check the result of six.",
      "Change measured utilization to 76%. Compute 4 × 76 ÷ 50 = 6.08 and compare the rounded result of seven.",
      "Set the maximum to five. Record the clamped value and explain which constraint prevented seven.",
      "Restore a maximum of twenty, then set six replicas, 20% measured, 50% target and a minimum of four. Verify that the raw 2.4 rounds to three and the bound raises it to four.",
      "Return to four replicas at 75% with a 50% target. Predict what could prevent six ready Pods even after a recommendation of six."
    ],
    "memoryLadder": [
      "What quantity is CPU utilization measured against?",
      "Why divide the measured value by the target?",
      "How is a fractional replica count rounded?",
      "What does a clamped result mean?",
      "Which real controller conditions are absent from the simulator?"
    ],
    "checks": [
      {
        "q": "Three replicas show 70% utilization against a 50% target. Bounds do not intervene. What is the raw whole-replica recommendation?",
        "options": [
          "4",
          "5",
          "7"
        ],
        "answer": 1,
        "optionExplanations": [
          "Nearest-integer rounding would leave the count below the formula.",
          "The ceiling of 4.2 is five.",
          "This ignores the current count and ratio."
        ],
        "explanation": "3 × 70 ÷ 50 gives 4.2, which rounds upward."
      },
      {
        "q": "The formula recommends eight, the configured maximum is six and only five Pods are ready. What follows in the simplified model?",
        "options": [
          "The model requests six while readiness is still five.",
          "All eight are already ready.",
          "The target automatically becomes five."
        ],
        "answer": 0,
        "optionExplanations": [
          "The maximum caps the recommendation but does not create readiness.",
          "This ignores both the bound and the observed count.",
          "The ready count does not rewrite the configured target."
        ],
        "explanation": "The bounded desired count and observed readiness are separate quantities."
      }
    ],
    "sources": [
      [
        "Kubernetes · Horizontal Pod Autoscaling algorithm",
        "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"
      ],
      [
        "Kubernetes · Resource requests and limits",
        "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
      ]
    ],
    "reasoningSteps": [
      "How much aggregate work is represented by four replicas at three quarters of a request each?",
      "What part of the argument assumes that adding replicas redistributes that work?",
      "If each replica performs its own fixed background task, which estimate would need revisiting?"
    ]
  },
  "advanced-v07-runnable-task": {
    "question": "A disk read finishes at 6 ms. Why does the waiting task resume at 8 ms?",
    "objectives": [
      "Trace which tasks could use a single processor at each instant.",
      "Measure time waiting for I/O separately from time waiting for a turn on the CPU."
    ],
    "prerequisite": "Read intervals on a timeline in milliseconds.",
    "explanation": "A task is runnable when it has the resources it needs to execute instructions and could use a processor. On one core, only one task runs at a time in this model. We label a runnable task waiting its turn as ready and the task using the core as running.\n\nA task that needs the result of an unfinished disk read is blocked. It leaves the set of candidates for the CPU until the result arrives. The disk can do work while another task uses the processor.\n\nOnce the read completes, the waiting task becomes ready. When it actually runs depends on the scheduling policy. Here a task keeps its turn until it finishes its allotted work or blocks. We ignore time spent changing tasks.",
    "why": "An application can spend time waiting for a processor even after storage has finished delivering its data.",
    "example": "Task A starts at 0 ms, uses 2 ms of CPU and waits 4 ms for a read. B starts at 2 ms with a 6 ms turn. At 6 ms the read completes, making A ready. B keeps the core until 8 ms. A then runs for 1 ms and finishes at 9 ms. A’s 9 ms comprise 3 running, 4 blocked and 2 ready.",
    "misconception": "A trace showing no CPU activity for A from 2 to 8 ms cannot by itself tell you how much of that interval belongs to storage.",
    "reasoningSteps": [
      "Place the end of the read at 2 + 4 = 6 ms.",
      "Check who controls the processor at that instant and when their turn ends.",
      "Split A’s pause at the read completion so the two waiting intervals add up to 6 ms."
    ],
    "labPlan": [
      "Draw aligned rows for task A, task B and the disk from 0 to 9 ms.",
      "At 4 ms and 7 ms, mark A’s state and decide whether it could accept CPU time.",
      "Shorten B’s turn to 3 ms and assume no other tasks are available.",
      "Locate the idle interval from 5 to 6 ms. Check that A now finishes at 7 ms.",
      "Restore B’s six milliseconds of work but let A interrupt it when the read finishes. Mark the two remaining milliseconds B needs after A exits."
    ],
    "memoryLadder": [
      "What event makes A leave the runnable set?",
      "Who uses the CPU while the disk works?",
      "What changes at 6 ms in the original trace?",
      "Why does a faster disk not always shorten this task’s elapsed time?",
      "Which two timestamps would you log to measure ready time after a disk read?"
    ],
    "checks": [
      {
        "q": "In the original schedule the disk finishes at 5 ms instead. How long does A wait in the ready state?",
        "answer": 1,
        "explanation": "The turn held by B still ends at 8 ms.",
        "options": [
          "1 ms",
          "3 ms",
          "5 ms"
        ],
        "optionExplanations": [
          "One millisecond is the improvement in read completion time.",
          "A can run from 5 ms onward but waits until 8 ms.",
          "This uses the completion timestamp as a duration."
        ]
      },
      {
        "q": "A still needs the disk at 8 ms. B has finished and no other work is ready. What can the CPU do?",
        "answer": 2,
        "explanation": "A cannot continue until its required input arrives.",
        "options": [
          "Run A’s next dependent instruction",
          "Mark A ready because B finished",
          "Remain idle until a task becomes runnable"
        ],
        "optionExplanations": [
          "The instruction requires data the disk has yet to supply.",
          "B finishing frees the core without fulfilling A’s dependency.",
          "No runnable task is available to occupy the core."
        ]
      }
    ],
    "sources": [
      [
        "Arpaci-Dusseau and Arpaci-Dusseau · The Abstraction of a Process, §4.4",
        "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf"
      ]
    ]
  },
  "advanced-v07-lamport-happens-before-relation": {
    "question": "Can a shipping station learn about an address change without a direct message from the editor?",
    "objectives": [
      "Construct a happened-before path across three processes.",
      "Distinguish a possible route for information from proof of message contents."
    ],
    "prerequisite": "Read an ordered list of actions on each of three computers.",
    "explanation": "A distributed trace may have reliable local sequence numbers even if the clocks on different computers disagree. On a single sequential process, an earlier event precedes a later one. Draw an arrow in that direction.\n\nA message gives another kind of arrow, from its send event to its matching receive event. Chain these arrows with the local ones. If one event precedes a second and the second precedes a third, the first also precedes the third. This is transitivity.\n\nA path establishes that information could have traveled along that route. Check message contents and the receiver’s behavior before concluding that a specific update actually arrived. Here we assume the listed messages are the only communication between processes.",
    "why": "A support engineer can narrow an investigation to a particular relay and payload even with unreliable wall-clock timestamps.",
    "example": "The editor records a change E1 and sends E2 to a queue. The queue receives Q1, then sends Q2 to shipping. Shipping receives S1 and prints S2. The path E1 → E2 → Q1 → Q2 → S1 → S2 puts the edit before printing. The shipping label could still carry the old address if Q2 omitted the updated field.",
    "misconception": "Drawing a line between two nearby timestamps on different machines invents an ordering edge unless the trace supplies a real communication path.",
    "reasoningSteps": [
      "Connect the local edit to the editor’s outgoing message.",
      "Match E2 to Q1 and Q2 to S1 by message identity.",
      "Traverse the resulting five edges to printing, then ask what evidence would show the new address traveled with Q2."
    ],
    "labPlan": [
      "Draw a column for each process and place its two events in local order.",
      "Use a second color for the two send-to-receive arrows. Count the three local edges separately.",
      "Reverse the queue’s local order so the outgoing message leaves before Q1. Trace from E1 again.",
      "Check that the new path stops at Q1. Explain why following a local arrow backward would give a misleading answer.",
      "Restore the first ordering and omit the address from Q2. Record which conclusion about order remains valid and which conclusion about content fails."
    ],
    "memoryLadder": [
      "What establishes order within the editor process?",
      "Which way does the arrow for a message point?",
      "Why can E1 precede S2 without a direct editor-to-shipping message?",
      "How does the queue’s local order affect the path?",
      "Which record would demonstrate the value of the address sent to shipping?"
    ],
    "checks": [
      {
        "q": "Shipping prints a draft before it receives the only queue message. Which conclusion follows about the edit and that draft?",
        "answer": 0,
        "explanation": "The only incoming message reaches shipping after the draft, and no path goes back to the editor.",
        "options": [
          "Neither event is ordered before the other by this trace",
          "The draft must precede the edit",
          "The edit must precede the draft"
        ],
        "optionExplanations": [
          "The two paths meet at receipt without connecting the earlier events.",
          "Printing first on the shipping process does not order the editor’s independent actions.",
          "A path from the edit to receipt cannot run backward to the draft."
        ]
      },
      {
        "q": "After printing S2, shipping sends a receipt to the editor, who records it as E3. What new ordering is established?",
        "answer": 2,
        "explanation": "A local step followed by the receipt message carries the order back to the editor.",
        "options": [
          "E3 precedes S2",
          "S2 and E3 remain unordered",
          "S2 precedes E3"
        ],
        "optionExplanations": [
          "That reverses the message direction.",
          "The return message connects the processes.",
          "The path goes from printing through the receipt send to E3."
        ]
      }
    ],
    "sources": [
      [
        "Leslie Lamport · Time, Clocks, and the Ordering of Events in a Distributed System, The Partial Ordering",
        "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      ]
    ]
  },
  "advanced-v07-concurrent-distributed-events": {
    "question": "Two design teams receive the same draft and submit different edits. Does the order of arrival tell us who saw whose work?",
    "objectives": [
      "Test for concurrency by checking for paths in both directions.",
      "Construct distinct event orders that preserve all recorded dependencies."
    ],
    "prerequisite": "Recognize that a message is sent before it arrives and that each team records actions in local order.",
    "explanation": "Two events are concurrent under Lamport’s definition if neither causally precedes the other. The events could occur minutes apart by a wall clock. What matters is whether information could travel from one to the other along the recorded actions and messages.\n\nA common starting event gives two editors the same starting point. It does not create a link from one edit to the other. Likewise, a reviewer can later receive both submissions without either editor having learned about the other’s changes.\n\nTo test this, work with a complete model of the communication channels. Look for a forward path from A to B and another from B to A. If neither exists, try listing the events in two valid orders that reverse A and B while keeping all required dependencies.",
    "why": "A review tool that treats arrival order as editing history can silently discard a change made independently from the same draft.",
    "example": "A coordinator sends draft 4 to both teams. After both have received it, A and B submit edits without communicating. The reviewer records receipt of A, then B. Both sequences A-submit, B-submit, A-receive, B-receive and B-submit, A-submit, A-receive, B-receive satisfy these constraints. The submissions are concurrent in this model.",
    "misconception": "Receiving B second does not establish that B edited a version containing A’s changes. Delivery delays can reverse submission order.",
    "reasoningSteps": [
      "Trace outward from each submission and stop when the arrows end at the reviewer.",
      "Check that neither editor receives information from the other before submitting.",
      "Reverse the two submissions in the event list while preserving both message edges and the reviewer’s order."
    ],
    "labPlan": [
      "Write four cards for the two submissions and the corresponding receipts. Assume both editors already have the draft.",
      "List the two different valid orders in the example. Draw arrows for the three required dependencies.",
      "Find the third legal order by moving A’s receipt before B’s submission. Check that each send still precedes its own receipt.",
      "Insert a new step in which the reviewer forwards A’s edit to B and B reads it before submitting. Trace the new path.",
      "Count which of the three original orders still works after inserting those steps. Only the one with A’s receipt before B’s submission survives."
    ],
    "memoryLadder": [
      "What are the two directions to check for a causal path?",
      "Why can a common starting draft leave edits concurrent?",
      "Which events does the reviewer’s own log put in order?",
      "Can two submissions be concurrent if one took much longer?",
      "How would an unrecorded call between editors limit the conclusion?"
    ],
    "checks": [
      {
        "q": "A and B send edits to the same reviewer. The reviewer receives B first. No information travels back to either editor. Which pair is ordered by the reviewer’s local history?",
        "answer": 1,
        "explanation": "The reviewer directly observes the receipt events in sequence.",
        "options": [
          "B’s submission before A’s submission",
          "B’s receipt before A’s receipt",
          "A’s submission before B’s submission"
        ],
        "optionExplanations": [
          "B could have used a faster delivery path.",
          "Both receipts occur on the process whose log we can inspect.",
          "The reverse submission order is possible too."
        ]
      },
      {
        "q": "Before B submits, B reads a copy that A sent after submitting. How does that change the analysis?",
        "answer": 0,
        "explanation": "The new communication path links A’s submission to B’s later action.",
        "options": [
          "A’s submission precedes B’s",
          "Both submissions remain concurrent",
          "B’s submission precedes A’s"
        ],
        "optionExplanations": [
          "Follow A’s local send, B’s receipt and B’s subsequent submission.",
          "The communication provides the missing forward path.",
          "The message travels from A to B."
        ]
      }
    ],
    "sources": [
      [
        "Leslie Lamport · Time, Clocks, and the Ordering of Events in a Distributed System, concurrent events",
        "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      ]
    ]
  },
  "advanced-v07-raft-commit-majority": {
    "question": "A Raft leader sees the same entry on three of five servers. When may it advance the commit index?",
    "objectives": [
      "Count servers that have replicated a matching log prefix.",
      "Apply the current-term restriction when advancing a Raft leader’s commit index."
    ],
    "prerequisite": "Understand that Raft has one elected leader per successful election term and an ordered log of numbered entries.",
    "explanation": "The commit index marks the highest log position known to be committed. A leader tracks the highest matching log index confirmed for each follower. A match through position 12 also covers earlier positions because the matching history is a prefix.\n\nIn a fixed five-server cluster the leader needs three copies including its own. To advance directly by counting copies, it looks for a position above its current commit index that a majority has stored and whose entry was created in the leader’s current term.\n\nAn entry from an older term can appear on a majority without meeting this direct rule. Once a later entry from the current term qualifies, the matching earlier entries are committed with it. This distinction matters after leadership changes.",
    "why": "A client may act on a success report. The leader needs evidence that the operation will remain in the committed history.",
    "example": "Leader A is in term 7 with commit index 10. Entry 11 is from term 6 and entry 12 from term 7. The matching indices for A through E are 12, 12, 11, 10 and 10. Entry 11 has three copies but is old, and entry 12 has only two. Hold at 10. When C confirms 12, advance to 12 and include 11.",
    "misconception": "A delayed reply from B can repeat its existing match. It does not supply a third server at index 12.",
    "reasoningSteps": [
      "Count three matches at or above index 11 and two at or above 12.",
      "Check the creation term of each candidate entry against term 7.",
      "After C advances, verify both the majority and the term for index 12, then include the earlier prefix."
    ],
    "labPlan": [
      "Make a row for each server with a marker at its highest matching index. Label the terms above columns 11 and 12.",
      "Circle every copy of entry 11 and explain why counting those copies cannot advance the leader directly to 11.",
      "Move D from 10 to 11 and keep C at 11. Recheck both candidate positions.",
      "Move D to 12. Confirm that A, B and D now support commitment through 12.",
      "Locate the previous-term example in §5.4.2 of the Raft paper. Identify the event that removes the ambiguity for an older entry."
    ],
    "memoryLadder": [
      "What does a matching index of 12 imply about index 11?",
      "Does the leader count its own stored entry?",
      "Which entry in the example belongs to the current term?",
      "Why can four copies of index 11 still fail the direct rule?",
      "How does a later committed entry establish the fate of an earlier one?"
    ],
    "checks": [
      {
        "q": "A seven-server leader in term 9 has matching indices 20, 20, 20, 19, 19, 18, 18. Entries 19 and 20 are from term 9. Starting at 18, how far can it advance?",
        "answer": 1,
        "explanation": "A majority requires four servers, and five have stored through 19.",
        "options": [
          "18",
          "19",
          "20"
        ],
        "optionExplanations": [
          "The five matching prefixes through 19 satisfy both tests.",
          "Index 19 is the highest current-term position with enough copies.",
          "Three servers fall short of the four required."
        ]
      },
      {
        "q": "The fourth server confirms index 20. Which earlier position can the leader now treat as committed even if it came from an older term?",
        "answer": 2,
        "explanation": "Commitment through a current-term position also covers its preceding log prefix.",
        "options": [
          "Only positions from term 9",
          "The unreplicated next entry",
          "Every earlier position in that prefix"
        ],
        "optionExplanations": [
          "The term restriction governs the direct majority test.",
          "No matching evidence extends beyond 20.",
          "The matching log history through 20 includes earlier terms."
        ]
      }
    ],
    "sources": [
      [
        "Ongaro and Ousterhout · In Search of an Understandable Consensus Algorithm, §§5.3 and 5.4.2",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  "advanced-v05-lab-apply-single-qubit-gates": {
    "question": "Why does applying a Hadamard gate twice recover a definite bit after the first gate gave equal chances?",
    "objectives": [
      "Compute the output amplitudes of a single-qubit Hadamard gate.",
      "Predict how a relative minus sign changes the result of a second gate."
    ],
    "prerequisite": "Add and subtract signed numbers, square a fraction and use √2 × √2 = 2.",
    "explanation": "Write a qubit as a pair of amplitudes (a, b), with a for outcome 0 and b for outcome 1. For these examples both are real. If we measure in the computational basis, the probabilities are a² and b², and they must add to one.\n\nThe Hadamard gate H acts like a two-row matrix. Its first row forms the sum (a + b)/√2 and its second row forms the difference (a − b)/√2. Keep both signs until the last operation. Applying the same rule twice returns the initial amplitudes in the ideal model.\n\nTwo states can give identical measurement probabilities now yet behave differently under a later gate. A relative minus sign changes which terms cancel. Keep the intermediate state unmeasured when testing how the two gates combine.",
    "why": "Replacing amplitudes with percentages halfway through a circuit loses the sign information needed to predict interference.",
    "example": "Start in state 1 with amplitudes (0, 1). One H gives (1/√2, −1/√2), so a measurement here would have equal chances. Instead apply a second H. The sum is zero and the difference divided by √2 is 1. The final pair is (0, 1), making outcome 1 certain.",
    "misconception": "A negative amplitude contributes a positive measurement probability. The sign still matters when amplitudes combine.",
    "reasoningSteps": [
      "Substitute the two input amplitudes into the sum and difference rows.",
      "Carry the negative second component intact through the second multiplication.",
      "Square only the final components to predict the output distribution."
    ],
    "labPlan": [
      "Make a two-column table for the amplitudes of 0 and 1. Start a fresh trial at (1, 0).",
      "Apply H once and confirm both entries are 1/√2. Check that their squares add to one.",
      "Apply H again without a measurement and locate the row where the two terms cancel.",
      "Return to the intermediate state and change just the second sign. Predict the new final bit before calculating it.",
      "Compare the one-gate probabilities in the two trials with the two-gate probabilities. Explain what the one-gate measurements would hide."
    ],
    "memoryLadder": [
      "What do the two components of (a, b) represent?",
      "Which row of H forms the difference?",
      "What is the square of −1/√2?",
      "Where does cancellation occur for equal positive inputs?",
      "Why must an experiment with an intermediate measurement be analyzed separately?"
    ],
    "checks": [
      {
        "q": "An ideal qubit has amplitudes (1/√2, 1/√2). What is the probability of 0 immediately after H?",
        "answer": 0,
        "explanation": "The sum row yields 1 and the difference row yields 0.",
        "options": [
          "1",
          "1/2",
          "0"
        ],
        "optionExplanations": [
          "The amplitude of 0 is 1, so its squared magnitude is 1.",
          "Half describes the input state measured before H.",
          "The canceled component corresponds to outcome 1."
        ]
      },
      {
        "q": "Which input to H gives a zero first component and a positive second component of 1?",
        "answer": 2,
        "explanation": "The sum must vanish and the difference must be positive.",
        "options": [
          "(1, 0)",
          "(1/√2, 1/√2)",
          "(1/√2, −1/√2)"
        ],
        "optionExplanations": [
          "The first row still contains the nonzero input.",
          "Both terms in the sum are positive.",
          "The signs cancel in the sum and reinforce in the difference."
        ]
      }
    ],
    "sources": [
      [
        "Microsoft Learn · Hadamard transformation on a single qubit",
        "https://learn.microsoft.com/en-us/qsharp/api/qsharp-lang/std.intrinsic/h"
      ],
      [
        "Andy Matuschak and Michael Nielsen · Quantum computing for the very curious",
        "https://quantum.country/qcvc"
      ]
    ]
  },
  "advanced-false-sharing": {
    "question": "Why can two independent counters slow down when two cores update them at once?",
    "objectives": [
      "Map counter addresses to cache lines on a modeled machine.",
      "Design a comparison that isolates false sharing from extra arithmetic."
    ],
    "prerequisite": "Divide byte offsets by a line size and round the result down to a whole number.",
    "explanation": "A cache stores nearby bytes together in a cache line. In this model the line is 64 bytes and the starting address is aligned to a line boundary. Bytes 0 through 63 share the first line. Bytes 64 through 127 share the next.\n\nTwo cores may update different counters and still need exclusive write access to the same line. On a machine with line-based write invalidation, alternating writes can repeatedly transfer ownership. This traffic between caches is called false sharing because the application uses separate data items.\n\nMove each frequently written counter onto a separate line to test the hypothesis. Check that the workers still execute the same number of memory updates and produce the same sums. Padding costs space and can change other cache behavior, so time both layouts before deciding.",
    "why": "A profiler can point to a tiny counter update even though the real performance cost comes from the placement of its neighbor.",
    "example": "Core A writes an 8-byte counter at offset 16. Core B writes another at 24. Both offsets divide by 64 to give line 0 after rounding down. In an idealized sequence A, B, A, B with exclusive ownership on each write, ownership changes cores three times after the first write. Place B at 80 and each core can keep its own line.",
    "misconception": "Separate variables eliminate the need to update the same logical counter. That gives no guarantee that they occupy separate cache lines.",
    "reasoningSteps": [
      "List the complete byte ranges 16–23 and 24–31.",
      "Compute their line numbers relative to the aligned base.",
      "Count transitions between writers for each individual line before and after moving B."
    ],
    "labPlan": [
      "Draw line boundaries at 0, 64 and 128 bytes and mark the original counters.",
      "Follow the sequence A, A, B, B, A. Count two changes of owner after the first write in the simplified model.",
      "Move B to offset 56. Check its final byte before deciding whether this separates the writers.",
      "Move B to 64 and repeat the trace. Record the per-line ownership changes.",
      "Plan a timing comparison on two separate cores. Hold the number of counter stores fixed and verify both final counts before comparing elapsed times."
    ],
    "memoryLadder": [
      "Which bytes make up line 0 in the model?",
      "Why does a writer need control of a whole line?",
      "Does an 8-byte counter at 56 extend into line 1?",
      "What happens if both cores only read their counters?",
      "How could excessive padding make a larger table slower?"
    ],
    "checks": [
      {
        "q": "An aligned array contains 8-byte counters at offsets 48 and 64. Which lines hold them?",
        "answer": 2,
        "explanation": "The first range is 48–55 and the second 64–71.",
        "options": [
          "Both in line 0",
          "Both in line 1",
          "Lines 0 and 1 respectively"
        ],
        "optionExplanations": [
          "Offset 64 starts the next line.",
          "The first counter ends before byte 64.",
          "The two byte ranges fall on opposite sides of the boundary."
        ]
      },
      {
        "q": "A compiler keeps each count in a register and stores it once at the end. How does this affect the experiment?",
        "answer": 1,
        "explanation": "Most repeated memory writes have disappeared from the test.",
        "options": [
          "The line size must have changed",
          "The test may hide repeated ownership transfers",
          "The counters must now share one address"
        ],
        "optionExplanations": [
          "Register allocation does not alter the hardware line size.",
          "One final store per worker creates few chances for ownership to move.",
          "The original memory locations can remain distinct."
        ]
      }
    ],
    "sources": [
      [
        "Linux kernel documentation · False Sharing",
        "https://docs.kernel.org/kernel-hacking/false-sharing.html"
      ]
    ]
  },
  "advanced-v05-dynamic-scheduling": {
    "question": "Can two threads finish six image filters faster if they take the next filter as soon as they are free?",
    "objectives": [
      "Trace fixed and dynamic assignments of independent OpenMP loop iterations.",
      "Estimate how chunk size trades scheduling effort against idle time."
    ],
    "prerequisite": "Add task durations and compare the finish times of two parallel workers.",
    "explanation": "A loop iteration can take very different amounts of time depending on its input. A static schedule with a specified chunk size assigns groups of consecutive iterations to workers in round-robin order. If the expensive iterations are adjacent, one worker can receive most of the work.\n\nWith a dynamic schedule a worker requests another chunk after finishing its current one. For a paper simulation use a queue in increasing index order. Let both workers start together and let A take the first chunk on ties. This is one possible execution, since actual thread assignments depend on timing.\n\nSmaller chunks offer more chances to share work, with more scheduling requests in return. Estimate the end of a parallel loop by the last worker to finish. Real timing also depends on scheduling cost and memory behavior.",
    "why": "Two workers can process identical counts of images while one spends most of the loop waiting for its partner.",
    "example": "Six filters take 8, 8, 2, 2, 2 and 2 ms. With static chunks of three, A gets 18 ms and B gets 6 ms, so the loop takes 18 ms. With dynamic chunks of one and free assignment, each takes an 8 ms filter and then two 2 ms filters. Both finish at 12 ms, the lower bound from 24 ms of work on two workers.",
    "misconception": "A dynamic schedule cannot split one expensive iteration already assigned to a worker. The size and order of the chunks still matter.",
    "reasoningSteps": [
      "Sum each fixed block of three and identify which worker sets the completion time.",
      "Track the next available worker at 8 and 10 ms with one-filter chunks.",
      "Compare the 12 ms balanced finish with the 18 ms fixed assignment and the 24 ms total workload."
    ],
    "labPlan": [
      "Draw two timelines for the static chunks and shade the 12 ms of waiting on B.",
      "Reassign filters one at a time from the queue. Check that each worker has three filters at 12 ms.",
      "Try dynamic chunks of two. A takes both expensive filters and B takes the two remaining chunks.",
      "Verify that A finishes at 16 ms and B at 8 ms. Compare the last finish with the two earlier schedules.",
      "Add a 1 ms cost to each worker for every one-filter chunk it takes, with no contention. Check the new 15 ms finish and discuss when the advantage might disappear."
    ],
    "memoryLadder": [
      "Which worker determines when the loop completes?",
      "How many chunks does a size of two produce?",
      "Why is 12 ms a lower bound here?",
      "Can all dynamic schedules achieve that bound?",
      "How could ordering the expensive filters differently help a static schedule?"
    ],
    "checks": [
      {
        "q": "With one-filter chunks, each worker pays 2 ms per assignment and takes three filters totaling 12 ms. What is the new loop time?",
        "answer": 1,
        "explanation": "The two workers each incur three costs of 2 ms alongside their own 12 ms of work.",
        "options": [
          "14 ms",
          "18 ms",
          "24 ms"
        ],
        "optionExplanations": [
          "That adds the cost of a single assignment.",
          "The workers finish together at 12 + 6 ms.",
          "This charges all six assignment costs to one worker."
        ]
      },
      {
        "q": "A different loop has one indivisible 20 ms filter and five 1 ms filters. What is a valid lower bound with two workers?",
        "answer": 0,
        "explanation": "Even perfect scheduling must let one worker complete the full 20 ms iteration.",
        "options": [
          "At least 20 ms",
          "Exactly 12.5 ms",
          "At least 25 ms"
        ],
        "optionExplanations": [
          "The longest iteration exceeds half of the total work.",
          "Dividing total work by two ignores the indivisible filter.",
          "Twenty-five milliseconds is the serial work sum."
        ]
      }
    ],
    "sources": [
      [
        "OpenMP API 5.2 · The schedule clause",
        "https://www.openmp.org/spec-html/5.2/openmpsu107.html"
      ]
    ]
  },
  "leadership-v08-evidence-lab-current-profile": {
    "question": "An inventory lists 12 kiosks and the floor team counts 12. Does the Current Profile support a claim of complete coverage?",
    "objectives": [
      "Reconcile inventory records against an independently verified list.",
      "Draft a Current Profile statement that distinguishes missing entries from stale ones."
    ],
    "prerequisite": "Compare two short lists of identifiers and count their shared members.",
    "explanation": "A Current Profile describes the outcomes an organization currently achieves. For this evidence exercise a museum focuses on maintaining a register of its public kiosks. The scope is the set physically in service at the close of Friday, with each kiosk assigned a unique tag.\n\nCount the tags that appear in both the floor survey and the register. A physically present kiosk missing from the register represents missing coverage. A register entry with no corresponding kiosk needs investigation. Possible explanations include a recent move, a retirement or an error in the survey.\n\nState the result with a date, a scope and the evidence used. Keep open discrepancies visible so that a later reviewer can follow up. The matching rule is the museum’s chosen test for this outcome. The NIST profile guide gives the process for defining scope and gathering information.",
    "why": "Two lists with the same length can send a support team looking for a retired kiosk while a replacement goes without an assigned owner.",
    "example": "The floor survey finds K01 through K12. The register lists K01 through K10 plus K13 and K14. Ten in-service kiosks appear in both lists, giving 10/12 or about 83% coverage. Two floor tags lack records and two records need a location check. Report all three findings together.",
    "misconception": "A count of 12 records proves the size of the register. It gives no assurance about whether the identifiers match the operating equipment.",
    "reasoningSteps": [
      "Set the denominator using Friday’s verified floor list.",
      "Match tags once each and mark the ten common identifiers.",
      "Separate K11 and K12 from K13 and K14 so the inventory owner can investigate the two different discrepancies."
    ],
    "labPlan": [
      "Open the NIST profile guide and identify where it asks the organization to establish scope and collect information.",
      "Create two columns of kiosk tags using the Friday lists. Draw a connection only for equal tags.",
      "Replace register entry K13 with K11 after confirming a documented swap. Recount matches and unresolved entries.",
      "Check for 11 matched kiosks, one missing record and one unmatched register entry. Add a duplicate row for K11 and observe what changes.",
      "Write a Current Profile statement for the revised evidence that reports both coverage and the duplicate separately."
    ],
    "memoryLadder": [
      "Why does this review use the floor count as its denominator?",
      "Which two original kiosks have no matching record?",
      "What would distinguish retirement from a missed survey location?",
      "Can a duplicate row increase the number of matched kiosks?",
      "What date information would you need to compare this review with Monday’s inventory?"
    ],
    "checks": [
      {
        "q": "A register has 16 rows for 15 different tags. Fourteen tags match a verified set of 16 active kiosks. What is active coverage?",
        "answer": 2,
        "explanation": "Only distinct, matched tags count against the 16 active kiosks.",
        "options": [
          "100%",
          "93.75%",
          "87.5%"
        ],
        "optionExplanations": [
          "Sixteen rows include a duplicate and an unmatched tag.",
          "Fifteen distinct tags include one outside the verified set.",
          "Fourteen active matches divided by sixteen gives 87.5%."
        ]
      },
      {
        "q": "The team finds K14 listed in the register but absent from the floor survey. Which note does the evidence support?",
        "answer": 0,
        "explanation": "The two records disagree, and the reason still needs verification.",
        "options": [
          "K14 needs a location or retirement check",
          "K14 was definitely retired",
          "K14 counts toward active floor coverage"
        ],
        "optionExplanations": [
          "The note identifies the discrepancy and an appropriate next check.",
          "A missing survey entry has several possible explanations.",
          "An unmatched record cannot raise verified coverage."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 1301 · Scope the Organizational Profile and gather information",
        "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1301.pdf"
      ]
    ]
  },
  "leadership-v08-evidence-lab-target-profile": {
    "question": "Can a 90% acknowledgment target leave an entire branch without a recovery contact?",
    "objectives": [
      "Translate a branch-level need into a measurable Target Profile outcome.",
      "Test a pooled percentage against a requirement for every branch."
    ],
    "prerequisite": "Calculate a percentage and group responses by location.",
    "explanation": "A Target Profile captures outcomes an organization intends to achieve. A regional library wants each branch to have someone who can acknowledge a recovery notice and coordinate local decisions. The unit of success is a branch with a responding contact.\n\nSuppose each of five branches has two designated contacts. An overall response percentage measures individual participation. It can hide concentration of missed responses. A branch-level target asks a different question by checking the presence of at least one valid response in every group.\n\nSpecify who counts, how long they have and what the reviewer will inspect. For this exercise a response must come from a designated contact within 15 minutes of the test notice. The library chose that interval for its own operations. A timestamped exercise log can later show whether it met the target.",
    "why": "A strong overall response rate can leave the coordinator unable to reach a particular branch that needs to act.",
    "example": "With ten contacts distributed two per branch, nine timely responses guarantee coverage of all five branches. A roster change adds ten more designated staff at the central branch. Now 18 of 20 can respond on time while both contacts at one small branch remain silent. A 90% rate can coexist with only four of five branches covered.",
    "misconception": "A percentage that happens to imply full branch coverage under one staffing pattern may lose that property when the roster changes.",
    "reasoningSteps": [
      "Start with the requirement that every branch has a reachable decision maker.",
      "Count how many individual misses a 90% rule permits at the current roster size.",
      "Place all permitted misses at one small branch to test the weakest outcome that still passes the percentage rule."
    ],
    "labPlan": [
      "Find the Target Profile discussion in the NIST guide. Separate the library’s desired outcome from its proposed way of measuring it.",
      "Draw five rows with two contacts each. Cross out one contact and verify that every row still has a response.",
      "Expand the central row to twelve contacts. Mark both contacts in the last branch late and every other contact timely.",
      "Calculate 18/20 individual responses and 4/5 branch coverage. Compare each result with the library’s stated need.",
      "Draft a target that remains meaningful if the central branch hires six more people. Specify the evidence required for each location."
    ],
    "memoryLadder": [
      "What does the coordinator need from every branch?",
      "Why do nine of the original ten responses cover all branches?",
      "How many missed contacts does 90% allow with twenty people?",
      "What changes if one branch has only a single contact?",
      "How would you handle a reply at minute 16 when compiling the exercise results?"
    ],
    "checks": [
      {
        "q": "The five branches record 12, 2, 2, 1 and 1 timely responses. Does this meet the branch outcome?",
        "answer": 1,
        "explanation": "At least one designated contact has responded from each branch.",
        "options": [
          "No, two individuals are missing",
          "Yes, all five branches are represented",
          "Only the central branch qualifies"
        ],
        "optionExplanations": [
          "The branch outcome does not require a reply from every individual.",
          "Each of the five counts is positive.",
          "The same one-response minimum applies to every location."
        ]
      },
      {
        "q": "Which target directly protects the branch-level need as staffing changes?",
        "answer": 0,
        "explanation": "The requirement must apply to every location independently of headcount.",
        "options": [
          "At least one designated person per branch replies within 15 minutes",
          "At least 18 people reply within 15 minutes",
          "The central branch sends the notice twice"
        ],
        "optionExplanations": [
          "The target names the relevant group, action and time limit.",
          "Eighteen replies may come from only four locations.",
          "Sending twice gives no evidence of acknowledgment."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 1301 · Defining desired organizational outcomes",
        "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1301.pdf"
      ]
    ]
  },
  "leadership-v08-evidence-lab-profile-gap-analysis": {
    "question": "Why did a training dashboard show no gap when three people still needed a recovery exercise?",
    "objectives": [
      "Compare the people covered by a target with the people represented in the evidence.",
      "Turn a list of unmet outcomes into a scheduled action with a verification step."
    ],
    "prerequisite": "Find names present in one list but absent from another.",
    "explanation": "A profile gap analysis compares what an organization wants to achieve with what it can currently demonstrate. For this exercise a warehouse wants each of its six shift coordinators to demonstrate the recovery handoff this quarter. A valid record names the participant and documents a completed demonstration.\n\nSix successful demonstrations may include people outside the target group. Compare identities and roles before subtracting counts. Records for substitutes can still be useful, but they do not fill a named coordinator’s requirement under this local policy.\n\nUse the uncovered list to plan the next action. Consider who will be on duty soonest, how many exercise seats are available and what record will close each item. Revisit the Current Profile after the exercise results are reviewed.",
    "why": "A simple comparison of totals can leave an entire shift without a coordinator who has demonstrated the handoff.",
    "example": "The target covers coordinators A through F. The six successful records belong to A, C, F and substitutes G, H and J. Three required coordinators have evidence, so coverage is 3/6. B, D and E need demonstrations. With two exercise seats today and B and D on duty tomorrow, schedule them first and reserve the next seat for E.",
    "misconception": "Records for substitutes remain valid evidence of their own participation. Counting them for unrelated target roles changes the scope midway through the comparison.",
    "reasoningSteps": [
      "Write the six required role holders as one set and the successful participants as another.",
      "Remove A, C and F from the uncovered list after checking their records.",
      "Order the three remaining names by duty date and assign the two available seats."
    ],
    "labPlan": [
      "In the NIST guide, locate the step that connects a profile comparison to a prioritized action plan.",
      "Make one row per required coordinator. Enter the matching evidence and keep substitute records in a separate column.",
      "Simulate successful demonstrations for B and D. Recalculate coverage and identify the remaining participant.",
      "Put E on tomorrow’s shift instead of D before making the original booking. Revise the two-seat choice and explain the tradeoff.",
      "Write the record that would close E’s action after the exercise, including the role, observed result, date and reviewer."
    ],
    "memoryLadder": [
      "Why can six completions leave three gaps?",
      "Which names belong to both original lists?",
      "How many target coordinators remain uncovered after B and D succeed?",
      "What scheduling input determines the order of the exercise seats?",
      "What would change if the policy required one qualified person per shift instead of each named coordinator?"
    ],
    "checks": [
      {
        "q": "E attends a briefing but has no recorded handoff demonstration. What happens to E’s item?",
        "answer": 2,
        "explanation": "The local outcome requires demonstrated performance.",
        "options": [
          "Close it because E attended",
          "Close it if substitute H passed",
          "Keep it open until the demonstration is documented"
        ],
        "optionExplanations": [
          "Attendance proves presence at the briefing only.",
          "A substitute’s success does not satisfy E’s individual requirement.",
          "The exercise result must match the person and the required activity."
        ]
      },
      {
        "q": "There are eight required coordinators. Seven exercise records cover five of them and two substitutes. What is the gap?",
        "answer": 1,
        "explanation": "Compare the eight required people with the five who have matching evidence.",
        "options": [
          "One coordinator",
          "Three coordinators",
          "Two coordinators"
        ],
        "optionExplanations": [
          "Subtracting all seven records includes the substitutes.",
          "Eight required minus five covered leaves three.",
          "Two is the count of substitutes in the evidence."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 1301 · Analyze the gaps and create an action plan",
        "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1301.pdf"
      ]
    ]
  },
  "leadership-v08-evidence-lab-contingency-plan": {
    "question": "If a concert hall switches to a backup desk, can it clear the waiting line before doors close?",
    "objectives": [
      "Check an alternate procedure against an arrival rate and a deadline.",
      "Identify which parts of a contingency plan need local performance evidence."
    ],
    "prerequisite": "Calculate the net change in a queue as arrivals minus completions over a time interval.",
    "explanation": "A contingency plan gives people a way to keep an essential operation going while the normal system is unavailable. The hall’s supervisor can direct visitors to an alternate check-in desk, assign staff and notify the team managing normal check-in.\n\nStarting the backup process is only part of the decision. The plan should account for the people already waiting and those still arriving. During each minute, only the portion of capacity above the incoming rate reduces the existing queue.\n\nFor this model arrivals and processing are steady and the queue is served in order. The supervisor checks the line at a set time, adds a desk if the projection misses closing and confirms the normal system works before ending the alternate procedure. The service rates are local estimates to test in a drill.",
    "why": "A backup desk can process every new arrival and still leave the original line waiting indefinitely.",
    "example": "At 18:00, 48 visitors are waiting and another 6 arrive per minute. The alternate desk handles 10 per minute, so it removes 4 from the backlog each minute. It would need 12 minutes, two minutes past the 18:10 deadline. At 18:04, 32 remain. A second desk adds 4 per minute, bringing the net clearance rate to 8. The line clears at 18:08.",
    "misconception": "Dividing the original 48 visitors by a rate of 10 ignores the new people arriving while staff work through the line.",
    "reasoningSteps": [
      "Subtract arrivals from backup capacity to get the rate at which the waiting line shrinks.",
      "Project the first desk’s finish time and compare it with closing.",
      "At the four-minute checkpoint, recalculate from the remaining line and the combined capacity."
    ],
    "labPlan": [
      "In the NIST guide, identify activation, recovery and reconstitution. Match each phase to a decision at the hall.",
      "Make a one-minute queue table starting with 48 visitors and using only the first desk.",
      "At 18:04, compare the remaining 32 visitors with the 24 places the desk can clear in six more minutes after allowing for arrivals.",
      "Delay the second desk until 18:06. Check for 24 people waiting, followed by three minutes of net clearance at 8 per minute.",
      "Write a supervisor’s checklist with the trigger for adding staff, the queue observation to record and one normal check-in test before standing down."
    ],
    "memoryLadder": [
      "What local evidence supports the ten-per-minute estimate?",
      "Which part of the desk’s capacity serves new arrivals?",
      "What happens when arrivals and completions are equal?",
      "Why use the observed line at the checkpoint?",
      "How would an extra minute to set up the second desk affect the 18:04 decision?"
    ],
    "checks": [
      {
        "q": "One desk handles 10 people per minute and 8 arrive per minute. Starting with 30 waiting, how long until the line clears?",
        "answer": 0,
        "explanation": "The backlog shrinks by two people per minute while demand stays constant.",
        "options": [
          "15 minutes",
          "3 minutes",
          "30 minutes"
        ],
        "optionExplanations": [
          "Thirty divided by two yields fifteen minutes.",
          "Three minutes would apply with no new arrivals.",
          "This assumes only one extra visitor can be served each minute."
        ]
      },
      {
        "q": "At 18:04 the team actually counts 40 waiting. What is the minimum total processing rate to clear them in six minutes if six arrive each minute and rates are whole numbers?",
        "answer": 2,
        "explanation": "The desks must process 40 waiting plus 36 new visitors in six minutes.",
        "options": [
          "7 per minute",
          "12 per minute",
          "13 per minute"
        ],
        "optionExplanations": [
          "Seven per minute clears only one from the backlog each minute.",
          "Twelve per minute handles 72 people, four short of demand.",
          "Thirteen per minute supplies 78 places for 76 people."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 800-34 Rev. 1 · Contingency strategies and plan phases",
        "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      ]
    ]
  },
  "leadership-v08-evidence-lab-contingency-plan-testing": {
    "question": "A recovery test restores all four rows and the correct grand total. What error can still be hiding?",
    "objectives": [
      "Define an acceptance check that compares recovered records by identifier.",
      "Distinguish a timely recovery from a complete and accurate one."
    ],
    "prerequisite": "Add a column of quantities and compare rows using a stable item code.",
    "explanation": "A recovery exercise can test several claims at once. One concerns time to return a service. Another concerns whether the recovered data supports its normal use. Set a separate pass condition for each claim before running the exercise.\n\nUse a small, known set of test records in an isolated practice system. Row counts catch some missing records. An aggregate total can catch some changes in quantity. Opposite errors can cancel in a sum, so compare each recovered quantity with the expected value for its item code.\n\nKeep the expected records separate from the restored copy. A reviewer can then identify mismatches, assign a correction and repeat the test with a different input order. A passing sample gives evidence about that exercise and leaves other data patterns to be tested.",
    "why": "A warehouse can have the right total number of items yet promise customers stock that belongs to a different product.",
    "example": "Expected stock for A, B, C and D is 12, 8, 15 and 5 units. The recovered values are 12, 15, 8 and 5. Both sets have four rows and 40 units. B is seven too high and C seven too low. The recovery completed in 18 minutes against a 20-minute target, but the accuracy check failed.",
    "misconception": "Adding all signed differences can give zero while individual records are wrong. Record the mismatched identifiers as well as the total.",
    "reasoningSteps": [
      "Check the 18-minute result against the 20-minute time condition.",
      "Compare B and C by item code and retain the signs of their differences.",
      "Explain how +7 and −7 disappear from the total while the two records still fail."
    ],
    "labPlan": [
      "Locate the NIST guide’s discussion of recovery testing and validation. Mark which specific stock checks are the warehouse’s own criteria.",
      "Prepare expected and recovered tables with one row per item code. Record any missing or duplicate codes before comparing values.",
      "Calculate recovered minus expected for each code. Verify a signed sum of zero and a sum of absolute differences of 14 units.",
      "Restore the correct quantities but list the recovered rows in reverse order. Explain why a comparison by code should pass.",
      "Draft a retest report with separate results for time, identifier coverage and quantities. Assign the two original mismatches to a reviewer."
    ],
    "memoryLadder": [
      "What distinguishes a time target from an accuracy condition?",
      "Which two item codes changed?",
      "Why does a matching total miss this error?",
      "When can a row-by-row comparison report a false mismatch?",
      "What additional test would reveal a duplicate identifier replacing a missing one?"
    ],
    "checks": [
      {
        "q": "A second run restores the correct data in 22 minutes. The time target stays at 20 minutes. Which result is accurate?",
        "answer": 1,
        "explanation": "Score timing and record accuracy against their own conditions.",
        "options": [
          "Both conditions passed",
          "Accuracy passed and time failed",
          "Both conditions failed"
        ],
        "optionExplanations": [
          "The elapsed time exceeded the limit.",
          "The records match even though the recovery is two minutes late.",
          "A delay alone does not establish a data discrepancy."
        ]
      },
      {
        "q": "Expected rows are P = 4 and Q = 9. The restored table contains two P rows with quantities 4 and 9. Which check exposes the problem?",
        "answer": 2,
        "explanation": "There should be one record for each expected item code.",
        "options": [
          "Count two rows",
          "Sum the quantities to 13",
          "Compare code membership and require unique codes"
        ],
        "optionExplanations": [
          "Both tables contain two rows.",
          "The total remains 13 after the wrong code is assigned.",
          "The duplicate P and missing Q violate the identifier rule."
        ]
      }
    ],
    "sources": [
      [
        "NIST SP 800-34 Rev. 1 · Recovery testing and reconstitution validation",
        "https://csrc.nist.gov/pubs/sp/800/34/r1/final"
      ]
    ]
  },
  "leadership-v08-deep-dive-incident-communication": {
    "question": "The checkout screen works, but receipts are late. What should the communications lead tell customers?",
    "objectives": [
      "Separate a confirmed customer symptom from an untested explanation.",
      "Write a timed update that preserves a useful distinction between backlog and new failures."
    ],
    "prerequisite": "Read counts collected over an interval and identify which events each count represents.",
    "explanation": "During an incident a designated communications lead manages inquiries and shares updates. The operations team supplies observations and works on the service. A shared summary lets several audiences get consistent information without requesting separate investigations from the responders.\n\nStart with the customer-visible effect. A receipt delay and a failed purchase are different claims. Verify each one against the appropriate record, name the affected period and keep untested explanations out of the public update. If the scope is uncertain, describe the sample you checked.\n\nA shrinking backlog can coexist with newly delayed receipts. Track how many are outstanding, how many were delivered and how many newly crossed the delay threshold. Give a time for the next update so people know when they will hear more, even if the cause remains under investigation.",
    "why": "An imprecise message can lead customers to repeat purchases that already succeeded and leave support staff correcting the wrong impression.",
    "example": "At 11:00, 60 confirmed orders have overdue receipts. By 11:10, 45 of those receipts arrive and 9 new ones become overdue. The backlog is 60 − 45 + 9 = 24. A suitable notice reads, “Some confirmation emails are delayed. At 11:10 UTC, 24 receipts for confirmed orders were overdue. We’re investigating and will update you by 11:25 UTC.”",
    "misconception": "A decline from 60 to 24 overdue receipts shows a net improvement of 36. It does not mean only 36 receipts were delivered or that new delays stopped.",
    "reasoningSteps": [
      "Separate the confirmed orders from the email delivery records.",
      "Reconcile the old backlog with delivered receipts and newly delayed ones.",
      "Choose the observed symptom, current scope and next update time for the customer message."
    ],
    "labPlan": [
      "Draw a ledger starting with 60 overdue receipts. Add columns for deliveries, new delays and the ending backlog.",
      "Calculate the fraction of the original backlog cleared by 11:10. Compare 45/60 with the net decrease of 36/60.",
      "Write a support-team note that includes the nine new delays and names the person collecting questions.",
      "Draft a public update without naming a suspected component. Check that it gives the observation time and the next update commitment.",
      "At 11:25 assume 20 more deliveries and four new delays. Verify eight outstanding and revise the message without claiming resolution."
    ],
    "memoryLadder": [
      "What customer symptom is confirmed?",
      "Who handles repeated requests for incident updates?",
      "Why must the nine new delays be added to the count?",
      "How does a time for the next update differ from an estimated fix time?",
      "What evidence would justify a statement that new delays have stopped?"
    ],
    "checks": [
      {
        "q": "At 11:25 eight receipts remain overdue. By 11:35 all eight arrive but three new receipts become overdue. What should the next update say?",
        "answer": 0,
        "explanation": "The original eight have cleared while a new group remains affected.",
        "options": [
          "Three receipts are overdue as of 11:35",
          "The issue ended when the eight arrived",
          "Eleven receipts remain overdue"
        ],
        "optionExplanations": [
          "This states the remaining observed impact at a specific time.",
          "New delays show that some impact continues.",
          "The eight delivered receipts should leave the backlog."
        ]
      },
      {
        "q": "An engineer suspects a mail service change but has not checked it. Which response fits the communications role?",
        "answer": 1,
        "explanation": "Stakeholders need verified impact and a reliable next update while operations checks the hypothesis.",
        "options": [
          "Name the change as the confirmed cause",
          "Report the observed delays and give the next update time",
          "Ask each customer to contact the investigating engineer"
        ],
        "optionExplanations": [
          "The proposed cause is still an untested explanation.",
          "This communicates the evidence without turning a hypothesis into a claim.",
          "Routing every inquiry to operations interrupts investigation and fragments the record."
        ]
      }
    ],
    "sources": [
      [
        "Google Site Reliability Workbook · Incident Response, communications lead",
        "https://sre.google/workbook/incident-response/"
      ]
    ]
  },
  "math-v08-evidence-lab-antiderivative": {
    "question": "Two position estimates give the same velocity at every instant. Can both describe the same cart at the same times?",
    "objectives": [
      "Verify a candidate position by differentiating it.",
      "Use a reference position to distinguish two antiderivatives of the same velocity."
    ],
    "prerequisite": "Apply the power rule and evaluate a polynomial at a specified time.",
    "explanation": "A velocity record v(t) tells how quickly position changes. A candidate position s(t) must satisfy s′(t) = v(t) throughout the run. For a velocity term t², the position term t³/3 passes this test because the exponent three cancels the divisor when differentiated.\n\nDifferentiating removes constant offsets. If two candidate positions have the same derivative on an interval, their difference has derivative zero there. Their separation must therefore stay constant. Comparing their predictions for displacement alone cannot determine which coordinate origin was used.\n\nA single known position fixes the offset. Substitute the observation time into the candidate, compare with the measured coordinate and shift the entire curve by the difference. A second observation then tests whether the assumed velocity explains the intervening motion.",
    "why": "An encoder reset may shift a position trace without affecting its velocity. Comparing changes and absolute coordinates separately helps locate that error.",
    "example": "For v(t) = t² m/s, consider s₁(t) = t³/3 + 4 and s₂(t) = t³/3 − 2 in meters. From 0 to 3 s each predicts 9 m of displacement. Their final positions are 13 m and 7 m. A marker reading of 7 m at 3 s selects the second model. Its initial position was 2 m left of zero.",
    "misconception": "An integral of velocity over a time interval supplies displacement. It equals the final coordinate only when the initial coordinate is zero.",
    "labPlan": [
      "Treat the x² integral model as velocity versus time on 0 to 3 s. Predict the exact displacement using t³/3.",
      "Set Rectangles to 3 and record a left sum of 5 m. Explain the direction of the error for increasing velocity.",
      "Increase to 12 and then 48 rectangles. Compare estimates near 7.906 and 8.721 m with the exact 9 m.",
      "Add an initial coordinate of −2 m to each estimate to predict the final position. Keep the unshifted sums in a separate column.",
      "Suppose a later marker reads 19 m at 4 s. Compare it with 64/3 − 2 ≈ 19.333 m and explain why shifting the curve would spoil the exact 3 s match."
    ],
    "memoryLadder": [
      "Which derivative must recover velocity?",
      "What happens to a constant when differentiated?",
      "What determines the integration constant?",
      "Why do the rectangle sums miss some displacement?",
      "How can a second marker test the velocity model?"
    ],
    "checks": [
      {
        "q": "A cart has v(t) = 2t and is at 12 m at 2 s. Which position rule fits both facts?",
        "answer": 1,
        "explanation": "The derivative requires a t² term and the observation fixes its offset.",
        "options": [
          "t² + 12",
          "t² + 8",
          "2t² + 4"
        ],
        "optionExplanations": [
          "This places the cart at 16 m at 2 s.",
          "At 2 s the position is 4 + 8 = 12 m and the derivative is 2t.",
          "This matches the marker but differentiates to 4t."
        ]
      },
      {
        "q": "A recalibration adds 6 m to every position in a record. What happens to the displacement between two timestamps?",
        "answer": 2,
        "explanation": "The same added constant appears in both coordinates and cancels when subtracted.",
        "options": [
          "It increases by 6 m.",
          "It increases by 12 m.",
          "It stays the same."
        ],
        "optionExplanations": [
          "This would require shifting only the final position.",
          "Displacement uses a difference of endpoints.",
          "The initial and final positions shift together."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 4.10 Antiderivatives",
        "https://openstax.org/books/calculus-volume-1/pages/4-10-antiderivatives"
      ],
      [
        "OpenStax, Calculus I · 5.2 The Definite Integral",
        "https://openstax.org/books/calculus-volume-1/pages/5-2-the-definite-integral"
      ],
      [
        "OpenStax, Calculus I · 5.3 The Fundamental Theorem of Calculus",
        "https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus"
      ]
    ],
    "reasoningSteps": [
      "Which measurement could distinguish the two position records without observing the entire trip?",
      "Why does the constant disappear from both displacement calculations?",
      "Could one fixed offset repair two records whose separation grows with time?"
    ]
  },
  "math-v08-evidence-lab-dot-product": {
    "question": "A balance sensor adds two signed channel contributions. Can its output vanish even when both channels are active?",
    "objectives": [
      "Audit a dot product by checking the contribution from each channel.",
      "Test how changing channel order or signs affects a weighted measurement."
    ],
    "prerequisite": "Multiply signed numbers and read ordered pairs in a consistent order.",
    "explanation": "Let a measurement vector x list readings from two channels, and let w list their calibration weights in the same order. The dot product w·x = w₁x₁ + w₂x₂ is one signed output. Each weight multiplies only the reading from its own channel.\n\nOpposing contributions can cancel. For example, a difference measurement uses a positive weight on one channel and a negative weight on the other. A zero output identifies a balance condition. It cannot by itself tell you whether each individual reading vanished.\n\nSwapping both lists in the same way preserves the products and merely changes their order in the sum. Swapping just the readings sends each one to a different weight. Testing each channel separately with a unit input reveals which weight the device actually applies.",
    "why": "A calibration pipeline can give plausible values after a channel swap. Carefully chosen test inputs reveal errors that equal readings would hide.",
    "example": "Take dimensionless weights w = (2,−3) and voltages x = (3,2) mV. The output is 6 − 6 = 0 mV. Swap the readings alone and the result becomes 2×2 − 3×3 = −5 mV. Swap the weights as well and (−3,2)·(2,3) restores zero.",
    "misconception": "Zero dot product does not imply zero input. The sum can hide large terms of opposite sign.",
    "labPlan": [
      "Set vector a to (2,−3) and b to (1,0). Record the a·b value as the first channel weight.",
      "Change b to (0,1) and verify −3. Predict the output for b = (3,2).",
      "Try that pair and confirm zero despite both magnitudes being positive.",
      "Increase only the first reading from 3 to 4. Check a change of +2 in the dot product.",
      "Restore the first reading to 3 and increase the second to 3. Check −3 and explain which channel has the stronger effect per unit."
    ],
    "memoryLadder": [
      "Which components multiply together?",
      "What does a unit input reveal?",
      "Why can a nonzero pair give zero output?",
      "What changes if both channel lists are reversed?",
      "How would you extend the check to three channels?"
    ],
    "checks": [
      {
        "q": "Weights (3,−2) act on readings (2,4) mV. What is the output?",
        "answer": 0,
        "explanation": "The contributions are +6 and −8 mV.",
        "options": [
          "−2 mV",
          "14 mV",
          "8 mV"
        ],
        "optionExplanations": [
          "The second term exceeds the first in magnitude.",
          "This discards the sign of the second weight.",
          "This pairs the readings with the opposite weights."
        ]
      },
      {
        "q": "Which input reveals the second weight directly for an unknown two-channel dot product?",
        "answer": 1,
        "explanation": "Zeroing the first reading removes its term and a unit second reading preserves its coefficient.",
        "options": [
          "(1,1)",
          "(0,1)",
          "(1,0)"
        ],
        "optionExplanations": [
          "The result is the sum of the weights.",
          "The output equals w₂.",
          "This isolates the first weight."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus · 12.3 The Dot Product",
        "https://math.libretexts.org/Bookshelves/Calculus/Calculus_%28OpenStax%29/12%3A_Vectors_in_Space/12.03%3A_The_Dot_Product"
      ]
    ],
    "reasoningSteps": [
      "Could a test using two identical voltages detect a swapped connector?",
      "Which input isolates the negative calibration weight?",
      "What happens to a balanced pair if you double both readings together?"
    ]
  },
  "math-v08-evidence-lab-eigenvalue-and-eigenvector": {
    "question": "A simulator says a vector is an eigenvector because the output kept its length. How can you test that claim?",
    "objectives": [
      "Reject a false eigenvector using the full vector difference Av − λv.",
      "Explain what a zero multiplier means for a nonzero candidate."
    ],
    "prerequisite": "Multiply a two-by-two matrix by a column vector and compute a Euclidean length.",
    "explanation": "For a nonzero real vector v to be an eigenvector, one real number λ must satisfy Av = λv in every coordinate. The output must remain on the line spanned by v. A length check alone discards the direction and the sign of a possible multiplier.\n\nTest a proposed pair by forming the residual r = Av − λv. An exact zero in every entry verifies the equation. If a candidate coordinate is zero, the corresponding output must also be zero. Dividing by that coordinate would miss this condition.\n\nA small residual computed from rounded data can indicate an approximate pair. Report its size relative to the vector scale and keep the unrounded inputs when possible. A nonzero vector sent to the origin is a valid eigenvector with λ = 0. The zero input itself cannot identify any particular multiplier.",
    "why": "Repeated coordinate updates can preserve lengths while steering the state into different directions. Testing the residual distinguishes these behaviors before extrapolating a simulation.",
    "example": "Let A = [[0,1],[1,0]] and v = (3,4). The output (4,3) also has length 5. Testing λ = 1 gives residual (1,−1), with length √2. Testing λ = −1 gives (7,7). Since equal nonzero lengths require |λ| = 1, neither possibility works. The alternative w = (2,−2) passes with λ = −1.",
    "misconception": "Equal lengths leave open the possibility of a rotation or reflection away from the original line. Check directions through the full equation.",
    "labPlan": [
      "Use Rotation angle at 90° and take the first column of the displayed matrix as the image of (1,0).",
      "Compare the input and output lengths. Compute residuals for both +1 and −1 and confirm length √2 in each case.",
      "Move to 180° and test the same pair of multipliers. Only −1 should give a zero residual.",
      "At 360° verify a zero residual for +1. Treat a displayed negative zero as zero.",
      "On paper replace the rotation by [[1,0],[0,0]] and use (0,1). Verify λ = 0 and explain why a pure rotation could never give this result."
    ],
    "memoryLadder": [
      "What equation tests an eigenpair?",
      "Why must the candidate be nonzero?",
      "Which output coordinate must vanish if the matching input coordinate is zero?",
      "Why can two vectors have the same length yet fail the test?",
      "What does a nonzero input with λ = 0 tell you about the matrix?"
    ],
    "checks": [
      {
        "q": "For A = [[3,0],[0,2]], v = (1,1) and λ = 3, what is Av − λv?",
        "answer": 2,
        "explanation": "Subtract (3,3) from (3,2) component by component.",
        "options": [
          "(0,0)",
          "(0,1)",
          "(0,−1)"
        ],
        "optionExplanations": [
          "Only the first coordinate matches the proposed multiplier.",
          "That reverses the residual definition.",
          "The second coordinate is one below its proposed value."
        ]
      },
      {
        "q": "A nonzero vector (2,0) is sent to (0,0). Which conclusion follows?",
        "answer": 0,
        "explanation": "The zero output equals zero times the nonzero candidate.",
        "options": [
          "It is an eigenvector with λ = 0.",
          "It is invalid because the output is zero.",
          "Every multiplier works."
        ],
        "optionExplanations": [
          "Both components satisfy the equation with that multiplier.",
          "The nonzero requirement concerns the input vector.",
          "The first coordinate forces 2λ = 0."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Linear Algebra · 21 Eigenvalues and Eigenvectors",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-21-eigenvalues-and-eigenvectors/"
      ]
    ],
    "reasoningSteps": [
      "Why are only two real multipliers possible when the lengths match?",
      "Which component would disprove the candidate v = (1,0) for this swap matrix?",
      "How does doubling a tested vector affect the absolute size of its residual?"
    ]
  },
  "math-scalars": {
    "question": "A drive command combines forward and sideways motion. What does one negative gain do to the resulting path?",
    "objectives": [
      "Scale a vector by a real number and predict the resulting direction.",
      "Check a scaling claim using component ratios and vector length."
    ],
    "prerequisite": "Multiply signed numbers and find the length of a two-dimensional arrow.",
    "explanation": "A scalar is one element of the number system used by a vector space. In a real coordinate plane that means a real number. A scalar gain k acts on a vector v = (x,y) by multiplying both coordinates to produce kv = (kx,ky).\n\nLength is nonnegative. From √[(kx)² + (ky)²] = √(k²)√(x² + y²), it follows that ‖kv‖ = |k|‖v‖. A negative gain reverses a nonzero vector while the absolute value of the gain determines its new length.\n\nMultiplying by zero sends every input to the origin, so the original direction cannot be recovered from that output. For a nonzero gain, multiplying by its reciprocal reverses the scaling. Check that every originally zero component remains zero before using component ratios.",
    "why": "A single speed gain can preserve a planned heading or reverse it. Independent gains on different axes can unintentionally steer the vehicle.",
    "example": "A command v = (6,−8) cm/s has speed 10 cm/s. Applying k = −0.25 gives (−1.5,2) cm/s and a speed of 2.5 cm/s. The x and y ratios both equal −0.25. A gain of −4 restores the original vector because (−4)(−0.25) = 1.",
    "misconception": "A negative gain changes the orientation of a moving command. The speed, which is a length, remains nonnegative.",
    "labPlan": [
      "Sketch v = (3,−4) and mark the line through v and the origin.",
      "Apply gains 2, 0.5, −1 and 0. Plot the four endpoints.",
      "Check lengths of 10, 2.5, 5 and 0 and identify the reversed arrow.",
      "Try to obtain (6,−4) from v with one gain. Compare the required x and y ratios.",
      "Use v = (0,5) and target (0,−2). Find k = −0.4 from the second coordinate and check the first without dividing by zero."
    ],
    "memoryLadder": [
      "Which numbers act as scalars for real vectors?",
      "How is a scalar applied to coordinates?",
      "Why does the length formula use |k|?",
      "Which gain undoes a factor of −0.5?",
      "Can a single gain turn a nonzero vector through 90°?"
    ],
    "checks": [
      {
        "q": "A command (−4,2) m/s becomes (6,−3) m/s. Which gain was applied?",
        "answer": 1,
        "explanation": "Both new components are −1.5 times the originals.",
        "options": [
          "1.5",
          "−1.5",
          "−2/3"
        ],
        "optionExplanations": [
          "The lengths match this factor but the signs have reversed.",
          "Multiplying both coordinates gives exactly (6,−3).",
          "This is the reciprocal gain for the return trip."
        ]
      },
      {
        "q": "A nonzero vector has length 12. After a gain of −0.25, what is its length?",
        "answer": 2,
        "explanation": "The magnitude scales by the absolute value of the gain.",
        "options": [
          "−3",
          "48",
          "3"
        ],
        "optionExplanations": [
          "A length cannot be negative.",
          "This divides by one quarter.",
          "One quarter of twelve is three, with direction reversed."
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
      "Why does a gain of −1 preserve the speed?",
      "If just the first coordinate changed sign, would one scalar still describe this example?",
      "What information is missing after a gain of zero?"
    ]
  },
  "math-v06-matrix-transpose": {
    "question": "A data logger stores rows by sensor. How can a chart read rows by time without changing which measurement belongs to which sensor?",
    "objectives": [
      "Transpose a rectangular matrix and update its axis labels.",
      "Use coordinate checks to detect an indexing mistake."
    ],
    "prerequisite": "Locate a matrix entry from a one-based row and column index.",
    "explanation": "Write the reading from sensor i at time j as Aᵢⱼ. A matrix with m sensors and n timestamps has m rows and n columns. Transposition exchanges these roles. If B = Aᵀ, then Bⱼᵢ = Aᵢⱼ and B has n rows and m columns.\n\nBuild the first row of B from the first column of A, keeping the order of entries. Repeat for each remaining column. Carry the sensor labels to the new columns and the timestamps to the new rows. The operation preserves values and their identities when the labels move with them.\n\nApplying the operation twice returns every entry to its original indices. A square matrix keeps the same dimensions after one transpose, so a shape check alone cannot detect an error. An off-diagonal pair with different values makes a better test.",
    "why": "A chart can show a plausible trend from the wrong sensor when only the numeric array is transposed and the labels stay attached to their old axes.",
    "example": "Two sensors P and Q report at three times. The original rows are P = [12,17,14] and Q = [8,9,11]. The transposed rows are [12,8], [17,9] and [14,11]. Q at time 3 moves from A₂₃ to B₃₂ and retains the value 11. The dimensions change from 2 × 3 to 3 × 2.",
    "misconception": "Reading a flat list into a different rectangular shape can change the grouping. A transpose requires an explicit exchange of the two indices.",
    "labPlan": [
      "Write A = [[1,2],[3,4],[5,6]] with row labels P, Q, R and column labels morning, evening.",
      "Move the original columns into rows. Verify Aᵀ = [[1,3,5],[2,4,6]].",
      "Find the evening reading of Q in both layouts and confirm the value 4.",
      "Transpose again and verify all six original positions, including the labels.",
      "Try [[1,9],[2,4]]. Compare the two entries away from the diagonal before and after transposition, even though the shape stays 2 × 2."
    ],
    "memoryLadder": [
      "What dimensions follow from transposing a 4 × 7 matrix?",
      "Where does entry (3,1) move?",
      "Which entries of a square matrix keep their indices?",
      "Why transpose twice during a check?",
      "When can a square matrix equal its transpose?"
    ],
    "checks": [
      {
        "q": "A 5 × 12 table stores devices by row and hours by column. Where does the reading at device 4, hour 9 go in the transpose?",
        "answer": 0,
        "explanation": "The hour becomes the row and the device becomes the column.",
        "options": [
          "Row 9, column 4",
          "Row 4, column 9",
          "Row 9, column 5"
        ],
        "optionExplanations": [
          "The transposed shape is 12 × 5 and the indices are exchanged.",
          "The transposed table has only five columns.",
          "Column five belongs to the fifth device."
        ]
      },
      {
        "q": "Which table equals its own transpose?",
        "answer": 1,
        "explanation": "For a square table, each off-diagonal entry must equal its reflected partner.",
        "options": [
          "[[2,3],[4,2]]",
          "[[2,3],[3,5]]",
          "[[1,2,3]]"
        ],
        "optionExplanations": [
          "Equal diagonal values do not fix the mismatch between 3 and 4.",
          "The matching off-diagonal values leave the entire table unchanged.",
          "The transpose has three rows and one column."
        ]
      }
    ],
    "sources": [
      [
        "MIT OpenCourseWare, Linear Algebra · 5 Transposes and Permutations",
        "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-5-transposes-permutations-spaces-r-n/"
      ],
      [
        "OpenStax, Precalculus 2e · 9.5 Matrices and Matrix Operations",
        "https://openstax.org/books/precalculus-2e/pages/9-5-matrices-and-matrix-operations"
      ]
    ],
    "reasoningSteps": [
      "Which sensor owns the second entry in every transposed row?",
      "Where should the original value 17 appear after transposition?",
      "Why could an array full of identical numbers hide a wrong implementation?"
    ]
  },
  "math-v06-matrix-multiplication": {
    "question": "How can one calculation convert two production plans into separate totals for labor and machine time?",
    "objectives": [
      "Check matrix dimensions and the meaning of the shared index.",
      "Compute a row-by-column product and verify one total independently."
    ],
    "prerequisite": "Multiply corresponding numbers, add the products and read a rectangular table.",
    "explanation": "Let A have one row per production line and one column per product. Let B have one row per product and one column per resource. Entry Aᵢₖ counts units of product k on line i. Entry Bₖⱼ records the amount of resource j needed per unit of that product.\n\nFor a selected line and resource, multiply the matching product entries and add. The formula Cᵢⱼ = Σₖ AᵢₖBₖⱼ uses every shared product exactly once. Multiplying an m × n matrix by an n × p matrix gives m × p outputs. Units of product cancel against the per-unit resource rates.\n\nThe inner dimensions must match, and the product labels must appear in matching order. A table with two product rows can pass a shape check even if those rows are reversed. The product BA, if defined, combines different rows and columns and generally answers a different question.",
    "why": "A single product-order mismatch can misallocate time to several production lines without causing a dimension error.",
    "example": "Two lines plan A = [[3,2],[1,4]] units of products P and Q. Each P needs 5 labor minutes and 2 machine minutes. Each Q needs 1 and 6, so B = [[5,2],[1,6]]. The first line needs 3×5 + 2×1 = 17 labor minutes and 3×2 + 2×6 = 18 machine minutes. The second row gives 9 and 26. Thus AB = [[17,18],[9,26]].",
    "misconception": "Multiplying only matching positions would leave separate product contributions. A resource total requires summing the contributions along the shared dimension.",
    "labPlan": [
      "Keep the resource table B and add a third production line making two P and no Q.",
      "Predict the new dimensions and verify that three rows of two resource totals are required.",
      "Compute the third row and check [10,4] minutes.",
      "Sum the three labor entries and verify 36 minutes. Compare with six P and six Q evaluated directly.",
      "Reverse the two columns of A and both product rows of B together. Explain why each resource total survives this paired reordering."
    ],
    "memoryLadder": [
      "Which dimensions must agree?",
      "Which two dimensions survive in the output?",
      "How is one product entry formed?",
      "Why do the product labels need to align?",
      "What shape comes from a 3 × 4 table times a 4 × 2 table?"
    ],
    "checks": [
      {
        "q": "A line produces [2,5,1] units. A tool takes [4,1,3] minutes per unit respectively. How many tool minutes does the line need?",
        "answer": 2,
        "explanation": "The contributions are 8, 5 and 3 minutes.",
        "options": [
          "8",
          "40",
          "16"
        ],
        "optionExplanations": [
          "This is the number of units, before applying tool-time rates.",
          "This multiplies the contributions from the first two products without forming a total.",
          "Add the three matching products to get 16 minutes."
        ]
      },
      {
        "q": "A 6 × 3 plan is multiplied by a 3 × 4 resource table. What does the result contain?",
        "answer": 0,
        "explanation": "The shared dimension of three products is summed out.",
        "options": [
          "Six lines by four resources",
          "Three products by three products",
          "Four resources by six lines"
        ],
        "optionExplanations": [
          "The outer dimensions identify the requested totals.",
          "The shared dimension is used in each sum.",
          "That is the transpose of the requested result."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Precalculus 2e · 9.5 Matrices and Matrix Operations",
        "https://openstax.org/books/precalculus-2e/pages/9-5-matrices-and-matrix-operations"
      ]
    ],
    "reasoningSteps": [
      "How many total units of P and Q do the two lines produce?",
      "Can those totals independently reproduce the combined machine minutes?",
      "Why would swapping the product rows of B alone change the answer despite matching dimensions?"
    ]
  },
  "math-v06-orthogonal-vectors": {
    "question": "A robot must move sideways relative to a guide rail. Which command leaves its position along the rail unchanged?",
    "objectives": [
      "Construct an orthogonal direction in a coordinate plane.",
      "Check the direction and scale it to an exact travel distance."
    ],
    "prerequisite": "Compute a dot product and divide a vector by its nonzero length.",
    "explanation": "Two real vectors are orthogonal when their dot product is zero. For nonzero vectors this corresponds to a right angle. If u points along a rail, the signed change along it is the displacement dotted with u/‖u‖. A zero result means no progress in either direction along the rail.\n\nFor a planar direction (a,b), swap the components and negate one to form (−b,a). The dot product becomes −ab + ba = 0. This construction keeps the original length. Negating the whole new vector produces a perpendicular direction on the other side.\n\nNormalize a chosen perpendicular vector before scaling it to a required distance. The zero vector has dot product zero with every vector but supplies no sideways direction. A nonzero travel requirement prevents that trivial answer.",
    "why": "A small correction intended to move a tool across a path can also advance it along the path if the commanded direction has the wrong angle.",
    "example": "For rail direction u = (5,12), a perpendicular vector is (−12,5), with length 13. A 2.6 m correction on that side is (2.6/13)(−12,5) = (−2.4,1) m. The check gives 5(−2.4) + 12(1) = 0 and √(2.4² + 1²) = 2.6 m.",
    "misconception": "Swapping the two coordinates alone generally gives a dot product of 2ab. The sign change creates the cancellation.",
    "labPlan": [
      "Use rail direction (4,−3). Write two candidates perpendicular to it on opposite sides.",
      "Check that (3,4) and (−3,−4) both give zero dot product with the rail.",
      "Normalize the first candidate and scale it to 0.5 m. Check (0.3,0.4) m.",
      "Round the second component of that command upward to 0.5 m. Compute the new dot product against the rail.",
      "Divide the result −0.3 by the rail length 5. Explain the resulting −0.06 m of unintended along-rail motion."
    ],
    "memoryLadder": [
      "What algebraic condition defines orthogonality?",
      "Why do both vectors need to be nonzero for the angle interpretation?",
      "Which sign change produces a perpendicular arrow?",
      "How do you choose the opposite side?",
      "What extra check confirms the required distance?"
    ],
    "checks": [
      {
        "q": "Which nonzero displacement is orthogonal to a track pointing along (2,−5)?",
        "answer": 1,
        "explanation": "The two component contributions must sum to zero.",
        "options": [
          "(5,−2)",
          "(5,2)",
          "(2,5)"
        ],
        "optionExplanations": [
          "This gives 10 + 10 = 20.",
          "The contributions are 10 and −10.",
          "The result is 4 − 25 = −21."
        ]
      },
      {
        "q": "A proposed sideways step is (0,0) m. It passes a zero dot-product test. Why reject it for a 1 m correction?",
        "answer": 2,
        "explanation": "Orthogonality alone imposes no positive length.",
        "options": [
          "The zero vector has an undefined dot product.",
          "The command travels backward along the rail.",
          "Its length is zero."
        ],
        "optionExplanations": [
          "Its dot product is defined and always zero.",
          "No displacement occurs in any direction.",
          "The direction test needs an independent length requirement."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus · 12.3 The Dot Product",
        "https://math.libretexts.org/Bookshelves/Calculus/Calculus_%28OpenStax%29/12%3A_Vectors_in_Space/12.03%3A_The_Dot_Product"
      ],
      [
        "OpenStax, University Physics I · 2.3 Algebra of Vectors",
        "https://pressbooks.online.ucf.edu/osuniversityphysics/chapter/2-3-algebra-of-vectors/"
      ]
    ],
    "reasoningSteps": [
      "What happens to the along-rail displacement if the rail arrow reverses?",
      "Which correction reaches the same distance on the opposite side?",
      "Could a command have the correct length and still move the tool along the rail?"
    ]
  },
  "math-v08-deep-dive-limit": {
    "question": "A data logger measures average speed over shorter and shorter intervals. What value can those readings approach when the interval itself cannot be zero?",
    "objectives": [
      "Use positive and negative increments to assess a two-sided limit.",
      "Prove a candidate limit by simplifying the expression away from the missing point."
    ],
    "prerequisite": "Expand a square, divide by a nonzero factor and read a numerical table.",
    "explanation": "A finite limit L at an interior point c describes how close outputs become to L when the input is sufficiently close to c but different from it. For a two-sided limit, approaches from lower and higher inputs must agree. The value assigned at c can be different or absent.\n\nA numerical table gives evidence for a candidate. It samples only finitely many inputs, so algebra can supply a stronger check. Simplify the rule for every nearby nonzero increment, retaining the restriction that made the original quotient undefined.\n\nFor a position function, the quotient of displacement by elapsed time is an average velocity. Shrinking the interval from either side gives a precise way to describe the instantaneous velocity when the common limit exists.",
    "why": "A finite sample interval can bias a speed estimate. Knowing how the error depends on the interval lets you set a sampling target.",
    "example": "For position s(t) = t² m with time in seconds, consider t = 3. The quotient [(3+h)² − 9]/h simplifies to 6 + h for h ≠ 0. Values at h = −0.1 and +0.1 give 5.9 and 6.1 m/s. The difference from 6 is exactly h numerically, so any 0 < |h| < 0.01 s gives an error below 0.01 m/s.",
    "misconception": "Substituting zero into the original quotient produces 0/0. That expression does not determine the limit or imply the limit must be zero.",
    "labPlan": [
      "Use the x² model with the slider at x = 2. Record the displayed tangent slope separately.",
      "Calculate [(2+h)² − 4]/h at h = 0.5, 0.05 and 0.005.",
      "Repeat with negative increments of the same sizes. Check the closest pair 3.995 and 4.005.",
      "Factor the numerator and compare the predicted limit with the tangent slope of 4.",
      "Try |h|/h using the same increments. Verify opposite limiting values and explain why the two-sided conclusion now fails."
    ],
    "memoryLadder": [
      "What does approaching from both sides require?",
      "Why are nearby inputs allowed to exclude the point itself?",
      "How does a finite table differ from a proof?",
      "What happens if the two directional limits disagree?",
      "How would you select h for a stated error tolerance here?"
    ],
    "checks": [
      {
        "q": "For h ≠ 0 a quotient simplifies to 8 − 3h. What is its limit as h approaches zero?",
        "answer": 0,
        "explanation": "The correction term tends to zero from either side.",
        "options": [
          "8",
          "0",
          "−3"
        ],
        "optionExplanations": [
          "The output differs from 8 by a quantity of magnitude 3|h|.",
          "The correction vanishes while the constant remains.",
          "This is the slope with respect to h."
        ]
      },
      {
        "q": "A device reports −2 for negative offsets and +2 for positive offsets. What is the two-sided limit at zero?",
        "answer": 1,
        "explanation": "Approaching zero through negative and positive offsets produces different values.",
        "options": [
          "0",
          "No two-sided limit exists.",
          "2"
        ],
        "optionExplanations": [
          "Averaging the two branches does not describe either approach.",
          "The directional limits disagree.",
          "This describes only the positive-offset side."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 2.2 The Limit of a Function",
        "https://openstax.org/books/calculus-volume-1/pages/2-2-the-limit-of-a-function"
      ]
    ],
    "reasoningSteps": [
      "Which sign of h makes the estimate too large?",
      "Why can you cancel h before taking the limit?",
      "How tight should the time window be for an error below 0.001 m/s in this example?"
    ]
  },
  "math-v08-deep-dive-product-rule": {
    "question": "A camera tracks a rectangle that gets longer while it narrows. Is its visible area growing or shrinking right now?",
    "objectives": [
      "Differentiate a product of two time-dependent dimensions.",
      "Interpret the sign and units of the two rate contributions."
    ],
    "prerequisite": "Calculate rectangle area and interpret signed rates of change.",
    "explanation": "Let a rectangle’s length be L(t) and width W(t). After a short interval, its area becomes (L + ΔL)(W + ΔW). Subtract the old area LW and the change is WΔL + LΔW + ΔLΔW. The first two terms describe strips along the sides, while the last accounts for the corner adjustment.\n\nDivide by elapsed time. When both dimensions are differentiable, ΔL/Δt approaches L′ and ΔW approaches zero, so their product vanishes. This gives the product rule A′ = L′W + LW′. Each term pairs the rate of one side with the current length of the other.\n\nThe two terms can oppose one another. Compare their contributions in square units per second. Multiplying the two rates alone produces square units per second squared, which does not describe a first derivative.",
    "why": "A changing footprint can occupy more of a field of view even while one of its dimensions shrinks.",
    "example": "At one instant a panel is 8 cm long and 5 cm wide. Its length grows at 2 cm/s and width shrinks at 1 cm/s. The instantaneous area rate is 2×5 + 8×(−1) = 2 cm²/s. After 0.1 s at these rates the area is 8.2×4.9 = 40.18 cm². The linear prediction was 40.20 cm². The −0.02 cm² correction comes from the product of the two dimension changes.",
    "misconception": "The area changes through both dimensions. Using only length times the rate of width change misses the strip contributed by increasing length.",
    "labPlan": [
      "Model a square with both side lengths equal to t centimeters, increasing at 1 cm/s each.",
      "Use the product rule at t = 3. Predict 3 + 3 = 6 cm²/s.",
      "Set x = 3 in the x² model and compare the displayed slope with that prediction.",
      "Compute the actual area increase from t = 3 to t = 3.2. Verify 1.24 cm² and compare with 1.2 cm² from the instantaneous rate.",
      "Repeat with a 0.1 s step. Check the corner correction falls from 0.04 to 0.01 cm² as both strips become narrower."
    ],
    "memoryLadder": [
      "What two terms make up the product rule?",
      "Which factor stays undifferentiated in each term?",
      "Why does the corner contribution vanish in the derivative?",
      "How can two nonzero side rates give zero area rate?",
      "Which units identify an area rate?"
    ],
    "checks": [
      {
        "q": "A 6 m by 4 m rectangle grows in length at 1 m/s and in width at 2 m/s. What is its current area rate?",
        "answer": 2,
        "explanation": "The two strips contribute 1×4 and 6×2 square meters per second.",
        "options": [
          "2 m²/s",
          "10 m²/s",
          "16 m²/s"
        ],
        "optionExplanations": [
          "Multiplying the rates alone also gives the wrong units.",
          "This adds the side lengths without accounting for their distinct rates.",
          "The contributions add to 4 + 12."
        ]
      },
      {
        "q": "A rectangle is 10 cm long and 4 cm wide. Its length grows at 1 cm/s. Which width rate keeps its area instantaneously steady?",
        "answer": 0,
        "explanation": "Solve 4 + 10W′ = 0.",
        "options": [
          "−0.4 cm/s",
          "+0.4 cm/s",
          "−2.5 cm/s"
        ],
        "optionExplanations": [
          "The shrinking width removes the same area per second as the length adds.",
          "Both changes would increase area.",
          "This reverses the ratio of the current dimensions."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 3.3 Differentiation Rules",
        "https://openstax.org/books/calculus-volume-1/pages/3-3-differentiation-rules"
      ]
    ],
    "reasoningSteps": [
      "Which side contributes the positive area rate?",
      "What width rate would exactly cancel the current gain from lengthening?",
      "Why does a negative corner correction appear when the two dimensions change in opposite directions?"
    ]
  },
  "math-v08-deep-dive-related-rates": {
    "question": "A rigid bar links two sliders on perpendicular rails. If the lower slider moves at a steady speed, does the upper slider descend at a steady speed too?",
    "objectives": [
      "Differentiate a geometric constraint with respect to time.",
      "Calculate an unknown signed rate at a specified configuration."
    ],
    "prerequisite": "Use the Pythagorean theorem and the chain rule for a square.",
    "explanation": "Let x(t) measure the horizontal distance from the corner and y(t) the vertical height. A rigid connector of length L makes a right triangle, so x² + y² = L² throughout the motion. The length is fixed, but both coordinates can change.\n\nDifferentiate the equation before substituting the current coordinates. The chain rule gives 2x x′ + 2y y′ = 0. For y > 0 the vertical rate is y′ = −(x/y)x′. A positive horizontal rate therefore produces a negative height rate while both coordinates are positive.\n\nThe ratio x/y changes as the bar tilts. A constant drive speed can produce a growing vertical speed. Near y = 0 the formula predicts increasingly large magnitudes for fixed positive x′. The ideal constraint cannot describe continued outward motion through that endpoint.",
    "why": "A mechanism can convert uniform horizontal travel into strongly varying vertical motion. Knowing the position as well as the drive speed is essential for predicting the next motion.",
    "example": "A 5 m connector has x = 3 m and y = 4 m. With x′ = 0.4 m/s, the height rate is −(3/4)×0.4 = −0.3 m/s. Later x = 4 m and y = 3 m. With the same drive speed, y′ = −(4/3)×0.4 ≈ −0.533 m/s. At both instants x x′ + y y′ = 0 within rounding.",
    "misconception": "Substituting both changing coordinates as fixed numbers before differentiating gives a constant equality and loses the rate information.",
    "labPlan": [
      "Draw a 13 m connector with horizontal distance 5 m. Recover the vertical height of 12 m.",
      "Use x′ = 0.6 m/s. Predict y′ and verify −0.25 m/s.",
      "Exchange the coordinate values so x = 12 and y = 5. Calculate the new rate of −1.44 m/s.",
      "Check the cancellation of x x′ and y y′ at both configurations. Each term has units of m²/s.",
      "For a closer look at the square terms, set x = 3 in the x² model. Multiply its slope of 6 by a horizontal rate of 0.4 to verify the 2.4 m²/s contribution in the 5 m example."
    ],
    "memoryLadder": [
      "Which quantity is held constant?",
      "Why differentiate before inserting a position?",
      "Where does the factor y′ come from?",
      "What does x/y reveal about speed amplification?",
      "Why must the endpoint y = 0 be examined separately?"
    ],
    "checks": [
      {
        "q": "A 10 m connector has x = 6 m, y = 8 m and x′ = 2 m/s. What is y′?",
        "answer": 1,
        "explanation": "Multiply the horizontal rate by −6/8.",
        "options": [
          "−2 m/s",
          "−1.5 m/s",
          "+1.5 m/s"
        ],
        "optionExplanations": [
          "The magnitudes agree only at equal coordinate lengths.",
          "The two constraint terms then cancel as 6×2 + 8×(−1.5) = 0.",
          "An outward horizontal movement requires the vertical height to fall."
        ]
      },
      {
        "q": "At x = 4 m and y = 3 m the lower slider reverses to x′ = −0.3 m/s. What happens to the upper slider?",
        "answer": 2,
        "explanation": "The rate is −(4/3)(−0.3) = +0.4 m/s.",
        "options": [
          "It descends at 0.4 m/s.",
          "It rises at 0.225 m/s.",
          "It rises at 0.4 m/s."
        ],
        "optionExplanations": [
          "That sign would match outward motion of the lower slider.",
          "This uses the reciprocal ratio 3/4.",
          "Decreasing the horizontal distance allows the height to increase."
        ]
      }
    ],
    "sources": [
      [
        "OpenStax, Calculus I · 4.1 Related Rates",
        "https://openstax.org/books/calculus-volume-1/pages/4-1-related-rates"
      ],
      [
        "OpenStax, Calculus I · 3.6 The Chain Rule",
        "https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule"
      ]
    ],
    "reasoningSteps": [
      "Why is the derivative of L² zero here?",
      "Which configuration gives equal horizontal and vertical speed magnitudes?",
      "What does the negative sign indicate if the horizontal drive reverses?"
    ]
  },
  "cloud-v05-active-directory-domains": {
    "question": "A college opens a second campus. Does it now need a second Active Directory domain?",
    "objectives": [
      "Distinguish a physical site, a domain and an organizational unit in a directory design.",
      "Model how many copies of a domain’s data a set of writable controllers holds."
    ],
    "prerequisite": "Know that a directory stores records describing people, devices and other objects.",
    "explanation": "Active Directory Domain Services (AD DS) organizes one or more domains into a forest. The forest shares definitions of object types and attributes. A domain holds a partition of directory objects and provides a scope for administration. Within a domain, organizational units can group objects for delegated management.\n\nPhysical layout answers a separate question. A site describes network topology. One domain can serve multiple sites, and a single site can contain controllers for more than one domain. A building on a map therefore tells you little about which partition contains its computers.\n\nFor a simple model, count full copies of ordinary domain object records on writable controllers of that domain. Multiplying the number of records by the number of such controllers gives a replication inventory. This model excludes other directory partitions, partial catalog data, metadata and traffic overhead. It estimates record copies, not network bandwidth.",
    "why": "An administrator can evaluate whether a department needs delegated responsibility without automatically adding another partition to maintain.",
    "example": "One domain contains 600 ordinary computer records and has two writable controllers. After replication that gives 1,200 full record copies across the pair. Opening a second campus adds 100 computers but keeps both controllers. The total becomes 700 × 2 = 1,400 copies. Separating those computers into a new organizational unit leaves that total unchanged.",
    "misconception": "Counting offices, departments or server rooms cannot tell you how many domains exist. Inspect the logical directory model and the replication requirement.",
    "labPlan": [
      "Draw one forest containing a single domain with 450 computer objects. Put 300 at the north site and 150 at the south site.",
      "Assign one writable controller of that domain to each site. Calculate 900 full computer record copies after convergence.",
      "Place the south computers in a separate organizational unit. Check why the replication inventory remains 900.",
      "Add a third writable controller to the same domain on paper. Recalculate 1,350 copies and identify the change that increased that number.",
      "Compare a proposal to delegate south-site device management with a proposal to partition directory data. State which requirement an organizational unit can address on its own."
    ],
    "memoryLadder": [
      "What does the forest share across its domains?",
      "What kind of information does an AD site describe?",
      "Where do organizational units sit in the hierarchy?",
      "What multiplies the number of full copies in this model?",
      "What else would you need to estimate replication bandwidth?"
    ],
    "checks": [
      {
        "q": "One domain has 240 computer records and three writable controllers. Sixty records move to another organizational unit in the same domain. How many full computer record copies remain after convergence?",
        "options": [
          "540",
          "720",
          "900"
        ],
        "answer": 1,
        "optionExplanations": [
          "This incorrectly removes the moved records from the domain.",
          "All three controllers still hold the domain’s 240 records.",
          "Moving a record does not create a new computer object."
        ],
        "explanation": "Neither domain membership nor the controller count changed. Multiply 240 by three."
      },
      {
        "q": "A second office needs its own team to manage a subset of computer objects. No new data partition is required. What should the directory designer evaluate first?",
        "options": [
          "An organizational unit with suitable delegation",
          "A separate forest solely because the address changed",
          "One domain for every office floor"
        ],
        "answer": 0,
        "optionExplanations": [
          "This can group the relevant computers for administration.",
          "Physical location alone does not justify a new forest.",
          "Floor count does not define the directory’s replication needs."
        ],
        "explanation": "A scoped administrative need can often be represented within the existing domain."
      }
    ],
    "sources": [
      [
        "Microsoft Learn · Active Directory logical model",
        "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model"
      ],
      [
        "Microsoft Learn · Domain design and replication",
        "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/reviewing-the-domain-models"
      ],
      [
        "Microsoft Learn · Active Directory sites",
        "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-active-directory-site-topology"
      ]
    ],
    "reasoningSteps": [
      "Which count in the example refers to distinct computers and which refers to stored copies?",
      "Would moving the same 100 computers between campuses change the number of directory objects?",
      "How would the calculation change if the new campus added a controller but no computers?"
    ]
  },
  "cloud-v07-active-directory-domain-controllers": {
    "question": "Two directory servers return different office numbers for one employee. Did someone create a duplicate account?",
    "objectives": [
      "Explain how a domain controller can answer a query from its local replica.",
      "Use a timeline and a stable object identifier to test a replication-delay hypothesis."
    ],
    "prerequisite": "Be able to compare timestamps and distinguish an object’s identity from one of its editable properties.",
    "explanation": "A domain controller runs Active Directory Domain Services and holds directory data. It can answer directory requests and provide domain authentication services. Several controllers can serve one domain, so a request may be answered by a different server from the one that accepted a recent change.\n\nOrdinary updates on writable controllers propagate through replication. A reader can therefore see different values before the relevant replicas converge. Compare the same object, attribute and type of lookup at known times. A matching display name alone is weak evidence that both observations concern the same object.\n\nA global catalog supports forest-wide searches using a selected set of attributes. A missing property in a catalog result can reflect that selection. Before interpreting an empty field as stale data, check whether the compared queries were expected to return the same property.",
    "why": "A support team can avoid repeatedly editing a correct record when the actual issue is the timing or scope of the read.",
    "example": "In a fictional directory, both writable controllers initially show room 210 for object P17. East accepts a change to room 315 at 09:00. West returns 210 at 09:02 and 315 at 09:07. Assuming direct reads and no later edits, West first reflected the update sometime after the earlier observation and by the later one. The readings do not identify the exact arrival time.",
    "misconception": "A controller that answers a directory query successfully can still hold an earlier value. Availability and agreement are different observations.",
    "labPlan": [
      "Make a table with time, answering controller, object ID, property and returned value. Use paper records only.",
      "At minute 0, mark both replicas P17, room 210. At minute 1, East accepts 315.",
      "Read West at minutes 3 and 8, obtaining 210 and 315. Bound the delay from the update as more than two and at most seven minutes under the model.",
      "Replace the second object ID with P71. Explain why the same delay bound is no longer justified.",
      "Restore P17 but change the second lookup to a catalog query that omits the property. Name the equivalent comparison required to test replica agreement."
    ],
    "memoryLadder": [
      "What does a controller store locally?",
      "Why can two direct reads disagree briefly?",
      "Which stable field connects observations to one object?",
      "What can an omitted catalog property mean?",
      "How do two observation times bound a change without revealing its exact time?"
    ],
    "checks": [
      {
        "q": "Controller B still shows the old value at minute 4 and the new value at minute 9. The only write was at minute 1. Which delay is supported?",
        "options": [
          "Exactly five minutes",
          "Exactly eight minutes",
          "More than three and at most eight minutes"
        ],
        "answer": 2,
        "optionExplanations": [
          "Five is the width of the observation interval.",
          "The new value could have arrived before the last read.",
          "This interval respects both direct observations."
        ],
        "explanation": "Relative to minute 1, the last old result occurs three minutes later and the first new result eight minutes later."
      },
      {
        "q": "Two directory reports show the same name but different object IDs. What should be established before attributing the discrepancy to replication?",
        "options": [
          "Whether the two servers have similar hardware",
          "Whether both queries refer to the intended object",
          "Whether the two names use the same capitalization"
        ],
        "answer": 1,
        "optionExplanations": [
          "Hardware similarity cannot establish record identity.",
          "The different IDs suggest different records.",
          "Matching display text is insufficient."
        ],
        "explanation": "Comparing replicas requires observations of the same object and property."
      }
    ],
    "sources": [
      [
        "Microsoft Learn · AD DS and replication",
        "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview"
      ],
      [
        "Microsoft Learn · Global catalog searches and available properties",
        "https://learn.microsoft.com/en-us/windows/win32/ad/searching-global-catalog-contents"
      ],
      [
        "Microsoft Learn · Global catalog placement",
        "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/planning-global-catalog-server-placement"
      ]
    ],
    "reasoningSteps": [
      "What did the West observation at the earlier time rule out?",
      "Would a cached user interface provide the same timing evidence as a direct replica read?",
      "How would a second edit to room 210 change the interpretation?"
    ]
  },
  "cloud-v05-active-directory-organizational-units": {
    "question": "Why did a shared lab computer inherit a printer preference while a laptop next to it did not?",
    "objectives": [
      "Trace ordinary policy inheritance through an organizational unit hierarchy.",
      "Predict how moving a computer object changes its candidate policy scope."
    ],
    "prerequisite": "Follow a parent-child tree and distinguish a user record from a computer record.",
    "explanation": "An organizational unit (OU) is a container within an Active Directory domain. It can hold directory objects and nested OUs. Administrators can use these boundaries to delegate work or target Group Policy. A useful structure reflects which objects need to be managed together.\n\nA Group Policy Object (GPO) can link to an OU. For this paper model, consider only enabled computer settings, ordinary inheritance, no conflicting values and no extra filters. Walk from the domain down through the OUs containing the computer. Links on that path are candidates for the computer.\n\nBeing physically present in a room does not move a computer object to that room’s OU. In real deployments, filtering, inheritance options, policy processing and the distinction between user and computer settings can alter the result. Use the hierarchy to predict the candidates before checking effective settings.",
    "why": "Tracking the object path helps distinguish a placement issue from a missing or incorrectly targeted policy.",
    "example": "The Devices OU contains Labs and Staff. Labs contains Chemistry. A general desktop setting links at Devices and a printer preference links at Labs. A computer under Chemistry has both on its path. A Staff laptop parked in the chemistry room has only the Devices link in this model.",
    "misconception": "An OU tree organizes directory objects. A floor plan, a team roster and an OU tree may each group the same equipment differently.",
    "labPlan": [
      "Draw Devices at the top, with Labs and Staff beneath it. Add Chemistry and Physics under Labs.",
      "Place desktop D1 under Chemistry, D2 under Physics and laptop L1 under Staff.",
      "Mark a general setting at Devices, a printer setting at Labs and a display setting at Physics. Trace each device’s path.",
      "Verify D1 has two candidates, D2 has three and L1 has one. Move L1’s physical location on the drawing without moving its directory object.",
      "Now move the fictional L1 object beneath Chemistry. Identify the newly applicable link and list an excluded real-world factor that could change the outcome."
    ],
    "memoryLadder": [
      "What can an OU contain?",
      "How can an OU support delegated management?",
      "Which ancestors are on the Chemistry computer’s path?",
      "Why might two computers in one room have different candidate policies?",
      "What real-world conditions could change the simple inheritance result?"
    ],
    "checks": [
      {
        "q": "An OU named Workshops has children Wood and Metal. A computer setting links only to Wood. Under the model, which device is a candidate?",
        "options": [
          "A desktop in a child OU of Wood",
          "A desktop directly under Metal",
          "A computer directly under Workshops"
        ],
        "answer": 0,
        "optionExplanations": [
          "Its path passes through Wood.",
          "Metal is a sibling of Wood.",
          "The link is below that computer’s location."
        ],
        "explanation": "The device’s ancestor path must include the linked OU."
      },
      {
        "q": "A Staff laptop moves physically to the lab. Its directory object stays in Staff. Considering only the modeled OU links, what changes?",
        "options": [
          "It automatically gains all lab preferences.",
          "Its object moves into Labs automatically.",
          "Its OU-based candidate list stays the same."
        ],
        "answer": 2,
        "optionExplanations": [
          "Physical movement leaves directory ancestry unchanged.",
          "The scenario explicitly keeps the original OU.",
          "It still follows the Staff path."
        ],
        "explanation": "The exercise uses directory ancestry to select candidate links."
      }
    ],
    "sources": [
      [
        "Microsoft Learn · Organizational unit design",
        "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/reviewing-ou-design-concepts"
      ],
      [
        "Microsoft Learn · Group Policy scope",
        "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-scope"
      ]
    ],
    "reasoningSteps": [
      "Where do the two devices’ directory paths first diverge?",
      "If the printer link moved one level up to Devices, who else would become a candidate?",
      "Which link could apply to all lab computers while leaving Staff outside its scope?"
    ]
  },
  "cloud-v05-microsoft-entra-tenant": {
    "question": "One organization has three Azure subscriptions. How many Microsoft Entra directories does that require?",
    "objectives": [
      "Map subscriptions to their associated Microsoft Entra tenants.",
      "Distinguish directory administration from responsibility for resources in a subscription."
    ],
    "prerequisite": "Recognize the difference between a directory of identities and an inventory of cloud resources.",
    "explanation": "A Microsoft Entra tenant is a dedicated instance of the directory service. It represents an organization or another deliberately separated directory context. Users, groups and application identities are directory objects. An Azure subscription provides a management scope for resources and their Azure role assignments.\n\nEach Azure subscription is associated with one Microsoft Entra directory at a time. A single directory can serve several subscriptions. This many-to-one relationship lets teams organize computing resources separately while drawing identities from the same directory.\n\nDirectory roles and Azure resource roles govern different scopes. Being the owner of a subscription does not automatically make someone an administrator of its tenant. Record the requested action and the object it affects before deciding which administrative scope matters.",
    "why": "A team investigating a missing test environment can check the selected subscription without assuming that another copy of each person’s directory account is needed.",
    "example": "Tenant North supplies identities to three subscriptions named Teaching, Research and Sandbox. The diagram has three resource scopes but one directory. Adding an independent partner subscription associated with Tenant South brings the totals to four subscriptions and two directories. Each subscription still has exactly one directory link.",
    "misconception": "The display names of subscriptions describe how someone organized resources. They do not determine how many directories exist.",
    "labPlan": [
      "Draw two tenant boxes, Blue and Green. Create four subscription cards A, B, C and D.",
      "Connect A, B and C to Blue and D to Green. Count four links, two directories and four resource scopes.",
      "Propose a fifth subscription E for the same directory as A. Check that the directory count stays at two.",
      "Draw a second simultaneous directory link from D to Blue. Explain why the resulting diagram conflicts with the association rule.",
      "Classify a request to manage a directory group and one to manage a virtual machine. Identify which administrative scope each request concerns."
    ],
    "memoryLadder": [
      "What does an Entra tenant contain?",
      "How many tenants can one subscription directly trust at a time?",
      "Can one directory serve several subscriptions?",
      "Which scope contains a virtual machine?",
      "Why does a subscription owner title alone leave directory permissions unanswered?"
    ],
    "checks": [
      {
        "q": "Five subscriptions are associated with directory A and two with directory B. How many distinct associated directories are shown?",
        "options": [
          "Seven",
          "Two",
          "Five"
        ],
        "answer": 1,
        "optionExplanations": [
          "There are seven subscription associations.",
          "A and B are the two distinct directories.",
          "That counts only the subscriptions associated with A."
        ],
        "explanation": "Count distinct directory endpoints rather than subscription links."
      },
      {
        "q": "A planner draws one subscription associated directly with two different Entra directories at once. What should the diagram show?",
        "options": [
          "One separate directory per resource in the subscription",
          "No directory link for a test subscription",
          "One associated directory for that subscription"
        ],
        "answer": 2,
        "optionExplanations": [
          "Individual resources do not impose that mapping.",
          "A test label does not remove the association.",
          "Several subscriptions may still share that directory."
        ],
        "explanation": "Each subscription has one directory association at a time."
      }
    ],
    "sources": [
      [
        "Microsoft Learn · Microsoft Entra ID overview",
        "https://learn.microsoft.com/en-us/entra/fundamentals/whatis"
      ],
      [
        "Microsoft Learn · Subscription and tenant relationships",
        "https://learn.microsoft.com/en-us/azure/active-directory/fundamentals/active-directory-how-subscriptions-associated-directory"
      ]
    ],
    "reasoningSteps": [
      "Which count increases when the organization adds another subscription under North?",
      "What observation in the partner example actually establishes a second directory?",
      "Would renaming Research and Sandbox change either association?"
    ]
  },
  "software-v08-deep-dive-git-fetch": {
    "question": "A teammate published a fix. How can your clone know about the new commit while the file you are editing stays unchanged?",
    "objectives": [
      "Track a remote branch, a local remote-tracking reference and the current local branch independently.",
      "Calculate which commits appear on only one side after a fetch."
    ],
    "prerequisite": "Read parent links in a commit graph and distinguish a local clone from its remote repository.",
    "explanation": "Suppose a clone has a remote named origin with the usual branch mapping. The server has its own main branch. Your clone has a local main branch and a separate reference called origin/main. That last name records a locally observed position of the remote branch.\n\nAn ordinary git fetch origin retrieves needed Git objects and updates the configured remote-tracking references. It lets you inspect incoming history before integrating it into your current branch. In this workflow your current local branch and its checked-out files stay where they were.\n\nCompare reachability after fetching. Commits reachable from origin/main but absent from main form the incoming set. The reverse comparison gives local-only commits. A later update on the server can make the tracking reference out of date again.",
    "why": "A developer can inspect how a teammate fixed a calculation while preserving a separate local experiment for comparison.",
    "example": "All three names start at B. The server gains C and D in sequence. Your main gains X directly after B. Before fetching, origin/main still labels B. After fetching, it labels D. Main remains at X. The incoming commits are C and D, the local-only commit is X and both histories include B.",
    "misconception": "The name origin/main lives in the clone. Reading it by itself does not ask the server whether another commit has arrived.",
    "labPlan": [
      "Draw separate columns for server main, local origin/main and local main. Start all three at A.",
      "Add B and C to the server chain. Leave both local labels at A until the next step.",
      "Simulate a fetch by copying the new commit cards and advancing origin/main to C. Verify that local main still names A.",
      "Add local commit L after A. Count two incoming commits and one local-only commit by following the parent links.",
      "Add D on the server after C without another fetch. Compare what the server now contains with what your local comparison can report."
    ],
    "memoryLadder": [
      "Where is origin/main stored?",
      "What does the fetch mapping select?",
      "Which branch supplies your checked-out files in this example?",
      "How can you identify commits present only on the incoming side?",
      "When might a tracking reference become stale again?"
    ],
    "checks": [
      {
        "q": "Local main and origin/main start at A. The server advances to B. After an ordinary fetch with standard mapping, which labels are expected?",
        "options": [
          "Both local labels move to B.",
          "Both remain at A.",
          "origin/main moves to B and main stays at A."
        ],
        "answer": 2,
        "optionExplanations": [
          "That assumes local integration also happened.",
          "The fetch observed the new server commit.",
          "The clone now knows the incoming commit without integrating it."
        ],
        "explanation": "Fetch updates the tracking reference while leaving the current branch untouched."
      },
      {
        "q": "After fetching, the tracking history is A, B, C and the local history is A, X, Y. How many incoming-only commits are there?",
        "options": [
          "Two",
          "Three",
          "Four"
        ],
        "answer": 0,
        "optionExplanations": [
          "The common ancestor A is excluded.",
          "This counts the shared ancestor as incoming.",
          "This combines unique commits on both sides."
        ],
        "explanation": "B and C are reachable only from the tracking tip in this diagram."
      }
    ],
    "sources": [
      [
        "Git · Fetch and remote-tracking updates",
        "https://git-scm.com/docs/git-fetch"
      ],
      [
        "Pro Git · Remote branches",
        "https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches"
      ]
    ],
    "reasoningSteps": [
      "Which of the three labels could reach X before any exchange with the server?",
      "Which additional objects must arrive to trace the path from D back to B?",
      "Would another fetch without a new server commit integrate X with C and D?"
    ]
  },
  "software-v08-deep-dive-git-pull": {
    "question": "Git downloaded the latest changes but stopped before updating your branch. How can both parts of that message be true?",
    "objectives": [
      "Separate the fetch and integration stages of pull.",
      "Use a commit graph to predict when an explicit fast-forward-only pull can finish."
    ],
    "prerequisite": "Understand that a branch points to a commit and that a remote-tracking reference records a fetched position.",
    "explanation": "A pull first obtains changes from a remote. It then integrates the selected upstream history into the current branch according to the chosen behavior. The two stages have distinct results. An updated remote-tracking reference can remain after an integration attempt stops.\n\nFor this exercise, choose fast-forward-only explicitly and assume the working tree is clean. If the current tip lies on the incoming history, Git can advance the local branch directly. If the current branch already contains the upstream tip, no incoming work is needed.\n\nWhen both tips have unique commits, moving the local pointer straight to the incoming tip would leave the local-only line outside that branch. A fast-forward-only pull refuses that integration. The team can inspect both histories and choose a reviewed merge or rebase workflow if appropriate.",
    "why": "Distinguishing a successful download from a refused integration helps a developer explain why new commits appear in history tools while the current files still look familiar.",
    "example": "Main and origin/main both start at P. The team publishes Q after P while you commit R after P. A fast-forward-only pull can fetch Q, moving origin/main to Q. It then stops because the current tip R is absent from Q’s ancestry. Both commits remain available in the clone.",
    "misconception": "A refused integration does not imply a failed network transfer. Look at the observed tracking tip and local tip separately.",
    "labPlan": [
      "Make three drawings with common starting commit A. Assume the selected upstream is origin/main and the working tree is clean.",
      "First draw local A and incoming A, B, C. Check that moving local main to C preserves A.",
      "Next draw local A, B, C and incoming A, B. Identify which incoming commits are missing locally. Expect none.",
      "Finally draw local A, L and incoming A, B. Mark the two unique tips. Explain why a fast-forward-only integration stops.",
      "For the final drawing, list the two histories available after the fetch stage and the one file snapshot still checked out."
    ],
    "memoryLadder": [
      "Which stage of pull obtains new objects?",
      "What does the selected upstream determine?",
      "How can an incoming tip already be contained locally?",
      "What condition prevents a fast-forward-only integration?",
      "Which references would you inspect after a refusal?"
    ],
    "checks": [
      {
        "q": "Local main ends at B and the selected upstream ends at D through A, B, C, D. What can an explicit fast-forward-only pull do in a clean clone?",
        "options": [
          "Require a two-parent merge commit.",
          "Advance main directly to D.",
          "Stop because two commits arrived."
        ],
        "answer": 1,
        "optionExplanations": [
          "The existing path already preserves B.",
          "This incorporates C and D without a new merge commit.",
          "A fast-forward can span multiple commits."
        ],
        "explanation": "B is already an ancestor of D, so the local name can move forward."
      },
      {
        "q": "Local and incoming tips diverged. After a fast-forward-only pull stops, the tracking tip shows a new upstream commit. What explains this?",
        "options": [
          "Fetching succeeded and integration was refused.",
          "The local branch must already contain the upstream change.",
          "The upstream commit was deleted."
        ],
        "answer": 0,
        "optionExplanations": [
          "Both observed outcomes fit the two stages.",
          "A tracking update alone cannot establish local integration.",
          "The new tracking tip shows it was obtained."
        ],
        "explanation": "The download stage can complete before the integration condition is evaluated."
      }
    ],
    "sources": [
      [
        "Git · Pull and integration strategies",
        "https://git-scm.com/docs/git-pull"
      ],
      [
        "Git · Fast-forward behavior",
        "https://git-scm.com/docs/git-merge"
      ]
    ],
    "reasoningSteps": [
      "If R had never been created, which operation could finish by moving a single label?",
      "After the refusal, can the local graph still display Q?",
      "What observation would distinguish divergent history from a server that could not be contacted?"
    ]
  },
  "software-v08-deep-dive-git-push": {
    "question": "Why might a remote reject your push even when your local changes pass every test?",
    "objectives": [
      "Identify the proposed source and destination references in a push.",
      "Check whether a normal branch update preserves the remote tip’s history."
    ],
    "prerequisite": "Know how to follow parent links and distinguish committed changes from edits in the working tree.",
    "explanation": "A push proposes updates to references in another repository and transfers objects the destination needs. For a normal branch update, the proposed source is usually the tip of a local branch. Uncommitted working files are outside that commit history.\n\nAn ordinary accepted fast-forward moves the remote branch to a commit that already contains its old tip in its ancestry. If a teammate advanced the remote along a different line, your tip may lack that commit even if every local test is green.\n\nAfter a non-fast-forward rejection, obtain the current remote history, inspect both sets of changes and follow the project’s integration and review process. A valid ancestry relationship is only one condition. Branch rules, review requirements and permissions can also affect acceptance.",
    "why": "Distinguishing a history mismatch from a failing test helps a team preserve concurrent work and choose an appropriate review path.",
    "example": "Server main and local main begin at B. A teammate publishes C after B while you create D after B. Moving server main straight to D would remove C from that branch’s reachable history. A reviewed integration commit M with parents D and C includes both. If the server stays at C, M now satisfies the ancestry test.",
    "misconception": "A local commit does not automatically publish a change. Conversely, a rejected update leaves the local commit available for comparison and integration.",
    "labPlan": [
      "Draw a remote history A, B and a local history A, B, C. Check whether B is reachable from C.",
      "Add a new server commit D after B before the proposed update. Inspect the path from C again.",
      "Mark the remote-only commit that would drop out of the branch history if the pointer moved straight to C.",
      "Create a paper merge M with parents C and D. Follow both paths and confirm that M contains the previous remote tip.",
      "Advance the server again to E after D. Recheck M against E and explain why an earlier successful comparison can go stale."
    ],
    "memoryLadder": [
      "Which local work belongs to a pushed commit history?",
      "What does the remote branch name point to?",
      "Which ancestry relationship permits a fast-forward?",
      "What can change during the interval between fetch and push?",
      "Why can a valid history still require review?"
    ],
    "checks": [
      {
        "q": "The remote tip is Q. Your proposed tip S has parent R, and R has parent Q. Which conclusion follows?",
        "options": [
          "Every repository must accept S.",
          "The update would remove Q from history.",
          "The proposal passes the fast-forward ancestry test."
        ],
        "answer": 2,
        "optionExplanations": [
          "The history test cannot override project rules.",
          "Q remains reachable through R.",
          "The existing path contains the old tip."
        ],
        "explanation": "Q is an ancestor of S. Other repository rules still apply."
      },
      {
        "q": "Your new documentation paragraph exists only in the working tree. The selected local commit predates it. What does a push of that commit include?",
        "options": [
          "Every file currently open in the editor",
          "The committed snapshot without the new paragraph",
          "Only the uncommitted paragraph"
        ],
        "answer": 1,
        "optionExplanations": [
          "Editor state is outside Git’s committed objects.",
          "That is the content reachable from the selected tip.",
          "A working-tree edit is not a branch tip."
        ],
        "explanation": "Push transfers the selected history. It cannot publish an unstaged paragraph outside the commit."
      }
    ],
    "sources": [
      [
        "Git · Push and fast-forward updates",
        "https://git-scm.com/docs/git-push"
      ],
      [
        "Pro Git · Publishing remote branches",
        "https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches"
      ]
    ],
    "reasoningSteps": [
      "Which commit on the server is missing from D’s history?",
      "How do M’s two parent links change the answer?",
      "Could another contribution change the server’s tip during review?"
    ]
  },
  "software-v08-evidence-lab-python-dictionaries": {
    "question": "How can a room log tell an empty classroom from a missing reading?",
    "objectives": [
      "Build a dictionary keyed by room and period.",
      "Use membership and length to distinguish corrections, new entries and absent observations."
    ],
    "prerequisite": "You can read Python tuples, comparisons and assignments.",
    "explanation": "Decide what identifies one observation. Two rooms can share a period, and each room appears in many periods. A pair such as ('A', 1) can identify one room during one period. The number of people belongs in the value.\n\nA dictionary maps each distinct key to one current value. Writing the same key again replaces its value. Python needs a hashable key so it can locate that entry reliably. A tuple of a string and an integer qualifies. A mutable list does not.\n\nZero is a real measurement. A truth test on the result of get can treat zero and the default None alike. Check whether the key is present before reporting an empty room, or supply a distinct missing marker.",
    "why": "Attendance reports that silently turn gaps into zeros understate how often a building is used.",
    "example": "Start with log = {}. Set log['A', 1] = 8 and log['B', 1] = 0. Correct A to 6 with log['A', 1] = 6. The two keys now hold 6 and 0. The observed mean is 6 divided by 2, or 3. Room C has no reading. Adding C as a zero would push the mean down to 2.",
    "misconception": "A dictionary stores the latest assignment at each key. To retain a history of corrections, keep a sequence of readings or include a revision number in the key.",
    "labPlan": [
      "Create an empty log in Python and enter the readings for A and B.",
      "Inspect list(log.items()) and identify the two tuple keys.",
      "Apply the correction to A and confirm len(log) is still 2.",
      "Compare ('B', 1) in log with ('C', 1) in log. Expect True and False.",
      "Add log['A', 2] = 9 and verify that A's earlier reading is still 6 and the new length is 3."
    ],
    "memoryLadder": [
      "What does one key identify?",
      "Why would period alone lose information?",
      "Which operation distinguishes an absent reading from zero?",
      "How does a replacement affect the number of keys?",
      "What would you change to retain every revision?"
    ],
    "checks": [
      {
        "q": "At period 4, room P reports 5, Q reports 7 and P corrects its reading to 8. What does a dictionary keyed by room and period hold?",
        "options": [
          "Three keys and a total of 20",
          "One key and a total of 8",
          "Two keys and a total of 15"
        ],
        "answer": 2,
        "optionExplanations": [
          "This counts the old P report as a separate observation.",
          "Period alone would collapse P and Q into one entry.",
          "Updating P leaves Q intact, so 8 and 7 both count."
        ],
        "explanation": "P and Q each retain their latest count for that period."
      },
      {
        "q": "A measured zero must count in a report. Which condition correctly includes every recorded key k?",
        "options": [
          "k in log",
          "bool(log.get(k))",
          "log.get(k, 0) > 0"
        ],
        "answer": 0,
        "optionExplanations": [
          "A present key passes even if it maps to zero.",
          "Zero and a missing key both produce false here.",
          "This includes only positive measurements."
        ],
        "explanation": "Membership tests whether the observation exists independently of its value."
      }
    ],
    "sources": [
      [
        "Python tutorial on dictionaries",
        "https://docs.python.org/3/tutorial/datastructures.html"
      ],
      [
        "Python mapping types",
        "https://docs.python.org/3/library/stdtypes.html"
      ]
    ],
    "reasoningSteps": [
      "If A and B were entered in reverse order, which reported statistics should stay fixed?",
      "What evidence would tell you that A's second entry was a correction?",
      "Could you recover A's initial reading from the finished mapping alone?"
    ]
  },
  "software-v08-deep-dive-python-coroutine-functions": {
    "question": "When does the first line of an async Python function actually run?",
    "objectives": [
      "Distinguish a coroutine function, a coroutine object and its result.",
      "Predict an event trace before and after a coroutine is awaited."
    ],
    "prerequisite": "You can define a Python function, append to a list and follow a return value.",
    "explanation": "An async def function without yield defines a coroutine function. Calling it creates a coroutine object that contains the information needed to start that call. The body has yet to execute.\n\nInside another coroutine, await drives the object toward its result. If the body needs to wait for unfinished work, control can return to the event loop. A body with no suspension can finish in one turn.\n\nIn a standalone script, asyncio.run starts an event loop to run the main coroutine and returns its result. Each call creates a fresh coroutine object. Once one has finished, keep its result or call the function again for a new execution.",
    "why": "An apparent missing event in a log can mean the caller created a coroutine and never gave it a chance to run.",
    "example": "Define async def scale(n) with a body that appends 'entered' to events and returns 3 * n. In an async main, set job = scale(4), append 'created', assign result = await job, then append result. Starting from events = [], the final trace is ['created', 'entered', 12]. The first append in scale occurs only after the caller records creation.",
    "misconception": "Calling a coroutine function alone does not schedule it. Explicit task creation can schedule work independently, which changes the assumptions behind this trace.",
    "labPlan": [
      "In a fresh Python script import asyncio and inspect, and create events = [].",
      "Define scale and main as described in the example, using indented function bodies.",
      "Inside main, after creating job, print inspect.iscoroutinefunction(scale) and inspect.iscoroutine(job). Expect two True values.",
      "Call asyncio.run(main()) at the end of the script and print events. Compare it with your prediction.",
      "Inside main append await scale(2) to events after the first result. Run the script again and look for a second 'entered' followed by 6."
    ],
    "memoryLadder": [
      "What does calling scale(4) produce?",
      "What operation starts the body in the trace?",
      "Where does the returned number appear?",
      "Why might an await complete without a task switch?",
      "How could you obtain a second independent execution?"
    ],
    "checks": [
      {
        "q": "A direct call to async def record() produces r. Its body appends to a list. Before any scheduling or awaiting, what has changed?",
        "options": [
          "The list already has one new item",
          "r holds a coroutine and the list is unchanged",
          "r contains the eventual return value"
        ],
        "answer": 1,
        "optionExplanations": [
          "The append lives inside the body and has yet to run.",
          "The caller holds an object it can drive later.",
          "The result becomes available after the body finishes."
        ],
        "explanation": "The call creates an object while execution of the body remains pending."
      },
      {
        "q": "A completed coroutine produced 9. A second computation with identical arguments must run the body again. What should the caller await?",
        "options": [
          "The integer 9",
          "The same completed coroutine",
          "A fresh call with the same arguments"
        ],
        "answer": 2,
        "optionExplanations": [
          "An ordinary integer carries the computed value and cannot be awaited.",
          "Awaiting that exhausted coroutine again raises RuntimeError.",
          "The new object can run the body from its beginning."
        ],
        "explanation": "Each execution requires its own coroutine object."
      }
    ],
    "sources": [
      [
        "Python coroutines and tasks",
        "https://docs.python.org/3/library/asyncio-task.html"
      ],
      [
        "Python coroutine function definitions",
        "https://docs.python.org/3/reference/compound_stmts.html"
      ],
      [
        "Python inspection helpers",
        "https://docs.python.org/3/library/inspect.html"
      ],
      [
        "Python asyncio runners",
        "https://docs.python.org/3/library/asyncio-runner.html"
      ]
    ],
    "reasoningSteps": [
      "Where could a print statement prove that the body has not yet started?",
      "Which events would change if the multiplication moved into the caller?",
      "What would the trace reveal if the caller awaited two fresh jobs in reverse creation order?"
    ]
  },
  "software-v08-deep-dive-database-transaction": {
    "question": "How can a warehouse keep a delivery while undoing a mistaken adjustment in the same transaction?",
    "objectives": [
      "Trace inventory through a savepoint and partial rollback.",
      "Distinguish the effects of ROLLBACK TO, COMMIT and a full ROLLBACK."
    ],
    "prerequisite": "You can read simple SQL updates and calculate changes to an integer column.",
    "explanation": "A transaction groups statements into a unit whose surviving changes commit together. During the transaction, the issuing session can see its own updates. A query in that session can help check a proposed change before it becomes permanent.\n\nA savepoint names a position in the transaction. Rolling back to that position undoes changes made after it and leaves the transaction open. Earlier changes are still pending, so the session can try a replacement operation.\n\nCOMMIT makes the remaining changes permanent. A full ROLLBACK instead discards all the transaction's changes, including work before the savepoint. Place the savepoint after the work you wish to preserve if the next step needs correction.",
    "why": "A single shipment can include a confirmed delivery and a disputed count of damaged items. A savepoint lets the operator correct the latter before publishing a single final count.",
    "example": "A shelf starts with 40 units. Begin a transaction and receive 12, bringing it to 52. Set SAVEPOINT counted. An adjustment of minus 20 gives 32, but only two units were damaged. ROLLBACK TO counted restores 52. Subtract 2 and commit. The shelf now holds 50, a net increase of 10.",
    "misconception": "A savepoint does not publish the earlier updates. Even after returning to the savepoint, a full rollback can still undo the delivery.",
    "labPlan": [
      "In an isolated PostgreSQL session with autocommit on, run CREATE TEMP TABLE shelf (qty integer) and then INSERT INTO shelf VALUES (40) as separate statements.",
      "Run BEGIN, then UPDATE shelf SET qty = qty + 12 and SAVEPOINT counted as separate commands.",
      "Run UPDATE shelf SET qty = qty - 20 and check SELECT qty FROM shelf for 32.",
      "Run ROLLBACK TO counted and repeat the query. Expect 52.",
      "Subtract 2 with UPDATE shelf SET qty = qty - 2, then COMMIT and verify 50.",
      "Begin another transaction, add 12 and set a new savepoint. Issue a full ROLLBACK and verify that the committed 50 remains."
    ],
    "memoryLadder": [
      "What quantity does the session see at the savepoint?",
      "Which update did the partial rollback discard?",
      "What work is still pending immediately afterward?",
      "What if the savepoint preceded the delivery?",
      "How would you verify that the corrected count survived commit?"
    ],
    "checks": [
      {
        "q": "A bin starts at 18. In one transaction add 7, set a savepoint, remove 4, roll back to the savepoint, remove 1 and commit. What remains?",
        "options": [
          "24",
          "20",
          "17"
        ],
        "answer": 0,
        "optionExplanations": [
          "The retained changes add 7 and subtract 1.",
          "That keeps both removals despite the partial rollback.",
          "This discards the addition made before the savepoint."
        ],
        "explanation": "The first removal disappears and the replacement removal survives."
      },
      {
        "q": "A delivery was entered before a savepoint. After undoing a later adjustment, the operator discovers the delivery was for another warehouse. The transaction is still open. Which command abandons the entire entry?",
        "options": [
          "COMMIT",
          "ROLLBACK",
          "ROLLBACK TO the same savepoint"
        ],
        "answer": 1,
        "optionExplanations": [
          "This preserves the mistaken delivery.",
          "This cancels all pending work including the delivery.",
          "The delivery predates that marker and would remain pending."
        ],
        "explanation": "A full rollback returns the transaction to its starting state."
      }
    ],
    "sources": [
      [
        "PostgreSQL transaction tutorial",
        "https://www.postgresql.org/docs/current/tutorial-transactions.html"
      ],
      [
        "PostgreSQL SAVEPOINT",
        "https://www.postgresql.org/docs/current/sql-savepoint.html"
      ],
      [
        "PostgreSQL ROLLBACK TO SAVEPOINT",
        "https://www.postgresql.org/docs/current/sql-rollback-to.html"
      ]
    ],
    "reasoningSteps": [
      "Which two physical counts justify the net change on the shelf?",
      "What check could detect the mistaken adjustment even though the quantity stayed positive?",
      "How would you place a second savepoint if the delivery contained two disputed items?"
    ]
  },
  "advanced-v07-lamport-logical-clock": {
    "question": "Two printers submit jobs with the same logical timestamp. Can every replica list the jobs in the same order?",
    "objectives": [
      "Merge events by logical time and a fixed tie-breaking rule.",
      "Separate an agreed listing order from a claim about cause and effect."
    ],
    "prerequisite": "Compare ordered pairs by their first component and then by their second component.",
    "explanation": "Each printer has its own logical counter. Start at zero, add one for each local event or send, and attach the send value to the message. For a receive, add one to the larger of the local counter and the incoming stamp. Every event then has a larger number than its local and message predecessors.\n\nDifferent processes can assign the same number to different events. For a reproducible list of a completed batch, pair the number with the sending process’s unique name. All replicas sort by number first and use the same alphabetical order of names on ties.\n\nThis gives a total order compatible with the recorded dependencies. The extra ordering between tied jobs is a convention. It tells us which row to print first without asserting that one job influenced the other. A live scheduler would also need to know whether earlier jobs could still arrive.",
    "why": "Support teams comparing two completed job reports need stable row positions even when messages reached the replicas in different orders.",
    "example": "Printer A sends a job at logical time 3. B independently sends its own job at 3, then receives A’s message at max(3, 3) + 1 = 4. A submits a second job at 4. With A before B, the merged event list is (3, A), (3, B), (4, A), (4, B). The last row is B’s receipt. Both time-3 events precede it.",
    "misconception": "The alphabetical tie-breaker says nothing about which printer acted first by a wall clock.",
    "reasoningSteps": [
      "Label the two independent sends with separate process names.",
      "Compute B’s receive timestamp using both its previous send and A’s incoming stamp.",
      "Sort all four pairs and verify that each send still appears before its matching receipt."
    ],
    "labPlan": [
      "Make a card for each of the four events and write its timestamp on the front and process on the back.",
      "Shuffle the cards. Sort by timestamp alone and count how many pairs still need a tie-breaker.",
      "Apply the A-before-B convention. Shuffle and repeat to verify the same four-row report.",
      "Reverse only the tie-breaker. Confirm that B’s receipt now precedes A’s second job in the report but still follows A’s first send.",
      "Add a reply from B immediately after receipt. Calculate its stamp and the receive stamp at A if A is still at 4."
    ],
    "memoryLadder": [
      "Why can two processes produce stamp 3?",
      "Which field resolves the tie in this report?",
      "What is the smallest legal receive stamp for a message stamped 3?",
      "What relationship would a reversed message edge violate?",
      "Why is sorting a complete batch easier than deciding which live message can be released next?"
    ],
    "checks": [
      {
        "q": "A third process C at 7 receives a message stamped 4. Under this rule, where does the receipt belong?",
        "answer": 2,
        "explanation": "The local predecessor already has stamp 7, so the next stamp must exceed it.",
        "options": [
          "(4, C)",
          "(5, C)",
          "(8, C)"
        ],
        "optionExplanations": [
          "The incoming value labels the send.",
          "Adding one to the message alone would move C’s clock backward.",
          "The larger predecessor is 7, giving 8."
        ]
      },
      {
        "q": "Two completed reports contain the same pairs. One sorts (6, B) before (6, A). Which finding follows?",
        "answer": 0,
        "explanation": "The specified convention chooses A before B when the numeric fields match.",
        "options": [
          "That report violated the agreed tie-breaker",
          "B must have sent a message to A",
          "The jobs ran at identical physical times"
        ],
        "optionExplanations": [
          "Checking the secondary sort field explains the difference.",
          "An ordering edge would require different logical stamps.",
          "The counters record logical progress, independent of physical time."
        ]
      }
    ],
    "sources": [
      [
        "Leslie Lamport · Time, Clocks, and the Ordering of Events in a Distributed System, total ordering",
        "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      ]
    ]
  },
  "advanced-v06-raft-leader-election": {
    "question": "Four Raft servers split their votes evenly. How can a new round produce a leader without changing membership?",
    "objectives": [
      "Trace role and term changes across a split election.",
      "Explain how staggered timeouts create an opportunity for a majority."
    ],
    "prerequisite": "Count a strict majority and recognize that a voter supports at most one candidate in each term.",
    "explanation": "A Raft follower that goes long enough without the expected leader contact can start an election. It increments its term, becomes a candidate, votes for itself and requests votes. This example uses four servers with equally up-to-date logs and no membership changes.\n\nIf two candidates start together, each can collect two votes and both can fall short of three. A candidate that times out without a winner can begin another election in a higher term. The votes in the new round are counted afresh.\n\nChoosing new randomized election timeouts makes repeated simultaneous starts less likely. A candidate with a head start may collect enough replies before another server starts a competing election. The timing gives it a chance to win. It still needs the majority.",
    "why": "A cluster can experience a brief pause with all machines available because the order of election messages matters.",
    "example": "In term 8, A and B vote for A while C and D vote for C. With no winner, suppose A’s next timeout expires at 180 ms and every other server would wait until at least 250 ms. A starts term 9. B and D receive the request and return grants by 215 ms. Including its own vote, A has three and becomes leader. D’s earlier vote for C was in term 8.",
    "misconception": "A server may support a different candidate in a later term. The single-vote restriction applies separately to each term.",
    "reasoningSteps": [
      "Mark the two pairs of term-8 votes and compare both counts with three.",
      "Measure the 70 ms window between A’s timeout and the earliest other timeout.",
      "Count A, B and D in term 9 and verify that their votes arrive within that window."
    ],
    "labPlan": [
      "Draw a separate election timeline for A, B, C and D. Start with the split term-8 tally.",
      "Place A’s new request at 180 ms and the two affirmative replies by 215 ms. Mark when leadership is established.",
      "Change the example so only B’s reply has reached A by 250 ms. Decide whether A can announce a win at that point.",
      "Suppose C has received nothing and starts as a competing candidate in term 9. Let D vote for C instead. Tally both sides again.",
      "Draw one more round with C timing out first. Specify two distinct peers whose grants would give C a majority in term 10."
    ],
    "memoryLadder": [
      "Why are two votes insufficient among four members?",
      "What changes when a candidate starts a new round?",
      "Why can D change its vote between terms 8 and 9?",
      "What matters about the gap between 180 and 250 ms?",
      "How could slow replies defeat the benefit of staggered timeouts?"
    ],
    "checks": [
      {
        "q": "A begins at 180 ms with its own vote. B replies at 195 ms and D at 232 ms. Both grant votes in the same term. When can A first count a majority?",
        "answer": 1,
        "explanation": "With four members, A needs two peer grants in addition to its own.",
        "options": [
          "180 ms",
          "232 ms",
          "195 ms"
        ],
        "optionExplanations": [
          "Beginning the round supplies only A’s own vote.",
          "D’s reply brings the total to three.",
          "B’s reply brings the total to two."
        ]
      },
      {
        "q": "A and C start simultaneously again and each receives two total votes. Which outcome is consistent with Raft?",
        "answer": 2,
        "explanation": "No candidate has a majority, so a later timeout can trigger a fresh election.",
        "options": [
          "The alphabetically first candidate wins",
          "Combine the two terms’ votes for A",
          "Start a later election after a timeout"
        ],
        "optionExplanations": [
          "Server names do not break a tied election.",
          "Earlier terms cannot supply votes for this one.",
          "A fresh term and new timeout choices give the cluster another chance."
        ]
      }
    ],
    "sources": [
      [
        "Ongaro and Ousterhout · In Search of an Understandable Consensus Algorithm, §5.2",
        "https://raft.github.io/raft.pdf"
      ]
    ]
  },
  "lab-parallel-thinking": {
    "question": "A map export has three independent layers. Will a third worker make the map arrive sooner?",
    "objectives": [
      "Build a dependency graph that separates shared preparation, parallel work and the final join.",
      "Compare two worker assignments against the longest dependency chain."
    ],
    "prerequisite": "Add durations and identify which tasks need another task’s output.",
    "explanation": "A map exporter first reads a common coordinate grid. Once the grid is available, workers can render roads, labels and terrain into separate layers. None of the three needs another layer’s output, so those tasks can overlap.\n\nThe compositor needs every finished layer. This point is a join, where the last arrival determines when the next operation can start. With enough workers, the longest chain of required tasks sets a lower bound on elapsed time.\n\nReal parallel jobs may also spend time moving data to the compositor. Model those transfers explicitly. In the first comparison assume shared access to the finished layers, identical workers, no scheduling cost and no way to split a layer across workers.",
    "why": "Knowing which dependency limits the export can save the cost of adding a worker that spends most of the job waiting.",
    "example": "Reading takes 2 s. Terrain takes 7 s, roads 4 s and labels 3 s. Combining takes 2 s. Serial time is 18 s. With two workers, one renders terrain while the other does roads then labels. Both finish at second 9, and the map finishes at 11 s. A third worker still leaves the 2 + 7 + 2 = 11 s chain intact.",
    "misconception": "The amount of independent work alone cannot predict elapsed time. Its distribution among the workers also matters.",
    "reasoningSteps": [
      "Connect the read to all three layer tasks and connect all three to the compositor.",
      "Compare the 7 s terrain task with the combined 7 s of roads and labels.",
      "Add the shared read and final join once each to the slower worker’s time."
    ],
    "labPlan": [
      "Draw five task boxes with an arrow from each prerequisite to the task that consumes it.",
      "Try assigning terrain and labels to one worker and roads to the other. Verify a 14 s finish.",
      "Return to the balanced two-worker schedule. Identify the longest dependency chain without using the worker assignments.",
      "Require a single 1 s transfer per layer after all rendering finishes. Assume transfers run one after another before composition.",
      "Check that the balanced schedule now takes 14 s. Discuss what would change if a finished layer could transfer while terrain was still rendering."
    ],
    "memoryLadder": [
      "Why must reading precede all three renders?",
      "Which operation waits for every layer?",
      "How much work is on the longest path before transfers?",
      "Why does splitting roads and labels across separate workers save no time here?",
      "What modification to the terrain task could make a third worker useful?"
    ],
    "checks": [
      {
        "q": "Terrain now takes 5 s. Roads and labels still take 4 s and 3 s. With free transfers, what is the three-worker finish time?",
        "answer": 0,
        "explanation": "Three workers render concurrently, leaving the 5 s task on the longest path.",
        "options": [
          "9 s",
          "11 s",
          "5 s"
        ],
        "optionExplanations": [
          "The read, longest render and combination take 2 + 5 + 2 s.",
          "That is the balanced two-worker time when roads and labels run together on one worker.",
          "Five seconds covers rendering only."
        ]
      },
      {
        "q": "Only two workers are available in the original job. Which split reaches the 11 s lower bound?",
        "answer": 2,
        "explanation": "Both workers must finish seven seconds of work after the common read.",
        "options": [
          "Terrain and roads together",
          "Terrain and labels together",
          "Terrain alone, roads and labels together"
        ],
        "optionExplanations": [
          "The 11 s assigned to one worker excludes the read and combination.",
          "Seven plus three leaves a 10 s rendering stage.",
          "The two rendering loads both total 7 s."
        ]
      }
    ],
    "sources": [
      [
        "Lawrence Livermore National Laboratory · Introduction to Parallel Computing, partitioning and synchronization",
        "https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial"
      ]
    ]
  },
  "advanced-atomics": {
    "question": "Two desks draw from a ticket counter that reads 40. How can they issue different numbers at the same time?",
    "objectives": [
      "Trace the return value and stored value of an atomic fetch-and-add.",
      "Identify a lost update when an atomic read and an atomic write are separate steps."
    ],
    "prerequisite": "Read a shared counter and add one to its previous value.",
    "explanation": "A ticket dispenser stores the next unused number. With an atomic counter in C++, two desks can safely perform individual loads and stores, yet a sequence of those operations can still go wrong. Both loads can happen before either store.\n\nAn atomic fetch_add(1) combines reading the counter and increasing it into one read-modify-write operation. The caller receives the previous value. Other increments of that counter take effect in an order that gives each call a different previous value, assuming no reset or overflow.\n\nThat single operation reserves a number. Printing, collecting payment and recording the customer’s name are separate actions. The order of printed slips can differ from the order in which numbers were allocated.",
    "why": "An apparently reasonable final counter can hide a duplicate customer number if the program divides one reservation into separate operations.",
    "example": "Starting at 40, A loads 40 and B loads 40. Each then stores 41 and hands out 40. With two fetch_add(1) calls instead, one desk gets 40 and leaves 41. The other gets 41 and leaves 42. The caller that receives 40 may still print later.",
    "misconception": "An atomic load followed by an atomic store protects each access individually. A different desk can still act between those two operations.",
    "reasoningSteps": [
      "Trace the two separate loads before either desk writes.",
      "Keep a column for the value handed to each customer and another for the next unused number.",
      "Replace each pair of operations with one fetch-and-add and compare the possible tickets."
    ],
    "labPlan": [
      "Write four cards for A-load, A-store, B-load and B-store. Every store writes the value its desk read plus one.",
      "Arrange the cards so both desks issue 40. Note the final value 41.",
      "Reorder the cards so A completes both steps before B starts. Verify tickets 40 and 41.",
      "Replace each desk’s two cards with one atomic fetch_add(1) card. Try both orders and check the two final counter readings.",
      "Let A reserve 40 and stop before printing. Have B reserve and print 41. State which guarantee still holds and which part of the workflow needs recovery."
    ],
    "memoryLadder": [
      "What does the counter represent before any desk calls it?",
      "Which value does fetch_add return?",
      "How can two separately atomic operations still lose an update?",
      "What is the counter after four reservations beginning at 40?",
      "Why could the first printed ticket be 41 even with correct allocation?"
    ],
    "checks": [
      {
        "q": "A counter holds 70. One call to fetch_add(3) reserves a group. Which result follows?",
        "answer": 1,
        "explanation": "The operation returns the old value and adds three to the counter.",
        "options": [
          "Returns 73 and stores 73",
          "Returns 70 and stores 73",
          "Returns 70 and stores 71"
        ],
        "optionExplanations": [
          "The returned value precedes the addition.",
          "The reserved group can use 70, 71 and 72.",
          "The argument requests an increment of three."
        ]
      },
      {
        "q": "Two callers share only a counter starting at 12 and each calls fetch_add(1) once. Which outcome is possible?",
        "answer": 0,
        "explanation": "The allocation order can differ from the order in which the callers complete other work.",
        "options": [
          "B gets 12, A gets 13 and A prints first",
          "Both get 12 and the counter ends at 14",
          "A gets 12, B gets 14 and the counter ends at 15"
        ],
        "optionExplanations": [
          "Printing can occur after another desk reserves its number.",
          "Two increments see different previous values.",
          "Two unit increments leave the counter at 14."
        ]
      }
    ],
    "sources": [
      [
        "C++ working draft · Atomic operations on integral types",
        "https://eel.is/c++draft/atomics.types.int"
      ],
      [
        "cppreference · std::atomic::fetch_add",
        "https://en.cppreference.com/cpp/atomic/atomic/fetch_add"
      ]
    ]
  },
  "advanced-v05-checkpoint-restart": {
    "question": "Would saving a simulation twice as often have shortened a run interrupted after step 73?",
    "objectives": [
      "Reconstruct a simulation timeline from its last completed checkpoint.",
      "Compare time spent writing checkpoints with time spent repeating lost work."
    ],
    "prerequisite": "Count multiples of a fixed interval and distinguish completed simulation steps from elapsed minutes.",
    "explanation": "A checkpoint saves enough state to continue a computation later. For this simulation the state includes the latest completed step, the values used to start the next step and any information needed to reproduce future inputs. A picture of the output alone may omit essential state.\n\nAn interruption discards progress after the last complete, usable checkpoint. Count how many steps need repeating and add the time to read the saved state. Keep checkpoint writing time separate from simulation time so you can see what each policy costs.\n\nCompare the policies on the same assumed failure. Here each step costs one minute, a completed checkpoint costs two minutes and restoring takes one minute. The job ends at step 100 without a final checkpoint. A real choice also depends on how often failures occur and where they land.",
    "why": "Frequent saves can shorten recovery while increasing the total time required to finish a job.",
    "example": "The interruption comes just after step 73. Saving every 20 steps produces checkpoints at 20, 40, 60 and 80 over the completed run. Thirteen steps must be repeated. Total time is 100 + 13 + 8 + 1 = 122 minutes. Saving every 10 steps gives nine writes and only three repeated steps. Its time is 100 + 3 + 18 + 1 = 122 minutes too.",
    "misconception": "The usable restart point is the last completed save. Step 73 being complete in memory gives no guarantee that its state survived the interruption.",
    "reasoningSteps": [
      "Find the highest completed checkpoint below step 73 for each interval.",
      "Subtract each saved step from 73 to obtain the repeated work.",
      "Add every checkpoint write across the whole run, the single restore and all executed steps."
    ],
    "labPlan": [
      "Draw the 100-step timeline and mark the saves for intervals of 20 and 10. Leave the final step unmarked.",
      "Identify the saved step and the first step to execute after restarting each policy.",
      "Move the interruption to just after step 68. Calculate the repeated work under both policies.",
      "Check that both restart from 60. The longer interval takes 117 minutes and the shorter takes 127 minutes.",
      "Return to the failure at 73 and reduce each write to one minute. Verify totals of 118 and 113 minutes, then explain why the preferred interval changed."
    ],
    "memoryLadder": [
      "Which state must be present to begin the next simulation step?",
      "Why does the 20-step policy have four writes?",
      "What is lost at step 73 under the shorter interval?",
      "How can less repeated computation produce the same finish time?",
      "What information about actual interruptions would improve this scheduling choice?"
    ],
    "checks": [
      {
        "q": "With 20-step saves, the job stops just after step 87. What is the first step it needs to run again?",
        "answer": 2,
        "explanation": "The checkpoint at step 80 contains the state after that step.",
        "options": [
          "80",
          "88",
          "81"
        ],
        "optionExplanations": [
          "The work through step 80 is already in the saved state.",
          "Resuming at 88 would require the lost state through 87.",
          "Step 81 is the first operation beyond the usable checkpoint."
        ]
      },
      {
        "q": "No failure occurs. With two-minute writes, how much time does the 10-step policy add compared with the 20-step policy?",
        "answer": 1,
        "explanation": "There are nine writes instead of four and no restore under either policy.",
        "options": [
          "5 minutes",
          "10 minutes",
          "18 minutes"
        ],
        "optionExplanations": [
          "Five is the difference in write counts.",
          "Five extra writes cost two minutes each.",
          "Eighteen minutes is the total write cost of the shorter interval alone."
        ]
      }
    ],
    "sources": [
      [
        "National Energy Research Scientific Computing Center · Checkpoint and restart overview",
        "https://docs.nersc.gov/development/checkpoint-restart/"
      ]
    ]
  },
  "advanced-v07-lab-compare-page-and-tlb-behavior": {
    "question": "How can six reads from three pages cause six translation misses without a single page fault?",
    "objectives": [
      "Convert byte offsets to page numbers and simulate a two-entry translation cache.",
      "Distinguish a missing translation from a page that is absent from memory."
    ],
    "prerequisite": "Divide whole numbers and keep the quotient rounded down.",
    "explanation": "A virtual address identifies a page and a position within that page. With 4,096-byte pages, addresses 0 through 4,095 belong to page 0. The next page starts at 4,096. Different bytes on one page can use the same address translation.\n\nA translation lookaside buffer, or TLB, caches recent virtual-to-physical page mappings. On a miss, the processor in this model consults the page table. Every page in this exercise is already resident with a valid mapping, so the lookup can succeed without a page fault.\n\nOur TLB starts empty, holds two mappings and evicts the least recently used one when full. Every hit refreshes that mapping’s position. The order of page visits can therefore change the number of misses even when the program reads the same bytes.",
    "why": "A workload can spend time looking up address translations with plenty of physical memory still available.",
    "example": "Read offsets 0, 4096, 8192, 8, 4104 and 8200. The page sequence is 0, 1, 2, 0, 1, 2. Each new page after the first two evicts the one needed next, so all six accesses miss. Group the same reads by page as 0, 0, 1, 1, 2, 2 and only three miss. All translations in both runs are valid.",
    "misconception": "A TLB miss describes what is absent from the translation cache. It gives no direct count of reads from storage.",
    "reasoningSteps": [
      "Divide each byte offset by 4,096 and keep the whole page number.",
      "Maintain a two-item list from least to most recently used, moving a page to the end on a hit.",
      "Compare the cyclic and grouped traces while keeping the six original offsets unchanged."
    ],
    "labPlan": [
      "Make a table with one row per offset and two columns for the cached pages after each read.",
      "Trace the original six reads. Check that the cache holds pages 1 and 2 immediately after the third read.",
      "Increase capacity to three and replay the same order. Mark the initial three misses and the three hits.",
      "Restore two entries and try pages 0, 1, 0, 2, 0. Use the third access to refresh page 0.",
      "Verify that page 1 leaves when page 2 enters and the final access hits. Explain why the result would differ if a hit never refreshed the list."
    ],
    "memoryLadder": [
      "Which page contains offset 4,095?",
      "What mapping is shared by offsets 4,096 and 4,104?",
      "Why does the second access to page 0 miss in the original trace?",
      "What does a successful page-table lookup establish here?",
      "How would you distinguish translation-cache misses from page faults in a performance report?"
    ],
    "checks": [
      {
        "q": "An empty two-entry TLB sees byte offsets 0, 32, 4096 and 64. How many translations miss?",
        "answer": 0,
        "explanation": "The page sequence is 0, 0, 1, 0, which fits in the two entries.",
        "options": [
          "Two",
          "Three",
          "Four"
        ],
        "optionExplanations": [
          "Only the first reference to each distinct page misses.",
          "The last access still finds page 0 present.",
          "Four distinct byte offsets require only two page mappings."
        ]
      },
      {
        "q": "A full two-entry TLB contains 4 and 7, with 4 least recently used. The next pages are 4 and then 9. What remains?",
        "answer": 2,
        "explanation": "The hit on page 4 makes page 7 the next eviction candidate.",
        "options": [
          "7 and 9",
          "4 and 7",
          "4 and 9"
        ],
        "optionExplanations": [
          "This would discard the mapping just refreshed.",
          "Page 9 must enter after its miss.",
          "Refreshing 4 leaves 7 to be replaced by 9."
        ]
      }
    ],
    "sources": [
      [
        "Arpaci-Dusseau and Arpaci-Dusseau · Paging and Translation Lookaside Buffers",
        "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf"
      ]
    ]
  },
  "leadership-v08-evidence-lab-incident-coordination": {
    "question": "A transit app shows stale times on six routes. Three teams have each reported progress. Which routes can the incident commander mark as verified?",
    "objectives": [
      "Combine overlapping progress reports without counting a route twice.",
      "Separate the person coordinating the incident from the people restoring and verifying service."
    ],
    "prerequisite": "Compare lists of route numbers and distinguish a completed repair from a successful user check.",
    "explanation": "A coordinated response gives one person responsibility for the overall objective. The incident commander sets the recovery criterion and keeps a shared view of progress. The operations lead directs the technical work. A communications lead passes confirmed information to people outside that work.\n\nIn this exercise a transit route counts as recovered when the app displays the current feed and two consecutive refreshes agree with the source. An engineer restarting a feed can move the route into verification. The team still needs a recorded check before it counts the route as recovered.\n\nUse one row per affected route, with the owner, most recent evidence and next check. Different teams can report success on the same route. A shared list prevents the coordinator from adding overlapping reports or mistaking a repair for a verified result.",
    "why": "Closing an incident from a sum of team reports can leave riders on an overlooked route looking at yesterday’s schedule.",
    "example": "Routes 1 through 6 are affected. Team North verifies 1, 2 and 3. Team South verifies 3 and 4. The feed team restarts 5 and 6 without checking the app. Four distinct routes have passed, because both first teams checked route 3. The commander assigns the two outstanding checks through operations and gives communications the four-of-six result.",
    "misconception": "The feed restart is useful progress. It provides evidence of a completed action, while the app refreshes establish the rider-facing outcome.",
    "reasoningSteps": [
      "List the six affected routes once and attach every team report to its route.",
      "Merge the duplicate checks for route 3 and label 5 and 6 as awaiting verification.",
      "Name the person responsible for obtaining the missing checks and the person who will communicate the confirmed count."
    ],
    "labPlan": [
      "Read the roles in the linked incident-response chapter. Map commander, operations and communications to the decisions in the transit case.",
      "Create six rows and attach a team name to every verified route. Mark the overlap at route 3.",
      "Simulate route 5 passing both refreshes. Let route 6 pass only the first. Count how many routes are now verified.",
      "Have the operations lead request a second refresh for route 6 and report its timestamp and result to the shared record.",
      "Draft a commander’s summary if that refresh is stale. Include the five verified routes, remaining owner and next check."
    ],
    "memoryLadder": [
      "Who maintains the view across all six routes?",
      "What does the feed team’s restart prove?",
      "Which route appears in two verified lists?",
      "What makes a route eligible for the recovered count in this exercise?",
      "How could a stale second refresh change the next operational assignment?"
    ],
    "checks": [
      {
        "q": "North checks 1, 2, 3 and 5. South checks 3, 4 and 5. Each named route passes. How many routes have verified recovery?",
        "answer": 1,
        "explanation": "Both teams report 3 and 5, so seven reports represent five distinct routes.",
        "options": [
          "Seven",
          "Five",
          "Six"
        ],
        "optionExplanations": [
          "Repeated checks do not create additional routes.",
          "The union is 1 through 5.",
          "No passing report covers route 6."
        ]
      },
      {
        "q": "A specialist starts repairing route 6. Which assignment best preserves coordination?",
        "answer": 2,
        "explanation": "The commander maintains the full picture as operations directs the repair.",
        "options": [
          "Have each specialist decide independently when to close the incident",
          "Have the communications lead direct the technical repair",
          "Keep operations responsible for the repair and report its verified result to the commander"
        ],
        "optionExplanations": [
          "One specialist’s local result may miss other routes.",
          "Technical direction would compete with the communications role.",
          "The repair has a technical owner and its result reaches the overall coordinator."
        ]
      }
    ],
    "sources": [
      [
        "Google Site Reliability Workbook · Incident Response, roles and coordination",
        "https://sre.google/workbook/incident-response/"
      ],
      [
        "Google Site Reliability Engineering · Managing Incidents, living state document",
        "https://sre.google/sre-book/managing-incidents/"
      ]
    ]
  },
  "leadership-v08-evidence-lab-incident-communication": {
    "question": "Two outage updates give different times for the same disruption. Which times should customers see?",
    "objectives": [
      "Audit a status message against the source and timestamp of each observation.",
      "Distinguish confirmed impact, detection, recovery and publication times."
    ],
    "prerequisite": "Read a timeline in UTC and calculate differences in minutes.",
    "explanation": "An incident has several clocks. A customer may encounter a problem before monitoring raises an alert, and the communications lead may publish a notice later still. Labeling each event helps readers understand what a time actually measures.\n\nA communications lead can use a shared incident record to keep public notices and internal support replies consistent. For a public update, report the observed customer effect, give times with a common zone and qualify a boundary if the team has only samples. An internal note can also name the source for each observation.\n\nIf evidence changes, correct the earlier statement explicitly. A promised update is a commitment to communicate at a particular time. A restoration estimate requires its own supporting evidence.",
    "why": "Customers deciding whether to resubmit a form need to know which submissions may have been affected, even when the first notice appeared much later.",
    "example": "A sample upload succeeds at 13:57 UTC and the first recorded failure occurs at 14:02. Monitoring alerts at 14:06 and the first public notice appears at 14:12. At 14:19 a test succeeds. Report that failures were observed from 14:02 and a test succeeded at 14:19. The 17 minutes between those observations cannot establish the precise duration for every user.",
    "misconception": "Subtracting the publication time from the successful test gives seven minutes. That measures time since the public notice, leaving earlier evidence out of the account.",
    "reasoningSteps": [
      "Sort the observations by when the upload tests ran, keeping alert and publication times in separate rows.",
      "Mark the last success before the problem and the first recorded failure.",
      "Write a public statement whose certainty matches the tests and an internal record identifying the sources."
    ],
    "labPlan": [
      "Read the communications role in the SRE workbook. Choose who will reconcile conflicting times before the next update.",
      "Create a four-column ledger for time, event type, source and the claim each event supports.",
      "Compute the delay from the first recorded failure to the alert and to the public notice. Check four and ten minutes respectively.",
      "A support trace now confirms a failed upload at 14:00 UTC. Correct the observed start and recalculate the delay to publication.",
      "Draft a correction that acknowledges the earlier failure and promises another update at 14:30 without asserting that every customer has recovered."
    ],
    "memoryLadder": [
      "What does the 13:57 success establish?",
      "Why is the alert time different from the first recorded failure?",
      "What interval does 14:12 to 14:19 measure?",
      "How does an earlier support trace change a public timeline?",
      "What further evidence would justify a broad recovery statement?"
    ],
    "checks": [
      {
        "q": "The new trace confirms failure at 14:00 UTC. The notice went out at 14:12. How much time elapsed before publication?",
        "answer": 2,
        "explanation": "The new observation changes the starting point used to measure notification delay.",
        "options": [
          "Six minutes",
          "Ten minutes",
          "Twelve minutes"
        ],
        "optionExplanations": [
          "Six minutes separates the alert from publication.",
          "Ten used the earlier record at 14:02.",
          "The revised interval runs from 14:00 through 14:12."
        ]
      },
      {
        "q": "At 14:25, two regions have improved while one still reports failures. Which message is supported?",
        "answer": 0,
        "explanation": "Mixed results call for a scoped status report and a clear next communication time.",
        "options": [
          "Tests have improved in some regions. One region still reports failures. Our next update is at 14:30 UTC.",
          "All customers recovered at 14:19 UTC.",
          "The remaining region will recover at 14:30 UTC."
        ],
        "optionExplanations": [
          "The statement separates current evidence from the next communication commitment.",
          "One successful test cannot establish universal recovery.",
          "A communication deadline supplies no technical forecast."
        ]
      }
    ],
    "sources": [
      [
        "Google Site Reliability Workbook · Incident Response, communications lead",
        "https://sre.google/workbook/incident-response/"
      ],
      [
        "Google Site Reliability Engineering · Managing Incidents, communications and incident records",
        "https://sre.google/sre-book/managing-incidents/"
      ]
    ]
  },
  "leadership-v08-deep-dive-blameless-postmortem": {
    "question": "A release passed its preview but blanked 18 signs. What would a blameless review investigate?",
    "objectives": [
      "Reconstruct a decision using the evidence available at the time.",
      "Turn a contributing condition into an owned preventive action with a test."
    ],
    "prerequisite": "Compare a preview with a deployed result and calculate a fraction of affected devices.",
    "explanation": "A blameless postmortem documents what happened and examines why the actions made sense to the people involved at the time. It records consequential decisions openly. The review also asks which safeguards, signals or constraints shaped those decisions.\n\nSeparate observations from explanations. A preview result can show what the operator saw. An inventory can identify a pattern among affected devices. A controlled reproduction can then test whether the suspected difference actually changes the outcome.\n\nA useful follow-up addresses a condition that made the failure possible and gives someone responsibility for checking the improvement. A repeatable test is stronger evidence than a general request for everyone to take more care.",
    "why": "An operator can follow every documented step and still miss a device type that the preview never represented.",
    "example": "A station displays a new timetable on 60 signs. All 42 landscape signs work and 18 portrait signs go blank. The preview covered landscape only. A test reproduces the blank screen on a portrait unit with the same timetable. The review records 18/60 = 30% impact and asks the display team to add a portrait preview that catches this file before the next rollout.",
    "misconception": "A strong pattern by orientation gives the team a lead to investigate. It does not establish that a particular line of code or an individual caused the failure.",
    "reasoningSteps": [
      "Reconstruct the approval decision from the preview that was available before release.",
      "Group the 60 signs by orientation and compare the effects across both groups.",
      "Use the failing timetable as a test fixture and assign an owner to extend preview coverage."
    ],
    "labPlan": [
      "Write a three-event timeline for preview, release and the first blank display. Avoid adding motives to any observation.",
      "Calculate the affected share of all signs and the affected share of portrait signs separately.",
      "List one explanation besides orientation, such as different software versions on portrait units. Design a comparison that holds the version fixed.",
      "Rewrite “the operator forgot portrait signs” as an observation about the available preview and an open question about the approval process.",
      "Define a closure check in which the old file reproduces the problem in preview and a corrected file renders legibly in both orientations."
    ],
    "memoryLadder": [
      "What evidence did the operator have at approval time?",
      "Why is the overall impact 30% while portrait impact is 100%?",
      "Which extra variable could complicate an orientation comparison?",
      "How can the review describe the release decision without guessing intent?",
      "What evidence would allow the display team to close the preview action?"
    ],
    "checks": [
      {
        "q": "Which finding is supported before any reproduction test runs?",
        "answer": 1,
        "explanation": "The observed pattern and the documented coverage are facts that can guide further investigation.",
        "options": [
          "The operator ignored a failed portrait preview",
          "The preview omitted the orientation of all affected signs",
          "Orientation was the only possible cause"
        ],
        "optionExplanations": [
          "No portrait preview existed to ignore.",
          "The preview covered landscape and all affected signs were portrait.",
          "Other differences between the two groups remain possible."
        ]
      },
      {
        "q": "Which action offers the clearest evidence that the preview gap was addressed?",
        "answer": 2,
        "explanation": "A named team can verify both the failure case and a valid display.",
        "options": [
          "Remind everyone to be careful",
          "Treat the incident as closed because the signs are back",
          "Have the display team demonstrate both orientations with failing and corrected files"
        ],
        "optionExplanations": [
          "The reminder creates no new signal at approval time.",
          "Restoration does not exercise the future approval process.",
          "This tests whether the missing condition is now visible and whether a valid file still passes."
        ]
      }
    ],
    "sources": [
      [
        "Google Site Reliability Engineering · Postmortem Culture, Learning from Failure",
        "https://sre.google/sre-book/postmortem-culture/"
      ]
    ]
  },
  "leadership-v08-deep-dive-automation-with-enduring-value": {
    "question": "A team spends 12 minutes preparing each weekly report. When will automating the process save more time than it costs?",
    "objectives": [
      "Distinguish repeated operational effort from work that improves future runs.",
      "Find the break-even point after accounting for maintenance and human review."
    ],
    "prerequisite": "Multiply a task duration by a weekly count and compare cumulative totals in minutes.",
    "explanation": "Site reliability engineers use the term toil for operational work that tends to be repetitive, manual and easy to repeat at larger scale only by spending more staff time. A recurring report can include both routine copying and a judgment call about an unusual result.\n\nAn improvement has enduring value when it changes what future runs require. In this case the team automates gathering and formatting the figures while keeping human review. Include the cost of building and maintaining the tool alongside the time it saves.\n\nCompare the old weekly workload with the new weekly workload. The difference is the recurring saving. Divide the initial build time by that saving to find when the investment breaks even, provided the saving is positive. Check the actual volume and exception rate before relying on the forecast.",
    "why": "An automation project that looks attractive at full volume can consume more staff time than it returns if maintenance grows or demand drops.",
    "example": "The team prepares 15 reports each week at 12 minutes apiece, totaling 180 minutes. Automation takes 600 minutes to build. Each report still needs 2 minutes of review and the tool needs 30 minutes of weekly maintenance. The new total is 15 × 2 + 30 = 60 minutes per week. Saving 120 minutes per week recovers 600 minutes in five weeks. After six weeks the net saving is 120 minutes.",
    "misconception": "Calling the process automatic does not remove the time spent reviewing exceptional results or maintaining the software.",
    "reasoningSteps": [
      "Separate the repeated formatting from the review that still requires judgment.",
      "Compute both weekly costs for the same 15 reports and subtract the ongoing maintenance once.",
      "Compare cumulative savings after five and six weeks with the one-time build effort."
    ],
    "labPlan": [
      "Make a weekly ledger with columns for manual time, review time, maintenance and cumulative net saving. Begin at −600 minutes.",
      "Fill in six weeks at the original demand. Confirm that the balance first becomes positive in week six.",
      "Reduce volume to nine reports a week and keep the same maintenance burden. Compute the new weekly saving.",
      "Check the ten-week break-even point from 108 manual minutes minus 48 ongoing minutes.",
      "Try three reports a week. Explain the zero recurring saving and identify a non-time benefit you would need to measure before recommending the project."
    ],
    "memoryLadder": [
      "Which part of this reporting workflow resembles toil?",
      "What changes for each future report after the tool is built?",
      "Why is maintenance subtracted once each week?",
      "What is the difference between breaking even and having a positive net saving?",
      "How would you detect an increase in review time caused by frequent exceptions?"
    ],
    "checks": [
      {
        "q": "Review rises to 4 minutes per report. With 15 reports and 30 maintenance minutes, how much staff time is saved each week?",
        "answer": 0,
        "explanation": "The recurring workload becomes 60 minutes of review plus 30 minutes of maintenance.",
        "options": [
          "90 minutes",
          "120 minutes",
          "150 minutes"
        ],
        "optionExplanations": [
          "Subtract 90 minutes of new work from the former 180.",
          "This would ignore the maintenance cost at the new review rate.",
          "This counts only the 30 minutes of maintenance as ongoing work."
        ]
      },
      {
        "q": "At the original savings rate the tool will be used for just four weeks. What is the net time result including the build?",
        "answer": 1,
        "explanation": "Four weeks recover 480 of the 600 minutes invested.",
        "options": [
          "120 minutes saved",
          "120 minutes of extra effort",
          "480 minutes saved overall"
        ],
        "optionExplanations": [
          "The balance has yet to cross zero by week four.",
          "The unrecovered build effort is 600 − 480 minutes.",
          "That is the recurring saving before paying for the tool."
        ]
      }
    ],
    "sources": [
      [
        "Google Site Reliability Engineering · Eliminating Toil, work of enduring value",
        "https://sre.google/sre-book/eliminating-toil/"
      ]
    ]
  }
};
window.LearnVideos = {
  "cloud-linux-processes": {
    "youtubeId": "lP7xoqkqDZQ",
    "title": "Linux Sysadmin Basics -- 6.1 Process Signals",
    "channel": "tutoriaLinux",
    "why": "What evidence beyond exit status 143 would tell you whether the export finished before the process stopped?"
  },
  "cloud-dns-resolution": {
    "youtubeId": "mpQZVYPuDGU",
    "title": "How a DNS Server (Domain Name System) works.",
    "channel": "PowerCert Animated Videos",
    "why": "Trace a lookup from each student and mark where a cached address could end the search early."
  },
  "math-derivatives": {
    "youtubeId": "9vKqVkMQHKk",
    "title": "The paradox of the derivative | Chapter 2, Essence of calculus",
    "channel": "3Blue1Brown",
    "why": "Sketch the line through two position readings and predict how its slope changes as the second reading moves closer to the first."
  },
  "math-integral": {
    "youtubeId": "rfG8ce4nNh0",
    "title": "Integration and the fundamental theorem of calculus | Chapter 8, Essence of calculus",
    "channel": "3Blue1Brown",
    "why": "Shade the two regions of the pump’s flow graph and label each with its signed contribution to the tank."
  },
  "math-matrices": {
    "youtubeId": "kYB8IZa5AuE",
    "title": "Linear transformations and matrices | Chapter 3, Essence of linear algebra",
    "channel": "3Blue1Brown",
    "why": "Track the horizontal unit vector through a stretch and a quarter turn in both orders. Where does it land each time?"
  },
  "math-dot-product": {
    "youtubeId": "LyGKycYT2v0",
    "title": "Dot products and duality | Chapter 9, Essence of linear algebra",
    "channel": "3Blue1Brown",
    "why": "Why would doubling the lane direction vector change the dot product even though the robot traveled the same distance?"
  },
  "software-sql-joins": {
    "youtubeId": "2HVMiPPuPIM",
    "title": "SQL Joins Tutorial for Beginners - Inner Join, Left Join, Right Join, Full Outer Join",
    "channel": "Joey Blue",
    "why": "Sketch Ada’s two matches and Cam’s missing match, then predict what happens to each when you switch from an inner join to a left join."
  },
  "physics-kirchhoff": {
    "youtubeId": "Bt6V7D5av9A",
    "title": "Kirchhoff's voltage law | Circuit analysis | Electrical engineering | Khan Academy",
    "channel": "Khan Academy",
    "why": "Trace one loop through the shared resistor and the 3 Ω branch, marking each voltage rise and drop."
  },
  "cloud-k8s-deployments": {
    "youtubeId": "V0n-QEvqrdI",
    "title": "Kubernetes Tutorial For Beginners | What is a Kubernetes Deployment | Deployments vs ReplicaSets",
    "channel": "DevOps Topics",
    "why": "Draw the old and new ReplicaSets and circle the Pod whose readiness would let the rollout advance."
  },
  "physics-newton": {
    "youtubeId": "EwGGh1dC3kQ",
    "title": "Newton's second law | Physics | Khan Academy",
    "channel": "Khan Academy",
    "why": "How would the cart’s acceleration change if you doubled its mass but kept both the push and resistance fixed?"
  },
  "physics-torque": {
    "youtubeId": "TQQXpFhACSU",
    "title": "Torque | Physics | Khan Academy",
    "channel": "Khan Academy",
    "why": "Draw the shortest distance from the hinge to each force’s line of action and compare the two lever arms."
  },
  "software-idempotency": {
    "youtubeId": "6TkTtqTu1zw",
    "title": "Idempotency in API : The Key Concept for Backend Engineers | System Design",
    "channel": "InvolveInInnovation",
    "why": "If the server saves the first change but the reply gets lost, which quantity update could you safely repeat?"
  },
  "cloud-observability-signals": {
    "youtubeId": "hLvwoow3XTk",
    "channel": "IBM Technology",
    "title": "OpenTelemetry: Simplifying Hybrid Cloud Monitoring",
    "why": "Which telemetry signal would you use to find overlapping work inside one slow checkout?"
  },
  "software-queue": {
    "youtubeId": "ypJwoz_SXTo",
    "title": "WHAT IS QUEUE? | Queue Data Structures | DSA Course | GeeksforGeeks",
    "channel": "GeeksforGeeks",
    "why": "Write down the order in which the workers take jobs, then compare it with the order in which they finish."
  },
  "software-transactions": {
    "youtubeId": "AcqtAEzuoj0",
    "title": "Database Transactions (ACID)",
    "channel": "Computer Science Lessons",
    "why": "If the booking insert fails after the seat count drops, what should a customer see once the transaction rolls back?"
  },
  "leadership-incident-command": {
    "youtubeId": "Jma_olvayNY",
    "title": "Leading Cybersecurity Incidents as Incident Commander and Responding to a Cyber Crisis",
    "channel": "Hacker Valley Media",
    "why": "How would you assign the rollback, the recovery check and the next public update so each has a clear owner?"
  },
  "leadership-postmortem": {
    "youtubeId": "qgHWzQ2zcqQ",
    "title": "Postmortem Culture at Google | Ramon Medrano Llamas | Conf42 SRE 2022",
    "channel": "Conf42",
    "why": "Turn the twelve-minute alert delay into one test the team could run during a rehearsal."
  },
  "leadership-error-budget": {
    "youtubeId": "zmhjJmHD8x4",
    "title": "SREcon15 - Error Budgets and Risks",
    "channel": "USENIX",
    "why": "Would you release today if a quarter of the error budget remained and the service was spending it at four times the planned rate?"
  },
  "leadership-v06-queue-growth-under-overload": {
    "youtubeId": "9ZvGq8pdjMg",
    "title": "13 Queuing Theory Explained, arrival rate, service rate, operating xtics, extra employee or machine",
    "channel": "Dr. KOA...",
    "why": "How much of the service’s capacity can go toward clearing the backlog while 80 new jobs arrive each second?"
  },
  "cyber-cia": {
    "youtubeId": "mrMnmxAE6HI",
    "title": "CIA Triad Explained: Confidentiality, Integrity, Availability with Real Examples",
    "channel": "Joseph H.Schuessler",
    "why": "Which part of the CIA triad is at risk when outsiders can read a roster that remains accurate and available?"
  },
  "cyber-authn-authz": {
    "youtubeId": "JvJyp68w1e4",
    "title": "Authentication vs Authorization: Logical Access Controls",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Why can Mira’s sign-in succeed even when her request to edit grades in course B is denied?"
  },
  "cyber-least-privilege": {
    "youtubeId": "BAcPSxoPZjs",
    "title": "What is The Principle of Least Privilege?",
    "channel": "CBT Nuggets",
    "why": "What would you let a reviewer see to compare five days of shipping totals while keeping customer addresses private?"
  },
  "cyber-zero-trust": {
    "youtubeId": "rsp9sS9uOBo",
    "title": "Zero Trust Architecture Explained",
    "channel": "Andrew Hoffman",
    "why": "If Sam switches laptops halfway through a lab session, what evidence would you want before allowing access to the notes?"
  },
  "physics-kinematics": {
    "youtubeId": "GtoamALPOP0",
    "title": "Position vs. time graphs | One-dimensional motion | Physics | Khan Academy",
    "channel": "Khan Academy Physics",
    "why": "Sketch a position graph for a shuttle that turns back at 4 m and mark where its velocity changes sign."
  },
  "physics-power": {
    "youtubeId": "RpbxIG5HTf4",
    "title": "Power | Work and energy | Physics | Khan Academy",
    "channel": "khanacademymedicine",
    "why": "How would you explain to a lift operator why the same 147 J of work can require twice the average power?"
  },
  "math-linear-systems": {
    "youtubeId": "uQhTuRlWMxw",
    "channel": "3Blue1Brown",
    "title": "Inverse matrices, column space and null space | Chapter 7, Essence of linear algebra",
    "why": "If both calibration measurements came from the same distance, how could two different gain and offset pairs give the same reading?"
  },
  "advanced-cache-latency": {
    "youtubeId": "SAk-6gVkio0",
    "title": "How CPU Memory & Caches Work - Computerphile",
    "channel": "Computerphile",
    "why": "How many 2 ns cache lookups could you fit into the extra 80 ns spent waiting on one miss?"
  },
  "advanced-pipeline": {
    "youtubeId": "xP0gdY5nP4I",
    "title": "CPU Pipelining: Processing Multiple Instructions at Once",
    "channel": "Troonics",
    "why": "Draw a five-stage pipeline and mark where the second instruction is when the first one finishes, assuming no stalls."
  },
  "advanced-amdahl": {
    "youtubeId": "2DlRDwHS2oU",
    "title": "L3.21 | Amdahl's law | Overall speedup of system | Amdahl's law example",
    "channel": "Success GATEway",
    "why": "If decoding took no time at all, how many seconds would filtering and exporting still take?"
  },
  "advanced-strong-weak-scaling": {
    "youtubeId": "hOK0IgNf2qI",
    "title": "Scalability of Parallel Systems",
    "channel": "Computing For All",
    "why": "When you go from one worker to four, how many total updates would keep the workload at one million per worker?"
  },
  "advanced-roofline": {
    "youtubeId": "lx1oEGtZNK8",
    "title": "Introduction to the Roofline Model",
    "channel": "NERSC",
    "why": "On a roofline sketch, where would a kernel doing 2 FLOP per byte sit if the two limits meet at 8 FLOP per byte?"
  },
  "advanced-memory-hierarchy": {
    "youtubeId": "AXf_C5qOm8o",
    "title": "Lecture 17. Memory Hierarchy and Caches - Carnegie Mellon - Comp. Arch. 2015 - Onur Mutlu",
    "channel": "Carnegie Mellon Computer Architecture",
    "why": "Starting at the first reading in a 64-byte cache line, how many of its 8-byte readings do you use if you read every eighth one?"
  },
  "advanced-simd": {
    "youtubeId": "u6LBmiKkAm8",
    "title": "Single Instruction Multiple Data (SIMD)",
    "channel": "Paderborn Center for Parallel Computing",
    "why": "Sketch three rows of eight lanes and shade the ones that actually process the 19 readings."
  },
  "advanced-write-back": {
    "youtubeId": "uM8K0Z5usu8",
    "title": "Writing to caches",
    "channel": "CompArchIllinois",
    "why": "How could ten small writes to one counter send fewer bytes than a single write of the whole cache line?"
  },
  "advanced-memory-bandwidth": {
    "youtubeId": "bw7qqyYyIZg",
    "title": "CPU & GPU Memory Bandwidth explained",
    "channel": "Christopher Dobey",
    "why": "How much time could you save on a 64-byte read even with unlimited bandwidth if startup still takes 80 ns and the read now takes 84 ns?"
  },
  "advanced-v05-cache-misses": {
    "youtubeId": "D2N-PLLYTBM",
    "title": "Cache Memory, Placement Policies, Misc cache topics, Computer Architecture Lec 6/16",
    "channel": "Renzym Education",
    "why": "In a four-slot direct-mapped cache, which block could you use instead of block 4 to avoid competing with block 0?"
  },
  "advanced-v07-working-set": {
    "youtubeId": "vYieQy3Zyng",
    "title": "Understanding the Working Set Model in Operating Systems: Memory Management for Beginners",
    "channel": "CodeLucky",
    "why": "Slide a four-reference window across A, B, A, C, C, D, D and mark the first window that contains only two distinct pages."
  },
  "math-v06-vector-addition": {
    "youtubeId": "fNk_zzaMoSs",
    "title": "Vectors | Chapter 1, Essence of linear algebra",
    "channel": "3Blue1Brown",
    "why": "Draw the two route arrows head to tail, then swap their order and compare the endpoints."
  },
  "math-v06-implicit-differentiation": {
    "youtubeId": "mSVrqKZDRF4",
    "title": "Implicit differentiation | Advanced derivatives | AP Calculus AB | Khan Academy",
    "channel": "Khan Academy",
    "why": "How does the fact that a radius meets its tangent at a right angle help you check the slope at (3, 4)?"
  },
  "math-v06-radians": {
    "youtubeId": "EnwWxMZVBeg",
    "title": "Introduction to radians | Unit circle definition of trig functions | Trigonometry | Khan Academy",
    "channel": "Khan Academy",
    "why": "If a wheel turns through 120°, what fraction of its circumference should the arc length equal?"
  },
  "math-v06-unit-circle-coordinates": {
    "youtubeId": "1m9p9iubMLU",
    "title": "Introduction to the unit circle | Trigonometry | Khan Academy",
    "channel": "Khan Academy",
    "why": "Reflect the point at 30° across the vertical axis and identify which coordinate changes sign."
  },
  "math-v06-exponential-functions": {
    "youtubeId": "6WMZ7J0wwMI",
    "title": "Exponential growth functions | Exponential and logarithmic functions | Algebra II | Khan Academy",
    "channel": "Khan Academy",
    "why": "For a signal that loses 20% per stage, why does the second stage remove fewer units than the first?"
  },
  "math-complex": {
    "youtubeId": "fqwR6RNPJgc",
    "title": "Multiplying complex numbers graphically example: -3i | Precalculus | Khan Academy",
    "channel": "Khan Academy",
    "why": "Sketch how multiplying 3 − 4i by −3i changes the point’s direction and distance from the origin."
  },
  "physics-v06-lab-explore-wave-interference": {
    "youtubeId": "blur0MemUQA",
    "title": "Wave interference | Mechanical waves and sound | Physics | Khan Academy",
    "channel": "khanacademymedicine",
    "why": "What displacement would cancel a 3 mm crest at the detector?"
  },
  "physics-gravity": {
    "youtubeId": "PIpnGilqefE",
    "title": "Newton's law of gravitation | Physics | Khan Academy",
    "channel": "Khan Academy",
    "why": "At one planet radius above the surface, what distance from the center goes into the gravity formula?"
  },
  "physics-angular-momentum": {
    "youtubeId": "-7trrETEE7k",
    "title": "Conservation of angular momentum | AP Physics | Khan Academy",
    "channel": "Khan Academy",
    "why": "If the platform’s moment of inertia halves with no external torque, what happens to its spin rate?"
  },
  "cloud-nat": {
    "youtubeId": "FTUV0t6JaDA",
    "title": "NAT Explained - Network Address Translation",
    "channel": "PowerCert Animated Videos",
    "why": "Trace a reply to public port 40002 back to the right laptop using the two port mappings."
  },
  "cloud-dhcp-dora": {
    "youtubeId": "e6-TaH5bkjo",
    "title": "DHCP Explained - Dynamic Host Configuration Protocol",
    "channel": "PowerCert Animated Videos",
    "why": "Which detail in the laptop’s request tells both servers that it chose server B?"
  },
  "cloud-vlan": {
    "youtubeId": "jC6MJTh9fRE",
    "title": "VLAN Explained",
    "channel": "PowerCert Animated Videos",
    "why": "Mark the switch ports that can forward a broadcast from port 1 when the trunk carries both VLANs."
  },
  "cloud-default-gateway": {
    "youtubeId": "pCcJFdYNamc",
    "title": "Default Gateway Explained",
    "channel": "PowerCert Animated Videos",
    "why": "For a packet going to 198.51.100.7, which router’s Ethernet address should the host use on the first hop?"
  },
  "software-v08-deep-dive-python-dictionaries": {
    "youtubeId": "daefaLgNkw0",
    "title": "Python Tutorial for Beginners 5: Dictionaries - Working with Key-Value Pairs",
    "channel": "Corey Schafer",
    "why": "As you count A, B, A, C, A, which updates change the dictionary’s length?"
  },
  "software-v08-deep-dive-python-sets": {
    "youtubeId": "r3R3h5ly_8g",
    "title": "Python Tutorial: Sets - Set Methods and Operations to Solve Common Problems",
    "channel": "Corey Schafer",
    "why": "Which set should you subtract from the other to find registered guests who never checked in?"
  },
  "software-v08-deep-dive-python-finally-clause": {
    "youtubeId": "NIWwJbo-9_8",
    "title": "Python Tutorial: Using Try/Except Blocks for Error Handling",
    "channel": "Corey Schafer",
    "why": "Which cleanup message appears at the end of both the run with ‘8’ and the run with ‘x’?"
  },
  "software-v08-deep-dive-git-branch": {
    "youtubeId": "e2IbNHi4uCI",
    "channel": "freeCodeCamp.org",
    "title": "Git Branches Tutorial",
    "why": "Draw the two branch pointers after committing B on draft and C on main, both starting from A."
  },
  "leadership-v08-deep-dive-toil": {
    "youtubeId": "apDSHvff_W8",
    "title": "SRE: How Can You Reduce Toil? (Site Reliability Engineering)",
    "channel": "GEL (by Omniplex Learning)",
    "why": "If the automated checks need 45 minutes of maintenance and review each week, how many minutes of work do they actually save?"
  },
  "leadership-v08-deep-dive-load-shedding": {
    "youtubeId": "mrICvj3eMsM",
    "title": "Ep. 28: Load Shedding Explained in About 22 Minutes",
    "channel": "Systemic Stack English",
    "why": "How many of the 55 optional requests fit after you reserve capacity and admit all 70 essential requests?"
  },
  "leadership-v08-deep-dive-business-impact-analysis": {
    "youtubeId": "oOD1A9rHH28",
    "title": "Business Continuity Business Impact Analysis",
    "channel": "Tom Olzak",
    "why": "Work backward from the 4 p.m. dispatch deadline to find the latest time the team can start restoring identity services."
  },
  "leadership-v08-deep-dive-monitoring-symptoms": {
    "youtubeId": "OTqikK7bbik",
    "title": "Four Golden Signals for Monitoring Systems | Site Reliability Engineering (SRE)",
    "channel": "Interview Kickstart US",
    "why": "Which regional error rate would reveal the failed saves hidden by the overall rate of 0.5%?"
  },
  "cyber-v08-deep-dive-authentication-factor": {
    "youtubeId": "yCJyPPvM-xg",
    "title": "Multi-factor Authentication - SY0-601 CompTIA Security+ : 2.4",
    "channel": "Professor Messer",
    "why": "Why do a password and a second memorized code still count as one kind of evidence?"
  },
  "cyber-v08-deep-dive-csf-govern-function": {
    "youtubeId": "pPPiaGU12Og",
    "title": "The NIST Cybersecurity Framework (CSF) 2.0",
    "channel": "National Institute of Standards and Technology",
    "why": "What changed on day nine that calls for another review before the supplier’s approval expires?"
  },
  "cyber-v08-deep-dive-csf-identify-function": {
    "youtubeId": "ZkMfU3pJZKk",
    "title": "NIST CSF 2.0: The 6 Core Functions Explained",
    "channel": "BeyondTrust",
    "why": "Draw the dependency that could keep new users out of both the booking portal and the dispatch dashboard."
  },
  "cyber-v08-deep-dive-csf-protect-function": {
    "youtubeId": "eip5Ffun1Dg",
    "title": "Lecture-16 | NIST CSF 2.0 – Protect Function – 1st Category | Hemang Doshi | 2024",
    "channel": "Hemang Doshi",
    "why": "After Dana transfers from course A to course B, which edit should be allowed and which should be denied?"
  },
  "cyber-v06-lab-make-an-authorization-decision": {
    "youtubeId": "eRpnHU_v76Y",
    "title": "Fixing Broken Access Control",
    "channel": "OWASP Foundation",
    "why": "Identify the decision that must be made again when the requested document changes."
  },
  "cyber-v08-evidence-lab-csf-protect-function": {
    "youtubeId": "mlk5oC8hnYw",
    "title": "DeNISTifying NIST Part II: Protect",
    "channel": "Huntress",
    "why": "Pick one preventive measure from this earlier framework overview. Classify it using the current CSF 2.0 categories in Evidence."
  },
  "cyber-v06-cybersecurity-asset-inventory": {
    "youtubeId": "bAYO06DWN0I",
    "title": "Implementing CIS Controls #1: Inventory & Control of Enterprise Assets",
    "channel": "Learning Technology Center",
    "why": "Listen for ways to find assets missing from a register. Decide how to distinguish a second observation from a second device."
  },
  "cyber-v08-evidence-lab-csf-identify-function": {
    "youtubeId": "2GBondybuB8",
    "title": "Lecture-12 | NIST CSF 2.0 – Identify Function – 1st Category | Hemang Doshi | 2024",
    "channel": "Hemang Doshi",
    "why": "Trace the path from naming an asset to understanding the service that depends on it."
  },
  "cyber-v08-deep-dive-cybersecurity-risk-communication": {
    "youtubeId": "_uCmvfOhR_E",
    "title": "How to Present Cyber Security Risk to Senior Leadership | SANS Webcast",
    "channel": "SANS Institute",
    "why": "Listen for the decision the speaker wants from leadership. Rewrite the request using the scheduling example."
  },
  "cyber-ransomware-recovery": {
    "youtubeId": "SQPTygQOV8Q",
    "title": "RTO and RPO explain | RTO and RPO in Disaster Recovery",
    "channel": "Global Technology Options",
    "why": "Draw one arrow backward from an interruption to the last usable recovery point and another forward to service restoration."
  },
  "cyber-ransomware-backup": {
    "youtubeId": "G8yPrNnLTag",
    "title": "Ransomware Stress Test Backup Recovery Drill",
    "channel": "Brandon Krieger",
    "why": "Watch for the moment the recovery drill demonstrates a usable result. Decide which evidence you would keep after a practice restore."
  },
  "cyber-v08-deep-dive-nist-audit-and-accountability-family": {
    "youtubeId": "vvZhnSekX_Q",
    "title": "Audit Logs | What Is An Audit Log? How Do Audit Logs Improve Security? Welcome To 123 CMMC",
    "channel": "Cyber Security with Dana Mantilia",
    "why": "List the questions an audit record can answer. Mark one question about intent that requires other evidence."
  },
  "cyber-v08-deep-dive-csf-tiers": {
    "youtubeId": "tDgxcJ52Dg8",
    "title": "NIST Cybersecurity Framework 2.0 | Step-by-Step Guide | NIST CSF 2.0 | Functions, Tiers & Profiles",
    "channel": "CyberPlatter",
    "why": "Separate what the organization wants to achieve from how consistently it manages risk."
  },
  "math-v06-lab-explore-dot-product-geometry": {
    "youtubeId": "MQsZEoUV__0",
    "channel": "Dr. Trefor Bazett",
    "title": "Angle between vectors leads to defining the Dot Product | Multivariable Calculus",
    "why": "Pause at the vector triangle and identify the side joining the two tips. Predict which term in the law of cosines matches the component dot product."
  },
  "math-v08-deep-dive-random-variable": {
    "youtubeId": "3v9w79NhsfI",
    "channel": "Khan Academy",
    "title": "Random variables | Probability and Statistics | Khan Academy",
    "why": "Listen for the distinction between an outcome and the number assigned to it. Invent two inspection outcomes that the same count would hide."
  },
  "math-exponents": {
    "youtubeId": "tOuCdKqO6-s",
    "channel": "Khan Academy",
    "title": "Zero, negative, and fractional exponents | Pre-Algebra | Khan Academy",
    "why": "Follow the table of powers across exponent zero. Pause before the first negative exponent and predict the next value by division."
  },
  "math-v06-function-domain-and-range": {
    "youtubeId": "O0uUVH8dRiU",
    "channel": "Khan Academy",
    "title": "Domain and range of a function | Functions and their graphs | Algebra II | Khan Academy",
    "why": "Watch how the presenter reads inputs from one axis and outputs from the other. Ask how that procedure changes if the graph has isolated points."
  },
  "math-v08-deep-dive-function-domain": {
    "youtubeId": "VM3iMj0BwLE",
    "channel": "The Organic Chemistry Tutor",
    "title": "Domain of a Square Root Function & Rational Functions -  Precalculus",
    "why": "For each radical and fraction, write down its restriction before seeing the interval. Watch whether a zero numerator and a zero denominator receive different treatment."
  },
  "math-v08-deep-dive-function-range": {
    "youtubeId": "jArkTYaZuek",
    "channel": "Khan Academy",
    "title": "Domain and range from graphs of quadratic and exponential functions | Khan Academy",
    "why": "Trace the graph vertically to identify the lowest available output. Pause to decide whether removing one endpoint would actually remove its height from the range."
  },
  "math-v08-deep-dive-exponential-function": {
    "youtubeId": "kaxfCiP9d0w",
    "channel": "Khan Academy",
    "title": "Constructing exponential models: half life | Mathematics II | High School Math | Khan Academy",
    "why": "When the half-life enters the exponent, check the time units. Decide where a constant background should enter the model before calculating a prediction."
  },
  "math-scientific-notation": {
    "youtubeId": "xxAFh-qHPPA",
    "channel": "Khan Academy",
    "title": "Multiplying in scientific notation (example) | Pre-Algebra | Khan Academy",
    "why": "Pause after multiplying the coefficients. Predict whether the decimal point needs to move and how the exponent must compensate."
  },
  "math-v06-logarithms-as-inverses": {
    "youtubeId": "mQTWzLpCcW0",
    "channel": "Khan Academy",
    "title": "Introduction to Logarithms",
    "why": "Translate each logarithm into a question about an exponent. Then try an input between two familiar powers and identify the neighboring whole steps."
  },
  "math-v06-determinants": {
    "youtubeId": "ER_96Mx-KEE",
    "channel": "Khan Academy",
    "title": "Interpreting determinants in terms of area | Matrices | Precalculus | Khan Academy",
    "why": "Track the image of the unit square as the columns move. Look for a case where the signed determinant changes while the physical area remains the same."
  },
  "math-v08-deep-dive-linear-function": {
    "youtubeId": "3Ayt7mOd_To",
    "channel": "Khan Academy",
    "title": "Slope-intercept form from table | Linear equations and functions | 8th grade | Khan Academy",
    "why": "Watch how the table determines the slope. Cover the row for input zero and work out how to recover the intercept from another row."
  },
  "math-v08-deep-dive-quadratic-function": {
    "youtubeId": "JdWEdb90V1s",
    "channel": "Khan Academy",
    "title": "Interpret quadratic models: Vertex form | Algebra I | Khan Academy",
    "why": "Identify the physical meaning of each coordinate of the vertex. Check whether the time window contains that point before calling it the observed maximum."
  },
  "physics-v08-deep-dive-gravitational-potential-energy-near-earth": {
    "youtubeId": "TpAtVji1jgk",
    "channel": "Flipping Physics",
    "title": "Introduction to Gravitational Potential Energy with Zero Line Examples",
    "why": "Follow the zero line as it moves. Predict which numerical energies change and check whether their difference survives the shift."
  },
  "physics-v08-evidence-lab-gravitational-potential-energy-near-earth": {
    "youtubeId": "H47t2tRipjs",
    "channel": "MooMooMath and Science",
    "title": "Gravitational Potential Energy Problems",
    "why": "Pause before a height is substituted into the energy formula. Identify its reference level and decide whether any kinetic energy could remain at that height."
  },
  "physics-v08-deep-dive-doppler-effect": {
    "youtubeId": "kGrk6V8tWDY",
    "channel": "Khan Academy",
    "title": "Doppler effect formula for observed frequency | Physics | Khan Academy",
    "why": "When a moving source and a moving observer are compared, mark which changes wavefront spacing and which changes the rate of encounters."
  },
  "physics-v08-evidence-lab-wave-speed-frequency-wavelength": {
    "youtubeId": "O9cRDGsDKwU",
    "channel": "Flipping Physics",
    "title": "Wave Speed Equation Derivation and Demonstration",
    "why": "As the equation is derived, distinguish the crest spacing in a snapshot from the elapsed time between crests at one point. Label each quantity with its units."
  },
  "physics-v08-deep-dive-sound-frequency-and-pitch": {
    "youtubeId": "g0CSDL5o-jk",
    "channel": "Teach Engineering",
    "title": "Pitch and Frequency",
    "why": "When the demonstration changes pitch, count how many repeats fit into a fixed time window. Compare that observation with any change in the height of the trace."
  },
  "physics-v08-evidence-lab-sound-frequency-and-pitch": {
    "youtubeId": "X6WWlEdAA6g",
    "channel": "WSU Physics Videos",
    "title": "Sound Waves: Frequency and Amplitude",
    "why": "Compare the demonstrations of changing frequency and changing amplitude. Identify a pair of moments where only one variable changes and predict the period readout."
  },
  "cloud-v06-lab-kubernetes-resource-scheduling": {
    "youtubeId": "D1tmXAD0OsM",
    "title": "32. Kubernetes Resource Requests & Limits Explained + Demo",
    "channel": "TechOps Tutorials",
    "why": "Pause when requests and limits appear together. Pick the two quantities you would subtract from a node’s allocatable resources before placing the next Pod."
  },
  "cloud-backup-321": {
    "youtubeId": "rFO6NyLIP7M",
    "title": "Data Backup: The 3-2-1 Rule",
    "channel": "ExplainingComputers",
    "why": "Draw the arrangement shown in the video. Cross out every device sharing the original location and check the age of the last surviving copy."
  },
  "cloud-v05-offline-backups-and-ransomware": {
    "youtubeId": "_ca14etXw3E",
    "title": "CISA: Keep Your Backups Offline and Encrypted",
    "channel": "The Cyber Friend",
    "why": "List the separate jobs of isolation, encryption and recovery testing. For each, name a failure the other two checks could miss."
  },
  "cloud-v05-lab-correlate-metrics-logs-and-traces": {
    "youtubeId": "kft86_LA-Pg",
    "title": "Logs, Metrics, Traces: How to Correlate Them with OpenTelemetry",
    "channel": "OpenObserve",
    "why": "Follow one example from a metric to a trace and then a log. Record the field or time window used for each transition."
  },
  "cloud-terraform-declarative": {
    "youtubeId": "HmxkYNv1ksg",
    "title": "Terraform Explained",
    "channel": "IBM Technology",
    "why": "Listen for the distinction between describing infrastructure and executing changes. Sketch one dependency that would survive rearranging the configuration blocks."
  },
  "cloud-v05-terraform-init": {
    "youtubeId": "82lsMLqWjS4",
    "title": "Learn Terraform! The Init Command - Terraform for Beginners Course",
    "channel": "Cloud Vikings",
    "why": "Separate the initialization output into backend, module and provider work. Which message would you look for after adding a new dependency?"
  },
  "cloud-v05-terraform-modules": {
    "youtubeId": "GSXx8AZjKK4",
    "title": "Terraform Basics: Modules",
    "channel": "Ned in the Cloud",
    "why": "At the input and output examples, follow one caller-supplied value into the child. Identify which result the parent can reference without knowing the child’s internal labels."
  },
  "cloud-v05-terraform-providers": {
    "youtubeId": "G2Hn1rYvIXo",
    "title": "An Introduction to Terraform Providers and Modules in the Terraform Community",
    "channel": "HashiCorp, an IBM Company",
    "why": "Identify one capability delivered by a provider and one abstraction supplied by a module. Decide which component in the regional example needs an alias."
  },
  "cloud-v05-terraform-state": {
    "youtubeId": "yhLrH0Q-kq4",
    "title": "Learn Terraform State in 10 Minutes",
    "channel": "Uglarvisk",
    "why": "Find the distinction between where state is stored and what identity it records. Sketch how the D42 mapping would look before and after a label change."
  },
  "software-caching": {
    "youtubeId": "dGAgxozNWFE",
    "title": "Cache Systems Every Developer Should Know",
    "channel": "ByteByteGo",
    "why": "Sketch the path of one hit and one miss. Mark exactly where a source update can leave the saved result stale."
  },
  "software-v06-lab-read-a-postgresql-query-plan": {
    "youtubeId": "ymVGg6woUtc",
    "title": "PGConf NYC 2022 Understanding PostgreSQL Query Plans (aka EXPLAIN) by Stephen Frost",
    "channel": "United States PostgreSQL Association",
    "why": "Pause at a nested execution plan. Trace the rows from one scan to its parent and separate a planner estimate from a measured result."
  },
  "software-observability-code": {
    "youtubeId": "jhS_VD247Qo",
    "title": "Observability Full Course: Logs, Metrics & Traces",
    "channel": "Boot dev",
    "why": "When structured logging appears, choose one field for finding a single request and another for grouping thousands of requests. Explain why you would store them differently."
  },
  "software-message-queues": {
    "youtubeId": "oUJbuFMyBDk",
    "title": "What is a MESSAGE QUEUE and Where is it used?",
    "channel": "Gaurav Sen",
    "why": "Sketch the producer, queue and worker. Add two different confirmation arrows, one for accepted publication and one for completed work."
  },
  "software-arrays-linked": {
    "youtubeId": "2T-A_GFuoTo",
    "title": "CS50 2020 - Lecture 5 - Data Structures",
    "channel": "CS50",
    "why": "Pause at the transition from arrays to linked nodes. Draw how to insert one new value and mark separately the work of finding the position and opening space."
  },
  "software-tree": {
    "youtubeId": "0woI8l0ZWmA",
    "title": "Binary Search Trees: Samuel's tutorial",
    "channel": "Samuel Albanie",
    "why": "Pause at a search decision and mark both the chosen branch and every key the comparison rules out. Repeat with a chain of increasing keys."
  },
  "software-feature-flags": {
    "youtubeId": "hjUWaYNWDec",
    "title": "How to roll out a feature to 1% of users and then scale safely | Dev Tutorial",
    "channel": "LaunchDarkly",
    "why": "Identify where the demonstration controls exposure independently of deployment. Before the next increase, choose a metric you would compare between the two groups."
  },
  "software-v08-deep-dive-git-commit": {
    "youtubeId": "9HbQj3kgpHM",
    "title": "Git in Action: Staging and Committing Files with a Real Example",
    "channel": "AltCampus",
    "why": "Pause after the file is staged. Imagine editing one extra line and predict which version would appear in each diff before continuing."
  },
  "software-v08-deep-dive-git-cherry-pick": {
    "youtubeId": "i657Bg_HAWI",
    "title": "Git CHERRY PICK Tutorial",
    "channel": "The Modern Coder",
    "why": "Draw both branch tips before the pick, then add the resulting commit. Use the parent links to identify which changes still belong only to the source branch."
  },
  "advanced-v06-lab-cuda-block-synchronization": {
    "youtubeId": "RN0ONDRi5ys",
    "title": "CUDA Synchronization | syncthreads | cudaDeviceSynchronize | cudaEventRecord | Cuda Education",
    "channel": "seamlessblend",
    "why": "Listen for the scope of __syncthreads(). Draw a boundary around the 64 writers it coordinates and place a second block outside it."
  },
  "advanced-v06-cuda-grids-and-blocks": {
    "youtubeId": "cRY5utouJzQ",
    "title": "Intro to CUDA (part 4): Indexing Threads within Grids and Blocks",
    "channel": "Josh Holloway",
    "why": "Pause at the one-dimensional index formula. Substitute block 7 and thread 107, then decide whether that thread should touch the image."
  },
  "advanced-v06-cuda-managed-memory-migration": {
    "youtubeId": "LGhduZNudDY",
    "title": "CUDA Crash Course (v2): Unified Memory",
    "channel": "Nick",
    "why": "Track who touches the allocation first. Sketch where you would expect its pages before and after the first GPU operation on the model machine."
  },
  "advanced-v06-cuda-warp-execution": {
    "youtubeId": "LSy37D8-8KA",
    "title": "How CUDA Actually Works (Thread → Warp → Block → Grid)",
    "channel": "DevXOps Tech",
    "why": "At the warp-divergence example, count the active lanes on each path. Predict what would change if the same choices fell into two uniform warps."
  },
  "advanced-v05-lab-observe-process-vs-thread-behavior": {
    "youtubeId": "Dhf-DYO1K78",
    "title": "Process vs Thread",
    "channel": "Udacity",
    "why": "Sketch the storage shared by two threads. Place total in the sketch, then redraw the storage after replacing the worker with a forked child."
  },
  "advanced-v06-lamport-logical-clocks": {
    "youtubeId": "EDkx-c1Tjg4",
    "title": "Lamport's Logical Clock - Georgia Tech - Advanced Operating Systems",
    "channel": "Udacity",
    "why": "Follow a message arrow and calculate the receiver’s next value. Then remove the arrow and ask which ordering claims survive."
  },
  "advanced-v07-lab-elect-a-raft-leader": {
    "youtubeId": "Al2JNJBGG30",
    "title": "Distributed Consensus - Raft Leader Election | Systems Design Interview 0 to 1 with Ex-Google SWE",
    "channel": "Jordan has no life",
    "why": "Keep a tally of distinct voter names as the candidate requests votes. Cross out the tally when the term changes."
  },
  "advanced-v07-context-switch": {
    "youtubeId": "DKmBRl8j3Ak",
    "title": "OS Context Switching - Computerphile",
    "channel": "Computerphile",
    "why": "Pause when one program gives way to another. List the exact values needed to resume the interrupted sum, then point to the time spent switching."
  },
  "leadership-v08-evidence-lab-load-shedding": {
    "youtubeId": "fEaQsWmO5j8",
    "title": "SREcon16 Europe-Load Shedding—Approaches, Principles, Experiences, and Impact in Service Management",
    "channel": "USENIX",
    "why": "Listen for the signal that triggers shedding. Decide which chart would show whether rejecting previews actually protected uploads."
  },
  "leadership-v08-deep-dive-current-profile": {
    "youtubeId": "OJ1oI3D3tr8",
    "title": "Profiles - NIST Cybersecurity Framework 2.0",
    "channel": "Optic Cyber",
    "why": "At the Current Profile discussion, draft a statement that keeps the five successful tests distinct from the two missing reports."
  },
  "leadership-v08-deep-dive-target-profile": {
    "youtubeId": "D20nqjNODN4",
    "title": "Implementing the NIST Cybersecurity Framework in 7 Steps",
    "channel": "Sprinto",
    "why": "Pause at the step about creating a Target Profile. Turn ‘buy spare equipment’ into a desired result an agent could demonstrate at the desk."
  },
  "leadership-v08-deep-dive-profile-gap-analysis": {
    "youtubeId": "n7tnEo_22Do",
    "title": "NIST CSF: Profiles, Tiers, & Core Functions Explained",
    "channel": "Sprinto",
    "why": "Listen for how business priorities shape a profile. Use the opening deadline to defend a choice between the 25-point and 50-point gaps."
  },
  "leadership-v08-evidence-lab-business-impact-analysis": {
    "youtubeId": "Dd6D5ijabdA",
    "title": "How to Conduct a BIA (Business Impact Analysis)",
    "channel": "Eye on Tech",
    "why": "When the analysis turns to disruption impacts, write the consequence of missing the courier in business terms and identify the staff time needed after recovery."
  },
  "leadership-v08-deep-dive-contingency-plan": {
    "youtubeId": "by41iDymCso",
    "title": "NIST SP 800-34 Explained: Contingency Planning, BIA, MTD/RTO/RPO",
    "channel": "KamilSec",
    "why": "Identify the point where recovery gives way to reconstitution. Name the two pieces of evidence the supervisor still needs after the lending application opens."
  },
  "leadership-v08-deep-dive-contingency-plan-testing": {
    "youtubeId": "HIy55SioraY",
    "title": "SREcon25 Americas - Running DRP Tabletop Exercises",
    "channel": "USENIX",
    "why": "Listen for a scenario change introduced by a tabletop facilitator. Write one question it can settle and one recovery claim that still needs a timed test."
  },
  "leadership-v08-deep-dive-incident-coordination": {
    "youtubeId": "xtevUgopIms",
    "title": "SREcon16 - nrrd 911 ic me: The Incident Commander Role",
    "channel": "USENIX",
    "why": "Listen for a task the incident commander delegates. Assign the pending capacity change and the 10:10 public update to the right two leads."
  },
  "math-v08-evidence-lab-linear-function": {
    "youtubeId": "U1lQbh21y1k",
    "channel": "Khan Academy",
    "title": "How to find the average rate of change from a table | Functions | Algebra I | Khan Academy",
    "why": "Pause at the table of inputs and outputs. Compare the average rate over the entire table with the rates on two shorter intervals."
  },
  "math-v08-deep-dive-logarithm": {
    "youtubeId": "PupNgv49_WY",
    "channel": "Khan Academy",
    "title": "Introduction to logarithm properties | Logarithms | Algebra II | Khan Academy",
    "why": "Translate the quotient rule into a comparison of two instrument readings. What disappears when both readings use the same reference?"
  },
  "math-v08-deep-dive-system-of-linear-equations": {
    "youtubeId": "NPXTkj75-AM",
    "channel": "Khan Academy",
    "title": "Solving system with elimination | Algebra | Khan Academy",
    "why": "Watch which coefficient the presenter eliminates. In the production example, identify the physical meaning of the equation left after subtraction."
  },
  "math-v08-deep-dive-determinant": {
    "youtubeId": "01c12NaUQDw",
    "channel": "Khan Academy",
    "title": "Inverse of a 2x2 matrix | Matrices | Precalculus | Khan Academy",
    "why": "Match each entry of the inverse formula to a term obtained by eliminating one input. Locate the factor that prevents inversion when the channels are dependent."
  },
  "math-v08-evidence-lab-determinant": {
    "youtubeId": "Ip3X9LOh2dk",
    "channel": "3Blue1Brown",
    "title": "The determinant | Chapter 6, Essence of linear algebra",
    "why": "Watch how the transformed grid changes when orientation flips. Compare a reversed square with one flattened onto a line."
  },
  "math-v08-deep-dive-continuity": {
    "youtubeId": "jzn4rTPajT0",
    "channel": "Khan Academy",
    "title": "Worked example: Continuity at a point | Limits and continuity | AP Calculus AB | Khan Academy",
    "why": "Pause before the conclusion. Write separate entries for the left limit, right limit and plotted value, then identify which comparison decides continuity."
  },
  "math-v08-evidence-lab-continuity": {
    "youtubeId": "sx_9tjlucrU",
    "channel": "Brian McLogan",
    "title": "How to find the values k that make a piecewise function continuous",
    "why": "Before solving for the unknown coefficient, identify the value each side approaches at the boundary. Decide which formula supplies the actual value there."
  },
  "math-v08-deep-dive-chain-rule": {
    "youtubeId": "XIQ-KnsAsbg",
    "channel": "Khan Academy",
    "title": "The Chain Rule",
    "why": "Write the inner and outer functions on separate lines. Follow the point where the derivative of the input is multiplied into the derivative of the outer function."
  },
  "math-v08-evidence-lab-chain-rule": {
    "youtubeId": "HaHsqDjWMLU",
    "channel": "The Organic Chemistry Tutor",
    "title": "Chain Rule For Finding Derivatives",
    "why": "Pick a squared expression from the examples. Predict what a finite-difference calculation would report if the inner derivative were accidentally omitted from the symbolic answer."
  },
  "math-v08-deep-dive-antiderivative": {
    "youtubeId": "MMv-027KEqU",
    "channel": "Khan Academy",
    "title": "Antiderivatives and indefinite integrals | AP Calculus AB | Khan Academy",
    "why": "Watch for two expressions that have the same derivative. Decide which extra measurement would let you choose one of those curves for a tank."
  },
  "math-v08-deep-dive-definite-integral": {
    "youtubeId": "CXCtqBlEZ7g",
    "channel": "Khan Academy",
    "title": "Definite integral as the limit of a Riemann sum | AP Calculus AB | Khan Academy",
    "why": "Identify the factor that represents rectangle width and the term that supplies height. Test whether switching endpoints changes the limiting integral or the finite estimate."
  },
  "math-v08-deep-dive-dot-product": {
    "youtubeId": "KDHuWxy53uM",
    "channel": "Khan Academy",
    "title": "The dot product | Magnetic forces, magnetic fields, and Faraday's law | Physics | Khan Academy",
    "why": "Look for the component of one vector along the other. Translate that component into a pulling force and predict the sign when the displacement reverses."
  },
  "math-v08-deep-dive-eigenvalue-and-eigenvector": {
    "youtubeId": "PFDu9oVAE-g",
    "channel": "3Blue1Brown",
    "title": "Eigenvectors and eigenvalues | Chapter 14, Essence of linear algebra",
    "why": "Watch what happens to an entire line of arrows during a transformation. Identify a line that maps onto itself and determine whether its arrows reverse."
  },
  "cloud-v05-terraform-apply": {
    "youtubeId": "4m3dMHbE_w8",
    "title": "Terraform - Using the terraform apply Command (Lightboard)",
    "channel": "Bryan Krausen",
    "why": "At each planning or approval step, identify whether a new proposal is being created or an existing one is being used. Mark the last point at which the proposed changes can be reviewed."
  },
  "cloud-v05-opentelemetry-signals": {
    "youtubeId": "SCNObWlILqk",
    "title": "Creating custom metrics with OpenTelemetry",
    "channel": "Google Cloud Tech",
    "why": "When the video introduces a metric instrument, ask whether it can answer how many requests beat a latency threshold. Choose the boundary your own lesson page would need."
  },
  "cloud-v06-opentelemetry-traces-metrics-and-logs": {
    "youtubeId": "Of_ygNU_Cbw",
    "title": "OTEL in Practice: Context Propapagtion in Distributed Tracing with Doug Ramirez",
    "channel": "OpenTelemetry",
    "why": "Follow context across one service boundary. Write what the sender supplies, what the receiver must recover and which identifier should be new on the receiving side."
  },
  "cloud-terraform-state": {
    "youtubeId": "AFPvrQl4D_w",
    "title": "Terraform Remote State Explained: Secure Collaboration & Locking with S3, Azure, GCS Backends",
    "channel": "ProgrammingKnowledge",
    "why": "Separate the benefit of putting state in one shared place from the benefit of coordinating writers. Draw one failure that each measure alone would leave possible."
  },
  "software-v06-git-branches": {
    "youtubeId": "HvDjbAa9ZsY",
    "title": "Learn Git Essentials 9: Head & Detached Head",
    "channel": "ZBunker",
    "why": "Pause when HEAD detaches and draw the pointer separately from the branch label. Predict which one moves when the next commit appears."
  },
  "software-btree-index": {
    "youtubeId": "_NXsf1qKKio",
    "title": "One Index, 400x Faster: How B-Trees Work in PostgreSQL",
    "channel": "HuseyinCodes",
    "why": "Watch how the lookup narrows the candidate keys. Replace an exact match with a missing lower bound and identify where an ordered range scan could begin."
  },
  "software-exceptions": {
    "youtubeId": "65rz-L5ppDo",
    "title": "Catch and Handle EXCEPTIONS in Python (Assert, Try, Except, Else, Finally, Raise, Custom Errors)",
    "channel": "Digital Academy",
    "why": "Follow one raised exception to its matching handler. Replace the error type in your sketch and decide whether the same handler would run."
  },
  "software-v06-python-coroutines": {
    "youtubeId": "t5Bo1Je9EmE",
    "title": "Python Asynchronous Programming - AsyncIO & Async/Await",
    "channel": "Tech With Tim",
    "why": "Sketch the event loop timeline as each coroutine reaches an await. Identify a point where a second task could run and one where a synchronous operation would keep it waiting."
  },
  "software-v06-git-merge": {
    "youtubeId": "t2U7LWrKsQo",
    "title": "Merging Branches Explained: A Beginner's Guide to git merge",
    "channel": "CodeLucky",
    "why": "Pause before the merge and follow each tip toward its parents. Predict whether moving one label is enough or whether a new commit is needed to preserve both lines."
  },
  "software-v06-postgresql-mvcc": {
    "youtubeId": "-cDSR229tM4",
    "title": "MVCC Explained: Row Versions, xmin/xmax, Snapshots, Dead Tuples and VACUUM (PostgreSQL)",
    "channel": "Prateek Goel | GrowAsEngineers",
    "why": "Use the row versions in the demonstration to draw two snapshot boundaries. Identify which version each plain reader can see without looking at its finish time."
  },
  "cloud-containers-vms": {
    "youtubeId": "cjXI-yxqGTI",
    "title": "Containers vs VMs: What's the difference?",
    "channel": "IBM Technology",
    "why": "Draw the kernel boundary in both architecture diagrams. Place a container inside a VM and identify which kernel handles that container’s system calls."
  },
  "cloud-v05-bash-pipelines": {
    "youtubeId": "-Z5tCri-QlI",
    "title": "Linux Sysadmin Basics 04 -- Shell Features -- Pipes and Redirection",
    "channel": "tutoriaLinux",
    "why": "Follow the pipe and the diagnostic stream separately. Decide which text reaches the final command and which command supplies the reported exit status."
  },
  "cloud-v07-lab-calculate-hpa-replica-targets": {
    "youtubeId": "3Nf5PkhOuIk",
    "title": "Kubernetes Horizontal Pod Autoscaler (HPA) Explained | Auto Scaling Concept + Demo | Part-28",
    "channel": "Harshalkumar Jain",
    "why": "Pause when CPU utilization and the target appear. Compute the raw replica count before looking at the reported result, then check for a bound or a delay in readiness."
  },
  "advanced-v07-runnable-task": {
    "youtubeId": "B_G022XR5RY",
    "title": "Process States in an Operating System: Ready, Running and Blocked",
    "channel": "Siow Meng Low",
    "why": "Watch the transition when the disk operation completes. Identify which additional scheduling decision is needed for the waiting process to run."
  },
  "advanced-v07-lamport-happens-before-relation": {
    "youtubeId": "OKHIdpOAxto",
    "title": "Distributed Systems 3.3: Causality and happens-before",
    "channel": "Martin Kleppmann",
    "why": "At a space-time diagram, trace one path that uses both a local sequence and a message. Count how many processes the path visits."
  },
  "advanced-v07-concurrent-distributed-events": {
    "youtubeId": "83Ha1rX2LSw",
    "title": "CSE138 (Distributed Systems) L3: Lamport diagrams; causality and happens-before; network models; ...",
    "channel": "Lindsey Kuper",
    "why": "Pick two events in a Lamport diagram that share an earlier event. Follow their outgoing arrows to test whether the pair is actually concurrent."
  },
  "advanced-v07-raft-commit-majority": {
    "youtubeId": "LAqyTyNUYSY",
    "title": "Tech Talk - Raft, In Search of an Understandable Consensus Algorithm by Diego Ongaro",
    "channel": "LinkedIn Engineering",
    "why": "During log replication, count the copies of one entry and read its term. Check whether both conditions for direct commitment hold."
  },
  "advanced-v05-lab-apply-single-qubit-gates": {
    "youtubeId": "W0qrTMdzqtg",
    "title": "Quantum Computing: Hadamard Gate",
    "channel": "Computation Lectures by Ajay Loura",
    "why": "Pause at the Hadamard matrix. Read down its second column, preserve the minus sign and apply the same matrix to that column."
  },
  "advanced-false-sharing": {
    "youtubeId": "IzagAa9ptkk",
    "title": "False Sharing Explained Software Execution",
    "channel": "Software Explained",
    "why": "When the video shows two independent variables on one line, calculate their line numbers. Predict the first aligned offset that would separate them."
  },
  "advanced-v05-dynamic-scheduling": {
    "youtubeId": "RhQDfmNKHDI",
    "title": "Scheduling & Load Balance in OpenMP: static vs dynamic vs guided | HPC Lecture 25",
    "channel": "CS Zero One",
    "why": "At the scheduling comparison, note the last worker to finish. Compare its workload with the number of iterations it received."
  },
  "leadership-v08-evidence-lab-current-profile": {
    "youtubeId": "BdjXvPY5I-M",
    "title": "NIST Profile Explained | CPA Exam ISC",
    "channel": "Farhat Lectures | CPA, CMA, EA & Accounting",
    "why": "Listen for the information-gathering step. List the two independent records you would request before accepting the museum’s coverage figure."
  },
  "leadership-v08-evidence-lab-target-profile": {
    "youtubeId": "EwGFI0KHZlc",
    "title": "NIST CSF 2.0 Profiles: Turn Security Controls into Strategy | Module 4.1",
    "channel": "KryptoMindz Technologies",
    "why": "Pause when the lesson moves from a business need to a Target Profile. Replace the pooled response rate with a requirement for each branch."
  },
  "leadership-v08-evidence-lab-profile-gap-analysis": {
    "youtubeId": "e-AYUo4Q9QU",
    "title": "NIST CSF 2.0 Explained: Core, Profiles & Tiers in Practice | Module 1.2",
    "channel": "KryptoMindz Technologies",
    "why": "At 5:20, listen for the comparison between current and target profiles. Sketch the name-by-name comparison that the dashboard missed."
  },
  "leadership-v08-evidence-lab-contingency-plan": {
    "youtubeId": "OUzlPZn5n6E",
    "title": "How to write an IT Disaster Recovery Plan",
    "channel": "Databarracks",
    "why": "While the plan’s alternate arrangements are discussed, write the service-rate and staffing estimates you would need before recommending the backup desk."
  },
  "leadership-v08-evidence-lab-contingency-plan-testing": {
    "youtubeId": "PDWj_rQQ64w",
    "title": "From Talk to Recovery (NIST SP 800-34: Contingency Testing)",
    "channel": "KamilSec",
    "why": "Compare the exercise formats. Decide which format could produce actual restored stock records for the reviewer to compare against the expected table."
  },
  "leadership-v08-deep-dive-incident-communication": {
    "youtubeId": "LaXGVDLmV9o",
    "title": "Status Pages Explained: Incident Management & Clear Outage Communication",
    "channel": "CodeLucky",
    "why": "Watch how a status update describes impact. Rewrite the overdue-receipt notice for a reader who mainly wants to know whether their order went through."
  },
  "math-v08-evidence-lab-antiderivative": {
    "youtubeId": "kiJHU9qOnEk",
    "channel": "Yes, I Can Do Math",
    "title": "Antiderivative Initial Value Problem",
    "why": "Follow how the reference reading fixes the constant. Check what would remain uncertain if you knew only the change between two readings."
  },
  "math-v08-evidence-lab-dot-product": {
    "youtubeId": "XK8iPlmKpWA",
    "channel": "Khan Academy India - English",
    "title": "Dot product of vectors in 3D | Vector Algebra | Grade 12 | Math | Khan Academy",
    "why": "Track how three component products become one number. Set the third reading to zero on paper and compare the result with the two-channel test."
  },
  "math-v08-evidence-lab-eigenvalue-and-eigenvector": {
    "youtubeId": "UwZdVMd5wv0",
    "channel": "Understand The Math",
    "title": "Eigenvalues and Eigenvectors (Step-by-Step Examples)",
    "why": "Take one candidate eigenpair from the worked examples. Multiply the matrix by the vector and subtract the scaled input to see exactly which entries must vanish."
  },
  "math-scalars": {
    "youtubeId": "ZN7YaSbY3-w",
    "channel": "Khan Academy",
    "title": "Multiplying a vector by a scalar | Vectors and spaces | Linear Algebra | Khan Academy",
    "why": "Compare the arrows before and after applying a negative scalar. Track separately what happens to their length and direction."
  },
  "math-v06-matrix-transpose": {
    "youtubeId": "TZrKrNVhbjI",
    "channel": "Khan Academy",
    "title": "Transpose of a matrix | Matrices | Precalculus | Khan Academy",
    "why": "Label the original rows and columns before the example is transposed. Follow a single off-diagonal entry and predict its new location."
  },
  "math-v06-matrix-multiplication": {
    "youtubeId": "aKhhYguY0DQ",
    "channel": "Khan Academy",
    "title": "Matrix multiplication (part 1)",
    "why": "Choose one output position before watching its calculation. Identify the row, the column and the order in which their entries need to match."
  },
  "math-v06-orthogonal-vectors": {
    "youtubeId": "kcUTudjU7Z8",
    "channel": "Math Queen",
    "title": "Orthogonal Vectors Made Easy – How To Check and Find Them Fast",
    "why": "Follow the component cancellation in a perpendicular pair. Construct another valid vector by scaling one arrow and predict what changes about the angle and length."
  },
  "math-v08-deep-dive-limit": {
    "youtubeId": "YLbMvvwYCcg",
    "channel": "Khan Academy",
    "title": "Approximating limits | Limits and continuity | AP Calculus AB | Khan Academy",
    "why": "Pause at the table and compare samples on opposite sides of the target. Decide which candidate is supported and what an algebraic check would still need to establish."
  },
  "math-v08-deep-dive-product-rule": {
    "youtubeId": "79ngr0Bur38",
    "channel": "Khan Academy",
    "title": "Product rule | Derivative rules | AP Calculus AB | Khan Academy",
    "why": "Identify which factor is held at its current value in each term. Map those two terms to the strips added or removed from the rectangle."
  },
  "math-v08-deep-dive-related-rates": {
    "youtubeId": "kBVDSu7v8os",
    "channel": "Khan Academy",
    "title": "Related rates: Falling ladder | Applications of derivatives | AP Calculus AB | Khan Academy",
    "why": "Translate the moving ladder’s horizontal and vertical distances into slider coordinates. Watch for the point where the fixed length drops out of the derivative."
  },
  "cloud-v05-active-directory-domains": {
    "youtubeId": "7xOUsirYLYU",
    "title": "Understanding Active Directory Domains, Trees, and Forest",
    "channel": "John Christopher",
    "why": "Draw the forest and its domains as the presenter builds them. Add a second campus to one domain and identify what the original logical diagram leaves unspecified."
  },
  "cloud-v07-active-directory-domain-controllers": {
    "youtubeId": "4qC7H-y7oKI",
    "title": "Active Directory Domain Service Deep Dive",
    "channel": "John Savill's Technical Training",
    "why": "Separate the job of a domain controller from the job of the global catalog. Identify what two equivalent reads would need to have in common before comparing their values."
  },
  "cloud-v05-active-directory-organizational-units": {
    "youtubeId": "lvyOHAVOmEg",
    "title": "How to Create and Configure OUs & GPOs in Active Directory",
    "channel": "Love Story With Technology",
    "why": "Sketch the OU tree before looking at the policy link. Mark the objects on that branch and predict which ones fall outside the policy’s scope."
  },
  "cloud-v05-microsoft-entra-tenant": {
    "youtubeId": "JoK1CC9ZFWg",
    "title": "What is a Tenant? | Microsoft Entra ID explained",
    "channel": "Azure Innovation Station | Azure AI Agents",
    "why": "Draw a directory as one box and a subscription as another. Add a second subscription to the same diagram without duplicating the directory identities."
  },
  "software-v08-deep-dive-git-fetch": {
    "youtubeId": "5W_Nn_2D87I",
    "title": "Git Fetch Explained: Safely Download Changes Without Merging",
    "channel": "CodeLucky",
    "why": "Pause immediately after the download. Mark the remote-tracking reference and the checked-out branch separately, then predict which snapshot appears in the editor."
  },
  "software-v08-deep-dive-git-pull": {
    "youtubeId": "T13gDBXarj0",
    "title": "Git Pull vs Fetch: When To Use Each",
    "channel": "The Modern Coder",
    "why": "At the point where fetch and pull differ, draw a local-only commit. Predict the outcome of the integration stage under an explicit fast-forward-only policy."
  },
  "software-v08-deep-dive-git-push": {
    "youtubeId": "6O13IuACCxE",
    "title": "Git Error: rejected non-fast-forward | What It Means & How to Fix It",
    "channel": "Tech Pulse Labs",
    "why": "Draw the remote tip immediately before the rejected push. Trace backward from the proposed tip and identify the first piece of remote history missing from that path."
  },
  "software-v08-evidence-lab-python-dictionaries": {
    "youtubeId": "lTgLOuaQsvk",
    "title": "Lecture 14: Dictionaries",
    "channel": "MIT OpenCourseWare",
    "why": "Pause when the lecture introduces dictionary keys. Design a key for two observations in the same room on different days, then test whether the second would replace the first."
  },
  "software-v08-deep-dive-python-coroutine-functions": {
    "youtubeId": "K56nNuBEd0c",
    "title": "AsyncIO, await, and async - Concurrency in Python",
    "channel": "Socratica",
    "why": "Follow one async function from its definition to its first await. Pause at the call and predict which statements in its body have executed at that point."
  },
  "software-v08-deep-dive-database-transaction": {
    "youtubeId": "DvJq4L41ru0",
    "title": "How to implement Transactions (COMMIT, ROLLBACK, SavePoint) in PostgreSQL.",
    "channel": "Software Nuggets",
    "why": "Trace the value immediately before each savepoint in the demonstration. Pause at a rollback and predict which changes the session can still commit."
  },
  "advanced-v07-lamport-logical-clock": {
    "youtubeId": "lFXkK5A47kE",
    "title": "Lamport’s Logical Clocks for Ordering of Events in Distributed Systems",
    "channel": "Dr Nitin Naik - Aston University, UK",
    "why": "Listen for the clock condition. Try reversing the alphabetical order of two tied jobs and check whether any causal arrow would point backward."
  },
  "advanced-v06-raft-leader-election": {
    "youtubeId": "uWA4lpZ_1F4",
    "title": "The Raft Algorithm, Fault Tolerance and Distributed Consensus",
    "channel": "The Cef Experience",
    "why": "At 10:44, watch how randomization helps after a split. Compare the timeout gap with the time needed for two peer replies in this four-server example."
  },
  "lab-parallel-thinking": {
    "youtubeId": "dtGx34Yb92g",
    "title": "Dependencies and Task Graphs in Parallel Computing | Critical Path & Granularity",
    "channel": "Computing For All",
    "why": "Pause at a task graph and trace the longest chain. Compare it with the 11-second read, terrain and composition path."
  },
  "advanced-atomics": {
    "youtubeId": "BHOw09O3ZsI",
    "title": "Atomic Operations - Computerphile",
    "channel": "Computerphile",
    "why": "As the presenter breaks down an update, mark the point where a second desk could read the original value. Compare it with one fetch-and-add."
  },
  "advanced-v05-checkpoint-restart": {
    "youtubeId": "as89Os7LWAU",
    "title": "Checkpoints: why, when and how",
    "channel": "Sharcnet HPC",
    "why": "Listen for what must survive a restart. Pick one simulation variable you would save alongside the step number and explain how you would check it after loading."
  },
  "advanced-v07-lab-compare-page-and-tlb-behavior": {
    "youtubeId": "FAonDF1VgUQ",
    "title": "[CS61C FA20] Lecture 30.2 - Virtual Memory II: Translation Lookaside Buffers (TLB)",
    "channel": "CS 61C Departmental",
    "why": "During the address-translation example, label the page number and the offset separately. Identify which part the TLB uses to find a mapping."
  },
  "leadership-v08-evidence-lab-incident-coordination": {
    "youtubeId": "yoY_pDxc0TA",
    "title": "Simulated Incident Call Recording",
    "channel": "PagerDuty Inc.",
    "why": "At 7:24 in the simulated call, listen for the scribe assignment. Decide which details of route 6 the scribe should record for the commander."
  },
  "leadership-v08-evidence-lab-incident-communication": {
    "youtubeId": "rDN9uojN6ow",
    "title": "11   SRE Incident Management",
    "channel": "Scott Benson",
    "why": "Identify who prepares stakeholder updates. Decide which two timestamps support a customer-impact statement and which timestamps describe the response process."
  },
  "leadership-v08-deep-dive-blameless-postmortem": {
    "youtubeId": "qyMk1UCzgZE",
    "title": "Slight Reliability Episode 89 - Blameless Post-mortems with Karanveer Anand",
    "channel": "Slight Reliability",
    "why": "Listen for how the reviewers handle follow-up actions. Draft one question about the information the operator could actually see at approval time."
  },
  "leadership-v08-deep-dive-automation-with-enduring-value": {
    "youtubeId": "X-tPYsEs1Rg",
    "title": "Stop Wasting Engineering Time: How to Identify & Reduce \"Toil\" in SRE - TaUB Solutions",
    "channel": "TaUB Solutions",
    "why": "Identify a task in the video that grows with service demand. Split the report example into repeatable steps and the judgment that remains after automation."
  },
  "cloud-subnetting": {
    "youtubeId": "5-wlfAdcmFQ",
    "title": "How to solve ANY Subnetting Problems in 60 seconds or less - Subnetting Mastery - Part 3 of 7",
    "channel": "Practical Networking",
    "why": "Pause at a subnet boundary. Find the block size yourself and use it to check the first and last addresses."
  },
  "cloud-recovery-rto-rpo": {
    "youtubeId": "LEom2sr5Q44",
    "title": "RPO & RTO - Recovery Point and Time Objective",
    "channel": "3aayaam",
    "why": "Mark the last usable copy, the interruption and the service return on one timeline. Identify the interval for each recovery goal."
  },
  "advanced-qubit-superposition": {
    "youtubeId": "HSM1GfukQMI",
    "title": "How Qubits Really Work.",
    "channel": "Qiskit",
    "why": "Choose a measurement basis. Sketch the predicted distribution of outcomes, then compare it with repeated measurements in the lab."
  },
  "software-testing-pyramid": {
    "youtubeId": "2em_sPuH7kQ",
    "title": "The Testing Pyramid - System Design",
    "channel": "Greg Hogg",
    "why": "Pick one failure in a checkout flow. Which layer could catch it first, and what would remain untested?"
  },
  "leadership-sli-slo-sla": {
    "youtubeId": "E3ReKuJ8ewA",
    "title": "The Art of SLOs (Service Level Objectives)",
    "channel": "Google Cloud Tech",
    "why": "Identify a user-visible event, the fraction of those events that succeed and a target over a time window. What else would a service agreement specify?"
  },
  "math-eigen": {
    "youtubeId": "cdZnhQjJu4I",
    "title": "21. Eigenvalues and Eigenvectors",
    "channel": "MIT OpenCourseWare",
    "why": "Pause before the matrix calculation. Predict which nonzero vectors will remain on their original line and whether they will reverse direction.",
    "url": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-21-eigenvalues-and-eigenvectors/"
  },
  "math-bayes": {
    "youtubeId": "HZGCoVF3YvM",
    "title": "Bayes theorem, the geometry of changing beliefs",
    "channel": "3Blue1Brown",
    "why": "Label the regions representing all observations that match the evidence. Which fraction of that area also satisfies the hypothesis?"
  },
  "advanced-entanglement": {
    "youtubeId": "pS69lqCMdy8",
    "title": "Bell’s Inequality and the Power of Quantum Entanglement",
    "channel": "Qiskit",
    "why": "Distinguish the results for each qubit by itself from the pattern of paired results. Why is agreement in just one basis insufficient evidence?"
  }
};
