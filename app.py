from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/catalogo')
def catalogo():
    return render_template('catalogo.html')

@app.route('/informacion')
def informacion():
    return render_template('informacion.html')

@app.route('/compra')
def compra():
    return render_template('compra.html')

@app.route('/procesar-compra', methods=['POST'])
def procesar_compra():
    # Aquí procesarías la compra real
    # Por ahora solo redirigimos a una página de éxito
    return "Compra procesada exitosamente"

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/registro')
def registro():
    return render_template('registro.html')

@app.route('/procesar-login', methods=['POST'])
def procesar_login():
    # Aquí procesarías el login real
    return "Login procesado"

@app.route('/procesar-registro', methods=['POST'])
def procesar_registro():
    # Aquí procesarías el registro real
    return "Registro procesado"

if __name__ == '__main__':
    app.run(debug=True, port=5005)