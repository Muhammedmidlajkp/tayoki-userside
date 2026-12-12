// Subject mask with Apple's Vision framework (runs locally, no network).
// Usage: swift tools/images/mask.swift <input.jpg> <output-mask.png>
// Output: 8-bit greyscale PNG, same size as the input, white = subject (garment), black = background.
import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count == 3 else { fputs("usage: mask.swift in out\n", stderr); exit(1) }
let inURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])

guard let src = CGImageSourceCreateWithURL(inURL as CFURL, nil),
      let cg = CGImageSourceCreateImageAtIndex(src, 0, nil) else { fputs("cannot read image\n", stderr); exit(1) }

let handler = VNImageRequestHandler(cgImage: cg, options: [:])
let req = VNGenerateForegroundInstanceMaskRequest()
do { try handler.perform([req]) } catch { fputs("vision failed: \(error)\n", stderr); exit(1) }
guard let obs = req.results?.first else { fputs("no subject found\n", stderr); exit(2) }
print("instances: \(obs.allInstances.count)")
let buf: CVPixelBuffer
do { buf = try obs.generateScaledMaskForImage(forInstances: obs.allInstances, from: handler) } catch { fputs("mask failed: \(error)\n", stderr); exit(1) }

let ci = CIImage(cvPixelBuffer: buf)
let ctx = CIContext()
guard let gray = CGColorSpace(name: CGColorSpace.linearGray),
      let outCG = ctx.createCGImage(ci, from: ci.extent, format: .L8, colorSpace: gray),
      let dest = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.png.identifier as CFString, 1, nil) else {
  fputs("cannot write mask\n", stderr); exit(1)
}
CGImageDestinationAddImage(dest, outCG, nil)
CGImageDestinationFinalize(dest)
print("ok \(cg.width)x\(cg.height)")
