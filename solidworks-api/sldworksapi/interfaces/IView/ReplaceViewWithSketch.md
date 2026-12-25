---
type: method
interface: IView
member: ReplaceViewWithSketch
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings, sketches, ui]
---

# IView.ReplaceViewWithSketch

Converts this view into a sketch.

## Signature

```csharp
System.Boolean ReplaceViewWithSketch()
```

## Return Value

True if the view is successfully replaced with a sketch, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Convert Drawing Views to Sketch Blocks (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_VB.htm)
- [Convert Drawing Views to Sketch Blocks (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_VBNET.htm)
- [Convert Drawing Views to Sketch Blocks (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Convert_Drawing_Views_to_Sketches_Example_CSharp.htm)

## See Also

- `IView.ReplaceViewWithBlock`
- `IView.InsertViewAsBlock`
