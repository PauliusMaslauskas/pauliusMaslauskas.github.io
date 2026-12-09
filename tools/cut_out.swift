// Cut the lamp out of a photo (transparent background) using macOS's built-in
// subject detection, the same as "Copy Subject" in Photos. Runs on this Mac only.
//
// Usage:  swift tools/cut_out.swift photo1.jpg photo2.heic … [--out folder]
// Output: <folder>/<name>.png (default folder: next to each photo, name_cut.png)
// Then frame them:  python3 tools/frame_photos.py <cut pngs>
import AppKit
import CoreImage
import Vision

var inputs: [String] = []
var outDir: URL? = nil
var args = CommandLine.arguments.dropFirst().makeIterator()
while let a = args.next() {
    if a == "--out", let d = args.next() { outDir = URL(fileURLWithPath: d, isDirectory: true) }
    else { inputs.append(a) }
}
if inputs.isEmpty {
    FileHandle.standardError.write("usage: swift tools/cut_out.swift photo… [--out folder]\n".data(using: .utf8)!)
    exit(2)
}
if let d = outDir { try? FileManager.default.createDirectory(at: d, withIntermediateDirectories: true) }

let ctx = CIContext()
var failed = 0
for path in inputs {
    let url = URL(fileURLWithPath: path)
    do {
        guard let image = CIImage(contentsOf: url, options: [.applyOrientationProperty: true]) else {
            throw NSError(domain: "cut_out", code: 1, userInfo: [NSLocalizedDescriptionKey: "not an image"])
        }
        let handler = VNImageRequestHandler(ciImage: image)
        let request = VNGenerateForegroundInstanceMaskRequest()
        try handler.perform([request])
        guard let result = request.results?.first, !result.allInstances.isEmpty else {
            throw NSError(domain: "cut_out", code: 2, userInfo: [NSLocalizedDescriptionKey: "no subject found"])
        }
        let buffer = try result.generateMaskedImage(ofInstances: result.allInstances, from: handler,
                                                    croppedToInstancesExtent: false)
        let stem = url.deletingPathExtension().lastPathComponent
        let dest = outDir.map { $0.appendingPathComponent(stem + ".png") }
            ?? url.deletingLastPathComponent().appendingPathComponent(stem + "_cut.png")
        try ctx.writePNGRepresentation(of: CIImage(cvPixelBuffer: buffer), to: dest, format: .RGBA8,
                                       colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
        print("OK    \(path) -> \(dest.path)")
    } catch {
        FileHandle.standardError.write("SKIP  \(path): \(error.localizedDescription)\n".data(using: .utf8)!)
        failed += 1
    }
}
exit(failed == 0 ? 0 : 1)
