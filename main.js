// main.js - basic calculator behavior
document.addEventListener('DOMContentLoaded', () => {
    const screen = document.getElementById('screen');
    let expr = '';

    const setScreen = (text) => {
        screen.textContent = text === undefined || text === '' ? '' : String(text);
    };

    const buttons = Array.from(document.querySelectorAll('button'));

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const value = btn.textContent.trim();
            if (value === 'C') {
                expr = '';
                setScreen('');
                return;
            }

            if (value === '=') {
                evaluateExpression();
                return;
            }

            // append any other button text (digits, ., operators if present)
            expr += value;
            setScreen(expr);
        });
    });

    function evaluateExpression() {
        if (!expr) return;

        // allow only digits, whitespace, parentheses, decimal point and basic operators
        const valid = /^[0-9+\-*/().\s]+$/.test(expr);
        if (!valid) {
            setScreen('Error');
            expr = '';
            return;
        }

        try {
            // Use Function constructor to evaluate safely-ish (no access to local scope)
            // Wrap in parentheses to allow expressions like "-3+5"
            const result = Function('"use strict"; return (' + expr + ')')();
            // Handle non-finite results
            if (result === Infinity || result === -Infinity || Number.isNaN(result)) {
                setScreen('Error');
                expr = '';
                return;
            }
            expr = String(result);
            setScreen(expr);
        } catch (e) {
            setScreen('Error');
            expr = '';
        }
    }

    // keyboard support: digits, operators, Enter, Backspace, Escape
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            evaluateExpression();
            e.preventDefault();
            return;
        }
        if (e.key === 'Backspace') {
            expr = expr.slice(0, -1);
            setScreen(expr);
            e.preventDefault();
            return;
        }
        if (e.key === 'Escape') {
            expr = '';
            setScreen('');
            return;
        }

        // allow digits and operator keys
        if (/^[0-9+\-*/().]$/.test(e.key)) {
            expr += e.key;
            setScreen(expr);
            e.preventDefault();
        }
    });
});
