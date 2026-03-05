from flask import Flask, render_template, request
import numpy as np
import joblib

app = Flask(__name__)
model = joblib.load("model/product.joblib")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        category = int(request.form["category"])
        month = int(request.form["month"])
        day_of_week = int(request.form["day_of_week"])
        
        is_weekend = 1 if day_of_week >= 5 else 0
        
        lag_1_sales = float(request.form["lag_1_sales"])
        lag_7_sales = float(request.form["lag_7_sales"])
        rolling_mean_7 = float(request.form["rolling_mean_7"])

        features = np.array([[category, month, day_of_week, is_weekend, lag_1_sales, lag_7_sales, rolling_mean_7]])
        
        prediction = model.predict(features)[0]
        
        predicted_sales = max(0.0, float(prediction))
        
        result = f"Predicted Sales Revenue: ${predicted_sales:,.2f}"
        
    except ValueError:
        result = "Error: Please enter valid numbers for all fields."
    except Exception as e:
        result = f"An error occurred: {str(e)}"

    return render_template("index.html", predict_text=result)

if __name__ == "__main__":
    app.run(debug=True)