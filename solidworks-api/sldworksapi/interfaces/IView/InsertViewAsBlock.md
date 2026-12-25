---
type: method
interface: IView
member: InsertViewAsBlock
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings, ui]
---

# IView.InsertViewAsBlock

Creates a sketch block from this view and aligns the specified manipulator point with the specified sketch block position on the drawing sheet.

## Signature

```csharp
System.Boolean InsertViewAsBlock(MathPoint InsertionPoint, MathPoint Position)
```

## Parameters

- `InsertionPoint` (MathPoint): IMathPoint in this view where the manipulator of the new sketch block is located
- `Position` (MathPoint): IMathPoint on the drawing sheet where the new sketch block manipulator is positioned

## Return Value

True if the view is successfully converted to a sketch block, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Convert Drawing Views to Sketch Blocks (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_VB.htm)
- [Convert Drawing Views to Sketch Blocks (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_VBNET.htm)
- [Convert Drawing Views to Sketch Blocks (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_CSharp.htm)

## See Also

- `IView.ReplaceViewWithBlock`
- `IView.ReplaceViewWithSketch`
