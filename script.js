  // Tab switching functionality
        const tabBtns = document.querySelectorAll('.tab-btn');
        const calculators = document.querySelectorAll('.calculator');
        
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all tabs and calculators
                tabBtns.forEach(tab => tab.classList.remove('active'));
                calculators.forEach(calc => calc.classList.remove('active'));
                
                // Add active class to clicked tab
                btn.classList.add('active');
                
                // Show corresponding calculator
                const calcId = btn.getAttribute('data-calc') + '-calc';
                document.getElementById(calcId).classList.add('active');
            });
        });
        
        // BMI Calculator
        document.getElementById('calculate-bmi').addEventListener('click', calculateBMI);
        
        function calculateBMI() {
            const height = parseFloat(document.getElementById('height').value) / 100; // Convert cm to m
            const weight = parseFloat(document.getElementById('weight').value);
            
            if (!height || !weight || height <= 0 || weight <= 0) {
                alert("Please enter valid height and weight values.");
                return;
            }
            
            const bmi = weight / (height * height);
            const bmiValue = bmi.toFixed(1);
            
            // Determine BMI category
            let category, interpretation, healthyMin, healthyMax;
            
            if (bmi < 18.5) {
                category = "Underweight";
                interpretation = "You are underweight. Consider gaining weight through a balanced diet with adequate calories and strength training to build muscle mass.";
            } else if (bmi >= 18.5 && bmi <= 24.9) {
                category = "Normal Weight";
                interpretation = "Congratulations! Your weight is within the normal range. Maintain this healthy weight with a balanced diet and regular exercise.";
            } else if (bmi >= 25 && bmi <= 29.9) {
                category = "Overweight";
                interpretation = "You are overweight. Consider losing weight through a calorie-controlled diet and increased physical activity to reduce health risks.";
            } else {
                category = "Obese";
                interpretation = "You are in the obese category. It's recommended to consult a healthcare professional for a weight management plan to reduce health risks.";
            }
            
            // Calculate healthy weight range for height
            healthyMin = (18.5 * height * height).toFixed(1);
            healthyMax = (24.9 * height * height).toFixed(1);
            
            // Update UI
            document.getElementById('bmi-value').textContent = bmiValue;
            document.getElementById('bmi-category').textContent = category;
            document.getElementById('healthy-range').textContent = `${healthyMin} - ${healthyMax} kg`;
            document.getElementById('bmi-interpretation').textContent = interpretation;
            
            // Highlight the appropriate BMI category
            document.querySelectorAll('.category').forEach(cat => cat.classList.remove('active'));
            document.getElementById(category.toLowerCase().replace(' ', '')).classList.add('active');
            
            // Show result container
            document.getElementById('bmi-result').classList.add('active');
        }
        
        // Body Fat Calculator
        document.getElementById('calculate-bodyfat').addEventListener('click', calculateBodyFat);
        
        function calculateBodyFat() {
            const gender = document.getElementById('gender').value;
            const weight = parseFloat(document.getElementById('bf-weight').value);
            const waist = parseFloat(document.getElementById('waist').value);
            
            if (!weight || !waist || weight <= 0 || waist <= 0) {
                alert("Please enter valid weight and waist measurements.");
                return;
            }
            
            // Simplified body fat calculation (using U.S. Navy method approximation)
            let bodyFatPercentage;
            if (gender === 'male') {
                bodyFatPercentage = (86.010 * Math.log10(waist - 70) - 70.041 * Math.log10(weight) + 36.76) / 1.2;
            } else {
                bodyFatPercentage = (163.205 * Math.log10(waist + 100 - weight) - 97.684 * Math.log10(weight) - 78.387) / 1.2;
            }
            
            // Ensure reasonable values
            bodyFatPercentage = Math.max(5, Math.min(50, bodyFatPercentage));
            
            // Determine category
            let category, interpretation;
            if (gender === 'male') {
                if (bodyFatPercentage < 8) {
                    category = "Essential Fat";
                } else if (bodyFatPercentage >= 8 && bodyFatPercentage < 19) {
                    category = "Athletic";
                } else if (bodyFatPercentage >= 19 && bodyFatPercentage < 25) {
                    category = "Fitness";
                } else if (bodyFatPercentage >= 25 && bodyFatPercentage < 30) {
                    category = "Acceptable";
                } else {
                    category = "Obese";
                }
            } else {
                if (bodyFatPercentage < 14) {
                    category = "Essential Fat";
                } else if (bodyFatPercentage >= 14 && bodyFatPercentage < 24) {
                    category = "Athletic";
                } else if (bodyFatPercentage >= 24 && bodyFatPercentage < 31) {
                    category = "Fitness";
                } else if (bodyFatPercentage >= 31 && bodyFatPercentage < 36) {
                    category = "Acceptable";
                } else {
                    category = "Obese";
                }
            }
            
            // Calculate fat mass and lean mass
            const fatMass = (weight * bodyFatPercentage / 100).toFixed(1);
            const leanMass = (weight - parseFloat(fatMass)).toFixed(1);
            
            interpretation = `A body fat percentage of ${bodyFatPercentage.toFixed(1)}% is considered "${category}" for ${gender === 'male' ? 'men' : 'women'}. This means you have approximately ${fatMass} kg of fat and ${leanMass} kg of lean mass (muscle, bones, organs, etc.).`;
            
            // Update UI
            document.getElementById('bodyfat-value').textContent = bodyFatPercentage.toFixed(1) + "%";
            document.getElementById('bodyfat-category').textContent = category;
            document.getElementById('fat-mass').textContent = fatMass + " kg";
            document.getElementById('lean-mass').textContent = leanMass + " kg";
            document.getElementById('bodyfat-interpretation').textContent = interpretation;
            
            // Show result container
            document.getElementById('bodyfat-result').classList.add('active');
        }
        
        // Calorie Needs Calculator
        document.getElementById('calculate-calorie').addEventListener('click', calculateCalorieNeeds);
        
        function calculateCalorieNeeds() {
            const gender = document.getElementById('cal-gender').value;
            const age = parseFloat(document.getElementById('age').value);
            const height = parseFloat(document.getElementById('cal-height').value);
            const weight = parseFloat(document.getElementById('cal-weight').value);
            const activity = parseFloat(document.getElementById('activity').value);
            
            if (!age || !height || !weight || age <= 0 || height <= 0 || weight <= 0) {
                alert("Please enter valid age, height, and weight values.");
                return;
            }
            
            // Calculate BMR using Mifflin-St Jeor Equation
            let bmr;
            if (gender === 'male') {
                bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            } else {
                bmr = 10 * weight + 6.25 * height - 5 * age - 161;
            }
            
            // Calculate TDEE (Total Daily Energy Expenditure)
            const tdee = bmr * activity;
            
            // Calculate calorie needs for different goals
            const maintenance = Math.round(tdee);
            const loss = Math.round(tdee - 500);
            const extremeLoss = Math.round(tdee - 1000);
            const gain = Math.round(tdee + 500);
            
            interpretation = `Based on your inputs, your body burns approximately ${Math.round(bmr)} calories per day at complete rest (BMR). With your activity level, you need about ${maintenance} calories daily to maintain your current weight. To lose 0.5 kg per week, aim for ${loss} calories per day. To gain 0.5 kg per week, aim for ${gain} calories per day.`;
            
            // Update UI
            document.getElementById('maintenance-calories').textContent = maintenance;
            document.getElementById('loss-calories').textContent = loss;
            document.getElementById('extreme-loss-calories').textContent = extremeLoss;
            document.getElementById('gain-calories').textContent = gain;
            document.getElementById('calorie-interpretation').textContent = interpretation;
            
            // Show result container
            document.getElementById('calorie-result').classList.add('active');
        }
        
        // Protein Intake Calculator
        document.getElementById('calculate-protein').addEventListener('click', calculateProtein);
        
        function calculateProtein() {
            const weight = parseFloat(document.getElementById('protein-weight').value);
            const activity = parseFloat(document.getElementById('protein-activity').value);
            const goal = document.getElementById('protein-goal').value;
            
            if (!weight || weight <= 0) {
                alert("Please enter a valid weight.");
                return;
            }
            
            // Adjust multiplier based on goal
            let goalMultiplier = 1.0;
            if (goal === 'build') goalMultiplier = 1.2;
            if (goal === 'lose') goalMultiplier = 1.1;
            
            // Calculate protein needs
            const dailyProtein = Math.round(weight * activity * goalMultiplier);
            const mealProtein = Math.round(dailyProtein / 4);
            const proteinCalories = dailyProtein * 4; // 4 calories per gram of protein
            const weeklyProtein = dailyProtein * 7;
            
            // Create interpretation
            let goalText = "";
            if (goal === 'maintain') goalText = "maintain your muscle mass";
            if (goal === 'build') goalText = "build muscle mass";
            if (goal === 'lose') goalText = "lose fat while preserving muscle mass";
            
            interpretation = `To ${goalText}, you should aim for approximately ${dailyProtein} grams of protein per day. This is about ${mealProtein} grams per meal if you eat 4 meals per day. Protein provides ${proteinCalories} calories daily, which is about ${Math.round(proteinCalories / 2500 * 100)}% of a typical 2500-calorie diet.`;
            
            // Update UI
            document.getElementById('daily-protein').textContent = dailyProtein + " g";
            document.getElementById('meal-protein').textContent = mealProtein + " g";
            document.getElementById('protein-calories').textContent = proteinCalories + " kcal";
            document.getElementById('weekly-protein').textContent = weeklyProtein + " g";
            document.getElementById('protein-interpretation').textContent = interpretation;
            
            // Show result container
            document.getElementById('protein-result').classList.add('active');
        }
        
        // Workout Calorie Burn Calculator
        document.getElementById('calculate-workout').addEventListener('click', calculateWorkoutCalories);
        
        function calculateWorkoutCalories() {
            const weight = parseFloat(document.getElementById('workout-weight').value);
            const workoutType = parseFloat(document.getElementById('workout-type').value);
            const duration = parseFloat(document.getElementById('duration').value);
            
            if (!weight || !duration || weight <= 0 || duration <= 0) {
                alert("Please enter valid weight and duration values.");
                return;
            }
            
            // Calculate calories burned (MET * weight in kg * duration in hours)
            // MET values are approximated in the workoutType value
            const caloriesBurned = Math.round(workoutType * weight * (duration / 60));
            const caloriesPerMinute = (caloriesBurned / duration).toFixed(1);
            const weeklyBurn = caloriesBurned * 3;
            
            // Determine food equivalent
            let equivalent;
            if (caloriesBurned < 200) equivalent = "1 banana";
            else if (caloriesBurned < 300) equivalent = "1 chocolate bar";
            else if (caloriesBurned < 400) equivalent = "1 slice of pizza";
            else if (caloriesBurned < 500) equivalent = "1 hamburger";
            else equivalent = "1 large meal";
            
            interpretation = `During this ${duration}-minute workout, you burned approximately ${caloriesBurned} calories, which is equivalent to ${caloriesPerMinute} calories per minute. If you do this workout 3 times per week, you'll burn about ${weeklyBurn} calories weekly from exercise alone.`;
            
            // Update UI
            document.getElementById('calories-burned').textContent = caloriesBurned + " kcal";
            document.getElementById('calories-per-minute').textContent = caloriesPerMinute + " kcal/min";
            document.getElementById('equivalent').textContent = equivalent;
            document.getElementById('weekly-burn').textContent = weeklyBurn + " kcal";
            document.getElementById('workout-interpretation').textContent = interpretation;
            
            // Show result container
            document.getElementById('workout-result').classList.add('active');
        }
        
        // Initialize with some sample data and calculate BMI on load
        window.onload = function() {
            // Set sample values
            document.getElementById('height').value = 175;
            document.getElementById('weight').value = 70;
            document.getElementById('bf-weight').value = 70;
            document.getElementById('waist').value = 85;
            document.getElementById('age').value = 30;
            document.getElementById('cal-height').value = 175;
            document.getElementById('cal-weight').value = 70;
            document.getElementById('protein-weight').value = 70;
            document.getElementById('workout-weight').value = 70;
            
            // Calculate BMI on load
            calculateBMI();
        };