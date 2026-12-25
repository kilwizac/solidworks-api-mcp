---
type: method
interface: IModelDoc2
member: SketchRectangleAtAnyAngle
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchRectangleAtAnyAngle

Obsolete. Superseded by ISketchManager::Create3PointCornerRectangle.

## Signature

```csharp
void SketchRectangleAtAnyAngle(System.Double Val1, System.Double Val2, System.Double Z1, System.Double Val3, System.Double Val4, System.Double Z2, System.Double Val3x, System.Double Val3y, System.Double Z3, System.Boolean Val5)
```

## Parameters

- `Val1` (System.Double): X value of corner 1
- `Val2` (System.Double): Y value of corner 1
- `Z1` (System.Double): Z value of corner 1
- `Val3` (System.Double): X value of corner 2 defining the bottom line from corner 1
- `Val4` (System.Double): Y value of corner 2 defining the bottom line from corner 1
- `Z2` (System.Double): Z value of corner 2 defining the bottom line from corner 1
- `Val3x` (System.Double): X value of corner 3; diagonal to corner 1
- `Val3y` (System.Double): Y value of corner 3; diagonal to corner 1
- `Z3` (System.Double): Z value of corner 3; diagonal to corner 1
- `Val5` (System.Boolean): True to add automatic constraints to the rectangle geometry, false to not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SketchRectangle`
