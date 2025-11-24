

        let currentExpression = '';
        let historyVisible = false;
        const history = [];
        const display = document.getElementById('res');
        const historyTable = document.getElementById('historiqueTable');
        const historyBody = document.getElementById('historyBody');
        const toggleHistBtn = document.getElementById('toggleHist');
        const popup = document.getElementById('calculatorPopup');
        const openCalcBtn = document.getElementById('openCalc');

        // Afficher la calculatrice et masquer le bouton d'ouverture
        openCalcBtn.addEventListener('click', () => {
            popup.style.display = 'block';
            openCalcBtn.style.display = 'none'; // Masquer le bouton
        });


        document.getElementById('toggleTheme').addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
        });

        document.querySelectorAll('button[value]').forEach(button => {
            button.addEventListener('click', function () {
                currentExpression += this.value;
                display.textContent = currentExpression;
            });
        });

        // Clear
        document.getElementById('clear').addEventListener('click', function () {
            currentExpression = '';
            display.textContent = '';
        });

        document.getElementById('equals').addEventListener('click', function () {
            try {
                const result = eval(currentExpression);
                display.textContent = result;
                history.unshift({
                    expression: currentExpression,
                    result: result
                });
                updateHistory();
                currentExpression = result.toString();
            } catch (e) {
                display.textContent = 'Erreur';
                currentExpression = '';
            }
        });

        toggleHistBtn.addEventListener('click', function () {
            historyVisible = !historyVisible;
            historyTable.style.display = historyVisible ? 'table' : 'none';
            this.textContent = historyVisible ? 'Masquer historique' : 'Afficher historique';
        });

        function updateHistory() {
            historyBody.innerHTML = '';
            history.forEach(item => {
                const row = document.createElement('tr');
                const exprCell = document.createElement('td');
                const resultCell = document.createElement('td');
                exprCell.textContent = item.expression;
                resultCell.textContent = item.result;
                row.appendChild(exprCell);
                row.appendChild(resultCell);
                historyBody.appendChild(row);
            });
        }
