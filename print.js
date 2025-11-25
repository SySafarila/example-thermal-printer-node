const { ThermalPrinter, PrinterTypes, CharacterSet, BreakLine } = require('node-thermal-printer');

async function example () {
  const printer = new ThermalPrinter({
    type: PrinterTypes.EPSON, // 'star' or 'epson'
    interface: "//localhost/IWARE", // use sharing printer on windows
    options: {
      timeout: 1000,
    },
    width: 48, // Number of characters in one line - default: 48
    characterSet: CharacterSet.PC437_USA, // Character set - default: SLOVENIA
    breakLine: BreakLine.WORD, // Break line after WORD or CHARACTERS. Disabled with NONE - default: WORD
    removeSpecialCharacters: false, // Removes special characters - default: false
    lineCharacter: '-', // Use custom character for drawing lines - default: -
  });

  const isConnected = await printer.isPrinterConnected();
  console.log('Printer connected:', isConnected);

  console.log("Length: ", printer.getWidth());
  

  printer.alignCenter();
  printer.println("==============================");
  printer.println();
  await printer.printImage('./yt.png'); // Prints image
  printer.println();
  printer.println("Mobile Legends");
  printer.println("20 Diamonds");
  printer.println();
  printer.println("5SU-EBE-K2V");
  printer.println();
  printer.println("Gunakan di");
  printer.println("www.fsm.web.id");
  printer.println();
  printer.println("TERIMA KASIH");
  printer.println("ATAS PEMBELIAN ANDA");
  printer.println();
  printer.println("==============================");
  
  try {
    printer.println("")
    await printer.execute();
    console.log('Print success.');
  } catch (error) {
    console.error('Print error:', error);
  }
}

example();