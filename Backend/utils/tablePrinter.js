// utils/tablePrinter.js - Drawing tables in the console without libraries

class TablePrinter {
    constructor() {
        // Table drawing characters
        this.chars = {
            topLeft: '┌',
            topRight: '┐',
            bottomLeft: '└',
            bottomRight: '┘',
            horizontal: '─',
            vertical: '│',
            topMid: '┬',
            bottomMid: '┴',
            leftMid: '├',
            rightMid: '┤',
            cross: '┼'
        };
    }

    // Print a complete table
    printTable(headers, data, title = '') {
        // Calculate column widths
        const columnWidths = this.calculateColumnWidths(headers, data);
        
        // Print top line
        this.printTopLine(columnWidths);
        
        // Print title if exists
        if (title) {
            this.printTitle(title, columnWidths);
            this.printMiddleLine(columnWidths);
        }
        
        // Print header
        this.printRow(headers, columnWidths, true);
        
        // Print separator line under header
        this.printMiddleLine(columnWidths);
        
        // Print data rows
        data.forEach((row, index) => {
            this.printRow(row, columnWidths, false);
            
            // Print separator between rows (except last row)
            if (index < data.length - 1) {
                this.printMiddleLine(columnWidths);
            }
        });
        
        // Print bottom line
        this.printBottomLine(columnWidths);
    }

    // Calculate column widths
    calculateColumnWidths(headers, data) {
        return headers.map((header, index) => {
            // Header width
            let maxWidth = header.length;
            
            // Data width
            data.forEach(row => {
                const cellValue = String(row[index] || '');
                maxWidth = Math.max(maxWidth, cellValue.length);
            });
            
            // Add 2 spaces for padding (left and right)
            return maxWidth + 2;
        });
    }

    // Print a row
    printRow(rowData, columnWidths, isHeader = false) {
        let line = this.chars.vertical;
        
        rowData.forEach((cell, index) => {
            const cellStr = String(cell || '');
            const padding = columnWidths[index] - cellStr.length;
            const leftPad = Math.floor(padding / 2);
            const rightPad = padding - leftPad;
            
            // Center the text
            let formattedCell = ' '.repeat(leftPad) + cellStr + ' '.repeat(rightPad);
            
            // Color the header in green
            if (isHeader) {
                formattedCell = `\x1b[32m${formattedCell}\x1b[0m`; // Green
            }
            
            line += formattedCell + this.chars.vertical;
        });
        
        console.log(line);
    }

    // Print top line
    printTopLine(widths) {
        let line = this.chars.topLeft;
        
        widths.forEach((width, index) => {
            line += this.chars.horizontal.repeat(width);
            if (index < widths.length - 1) {
                line += this.chars.topMid;
            }
        });
        
        line += this.chars.topRight;
        console.log(`\x1b[36m${line}\x1b[0m`); // Cyan
    }

    // Print bottom line
    printBottomLine(widths) {
        let line = this.chars.bottomLeft;
        
        widths.forEach((width, index) => {
            line += this.chars.horizontal.repeat(width);
            if (index < widths.length - 1) {
                line += this.chars.bottomMid;
            }
        });
        
        line += this.chars.bottomRight;
        console.log(`\x1b[36m${line}\x1b[0m`); // Cyan
    }

    // Print middle separator line
    printMiddleLine(widths) {
        let line = this.chars.leftMid;
        
        widths.forEach((width, index) => {
            line += this.chars.horizontal.repeat(width);
            if (index < widths.length - 1) {
                line += this.chars.cross;
            }
        });
        
        line += this.chars.rightMid;
        console.log(`\x1b[36m${line}\x1b[0m`); // Cyan
    }

    // Print title
    printTitle(title, widths) {
        const totalWidth = widths.reduce((acc, w) => acc + w, 0) + widths.length + 1;
        const leftPad = Math.floor((totalWidth - title.length) / 2);
        const rightPad = totalWidth - title.length - leftPad;
        
        let line = this.chars.vertical;
        line += ' '.repeat(leftPad - 1) + `\x1b[33m${title}\x1b[0m` + ' '.repeat(rightPad - 1);
        line += this.chars.vertical;
        
        console.log(line);
    }

    // Print quick statistics
    printStats(tasks) {
        const total = tasks.length;
        const completed = tasks.filter(t => t.status === 'completed').length;
        const pending = total - completed;
        const completionRate = total ? Math.round((completed / total) * 100) : 0;

        console.log('\n' + '📊 ' + '='.repeat(30) + ' STATISTICS ' + '='.repeat(30));
        console.log(`│ ${'Total Tasks:'.padEnd(20)} ${String(total).padStart(10)} │`);
        console.log(`│ ${'✓ Completed:'.padEnd(20)} \x1b[32m${String(completed).padStart(10)}\x1b[0m │`);
        console.log(`│ ${'○ Pending:'.padEnd(20)} \x1b[33m${String(pending).padStart(10)}\x1b[0m │`);
        console.log(`│ ${'Completion Rate:'.padEnd(20)} \x1b[36m${String(completionRate + '%').padStart(10)}\x1b[0m │`);
        console.log('='.repeat(70));
    }

    // Print success message
    printSuccess(message) {
        console.log(`\x1b[32m✅ ${message}\x1b[0m`);
    }

    // Print error message
    printError(message) {
        console.log(`\x1b[31m❌ ${message}\x1b[0m`);
    }

    // Print warning message
    printWarning(message) {
        console.log(`\x1b[33m⚠️ ${message}\x1b[0m`);
    }

    // Print info message
    printInfo(message) {
        console.log(`\x1b[36mℹ️ ${message}\x1b[0m`);
    }

    // Print server startup
    printServerStart(port, dbStatus) {
        console.log('\n' + '🚀 '.repeat(20));
        console.log('\x1b[32m%s\x1b[0m', '    ╔════════════════════════════════════════╗');
        console.log('\x1b[32m%s\x1b[0m', '    ║      TASK MANAGER SERVER IS RUNNING   ║');
        console.log('\x1b[32m%s\x1b[0m', '    ╚════════════════════════════════════════╝');
        console.log('');
        console.log(`    📡 Server:   \x1b[36mhttp://localhost:${port}\x1b[0m`);
        console.log(`    💾 Database: ${dbStatus ? '\x1b[32m✅ Connected\x1b[0m' : '\x1b[31m❌ Disconnected\x1b[0m'}`);
        console.log(`    ⏰ Time:     \x1b[33m${new Date().toLocaleString()}\x1b[0m`);
        console.log('🚀 '.repeat(20) + '\n');
    }

    // Print tasks in a formatted way
    printTasks(tasks, title = 'Task List') {
        if (!tasks || tasks.length === 0) {
            this.printWarning('No tasks to display');
            return;
        }

        const headers = ['#', 'ID', 'Title', 'Status', 'Created Date'];
        const data = tasks.map((task, index) => [
            index + 1,
            task.id,
            this.truncateText(task.title, 30),
            task.status === 'completed' ? '✓ Completed' : '○ Pending',
            new Date(task.created_at).toLocaleDateString()
        ]);

        this.printTable(headers, data, title);
        this.printStats(tasks);
    }

    // Truncate long text
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substr(0, maxLength - 3) + '...';
    }

    // Print HTTP request
    printRequest(req, statusCode, responseTime) {
        const method = req.method;
        const url = req.url;
        const ip = req.ip || req.connection.remoteAddress || 'localhost';
        
        let methodColor = '\x1b[32m'; // GET Green
        if (method === 'POST') methodColor = '\x1b[33m'; // POST Yellow
        if (method === 'PUT') methodColor = '\x1b[34m'; // PUT Blue
        if (method === 'DELETE') methodColor = '\x1b[31m'; // DELETE Red
        
        let statusColor = '\x1b[32m'; // 2xx Green
        if (statusCode >= 400) statusColor = '\x1b[33m'; // 4xx Yellow
        if (statusCode >= 500) statusColor = '\x1b[31m'; // 5xx Red
        
        console.log('\n' + '─'.repeat(70));
        console.log(`📦 ${methodColor}${method.padEnd(6)}\x1b[0m ${url.padEnd(30)} ${statusColor}${statusCode}\x1b[0m ${responseTime}ms ${ip}`);
        console.log('─'.repeat(70));
    }
}

module.exports = new TablePrinter();