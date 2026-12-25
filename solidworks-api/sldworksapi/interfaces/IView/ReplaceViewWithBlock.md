---
type: method
interface: IView
member: ReplaceViewWithBlock
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings, ui]
---

# IView.ReplaceViewWithBlock

Converts this view into a sketch block with the specified manipulator location.

## Signature

```csharp
System.Boolean ReplaceViewWithBlock(MathPoint InsertionPoint)
```

## Parameters

- `InsertionPoint` (MathPoint): IMathPoint in this view where the manipulator of the new sketch block is located

## Return Value

True if the view is successfully replaced with a sketch block, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Convert Drawing Views to Sketch Blocks (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_VB.htm)
- [Convert Drawing Views to Sketch Blocks (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_VBNET.htm)
- [Convert Drawing Views to Sketch Blocks (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_CSharp.htm)

## See Also

- `IView.InsertViewAsBlock`
- `IView.ReplaceViewWithSketch`
