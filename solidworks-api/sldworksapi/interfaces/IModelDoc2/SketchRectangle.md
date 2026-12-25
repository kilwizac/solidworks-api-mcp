---
type: method
interface: IModelDoc2
member: SketchRectangle
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchRectangle

Obsolete. Superseded by ISketchManager::CreateCornerRectangle.

## Signature

```csharp
void SketchRectangle(System.Double Val1, System.Double Val2, System.Double Z1, System.Double Val3, System.Double Val4, System.Double Z2, System.Boolean Val5)
```

## Parameters

- `Val1` (System.Double): Upper-left x value in meters
- `Val2` (System.Double): Upper-left y value in meters
- `Z1` (System.Double): Upper-left z value in meters
- `Val3` (System.Double): Lower-right x value in meters
- `Val4` (System.Double): Lower-right y value in meters
- `Z2` (System.Double): Lower-right z value in meters
- `Val5` (System.Boolean): Not used

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Revolve Features (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Revolve_Features_Example_VB.htm)
- [Connect to SOLIDWORKS Session (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Connect_to_SOLIDWORKS_Session_CSharp.htm)

## See Also

- `IModelDoc2.SketchRectangleAtAnyAngle`
