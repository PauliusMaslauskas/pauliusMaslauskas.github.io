// Make a 1200x630 social preview (Facebook, Messenger, iMessage…) from a cut-out lamp photo:
// the lamp centred on the site's dark background. Previews live in img/og/NN.jpg; the home
// page uses 02, the signature piece.
//
// Usage:  swift tools/og_image.swift img/product/lamp_02_1.png img/og/02.jpg
import AppKit

let a = CommandLine.arguments
guard a.count == 3, let lamp = NSImage(contentsOfFile: a[1]) else {
    FileHandle.standardError.write("usage: swift tools/og_image.swift cutout.png out.jpg\n".data(using: .utf8)!)
    exit(2)
}
let W = 1200, H = 630
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: W, pixelsHigh: H, bitsPerSample: 8,
                           samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
                           colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
NSColor(red: 0x1a/255, green: 0x1a/255, blue: 0x1a/255, alpha: 1).setFill()
NSRect(x: 0, y: 0, width: W, height: H).fill()
// Cut-outs are 3:4 with the lamp 80% tall; fit the whole frame to the card height.
let h = CGFloat(H), w = h * lamp.size.width / lamp.size.height
lamp.draw(in: NSRect(x: (CGFloat(W) - w) / 2, y: 0, width: w, height: h))
NSGraphicsContext.restoreGraphicsState()
let jpg = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.85])!
try! jpg.write(to: URL(fileURLWithPath: a[2]))
