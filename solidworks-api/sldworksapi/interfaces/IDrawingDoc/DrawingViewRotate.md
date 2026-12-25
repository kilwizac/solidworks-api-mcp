---
type: method
interface: IDrawingDoc
member: DrawingViewRotate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, drawings, ui]
---

# IDrawingDoc.DrawingViewRotate

Rotates the selected drawing view.

## Signature

```csharp
System.Boolean DrawingViewRotate(System.Double NewAngle)
```

## Parameters

- `NewAngle` (System.Double): New angle value for the drawing view

## Return Value

True if successfully rotated, false if not

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Rotate Drawing View 45 Degrees (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Drawing_View_45_Degrees_Example_CSharp.htm)
- [Rotate Drawing Veiw 45 Degrees (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Drawing_View_45_Degrees_Example_VBNET.htm)
- [Rotate Drawing View 45 Degrees (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Drawing_View_45_Degrees_Example_VB.htm)

## See Also

- `IDrawingDoc.AlignHorz`
- `IDrawingDoc.AlignVert`
- `IDrawingDoc.RestoreRotation`
