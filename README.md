                            -:AI-Based Superstore Sales Forecasting System:-

## Project Overview
This project is an end-to-end machine learning web application designed to forecast daily sales revenue for retail product categories. Built using real-world transactional data from the Kaggle Superstore dataset, the system leverages an advanced **XGBoost Regressor** to predict future revenue based on historical sales lags, moving averages, and calendar seasonality.

## Key Features
* **Time-Series Forecasting:** Predicts continuous sales revenue ($) rather than basic unit quantities.
* **Advanced Feature Engineering:** Automatically incorporates rolling 7-day averages, lag features (T-1, T-7), and day-of-week/weekend seasonality logic.
* **Interactive Web Dashboard:** A sleek, responsive UI built with HTML/CSS and served via Flask.
* **Robust ML Pipeline:** Trained in Google Colab using `xgboost` with strict chronological train/test splitting to prevent time-series data leakage.

## Tech Stack
* **Language:** Python 3.x
* **Machine Learning:** XGBoost, Scikit-Learn (LabelEncoder), Pandas, NumPy, Joblib
* **Backend:** Flask
* **Frontend:** HTML5, CSS3 (Flexbox)

## Project Structure
```text
AI-Based Superstore Sales Forecasting System/
│
├── app.py                                  # Main Flask application backend
├── requirements.txt                        # Python dependencies
├── model/                      
│   └── product.joblib                      # Trained XGBoost regression model
├── templates/                  
│   └── index.html                          # Frontend web interface
└── static/                     
    └── style.css                           # CSS styling for the dashboard