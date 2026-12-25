---
type: interface
interface: ISwColorContour
docset: swpublished
deprecated: true
since_version: unknown
categories: [documents]
---

# ISwColorContour

Obsolete. Superseded by ISwColorContour1.

## Remarks

This SwColorContour object and its methods let your implemented interface:
- Render the model using colors that are application-defined at specific locations for criteria like temperature, thickness, stress, and so on.
- Display values associated with the colors at the cursor location.

To use SwColorContour:
1. Implement the SOLIDWORKS SwColorContour interface.
2. Install your implemented interface in the SOLIDWORKS software using IModelDocExtension::InstallModelColorizer.
3. Remove your implemented interface from the SOLIDWORKS software using IModelDocExtension::RemoveModelColorizer when you want to stop your implemented interface.

NOTE: Only one color and display interface can be active at any one time. The last color and display interface installed is the active one. If you remove that color and display interface, then the color and display interface installed before it becomes the active color and display interface.

See SOLIDWORKS Help for details about SOLIDWORKS Curvature Display.

To use this interface in a SOLIDWORKS VB.NET or C# macro or add-in, see ComVisibleAttribute in VB.NET and C# Macros and Add-ins.
